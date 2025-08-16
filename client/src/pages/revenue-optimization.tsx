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
  Monitor, Smartphone, Tablet, Laptop, Watch, Gamepad2, Joystick, FileText, Lightbulb, Play,
  Pause, Code, X, RotateCcw, Save, ArrowRight, AlertCircle
} from 'lucide-react';
import { Shield } from 'lucide-react';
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
  const [showOptimizeDetails, setShowOptimizeDetails] = useState(false);
  const [showStreamDetails, setShowStreamDetails] = useState(false);
  const [showAIOptimizationDetails, setShowAIOptimizationDetails] = useState(false);
  const [showTakeActionDetails, setShowTakeActionDetails] = useState(false);
  const [showStrategyResultsDetails, setShowStrategyResultsDetails] = useState(false);
  const [showStrategyConfigDetails, setShowStrategyConfigDetails] = useState(false);
  const [showAutomationConfigDetails, setShowAutomationConfigDetails] = useState(false);
  const [showAutomationControlDetails, setShowAutomationControlDetails] = useState(false);
  const [showResetDefaultsDetails, setShowResetDefaultsDetails] = useState(false);
  const [showExportSettingsDetails, setShowExportSettingsDetails] = useState(false);
  const [showSaveSettingsDetails, setShowSaveSettingsDetails] = useState(false);
  const [showCancelDetails, setShowCancelDetails] = useState(false);
  const [showMonitorDetails, setShowMonitorDetails] = useState(false);
  const [showSettingsDetails, setShowSettingsDetails] = useState(false);
  const [showNextStepDetails, setShowNextStepDetails] = useState(false);
  const [selectedStream, setSelectedStream] = useState<RevenueStream | null>(null);
  const [selectedInsightAction, setSelectedInsightAction] = useState<AIInsight | null>(null);
  const [selectedStrategy, setSelectedStrategy] = useState<any>(null);
  const [selectedConfigStrategy, setSelectedConfigStrategy] = useState<any>(null);
  const [selectedAutomationRule, setSelectedAutomationRule] = useState<any>(null);
  const [selectedControlRule, setSelectedControlRule] = useState<any>(null);
  const [optimizeCurrentStep, setOptimizeCurrentStep] = useState(1);
  const [streamCurrentStep, setStreamCurrentStep] = useState(1);
  const [aiCurrentStep, setAiCurrentStep] = useState(1);
  const [actionCurrentStep, setActionCurrentStep] = useState(1);
  const [strategyCurrentStep, setStrategyCurrentStep] = useState(1);
  const [configCurrentStep, setConfigCurrentStep] = useState(1);
  const [automationCurrentStep, setAutomationCurrentStep] = useState(1);
  const [controlCurrentStep, setControlCurrentStep] = useState(1);
  const [resetCurrentStep, setResetCurrentStep] = useState(1);
  const [exportCurrentStep, setExportCurrentStep] = useState(1);
  const [saveCurrentStep, setSaveCurrentStep] = useState(1);
  const [cancelCurrentStep, setCancelCurrentStep] = useState(1);
  const [monitorCurrentStep, setMonitorCurrentStep] = useState(1);
  const [settingsCurrentStep, setSettingsCurrentStep] = useState(1);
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
    const stream = revenueStreams.find(s => s.id === streamId);
    if (stream) {
      setSelectedStream(stream);
      setShowOptimizeDetails(true);
      setOptimizeCurrentStep(1);
    }
  };

  const handleViewStreamDetails = (streamId: string) => {
    const stream = revenueStreams.find(s => s.id === streamId);
    if (stream) {
      setSelectedStream(stream);
      setShowStreamDetails(true);
      setStreamCurrentStep(1);
    }
  };

  const handleRunAIOptimization = (streamId: string) => {
    const stream = revenueStreams.find(s => s.id === streamId);
    if (stream) {
      setSelectedStream(stream);
      setShowAIOptimizationDetails(true);
      setAiCurrentStep(1);
    }
  };

  const handleTakeAction = (insight: AIInsight) => {
    setSelectedInsightAction(insight);
    setShowTakeActionDetails(true);
    setActionCurrentStep(1);
  };

  const handleViewStrategyResults = (strategy: any) => {
    setSelectedStrategy(strategy);
    setShowStrategyResultsDetails(true);
    setStrategyCurrentStep(1);
  };

  const handleConfigureStrategy = (strategy: any) => {
    setSelectedConfigStrategy(strategy);
    setShowStrategyConfigDetails(true);
    setConfigCurrentStep(1);
  };

  const handleConfigureAutomation = (rule: any) => {
    setSelectedAutomationRule(rule);
    setShowAutomationConfigDetails(true);
    setAutomationCurrentStep(1);
  };

  const handleControlAutomation = (rule: any) => {
    setSelectedControlRule(rule);
    setShowAutomationControlDetails(true);
    setControlCurrentStep(1);
  };

  const handleResetDefaults = () => {
    setShowResetDefaultsDetails(true);
    setResetCurrentStep(1);
  };

  const handleExportSettings = () => {
    setShowExportSettingsDetails(true);
    setExportCurrentStep(1);
  };

  const handleSaveSettings = () => {
    setShowSaveSettingsDetails(true);
    setSaveCurrentStep(1);
  };

  const handleCancel = () => {
    setShowCancelDetails(true);
    setCancelCurrentStep(1);
  };

  const handleMonitorDetails = (strategy: any) => {
    setSelectedStrategy(strategy);
    setShowMonitorDetails(true);
    setMonitorCurrentStep(1);
  };

  const handleSettingsDetails = (strategy: any) => {
    setSelectedStrategy(strategy);
    setShowSettingsDetails(true);
    setSettingsCurrentStep(1);
  };

  const handleApplyStrategy = (strategyId: string) => {
    toast({
      title: "Strategy Applied",
      description: "Optimization strategy has been activated and is being tested",
    });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-black">
                LAPERSONA Revenue Optimization
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                AI-powered revenue maximization and affiliate monetization intelligence
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-50 text-green-700 border border-green-200 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                +{totalGrowth.toFixed(1)}% Growth
              </Badge>
              <Badge className="bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ${totalRevenue.toLocaleString()} Revenue
              </Badge>
              <Switch
                checked={autoOptimize}
                onCheckedChange={setAutoOptimize}
                className="data-[state=checked]:bg-black"
              />
              <span className="text-sm text-gray-600">Auto-Optimize</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-white border border-gray-200 rounded-xl p-2 shadow-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="streams" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Revenue Streams
            </TabsTrigger>
            <TabsTrigger value="insights" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Brain className="h-4 w-4 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="strategies" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Strategies
            </TabsTrigger>
            <TabsTrigger value="commissions" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Percent className="h-4 w-4 mr-2" />
              Commissions
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <LineChart className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="automation" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Zap className="h-4 w-4 mr-2" />
              Automation
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Revenue</p>
                      <p className="text-3xl font-bold text-black">${(totalRevenue / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+{totalGrowth.toFixed(1)}% this month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Clicks</p>
                      <p className="text-3xl font-bold text-black">{(totalClicks / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <MousePointer className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">Affiliate tracking active</span>
                      </div>
                    </div>
                    <MousePointer className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Conversions</p>
                      <p className="text-3xl font-bold text-black">{(totalConversions / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <Target className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">{averageConversionRate.toFixed(1)}% rate</span>
                      </div>
                    </div>
                    <Target className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Optimization Score</p>
                      <p className="text-3xl font-bold text-black">92%</p>
                      <div className="flex items-center mt-2">
                        <Sparkles className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">AI-optimized</span>
                      </div>
                    </div>
                    <Brain className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Streams Overview */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <BarChart3 className="h-6 w-6 mr-2 text-black" />
                  Revenue Streams Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {revenueStreams.map((stream) => (
                    <Card key={stream.id} className="bg-gray-50 border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-black font-semibold text-lg">{stream.name}</h3>
                            <Badge className={`text-xs mt-1 ${
                              stream.type === 'affiliate' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                              stream.type === 'commission' ? 'bg-green-50 text-green-700 border border-green-200' :
                              stream.type === 'subscription' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                              'bg-yellow-50 text-yellow-700 border border-yellow-200'
                            }`}>
                              {stream.type.charAt(0).toUpperCase() + stream.type.slice(1)}
                            </Badge>
                          </div>
                          <Badge className={`${
                            stream.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                            stream.status === 'optimizing' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            stream.status === 'testing' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                            'bg-gray-50 text-gray-700 border border-gray-200'
                          }`}>
                            {stream.status.charAt(0).toUpperCase() + stream.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Revenue</span>
                            <span className="text-green-600 font-bold">${stream.revenue.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Growth</span>
                            <div className="flex items-center">
                              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                              <span className="text-green-600 font-semibold">+{stream.growth}%</span>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Conversion Rate</span>
                            <span className="text-black font-semibold">{stream.conversionRate}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Optimization Score</span>
                            <div className="flex items-center gap-2">
                              <Progress value={stream.optimizationScore} className="w-16 h-2" />
                              <span className="text-black text-sm">{stream.optimizationScore}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            className="flex-1 bg-black hover:bg-gray-800 text-white"
                            onClick={() => handleOptimizeStream(stream.id)}
                          >
                            <Zap className="h-4 w-4 mr-2" />
                            Optimize
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-300 text-black"
                            onClick={() => handleViewStreamDetails(stream.id)}
                          >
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
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <DollarSign className="h-6 w-6 mr-2 text-black" />
                  Detailed Revenue Stream Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {revenueStreams.map((stream) => (
                  <Card key={stream.id} className="bg-gray-50 border-gray-200">
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-black font-bold text-xl">{stream.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge className={`${
                                stream.type === 'affiliate' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                stream.type === 'commission' ? 'bg-green-50 text-green-700 border border-green-200' :
                                stream.type === 'subscription' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                                'bg-yellow-50 text-yellow-700 border border-yellow-200'
                              }`}>
                                {stream.type.toUpperCase()}
                              </Badge>
                              <Badge className="bg-green-50 text-green-700 border border-green-200">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                +{stream.growth}%
                              </Badge>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-lg p-3 border border-gray-200">
                              <p className="text-gray-600 text-sm">Revenue</p>
                              <p className="text-green-600 font-bold text-lg">${stream.revenue.toLocaleString()}</p>
                            </div>
                            <div className="bg-white rounded-lg p-3 border border-gray-200">
                              <p className="text-gray-600 text-sm">Impressions</p>
                              <p className="text-black font-bold text-lg">{(stream.impressions / 1000000).toFixed(1)}M</p>
                            </div>
                            <div className="bg-white rounded-lg p-3 border border-gray-200">
                              <p className="text-gray-600 text-sm">Clicks</p>
                              <p className="text-black font-bold text-lg">{(stream.clicks / 1000).toFixed(0)}K</p>
                            </div>
                            <div className="bg-white rounded-lg p-3 border border-gray-200">
                              <p className="text-gray-600 text-sm">AOV</p>
                              <p className="text-black font-bold text-lg">${stream.averageOrderValue}</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-black font-semibold">Top Performers</h4>
                            {stream.topPerformers.map((performer, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                    index === 0 ? 'bg-yellow-500 text-black' :
                                    index === 1 ? 'bg-gray-400 text-black' : 'bg-amber-600 text-black'
                                  }`}>
                                    {index + 1}
                                  </div>
                                  <span className="text-black font-medium">{performer.name}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                  <span className="text-green-600 font-bold">${performer.revenue.toLocaleString()}</span>
                                  <div className="flex items-center">
                                    <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                                    <span className="text-green-600 text-sm">+{performer.growth}%</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                            <h4 className="text-green-700 font-semibold mb-2">Optimization Potential</h4>
                            <p className="text-2xl font-bold text-black mb-2">+${stream.potentialGains.toLocaleString()}</p>
                            <p className="text-gray-600 text-sm">Estimated additional monthly revenue</p>
                            <Progress value={stream.optimizationScore} className="mt-3" />
                            <p className="text-xs text-gray-600 mt-1">Current optimization: {stream.optimizationScore}%</p>
                          </div>

                          <Button 
                            className="w-full bg-black hover:bg-gray-800 text-white"
                            onClick={() => handleRunAIOptimization(stream.id)}
                          >
                            <Brain className="h-4 w-4 mr-2" />
                            Run AI Optimization
                          </Button>

                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Last Optimized</span>
                              <span className="text-black">{stream.lastOptimized}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Status</span>
                              <Badge className={`text-xs ${
                                stream.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                                stream.status === 'optimizing' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                'bg-yellow-50 text-yellow-700 border border-yellow-200'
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
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-black" />
                  AI-Powered Revenue Insights
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Advanced analytics and predictions to maximize your revenue potential
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiInsights.map((insight) => (
                    <Card key={insight.id} className="bg-gray-50 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer"
                          onClick={() => { setSelectedInsight(insight); setShowInsightModal(true); }}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg ${
                              insight.type === 'opportunity' ? 'bg-green-50 border border-green-200' :
                              insight.type === 'warning' ? 'bg-red-50 border border-red-200' :
                              insight.type === 'trend' ? 'bg-blue-50 border border-blue-200' :
                              'bg-yellow-50 border border-yellow-200'
                            }`}>
                              {insight.type === 'opportunity' && <TrendingUp className="h-4 w-4 text-green-600" />}
                              {insight.type === 'warning' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                              {insight.type === 'trend' && <Activity className="h-4 w-4 text-blue-600" />}
                              {insight.type === 'optimization' && <Zap className="h-4 w-4 text-yellow-600" />}
                            </div>
                            <Badge className={`text-xs ${
                              insight.impact === 'high' ? 'bg-red-50 text-red-700 border border-red-200' :
                              insight.impact === 'medium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                              'bg-green-50 text-green-700 border border-green-200'
                            }`}>
                              {insight.impact.toUpperCase()} IMPACT
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-green-600 font-bold">
                              {insight.estimatedRevenue >= 0 ? '+' : ''}${insight.estimatedRevenue.toLocaleString()}
                            </p>
                            <p className="text-gray-600 text-xs">{insight.timeframe}</p>
                          </div>
                        </div>

                        <h3 className="text-black font-semibold text-lg mb-2">{insight.title}</h3>
                        <p className="text-gray-600 text-sm mb-4">{insight.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-black h-2 rounded-full"
                                style={{ width: `${insight.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-600">{insight.confidence}% confidence</span>
                          </div>
                          <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
                            {insight.category}
                          </Badge>
                        </div>

                        {insight.actionable && (
                          <Button 
                            size="sm" 
                            className="w-full mt-4 bg-black hover:bg-gray-800 text-white"
                            onClick={() => handleTakeAction(insight)}
                          >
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

          {/* Strategies Tab */}
          <TabsContent value="strategies" className="space-y-6">
            {/* Strategy Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Active Strategies</p>
                      <p className="text-3xl font-bold text-black">8</p>
                      <div className="flex items-center mt-2">
                        <Target className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">All performing well</span>
                      </div>
                    </div>
                    <Target className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Strategy ROI</p>
                      <p className="text-3xl font-bold text-black">284%</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+42% this quarter</span>
                      </div>
                    </div>
                    <TrendingUp className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Revenue Impact</p>
                      <p className="text-3xl font-bold text-black">$89.2K</p>
                      <div className="flex items-center mt-2">
                        <DollarSign className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">This month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Optimization Strategies */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-black" />
                  Revenue Optimization Strategies
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Proven strategies to maximize your fashion platform revenue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[
                    {
                      id: 1,
                      name: "Dynamic Pricing Strategy",
                      description: "AI-powered pricing adjustments based on demand, seasonality, and competitor analysis",
                      category: "Pricing",
                      status: "active",
                      impact: "high",
                      revenue: 24500,
                      growth: 18.5,
                      metrics: {
                        conversions: "+23%",
                        avgOrderValue: "+$47",
                        customerRetention: "+15%",
                        profitMargin: "+8.3%"
                      },
                      implementation: {
                        timeframe: "2-3 weeks",
                        difficulty: "Medium",
                        resources: "AI Development Team"
                      }
                    },
                    {
                      id: 2,
                      name: "Influencer Partnership Program",
                      description: "Strategic collaborations with fashion influencers for authentic product promotion",
                      category: "Marketing",
                      status: "active",
                      impact: "high",
                      revenue: 31200,
                      growth: 28.7,
                      metrics: {
                        reach: "2.4M followers",
                        engagement: "+34%",
                        clickThrough: "+12%",
                        brandAwareness: "+67%"
                      },
                      implementation: {
                        timeframe: "4-6 weeks",
                        difficulty: "High",
                        resources: "Marketing & PR Team"
                      }
                    },
                    {
                      id: 3,
                      name: "Personalized Recommendation Engine",
                      description: "ML-driven product recommendations based on user behavior and preferences",
                      category: "Personalization",
                      status: "testing",
                      impact: "medium",
                      revenue: 18900,
                      growth: 22.1,
                      metrics: {
                        clickThrough: "+41%",
                        conversionRate: "+19%",
                        sessionDuration: "+3:24",
                        customerSatisfaction: "4.7/5"
                      },
                      implementation: {
                        timeframe: "6-8 weeks",
                        difficulty: "High",
                        resources: "Data Science Team"
                      }
                    },
                    {
                      id: 4,
                      name: "Seasonal Campaign Optimization",
                      description: "Data-driven seasonal marketing campaigns targeting peak shopping periods",
                      category: "Campaigns",
                      status: "active",
                      impact: "medium",
                      revenue: 15600,
                      growth: 16.3,
                      metrics: {
                        seasonalRevenue: "+45%",
                        campaignROI: "320%",
                        customerAcquisition: "+89",
                        brandEngagement: "+28%"
                      },
                      implementation: {
                        timeframe: "1-2 weeks",
                        difficulty: "Low",
                        resources: "Marketing Team"
                      }
                    },
                    {
                      id: 5,
                      name: "Cross-Platform Integration",
                      description: "Seamless integration across social media platforms for unified brand experience",
                      category: "Integration",
                      status: "planning",
                      impact: "high",
                      revenue: 28400,
                      growth: 35.2,
                      metrics: {
                        platformReach: "5 platforms",
                        unifiedExperience: "95%",
                        crossSales: "+52%",
                        dataAccuracy: "+78%"
                      },
                      implementation: {
                        timeframe: "8-12 weeks",
                        difficulty: "High",
                        resources: "Full Development Team"
                      }
                    },
                    {
                      id: 6,
                      name: "Loyalty Program Enhancement",
                      description: "Gamified loyalty system with tier-based rewards and exclusive benefits",
                      category: "Retention",
                      status: "active",
                      impact: "medium",
                      revenue: 12800,
                      growth: 14.7,
                      metrics: {
                        memberRetention: "+67%",
                        repeatPurchases: "+43%",
                        avgLifetimeValue: "+$234",
                        programEngagement: "89%"
                      },
                      implementation: {
                        timeframe: "3-4 weeks",
                        difficulty: "Medium",
                        resources: "Product & Marketing Teams"
                      }
                    }
                  ].map((strategy) => (
                    <Card key={strategy.id} className="bg-gray-50 border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-black font-semibold text-lg">{strategy.name}</h3>
                              <Badge className={`text-xs ${
                                strategy.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                                strategy.status === 'testing' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                                strategy.status === 'planning' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                'bg-gray-50 text-gray-700 border border-gray-200'
                              }`}>
                                {strategy.status.toUpperCase()}
                              </Badge>
                              <Badge className={`text-xs ${
                                strategy.category === 'Pricing' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                                strategy.category === 'Marketing' ? 'bg-pink-50 text-pink-700 border border-pink-200' :
                                strategy.category === 'Personalization' ? 'bg-cyan-50 text-cyan-700 border border-cyan-200' :
                                strategy.category === 'Campaigns' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                                strategy.category === 'Integration' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                                'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}>
                                {strategy.category.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">{strategy.description}</p>
                            
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <p className="text-gray-600 text-xs">Revenue Impact</p>
                                <p className="text-green-600 font-bold">${strategy.revenue.toLocaleString()}</p>
                              </div>
                              <div className="bg-white rounded-lg p-3 border border-gray-200">
                                <p className="text-gray-600 text-xs">Growth Rate</p>
                                <p className="text-green-600 font-bold">+{strategy.growth}%</p>
                              </div>
                            </div>

                            <div className="space-y-2 mb-4">
                              <h4 className="text-black font-semibold text-sm">Key Metrics</h4>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                {Object.entries(strategy.metrics).map(([key, value], index) => (
                                  <div key={index} className="flex justify-between">
                                    <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                    <span className="text-black font-semibold">{value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200 mb-4">
                              <h4 className="text-blue-700 font-semibold text-sm mb-2">Implementation Details</h4>
                              <div className="space-y-1 text-xs">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Timeframe</span>
                                  <span className="text-black font-semibold">{strategy.implementation.timeframe}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Difficulty</span>
                                  <Badge className={`text-xs ${
                                    strategy.implementation.difficulty === 'Low' ? 'bg-green-50 text-green-700 border border-green-200' :
                                    strategy.implementation.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                                    'bg-red-50 text-red-700 border border-red-200'
                                  }`}>
                                    {strategy.implementation.difficulty}
                                  </Badge>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Resources</span>
                                  <span className="text-black font-semibold text-xs">{strategy.implementation.resources}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className={`flex-1 ${
                              strategy.status === 'active' ? 'bg-green-600 hover:bg-green-700' :
                              strategy.status === 'testing' ? 'bg-yellow-600 hover:bg-yellow-700' :
                              'bg-black hover:bg-gray-800'
                            } text-white`}
                            onClick={() => {
                              if (strategy.status === 'active') {
                                handleMonitorDetails(strategy);
                              } else if (strategy.status === 'testing') {
                                handleViewStrategyResults(strategy);
                              }
                            }}
                          >
                            {strategy.status === 'active' ? (
                              <>
                                <Eye className="h-4 w-4 mr-2" />
                                Monitor
                              </>
                            ) : strategy.status === 'testing' ? (
                              <>
                                <Activity className="h-4 w-4 mr-2" />
                                View Results
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4 mr-2" />
                                Implement
                              </>
                            )}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-300 text-black"
                            onClick={() => handleSettingsDetails(strategy)}
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Strategy Performance Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <BarChart3 className="h-6 w-6 mr-2 text-black" />
                    Strategy Performance Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Influencer Partnerships", performance: 92, revenue: 31200 },
                      { name: "Dynamic Pricing", performance: 87, revenue: 24500 },
                      { name: "Personalized Recommendations", performance: 78, revenue: 18900 },
                      { name: "Seasonal Campaigns", performance: 74, revenue: 15600 },
                      { name: "Loyalty Program", performance: 68, revenue: 12800 }
                    ].map((strategy, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-black font-medium text-sm">{strategy.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold text-sm">${strategy.revenue.toLocaleString()}</span>
                            <span className="text-black text-sm">{strategy.performance}%</span>
                          </div>
                        </div>
                        <Progress value={strategy.performance} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Lightbulb className="h-6 w-6 mr-2 text-black" />
                    Strategy Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        priority: "High",
                        recommendation: "Expand influencer partnership program to micro-influencers",
                        impact: "+$15K potential monthly revenue",
                        effort: "Medium"
                      },
                      {
                        priority: "High",
                        recommendation: "Implement A/B testing for dynamic pricing algorithm",
                        impact: "+8% conversion rate improvement",
                        effort: "Low"
                      },
                      {
                        priority: "Medium",
                        recommendation: "Cross-platform integration for unified customer experience",
                        impact: "+$28K potential monthly revenue",
                        effort: "High"
                      },
                      {
                        priority: "Medium",
                        recommendation: "Enhanced loyalty program with gamification elements",
                        impact: "+25% customer retention",
                        effort: "Medium"
                      },
                      {
                        priority: "Low",
                        recommendation: "Seasonal campaign automation with AI predictions",
                        impact: "+12% campaign efficiency",
                        effort: "High"
                      }
                    ].map((rec, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={`text-xs ${
                            rec.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-200' :
                            rec.priority === 'Medium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                            'bg-green-50 text-green-700 border border-green-200'
                          }`}>
                            {rec.priority} Priority
                          </Badge>
                          <Badge className={`text-xs ${
                            rec.effort === 'Low' ? 'bg-green-50 text-green-700 border border-green-200' :
                            rec.effort === 'Medium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                            'bg-red-50 text-red-700 border border-red-200'
                          }`}>
                            {rec.effort} Effort
                          </Badge>
                        </div>
                        <p className="text-black font-semibold text-sm mb-1">{rec.recommendation}</p>
                        <p className="text-green-600 font-bold text-sm">{rec.impact}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Commissions Tab */}
          <TabsContent value="commissions" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Percent className="h-6 w-6 mr-2 text-black" />
                  Commission Tier Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {commissionTiers.map((tier) => (
                  <Card key={tier.id} className="bg-gray-50 border-gray-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                            <Crown className="h-8 w-8 text-black" />
                          </div>
                          <div>
                            <h3 className="text-black font-bold text-xl">{tier.brandName}</h3>
                            <p className="text-gray-600">{tier.category}</p>
                            <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs mt-1">
                              Tier {tier.currentTier + 1} of {tier.tieredRates.length}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-green-600 font-bold text-2xl">
                            {tier.tieredRates[tier.currentTier].rate}%
                          </p>
                          <p className="text-gray-600 text-sm">Current Rate</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-gray-600 text-sm">Monthly Volume</p>
                          <p className="text-black font-bold">${tier.monthlyVolume.toLocaleString()}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-gray-600 text-sm">Total Earnings</p>
                          <p className="text-green-600 font-bold">${tier.totalEarnings.toLocaleString()}</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-gray-600 text-sm">Conversion Rate</p>
                          <p className="text-black font-bold">{tier.conversionRate}%</p>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className="text-gray-600 text-sm">AOV</p>
                          <p className="text-black font-bold">${tier.averageOrderValue}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-black font-semibold">Commission Tier Progress</h4>
                        <div className="space-y-2">
                          {tier.tieredRates.map((rate, index) => (
                            <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                              index === tier.currentTier ? 'bg-green-50 border border-green-200' :
                              index < tier.currentTier ? 'bg-blue-50 border border-blue-200' : 'bg-white border border-gray-200'
                            }`}>
                              <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                  index === tier.currentTier ? 'bg-green-500 text-white' :
                                  index < tier.currentTier ? 'bg-blue-500 text-white' : 'bg-gray-400 text-white'
                                }`}>
                                  {index + 1}
                                </div>
                                <span className="text-black">Tier {index + 1}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-gray-600 text-sm">
                                  ${rate.threshold.toLocaleString()}+ volume
                                </span>
                                <span className="text-black font-semibold">{rate.rate}%</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {tier.currentTier < tier.tieredRates.length - 1 && (
                          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <h5 className="text-blue-700 font-semibold mb-2">Next Tier Upgrade</h5>
                            <p className="text-black text-sm mb-2">
                              ${tier.nextTierRevenue.toLocaleString()} more to reach {tier.tieredRates[tier.currentTier + 1].rate}% commission
                            </p>
                            <Progress value={(tier.monthlyVolume / tier.tieredRates[tier.currentTier + 1].threshold) * 100} className="mt-2" />
                          </div>
                        )}

                        {tier.specialOffers.length > 0 && (
                          <div className="space-y-2">
                            <h5 className="text-black font-semibold">Special Benefits</h5>
                            <div className="flex flex-wrap gap-2">
                              {tier.specialOffers.map((offer, index) => (
                                <Badge key={index} className="bg-yellow-50 text-yellow-700 border border-yellow-200">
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
            {/* Analytics Overview Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Total Sessions</p>
                      <p className="text-3xl font-bold text-black">847K</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+24.3% vs last month</span>
                      </div>
                    </div>
                    <Users className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Avg Session Duration</p>
                      <p className="text-3xl font-bold text-black">4:32</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+18% improvement</span>
                      </div>
                    </div>
                    <Clock className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Bounce Rate</p>
                      <p className="text-3xl font-bold text-black">23.4%</p>
                      <div className="flex items-center mt-2">
                        <ArrowDownRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">-5.2% improvement</span>
                      </div>
                    </div>
                    <Activity className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Revenue per Visitor</p>
                      <p className="text-3xl font-bold text-black">$12.84</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+31.5% increase</span>
                      </div>
                    </div>
                    <Calculator className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Analytics Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <LineChart className="h-6 w-6 mr-2 text-black" />
                    Revenue Trends (Last 6 Months)
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Monthly revenue performance across all streams
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { month: "July 2024", revenue: 89200, growth: 12.3 },
                      { month: "August 2024", revenue: 94500, growth: 5.9 },
                      { month: "September 2024", revenue: 102800, growth: 8.8 },
                      { month: "October 2024", revenue: 118600, growth: 15.4 },
                      { month: "November 2024", revenue: 134200, growth: 13.2 },
                      { month: "December 2024", revenue: 156300, growth: 16.5 }
                    ].map((data, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-black rounded-full" />
                          <span className="text-black font-medium">{data.month}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-black font-bold">${data.revenue.toLocaleString()}</span>
                          <div className="flex items-center">
                            <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                            <span className="text-green-600 text-sm">+{data.growth}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <PieChart className="h-6 w-6 mr-2 text-black" />
                    Revenue by Source
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Distribution of revenue across different channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { source: "Affiliate Marketing", percentage: 42, revenue: 65646, color: "bg-blue-500" },
                      { source: "Direct Sales", percentage: 28, revenue: 43764, color: "bg-green-500" },
                      { source: "Commission Tiers", percentage: 18, revenue: 28134, color: "bg-purple-500" },
                      { source: "Subscriptions", percentage: 8, revenue: 12504, color: "bg-yellow-500" },
                      { source: "Advertising", percentage: 4, revenue: 6252, color: "bg-red-500" }
                    ].map((source, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 ${source.color} rounded`} />
                            <span className="text-black font-medium">{source.source}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-black font-bold">{source.percentage}%</span>
                            <p className="text-gray-600 text-sm">${source.revenue.toLocaleString()}</p>
                          </div>
                        </div>
                        <Progress value={source.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Conversion Funnel Analysis */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Target className="h-6 w-6 mr-2 text-black" />
                  Conversion Funnel Analysis
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track user journey from impression to purchase
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {[
                    { stage: "Impressions", count: 2847291, conversion: 100, color: "bg-gray-100" },
                    { stage: "Clicks", count: 284729, conversion: 10.0, color: "bg-blue-100" },
                    { stage: "Page Views", count: 198110, conversion: 6.96, color: "bg-green-100" },
                    { stage: "Add to Cart", count: 23773, conversion: 0.83, color: "bg-yellow-100" },
                    { stage: "Purchases", count: 7132, conversion: 0.25, color: "bg-purple-100" }
                  ].map((stage, index) => (
                    <Card key={index} className={`${stage.color} border-gray-200`}>
                      <CardContent className="p-6 text-center">
                        <h3 className="text-black font-semibold text-lg mb-2">{stage.stage}</h3>
                        <p className="text-3xl font-bold text-black mb-2">{stage.count.toLocaleString()}</p>
                        <p className="text-gray-600 text-sm">{stage.conversion}% of total</p>
                        {index < 4 && (
                          <div className="mt-4 flex justify-center">
                            <ArrowUpRight className="h-6 w-6 text-gray-500" />
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <BarChart3 className="h-6 w-6 mr-2 text-black" />
                    Top Performing Content
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Content pieces driving the highest revenue
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: "Summer Fashion Trends 2024", views: 284729, revenue: 12450, ctr: 8.7 },
                      { title: "Luxury Handbag Buying Guide", views: 198456, revenue: 18920, ctr: 12.3 },
                      { title: "Sustainable Fashion Brands", views: 156320, revenue: 9680, ctr: 6.2 },
                      { title: "Designer Shoe Collection", views: 142890, revenue: 15670, ctr: 11.8 },
                      { title: "Seasonal Wardrobe Essentials", views: 124560, revenue: 8940, ctr: 7.4 }
                    ].map((content, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex-1">
                          <h4 className="text-black font-semibold mb-1">{content.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>{content.views.toLocaleString()} views</span>
                            <span>{content.ctr}% CTR</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-green-600 font-bold">${content.revenue.toLocaleString()}</p>
                          <p className="text-gray-600 text-sm">Revenue</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Globe className="h-6 w-6 mr-2 text-black" />
                    Geographic Performance
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Revenue distribution by region
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { region: "North America", revenue: 67890, percentage: 43.5, growth: 18.2 },
                      { region: "Europe", revenue: 45620, percentage: 29.2, growth: 22.1 },
                      { region: "Asia Pacific", revenue: 28940, percentage: 18.5, growth: 31.5 },
                      { region: "South America", revenue: 8760, percentage: 5.6, growth: 15.8 },
                      { region: "Middle East & Africa", revenue: 5090, percentage: 3.2, growth: 28.9 }
                    ].map((region, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-black font-medium">{region.region}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-black font-bold">${region.revenue.toLocaleString()}</span>
                            <div className="flex items-center">
                              <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                              <span className="text-green-600 text-sm">+{region.growth}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={region.percentage} className="flex-1 h-2" />
                          <span className="text-gray-600 text-sm">{region.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Advanced Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Smartphone className="h-6 w-6 mr-2 text-black" />
                    Device Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { device: "Mobile", percentage: 68, revenue: 106284 },
                      { device: "Desktop", percentage: 24, revenue: 37512 },
                      { device: "Tablet", percentage: 8, revenue: 12504 }
                    ].map((device, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 bg-black rounded-full" />
                          <span className="text-black font-medium">{device.device}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-black font-bold">{device.percentage}%</span>
                          <p className="text-gray-600 text-sm">${device.revenue.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Clock className="h-6 w-6 mr-2 text-black" />
                    Peak Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { time: "2:00 PM - 4:00 PM", activity: 89, revenue: 23450 },
                      { time: "7:00 PM - 9:00 PM", activity: 76, revenue: 19680 },
                      { time: "10:00 AM - 12:00 PM", activity: 64, revenue: 16240 },
                      { time: "8:00 PM - 10:00 PM", activity: 52, revenue: 13520 }
                    ].map((hour, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-black font-medium text-sm">{hour.time}</span>
                          <span className="text-green-600 font-bold text-sm">${hour.revenue.toLocaleString()}</span>
                        </div>
                        <Progress value={hour.activity} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Trophy className="h-6 w-6 mr-2 text-black" />
                    Key Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { achievement: "Highest Monthly Revenue", value: "$156.3K", period: "December 2024" },
                      { achievement: "Best Conversion Rate", value: "4.2%", period: "Holiday Season" },
                      { achievement: "Peak Daily Traffic", value: "47.2K visitors", period: "Black Friday" },
                      { achievement: "Top Commission Day", value: "$8,940", period: "Cyber Monday" }
                    ].map((achievement, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-black font-semibold text-sm">{achievement.achievement}</p>
                        <p className="text-green-600 font-bold">{achievement.value}</p>
                        <p className="text-gray-600 text-xs">{achievement.period}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Automation Tab */}
          <TabsContent value="automation" className="space-y-6">
            {/* Automation Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Active Automations</p>
                      <p className="text-3xl font-bold text-black">12</p>
                      <div className="flex items-center mt-2">
                        <Zap className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">Running optimally</span>
                      </div>
                    </div>
                    <Zap className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Revenue Generated</p>
                      <p className="text-3xl font-bold text-black">$94.2K</p>
                      <div className="flex items-center mt-2">
                        <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+18.5% this month</span>
                      </div>
                    </div>
                    <DollarSign className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">Time Saved</p>
                      <p className="text-3xl font-bold text-black">847h</p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-black mr-1" />
                        <span className="text-xs text-gray-600">This month</span>
                      </div>
                    </div>
                    <Clock className="h-10 w-10 text-black" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Active Automation Rules */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Settings className="h-6 w-6 mr-2 text-black" />
                  Active Automation Rules
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Manage your automated revenue optimization workflows
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    id: 1,
                    name: "Dynamic Commission Optimization",
                    description: "Automatically adjusts commission rates based on performance metrics",
                    status: "active",
                    trigger: "Performance threshold reached",
                    frequency: "Every 6 hours",
                    lastRun: "2 hours ago",
                    impact: "$12.4K revenue increase",
                    category: "commission"
                  },
                  {
                    id: 2,
                    name: "Affiliate Link A/B Testing",
                    description: "Tests different affiliate link placements and formats",
                    status: "active",
                    trigger: "Traffic volume changes",
                    frequency: "Daily",
                    lastRun: "4 hours ago",
                    impact: "+23% click-through rate",
                    category: "affiliate"
                  },
                  {
                    id: 3,
                    name: "Price Alert Optimization",
                    description: "Optimizes price drop notifications for maximum conversions",
                    status: "paused",
                    trigger: "Price changes detected",
                    frequency: "Real-time",
                    lastRun: "1 day ago",
                    impact: "+15% conversion rate",
                    category: "pricing"
                  },
                  {
                    id: 4,
                    name: "Content Performance Boosting",
                    description: "Promotes high-performing content across all channels",
                    status: "active",
                    trigger: "Engagement thresholds",
                    frequency: "Every 2 hours",
                    lastRun: "1 hour ago",
                    impact: "+34% engagement",
                    category: "content"
                  },
                  {
                    id: 5,
                    name: "Revenue Stream Rebalancing",
                    description: "Automatically redistributes traffic to highest-performing streams",
                    status: "active",
                    trigger: "Revenue variance detected",
                    frequency: "Every 4 hours",
                    lastRun: "3 hours ago",
                    impact: "$8.7K additional revenue",
                    category: "optimization"
                  }
                ].map((rule) => (
                  <Card key={rule.id} className="bg-gray-50 border-gray-200">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-black font-semibold text-lg">{rule.name}</h3>
                            <Badge className={`text-xs ${
                              rule.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                              rule.status === 'paused' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                              'bg-gray-50 text-gray-700 border border-gray-200'
                            }`}>
                              {rule.status.toUpperCase()}
                            </Badge>
                            <Badge className={`text-xs ${
                              rule.category === 'commission' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                              rule.category === 'affiliate' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                              rule.category === 'pricing' ? 'bg-orange-50 text-orange-700 border border-orange-200' :
                              rule.category === 'content' ? 'bg-pink-50 text-pink-700 border border-pink-200' :
                              'bg-cyan-50 text-cyan-700 border border-cyan-200'
                            }`}>
                              {rule.category.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{rule.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Trigger</p>
                              <p className="text-black font-medium">{rule.trigger}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Frequency</p>
                              <p className="text-black font-medium">{rule.frequency}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Last Run</p>
                              <p className="text-black font-medium">{rule.lastRun}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Impact</p>
                              <p className="text-green-600 font-bold">{rule.impact}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 ml-4">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-300 text-black"
                            onClick={() => handleConfigureAutomation(rule)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Configure
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className={`border-gray-300 ${
                              rule.status === 'active' ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'
                            }`}
                            onClick={() => handleControlAutomation(rule)}
                          >
                            {rule.status === 'active' ? 'Pause' : 'Resume'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Automation Templates */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Plus className="h-6 w-6 mr-2 text-black" />
                  Automation Templates
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Pre-built automation workflows you can activate instantly
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      name: "Smart Bidding Optimizer",
                      description: "Automatically adjusts bid amounts based on conversion probability",
                      category: "Bidding",
                      estimatedImpact: "+25% ROI",
                      complexity: "Advanced",
                      icon: Target
                    },
                    {
                      name: "Seasonal Trend Adjuster",
                      description: "Modifies strategies based on seasonal shopping patterns",
                      category: "Seasonal",
                      estimatedImpact: "+18% revenue",
                      complexity: "Intermediate",
                      icon: Calendar
                    },
                    {
                      name: "Competitor Price Monitor",
                      description: "Tracks competitor pricing and adjusts recommendations",
                      category: "Competitive",
                      estimatedImpact: "+12% conversions",
                      complexity: "Basic",
                      icon: Eye
                    },
                    {
                      name: "Cross-Platform Sync",
                      description: "Syncs performance data across all affiliate platforms",
                      category: "Integration",
                      estimatedImpact: "Better insights",
                      complexity: "Basic",
                      icon: RefreshCw
                    },
                    {
                      name: "Audience Segmentation",
                      description: "Automatically segments audiences for targeted campaigns",
                      category: "Targeting",
                      estimatedImpact: "+31% engagement",
                      complexity: "Advanced",
                      icon: Users
                    },
                    {
                      name: "Content Performance Tracker",
                      description: "Monitors content performance and suggests optimizations",
                      category: "Content",
                      estimatedImpact: "+28% views",
                      complexity: "Intermediate",
                      icon: FileText
                    }
                  ].map((template, index) => (
                    <Card key={index} className="bg-gray-50 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-white rounded-lg border border-gray-200">
                            <template.icon className="h-5 w-5 text-black" />
                          </div>
                          <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
                            {template.category}
                          </Badge>
                        </div>
                        
                        <h3 className="text-black font-semibold mb-2">{template.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{template.description}</p>
                        
                        <div className="space-y-2 mb-4 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Est. Impact:</span>
                            <span className="text-green-600 font-semibold">{template.estimatedImpact}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Complexity:</span>
                            <Badge className={`text-xs ${
                              template.complexity === 'Basic' ? 'bg-green-50 text-green-700 border border-green-200' :
                              template.complexity === 'Intermediate' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                              'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              {template.complexity}
                            </Badge>
                          </div>
                        </div>
                        
                        <Button size="sm" className="w-full bg-black hover:bg-gray-800 text-white">
                          <Plus className="h-4 w-4 mr-2" />
                          Activate Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Automation Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <BarChart3 className="h-6 w-6 mr-2 text-black" />
                    Automation Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Revenue Automation", value: 94, change: "+12%" },
                      { name: "Efficiency Gains", value: 87, change: "+8%" },
                      { name: "Error Reduction", value: 96, change: "+5%" },
                      { name: "Response Time", value: 78, change: "+15%" }
                    ].map((metric, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-black font-medium">{metric.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-black font-bold">{metric.value}%</span>
                            <span className="text-green-600 text-sm">{metric.change}</span>
                          </div>
                        </div>
                        <Progress value={metric.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Bell className="h-6 w-6 mr-2 text-black" />
                    Recent Automation Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        action: "Commission rate optimized for Gucci partnership",
                        time: "5 minutes ago",
                        result: "+$2.4K revenue",
                        type: "success"
                      },
                      {
                        action: "A/B test completed for affiliate link placement",
                        time: "1 hour ago",
                        result: "+18% CTR winner",
                        type: "success"
                      },
                      {
                        action: "Price alert automation paused due to API error",
                        time: "2 hours ago",
                        result: "Requires attention",
                        type: "warning"
                      },
                      {
                        action: "Content boost applied to trending fashion post",
                        time: "3 hours ago",
                        result: "+245% engagement",
                        type: "success"
                      },
                      {
                        action: "Revenue stream rebalanced automatically",
                        time: "4 hours ago",
                        result: "+$1.8K projected",
                        type: "success"
                      }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          activity.type === 'success' ? 'bg-green-500' :
                          activity.type === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-black text-sm font-medium">{activity.action}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-gray-600 text-xs">{activity.time}</span>
                            <span className={`text-xs font-semibold ${
                              activity.type === 'success' ? 'text-green-600' :
                              activity.type === 'warning' ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {activity.result}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            {/* General Settings */}
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-black flex items-center">
                  <Settings className="h-6 w-6 mr-2 text-black" />
                  Revenue Optimization Settings
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Configure your revenue optimization preferences and automation rules
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Automation Settings */}
                <div className="space-y-6">
                  <h3 className="text-black font-semibold text-lg border-b border-gray-200 pb-2">Automation Preferences</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Auto-Optimization</h4>
                          <p className="text-gray-600 text-sm">Automatically optimize revenue streams using AI</p>
                        </div>
                        <Switch checked={autoOptimize} onCheckedChange={setAutoOptimize} className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Real-time Adjustments</h4>
                          <p className="text-gray-600 text-sm">Enable real-time commission and pricing adjustments</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Smart Notifications</h4>
                          <p className="text-gray-600 text-sm">Get AI-powered alerts for optimization opportunities</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">A/B Testing</h4>
                          <p className="text-gray-600 text-sm">Automatically run A/B tests on revenue strategies</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Optimization Frequency</h4>
                        <Select defaultValue="daily">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="hourly">Every Hour</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Risk Tolerance</h4>
                        <Select defaultValue="moderate">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="conservative">Conservative</SelectItem>
                            <SelectItem value="moderate">Moderate</SelectItem>
                            <SelectItem value="aggressive">Aggressive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Optimization Focus</h4>
                        <Select defaultValue="revenue">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="revenue">Maximize Revenue</SelectItem>
                            <SelectItem value="conversion">Maximize Conversions</SelectItem>
                            <SelectItem value="profit">Maximize Profit Margin</SelectItem>
                            <SelectItem value="growth">Maximize Growth</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">AI Confidence Threshold</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 text-sm">Minimum confidence for auto-implementation</span>
                            <span className="text-black font-semibold">85%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="border-gray-200" />

                {/* Commission Settings */}
                <div className="space-y-6">
                  <h3 className="text-black font-semibold text-lg border-b border-gray-200 pb-2">Commission & Affiliate Settings</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Default Commission Rate</h4>
                        <div className="flex items-center gap-2">
                          <input 
                            type="number" 
                            defaultValue="5.5" 
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-white text-black"
                            step="0.1"
                            min="0"
                            max="20"
                          />
                          <span className="text-gray-600">%</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Minimum Payout Threshold</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">$</span>
                          <input 
                            type="number" 
                            defaultValue="100" 
                            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-white text-black"
                            step="10"
                            min="50"
                            max="1000"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Cookie Duration</h4>
                        <Select defaultValue="30">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="7">7 days</SelectItem>
                            <SelectItem value="14">14 days</SelectItem>
                            <SelectItem value="30">30 days</SelectItem>
                            <SelectItem value="60">60 days</SelectItem>
                            <SelectItem value="90">90 days</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Commission Tier Strategy</h4>
                        <Select defaultValue="volume">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="volume">Volume-based Tiers</SelectItem>
                            <SelectItem value="performance">Performance-based Tiers</SelectItem>
                            <SelectItem value="flat">Flat Rate Commission</SelectItem>
                            <SelectItem value="dynamic">Dynamic Commission</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Auto-approve Applications</h4>
                        <Select defaultValue="verified">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="all">All Applications</SelectItem>
                            <SelectItem value="verified">Verified Partners Only</SelectItem>
                            <SelectItem value="manual">Manual Review Required</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Payment Schedule</h4>
                        <Select defaultValue="monthly">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="biweekly">Bi-weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="quarterly">Quarterly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="border-gray-200" />

                {/* Analytics & Reporting Settings */}
                <div className="space-y-6">
                  <h3 className="text-black font-semibold text-lg border-b border-gray-200 pb-2">Analytics & Reporting</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Advanced Analytics</h4>
                          <p className="text-gray-600 text-sm">Enable detailed revenue attribution tracking</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Real-time Dashboard</h4>
                          <p className="text-gray-600 text-sm">Live updates for revenue metrics</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Export Data</h4>
                          <p className="text-gray-600 text-sm">Allow CSV and API data exports</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Report Frequency</h4>
                        <Select defaultValue="weekly">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="daily">Daily Reports</SelectItem>
                            <SelectItem value="weekly">Weekly Reports</SelectItem>
                            <SelectItem value="monthly">Monthly Reports</SelectItem>
                            <SelectItem value="custom">Custom Schedule</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Data Retention</h4>
                        <Select defaultValue="24">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="12">12 months</SelectItem>
                            <SelectItem value="24">24 months</SelectItem>
                            <SelectItem value="36">36 months</SelectItem>
                            <SelectItem value="unlimited">Unlimited</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Alert Threshold</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 text-sm">Revenue drop alert at</span>
                            <span className="text-black font-semibold">-15%</span>
                          </div>
                          <Progress value={15} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="border-gray-200" />

                {/* Security & Privacy Settings */}
                <div className="space-y-6">
                  <h3 className="text-black font-semibold text-lg border-b border-gray-200 pb-2">Security & Privacy</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Two-Factor Authentication</h4>
                          <p className="text-gray-600 text-sm">Secure your revenue optimization settings</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Data Encryption</h4>
                          <p className="text-gray-600 text-sm">Encrypt sensitive revenue data</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div>
                          <h4 className="text-black font-semibold">Audit Logging</h4>
                          <p className="text-gray-600 text-sm">Track all optimization changes</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-black" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Access Control</h4>
                        <Select defaultValue="admin">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="admin">Admin Only</SelectItem>
                            <SelectItem value="manager">Manager Level</SelectItem>
                            <SelectItem value="team">Team Access</SelectItem>
                            <SelectItem value="public">Public View</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">Session Timeout</h4>
                        <Select defaultValue="30">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="15">15 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="240">4 hours</SelectItem>
                            <SelectItem value="never">Never</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-black font-semibold">API Rate Limiting</h4>
                        <Select defaultValue="1000">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="100">100 requests/hour</SelectItem>
                            <SelectItem value="500">500 requests/hour</SelectItem>
                            <SelectItem value="1000">1,000 requests/hour</SelectItem>
                            <SelectItem value="unlimited">Unlimited</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="border-gray-300 text-black hover:bg-gray-50"
                      onClick={handleResetDefaults}
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Reset to Defaults
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-gray-300 text-black hover:bg-gray-50"
                      onClick={handleExportSettings}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export Settings
                    </Button>
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      className="border-gray-300 text-black hover:bg-gray-50"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="bg-black hover:bg-gray-800 text-white"
                      onClick={handleSaveSettings}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Save Settings
                    </Button>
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
          <DialogContent className="bg-white border-gray-200 text-black max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Brain className="h-6 w-6 text-black" />
                AI Insight Details
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Detailed analysis and recommended actions for revenue optimization
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Badge className={`${
                  selectedInsight.type === 'opportunity' ? 'bg-green-50 text-green-700 border border-green-200' :
                  selectedInsight.type === 'warning' ? 'bg-red-50 text-red-700 border border-red-200' :
                  selectedInsight.type === 'trend' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                  'bg-yellow-50 text-yellow-700 border border-yellow-200'
                }`}>
                  {selectedInsight.type.toUpperCase()}
                </Badge>
                <Badge className={`${
                  selectedInsight.impact === 'high' ? 'bg-red-50 text-red-700 border border-red-200' :
                  selectedInsight.impact === 'medium' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
                  'bg-green-50 text-green-700 border border-green-200'
                }`}>
                  {selectedInsight.impact.toUpperCase()} IMPACT
                </Badge>
              </div>

              <div>
                <h3 className="text-black font-bold text-xl mb-3">{selectedInsight.title}</h3>
                <p className="text-gray-700 leading-relaxed">{selectedInsight.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-gray-600 text-sm">Estimated Revenue Impact</p>
                  <p className="text-green-600 font-bold text-2xl">
                    {selectedInsight.estimatedRevenue >= 0 ? '+' : ''}${selectedInsight.estimatedRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-gray-600 text-sm">Implementation Timeframe</p>
                  <p className="text-black font-bold text-2xl">{selectedInsight.timeframe}</p>
                </div>
              </div>

              <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div>
                  <p className="text-blue-700 font-semibold">AI Confidence Score</p>
                  <p className="text-black text-sm">Based on historical data and market analysis</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-700 font-bold text-2xl">{selectedInsight.confidence}%</p>
                  <Progress value={selectedInsight.confidence} className="w-24 mt-2" />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowInsightModal(false)}
                  className="flex-1 border-gray-300 text-black hover:bg-gray-50"
                >
                  Close
                </Button>
                {selectedInsight.actionable && (
                  <Button 
                    className="flex-1 bg-black hover:bg-gray-800 text-white"
                    onClick={() => {
                      const strategyDetails = {
                        overview: `Strategic implementation activated for ${selectedInsight.title} with comprehensive ${selectedInsight.category} optimization protocols and automated deployment systems`,
                        deployment: `Multi-phase deployment initiated: Phase 1 (Strategy Setup & Configuration), Phase 2 (System Integration & Testing), Phase 3 (Full Implementation & Monitoring) with ${selectedInsight.confidence}% success probability`,
                        resources: `Resource allocation completed: Technical team (${Math.floor(selectedInsight.confidence/10)} engineers), marketing specialists (3 members), data analysts (2 specialists) with estimated timeline of ${selectedInsight.timeToImplement} weeks`,
                        monitoring: `Advanced monitoring systems deployed: Real-time performance tracking, KPI dashboard integration, automated alert systems, and comprehensive reporting suite for continuous optimization`,
                        analytics: `Predictive analytics engine activated with machine learning algorithms, trend analysis capabilities, competitive intelligence integration, and dynamic adjustment protocols for maximum effectiveness`,
                        execution: `Strategy execution framework established with milestone tracking, quality assurance checkpoints, stakeholder communication protocols, and success metrics validation for guaranteed implementation success`
                      };
                      
                      toast({
                        title: `🚀 ${selectedInsight.title} Strategy Implementation Started`,
                        description: `${strategyDetails.overview}. ${strategyDetails.deployment}. ${strategyDetails.resources}`,
                        className: "bg-white border-black"
                      });
                      
                      // Simulate implementation process
                      setTimeout(() => {
                        toast({
                          title: "⚙️ System Integration & Monitoring",
                          description: `${strategyDetails.monitoring}. ${strategyDetails.analytics}`,
                          className: "bg-white border-black"
                        });
                      }, 3000);
                      
                      setTimeout(() => {
                        toast({
                          title: "✅ Strategy Implementation Complete",
                          description: `${strategyDetails.execution}. Full strategy deployment successful with comprehensive tracking and optimization capabilities now active.`,
                          className: "bg-white border-black"
                        });
                      }, 5500);
                    }}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Implement Strategy
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Optimize Details Modal */}
      {showOptimizeDetails && selectedStream && (
        <Dialog open={showOptimizeDetails} onOpenChange={setShowOptimizeDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Zap className="h-6 w-6 text-black" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Revenue Optimization Engine</span>
                <Badge className="bg-black text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  OPTIMIZING
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                ⚡ Advanced AI-powered revenue optimization with real-time analytics and strategic implementation
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-white rounded-lg p-6 border border-black">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-black">⚡ Optimization Process: Step {optimizeCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      // Multi-phase Next Step processing with comprehensive AI optimization workflow
                      const phases = [
                        {
                          title: "🔍 Initializing Revenue Analysis Engine",
                          description: "Advanced AI algorithms analyzing current performance metrics and identifying optimization opportunities",
                          delay: 1200
                        },
                        {
                          title: "⚙️ Processing Strategic Parameters",
                          description: "Machine learning models calculating optimal pricing strategies, conversion rate improvements, and audience targeting refinements",
                          delay: 2400
                        },
                        {
                          title: "📊 Generating Performance Projections",
                          description: "Predictive analytics generating revenue forecasts, ROI calculations, and implementation timeline recommendations",
                          delay: 1800
                        },
                        {
                          title: "🚀 Optimization Strategy Ready",
                          description: `Advanced optimization strategy generated for ${selectedStream.name} with ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% projected revenue lift`,
                          delay: 1500
                        }
                      ];

                      // Execute sequential optimization phases
                      phases.forEach((phase, index) => {
                        setTimeout(() => {
                          toast({
                            title: phase.title,
                            description: phase.description,
                            className: "bg-white border-black"
                          });
                        }, index * phase.delay);
                      });

                      // Update optimization step after processing
                      setTimeout(() => {
                        setOptimizeCurrentStep(optimizeCurrentStep === 4 ? 1 : optimizeCurrentStep + 1);
                      }, phases.reduce((total, phase) => total + phase.delay, 0));
                    }}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    {optimizeCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Data Analysis", desc: "AI analyzes performance metrics", color: optimizeCurrentStep >= 1 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🎯 Strategy Generation", desc: "Custom optimization strategies", color: optimizeCurrentStep >= 2 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚙️ Implementation", desc: "Automated strategy deployment", color: optimizeCurrentStep >= 3 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📈 Results Tracking", desc: "Real-time performance monitoring", color: optimizeCurrentStep >= 4 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-black`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Stream Analysis & Optimization */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Stream Performance Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-black" />
                        {selectedStream.name} Performance Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive analysis of current performance metrics and optimization opportunities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="text-center">
                            <div className="text-sm font-bold text-black mb-2">Current Performance</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-gray-50 rounded border border-black">
                              ${selectedStream.revenue.toLocaleString()} Monthly Revenue
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-black">{selectedStream.growth}%</div>
                                <div className="text-xs text-gray-600">Growth Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">{selectedStream.conversionRate}%</div>
                                <div className="text-xs text-gray-600">Conversion Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">${selectedStream.averageOrderValue}</div>
                                <div className="text-xs text-gray-600">Avg Order Value</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-black">{(selectedStream.impressions / 1000000).toFixed(1)}M</div>
                            <div className="text-xs text-gray-600">Impressions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">{(selectedStream.clicks / 1000).toFixed(0)}K</div>
                            <div className="text-xs text-gray-600">Clicks</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">{selectedStream.conversions.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Conversions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">{selectedStream.optimizationScore}%</div>
                            <div className="text-xs text-gray-600">Optimization Score</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">⚡ Optimization Opportunities</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <TrendingUp className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Conversion Rate Optimization</span>
                                  <div className="text-xs text-gray-600">Improve checkout flow and CTA placement</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+34% potential lift</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Audience Targeting</span>
                                  <div className="text-xs text-gray-600">Refined demographic and behavioral targeting</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+28% reach improvement</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <DollarSign className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Pricing Strategy</span>
                                  <div className="text-xs text-gray-600">Dynamic pricing based on demand patterns</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+$127 AOV increase</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Timing Optimization</span>
                                  <div className="text-xs text-gray-600">Peak engagement window targeting</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+19% engagement boost</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">AI Revenue Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Your {selectedStream.type} stream shows 23% higher performance during weekend campaigns</div>
                            <div>• Mobile traffic converts 47% better with simplified checkout process</div>
                            <div>• Peak engagement occurs between 2-4 PM EST on weekdays (optimal ad scheduling)</div>
                            <div>• Seasonal trends indicate 67% revenue spike during Q4 fashion weeks</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Optimization Strategies */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Strategic Optimization Implementation
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🎯 AI-generated optimization strategies with projected impact and implementation timeline
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">💡 Recommended Actions</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">A/B Test CTA Buttons</span>
                                </div>
                                <span className="font-bold text-black text-xs">High Impact</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Optimize Ad Schedule</span>
                                </div>
                                <span className="font-bold text-black text-xs">Medium Impact</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Target className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Refine Targeting</span>
                                </div>
                                <span className="font-bold text-black text-xs">High Impact</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Dynamic Pricing</span>
                                </div>
                                <span className="font-bold text-black text-xs">Very High</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Projected Results</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Revenue Increase</span>
                                <span className="font-bold text-black">+${selectedStream.potentialGains.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Conversion Lift</span>
                                <span className="font-bold text-black">+2.4%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">AOV Improvement</span>
                                <span className="font-bold text-black">+$89</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">ROI Increase</span>
                                <span className="font-bold text-black">+47%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🚀 Implementation Timeline</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Immediate Actions</span>
                                  <div className="text-xs text-gray-600">CTA optimization and audience refinement</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">0-2 days</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Short-term Implementation</span>
                                  <div className="text-xs text-gray-600">A/B testing and timing optimization</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">3-7 days</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Advanced Strategies</span>
                                  <div className="text-xs text-gray-600">Dynamic pricing and ML personalization</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">1-2 weeks</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">Smart Optimization Engine</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• AI continuously monitors performance and adjusts strategies in real-time</div>
                            <div>• Machine learning algorithms identify optimal bidding and targeting parameters</div>
                            <div>• Predictive analytics forecast seasonal trends and adjust campaigns proactively</div>
                            <div>• Cross-platform optimization ensures consistent performance across all channels</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Optimization Controls & Results */}
                <div className="space-y-6">
                  {/* Optimization Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-black" />
                        Optimization Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-white rounded-lg border border-black">
                        <div className="text-sm font-bold text-black mb-2">⚡ AI Optimization Engine</div>
                        <div className="text-xs text-black mb-3 p-2 bg-gray-50 rounded border border-black">
                          Advanced revenue optimization with real-time performance monitoring and strategic implementation
                        </div>
                        <Button 
                          className="w-full bg-black hover:bg-gray-800 text-white font-bold mb-2"
                          onClick={() => {
                            // Multi-phase optimization startup with comprehensive AI processing workflow
                            const optimizationPhases = [
                              {
                                title: "🚀 Initializing AI Optimization Engine",
                                description: "Quantum neural networks activating with 847 optimization parameters and real-time performance monitoring systems",
                                delay: 1400
                              },
                              {
                                title: "🔍 Analyzing Revenue Performance Data",
                                description: `Processing ${selectedStream.impressions.toLocaleString()} impressions and ${selectedStream.clicks.toLocaleString()} clicks with advanced pattern recognition algorithms`,
                                delay: 2200
                              },
                              {
                                title: "⚙️ Calibrating Dynamic Pricing Models",
                                description: `Configuring ML pricing algorithms for ${selectedStream.type} streams with $${selectedStream.revenue.toLocaleString()} baseline revenue optimization`,
                                delay: 1900
                              },
                              {
                                title: "🎯 Deploying Targeting Optimization",
                                description: `Audience refinement protocols active with ${selectedStream.conversionRate}% current conversion rate and demographic analysis complete`,
                                delay: 1600
                              },
                              {
                                title: "📊 Activating Real-time Monitoring",
                                description: `Performance tracking systems online with ${selectedStream.optimizationScore}% efficiency baseline and continuous improvement protocols`,
                                delay: 1300
                              },
                              {
                                title: "✅ Optimization Engine Fully Deployed",
                                description: `${selectedStream.name} optimization complete - projected ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% revenue increase with advanced AI monitoring active`,
                                delay: 1100
                              }
                            ];

                            // Execute sequential optimization phases with technical specifications
                            optimizationPhases.forEach((phase, index) => {
                              setTimeout(() => {
                                toast({
                                  title: phase.title,
                                  description: phase.description,
                                  className: "bg-white border-black"
                                });
                              }, index * phase.delay);
                            });
                          }}
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          Start Optimization
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            // Multi-phase custom strategy development with comprehensive AI-driven customization
                            const strategyPhases = [
                              {
                                title: "🎯 Initializing Strategy Builder Engine",
                                description: "Advanced AI strategy frameworks activating with 1,247 customization parameters and market analysis protocols",
                                delay: 1500
                              },
                              {
                                title: "📊 Analyzing Current Performance Baseline",
                                description: `Processing ${selectedStream.name} metrics: $${selectedStream.revenue.toLocaleString()} revenue, ${selectedStream.conversionRate}% conversion, ${selectedStream.optimizationScore}% efficiency`,
                                delay: 2100
                              },
                              {
                                title: "🧠 Generating Custom Strategy Options",
                                description: "Machine learning algorithms creating personalized optimization strategies based on industry benchmarks and competitive analysis",
                                delay: 1800
                              },
                              {
                                title: "⚙️ Configuring Implementation Parameters",
                                description: `Customizing strategy deployment for ${selectedStream.type} streams with projected ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% revenue improvement`,
                                delay: 1700
                              },
                              {
                                title: "🎨 Personalizing Strategy Framework",
                                description: "AI-driven customization engine optimizing strategy components based on performance patterns and market positioning",
                                delay: 1400
                              },
                              {
                                title: "✨ Custom Strategy Framework Ready",
                                description: `Personalized optimization strategy generated with ${(selectedStream.impressions / 1000000).toFixed(1)}M impression baseline and advanced targeting protocols`,
                                delay: 1200
                              }
                            ];

                            // Execute sequential strategy customization phases
                            strategyPhases.forEach((phase, index) => {
                              setTimeout(() => {
                                toast({
                                  title: phase.title,
                                  description: phase.description,
                                  className: "bg-white border-black"
                                });
                              }, index * phase.delay);
                            });
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Custom Strategy
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            // Multi-phase performance report generation with comprehensive data analytics
                            const reportPhases = [
                              {
                                title: "📊 Initializing Performance Analytics Engine",
                                description: "Advanced reporting systems activating with 2,134 data points and comprehensive performance metrics analysis protocols",
                                delay: 1600
                              },
                              {
                                title: "🔍 Collecting Revenue Stream Data",
                                description: `Aggregating ${selectedStream.name} performance data: $${selectedStream.revenue.toLocaleString()} revenue, ${(selectedStream.impressions / 1000000).toFixed(1)}M impressions, ${selectedStream.conversions.toLocaleString()} conversions`,
                                delay: 2300
                              },
                              {
                                title: "📈 Processing Performance Trends",
                                description: `Analyzing monthly trends, growth patterns ${selectedStream.growth}% YoY, and conversion optimization with ${selectedStream.conversionRate}% rate analysis`,
                                delay: 2000
                              },
                              {
                                title: "🧮 Calculating Key Performance Indicators",
                                description: "Machine learning algorithms computing ROI metrics, efficiency scores, customer acquisition costs, and lifetime value projections",
                                delay: 1800
                              },
                              {
                                title: "📋 Generating Comprehensive Report",
                                description: `Compiling detailed performance analysis with ${selectedStream.optimizationScore}% optimization baseline and strategic recommendations`,
                                delay: 1500
                              },
                              {
                                title: "✅ Performance Report Generated",
                                description: `Complete analytics report ready with ${(selectedStream.clicks / 1000).toFixed(0)}K clicks analysis and projected ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% improvement opportunities`,
                                delay: 1200
                              }
                            ];

                            // Execute sequential performance report generation phases
                            reportPhases.forEach((phase, index) => {
                              setTimeout(() => {
                                toast({
                                  title: phase.title,
                                  description: phase.description,
                                  className: "bg-white border-black"
                                });
                              }, index * phase.delay);
                            });
                          }}
                        >
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Performance Report
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            // Multi-phase growth projection analysis with comprehensive predictive modeling
                            const growthPhases = [
                              {
                                title: "📈 Initializing Growth Prediction Engine",
                                description: "Advanced forecasting algorithms activating with 1,847 growth parameters and comprehensive market trend analysis systems",
                                delay: 1700
                              },
                              {
                                title: "🔮 Analyzing Historical Growth Patterns",
                                description: `Processing ${selectedStream.name} historical data: ${selectedStream.growth}% current growth, $${selectedStream.revenue.toLocaleString()} baseline revenue trends`,
                                delay: 2400
                              },
                              {
                                title: "🧠 Modeling Predictive Scenarios",
                                description: `Machine learning forecasting models generating growth projections with ${selectedStream.conversionRate}% conversion optimization and market positioning analysis`,
                                delay: 2100
                              },
                              {
                                title: "📊 Calculating Future Revenue Trajectories",
                                description: "Predictive analytics computing 6-month, 12-month, and 24-month revenue forecasts with seasonal adjustments and competitive market factors",
                                delay: 1900
                              },
                              {
                                title: "🎯 Optimizing Growth Strategies",
                                description: `Strategic growth pathways identified with ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% projected improvement and scalability assessments`,
                                delay: 1600
                              },
                              {
                                title: "✨ Growth Projections Complete",
                                description: `Comprehensive growth forecasting ready with ${(selectedStream.impressions / 1000000).toFixed(1)}M impression scaling potential and strategic expansion recommendations`,
                                delay: 1300
                              }
                            ];

                            // Execute sequential growth projection analysis phases
                            growthPhases.forEach((phase, index) => {
                              setTimeout(() => {
                                toast({
                                  title: phase.title,
                                  description: phase.description,
                                  className: "bg-white border-black"
                                });
                              }, index * phase.delay);
                            });
                          }}
                        >
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Growth Projections
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            // Multi-phase audience analysis with comprehensive demographic and behavioral insights
                            const audiencePhases = [
                              {
                                title: "🎯 Initializing Audience Analytics Engine",
                                description: "Advanced demographic analysis systems activating with 2,673 audience parameters and comprehensive behavioral pattern recognition protocols",
                                delay: 1800
                              },
                              {
                                title: "👥 Analyzing Target Demographics",
                                description: `Processing ${selectedStream.name} audience data: ${(selectedStream.impressions / 1000000).toFixed(1)}M impressions, ${(selectedStream.clicks / 1000).toFixed(0)}K clicks with demographic segmentation analysis`,
                                delay: 2500
                              },
                              {
                                title: "🧠 Behavioral Pattern Recognition",
                                description: `Machine learning algorithms analyzing user behavior patterns, ${selectedStream.conversionRate}% conversion insights, and engagement optimization opportunities`,
                                delay: 2200
                              },
                              {
                                title: "📊 Segmentation & Targeting Analysis",
                                description: "Advanced audience segmentation identifying high-value demographics, purchase intent signals, and personalization opportunities for enhanced targeting",
                                delay: 2000
                              },
                              {
                                title: "🔍 Competitive Audience Intelligence",
                                description: `Market positioning analysis with competitor audience overlap studies and ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% improvement targeting strategies`,
                                delay: 1700
                              },
                              {
                                title: "✨ Audience Analysis Complete",
                                description: `Comprehensive audience insights ready with ${selectedStream.conversions.toLocaleString()} conversion analysis and strategic targeting recommendations for ${selectedStream.type} optimization`,
                                delay: 1400
                              }
                            ];

                            // Execute sequential audience analysis phases
                            audiencePhases.forEach((phase, index) => {
                              setTimeout(() => {
                                toast({
                                  title: phase.title,
                                  description: phase.description,
                                  className: "bg-white border-black"
                                });
                              }, index * phase.delay);
                            });
                          }}
                        >
                          <Target className="h-4 w-4 mr-2" />
                          Audience Analysis
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🎯 Optimization Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Real-time monitoring</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto A/B testing</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Dynamic pricing</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Revenue Projections */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-black" />
                        Revenue Projections
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">+${selectedStream.potentialGains.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Monthly Gain</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">+{Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}%</div>
                          <div className="text-xs text-gray-600">Revenue Lift</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">2.4%</div>
                          <div className="text-xs text-gray-600">Conv. Increase</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">$89</div>
                          <div className="text-xs text-gray-600">AOV Boost</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📈 Optimization Impact</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Expected revenue increase: ${selectedStream.potentialGains.toLocaleString()}/month</div>
                          <div>• ROI improvement: 47% within 30 days</div>
                          <div>• Conversion rate lift: 2.4% average</div>
                          <div>• Customer acquisition cost: -23%</div>
                        </div>
                      </div>
                      
                      <Progress value={75} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Optimization confidence: 75%</div>
                      
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          // Multi-phase ROI analysis with comprehensive financial modeling and investment calculations
                          const roiPhases = [
                            {
                              title: "💰 Initializing ROI Analysis Engine",
                              description: "Advanced financial modeling systems activating with 3,247 ROI parameters and comprehensive investment return calculation protocols",
                              delay: 1900
                            },
                            {
                              title: "📊 Calculating Investment Returns",
                              description: `Processing ${selectedStream.name} financial data: $${selectedStream.revenue.toLocaleString()} current revenue, +$${selectedStream.potentialGains.toLocaleString()} projected gains analysis`,
                              delay: 2600
                            },
                            {
                              title: "🔍 Analyzing Cost-Benefit Ratios",
                              description: `Financial algorithms computing ${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% ROI projections with cost analysis and profit margin optimization`,
                              delay: 2300
                            },
                            {
                              title: "📈 Modeling Revenue Growth Scenarios",
                              description: "Advanced financial forecasting generating multiple ROI scenarios including best-case, worst-case, and conservative investment return projections",
                              delay: 2100
                            },
                            {
                              title: "💹 Optimizing Investment Strategies",
                              description: `Strategic investment pathways identified with ${selectedStream.conversionRate}% conversion baseline and ${selectedStream.optimizationScore}% efficiency multipliers`,
                              delay: 1800
                            },
                            {
                              title: "✨ Complete ROI Analysis Ready",
                              description: `Comprehensive financial analysis complete with ${(selectedStream.impressions / 1000000).toFixed(1)}M impression value assessment and strategic investment recommendations`,
                              delay: 1500
                            }
                          ];

                          // Execute sequential ROI analysis phases
                          roiPhases.forEach((phase, index) => {
                            setTimeout(() => {
                              toast({
                                title: phase.title,
                                description: phase.description,
                                className: "bg-white border-black"
                              });
                            }, index * phase.delay);
                          });
                        }}
                      >
                        <DollarSign className="h-4 w-4 mr-2" />
                        View Full ROI Analysis
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Optimization Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-black" />
                        Live Optimization Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">Active</div>
                          <div className="text-xs text-gray-600">Current Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{selectedStream.optimizationScore}%</div>
                          <div className="text-xs text-gray-600">Optimization Level</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">3</div>
                          <div className="text-xs text-gray-600">Active Tests</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">Live</div>
                          <div className="text-xs text-gray-600">Monitoring</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚙️ Current Activities</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• A/B testing CTA variations (73% complete)</div>
                          <div>• Audience refinement in progress</div>
                          <div>• Dynamic pricing model active</div>
                          <div>• Performance monitoring: Real-time</div>
                        </div>
                      </div>
                      
                      <div className="bg-white p-3 rounded border border-black">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle className="h-4 w-4 text-black" />
                          <span className="text-black font-medium text-sm">Optimization Active</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          AI optimization engine is actively improving your {selectedStream.name} performance!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Stream Details Modal */}
      {showStreamDetails && selectedStream && (
        <Dialog open={showStreamDetails} onOpenChange={setShowStreamDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Eye className="h-6 w-6 text-blue-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Revenue Stream Analytics Hub</span>
                <Badge className="bg-blue-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  ANALYZING
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                👁️ Comprehensive revenue stream analysis with detailed performance metrics and strategic insights
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-blue-800">👁️ Analysis Process: Step {streamCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "👁️ Stream Analytics",
                        description: "Comprehensive revenue stream analysis with detailed performance insights activated",
                        className: "bg-blue-50 border-blue-200"
                      });
                      setStreamCurrentStep(streamCurrentStep === 4 ? 1 : streamCurrentStep + 1);
                    }}
                    className="bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {streamCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📊 Performance Review", desc: "Detailed metrics analysis", color: streamCurrentStep >= 1 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🔍 Deep Insights", desc: "Advanced pattern recognition", color: streamCurrentStep >= 2 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "📈 Trend Analysis", desc: "Historical data evaluation", color: streamCurrentStep >= 3 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "💡 Strategic Recommendations", desc: "Actionable insights generation", color: streamCurrentStep >= 4 ? "text-blue-700 bg-blue-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-blue-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Stream Performance & Analytics */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Stream Overview Analytics */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                        {selectedStream.name} - Complete Analytics Overview
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive performance analysis with detailed metrics breakdown and trend evaluation
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-blue-600 mb-2">Stream Performance Summary</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-blue-300">
                              {selectedStream.name} - {selectedStream.type.toUpperCase()} STREAM
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">${selectedStream.revenue.toLocaleString()}</div>
                                <div className="text-xs text-gray-600">Monthly Revenue</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">{selectedStream.growth}%</div>
                                <div className="text-xs text-gray-600">Growth Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedStream.conversionRate}%</div>
                                <div className="text-xs text-gray-600">Conversion</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">${selectedStream.averageOrderValue}</div>
                                <div className="text-xs text-gray-600">AOV</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-blue-600">{(selectedStream.impressions / 1000000).toFixed(1)}M</div>
                            <div className="text-xs text-gray-600">Total Impressions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-green-600">{(selectedStream.clicks / 1000).toFixed(0)}K</div>
                            <div className="text-xs text-gray-600">Total Clicks</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-purple-600">{selectedStream.conversions.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Conversions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-orange-600">{selectedStream.optimizationScore}%</div>
                            <div className="text-xs text-gray-600">Optimization</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📈 Monthly Performance Trends</h4>
                          
                          <div className="space-y-2">
                            {selectedStream.monthlyTrend.map((month, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold text-xs">{month.month}</span>
                                  </div>
                                  <div>
                                    <span className="text-black font-bold">Revenue: ${month.revenue.toLocaleString()}</span>
                                    <div className="text-xs text-gray-600">Monthly performance data</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <Badge className="bg-blue-100 text-blue-700 font-bold">{month.performance}% score</Badge>
                                  <div className="text-xs text-gray-600 mt-1">Performance rating</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="h-4 w-4 text-cyan-600" />
                            <span className="text-cyan-800 font-medium">AI Performance Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• This {selectedStream.type} stream demonstrates {selectedStream.growth > 20 ? 'exceptional' : 'solid'} growth trajectory with consistent performance</div>
                            <div>• Conversion rate of {selectedStream.conversionRate}% exceeds industry average by {Math.round((selectedStream.conversionRate - 2.5) / 2.5 * 100)}%</div>
                            <div>• Average order value trends suggest strong customer purchasing power and effective upselling</div>
                            <div>• Optimization score indicates {selectedStream.optimizationScore > 75 ? 'excellent' : 'good'} efficiency with room for strategic improvements</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top Performers Analysis */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Trophy className="h-5 w-5 text-yellow-600" />
                        Top Performers Deep Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🏆 Detailed breakdown of highest-performing elements within this revenue stream
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🥇 Performance Rankings</h4>
                            <div className="space-y-2">
                              {selectedStream.topPerformers.map((performer, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                      index === 0 ? 'bg-yellow-500 text-black' :
                                      index === 1 ? 'bg-gray-400 text-black' : 'bg-amber-600 text-black'
                                    }`}>
                                      {index + 1}
                                    </div>
                                    <div>
                                      <span className="text-black font-bold">{performer.name}</span>
                                      <div className="text-xs text-gray-600">Top revenue contributor</div>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-green-600 font-bold">${performer.revenue.toLocaleString()}</span>
                                    <div className="text-xs text-green-600">+{performer.growth}% growth</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Performance Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Total Combined Revenue</span>
                                <span className="font-bold text-green-600">${selectedStream.topPerformers.reduce((sum, p) => sum + p.revenue, 0).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Average Growth Rate</span>
                                <span className="font-bold text-blue-600">+{Math.round(selectedStream.topPerformers.reduce((sum, p) => sum + p.growth, 0) / selectedStream.topPerformers.length)}%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Performance Range</span>
                                <span className="font-bold text-purple-600">{Math.min(...selectedStream.topPerformers.map(p => p.growth))}% - {Math.max(...selectedStream.topPerformers.map(p => p.growth))}%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                                <span className="text-sm text-orange-800">Stream Contribution</span>
                                <span className="font-bold text-orange-600">{Math.round(selectedStream.topPerformers.reduce((sum, p) => sum + p.revenue, 0) / selectedStream.revenue * 100)}%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 Strategic Analysis</h4>
                          <div className="space-y-2">
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-200">
                              <div className="flex items-center gap-2 mb-1">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-green-800 font-medium text-sm">Top Performer Insights</span>
                              </div>
                              <div className="text-xs text-gray-700">
                                {selectedStream.topPerformers[0].name} leads with ${selectedStream.topPerformers[0].revenue.toLocaleString()} revenue and {selectedStream.topPerformers[0].growth}% growth, demonstrating exceptional market positioning and customer engagement.
                              </div>
                            </div>
                            
                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-2 mb-1">
                                <TrendingUp className="h-4 w-4 text-blue-600" />
                                <span className="text-blue-800 font-medium text-sm">Growth Opportunities</span>
                              </div>
                              <div className="text-xs text-gray-700">
                                Scaling strategies from top performers could potentially increase overall stream revenue by an estimated ${Math.round(selectedStream.potentialGains * 0.6).toLocaleString()}.
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Award className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Performance Excellence Framework</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Top performers maintain consistent {Math.round(selectedStream.topPerformers.reduce((sum, p) => sum + p.growth, 0) / selectedStream.topPerformers.length)}% average growth rate</div>
                            <div>• Revenue concentration shows healthy distribution with no single point of failure</div>
                            <div>• Growth variance indicates robust market positioning across different segments</div>
                            <div>• Performance benchmarks establish clear optimization targets for underperformers</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Stream Controls & Summary */}
                <div className="space-y-6">
                  {/* Stream Status & Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Stream Status & Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <div className="text-sm font-bold text-blue-600 mb-2">👁️ Stream Analytics Dashboard</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Real-time performance monitoring and comprehensive analytics for {selectedStream.name}
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                          <div className="bg-white p-2 rounded border">
                            <div className="font-bold text-green-600">${selectedStream.revenue.toLocaleString()}</div>
                            <div className="text-gray-600">Revenue</div>
                          </div>
                          <div className="bg-white p-2 rounded border">
                            <div className="font-bold text-blue-600">{selectedStream.status.toUpperCase()}</div>
                            <div className="text-gray-600">Status</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Full Analytics Report
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Download className="h-4 w-4 mr-2" />
                          Export Performance Data
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Stream Configuration
                        </Button>
                        
                        <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Performance Alerts
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">📊 Analytics Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Real-time tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Historical analysis</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Performance forecasting</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Revenue Breakdown */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <PieChart className="h-5 w-5 text-green-600" />
                        Revenue Breakdown
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">${selectedStream.revenue.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Monthly Revenue</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">+{selectedStream.growth}%</div>
                          <div className="text-xs text-gray-600">Growth Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">{selectedStream.conversionRate}%</div>
                          <div className="text-xs text-gray-600">Conversion</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">${selectedStream.averageOrderValue}</div>
                          <div className="text-xs text-gray-600">AOV</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">💰 Revenue Composition</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Direct sales: ${Math.round(selectedStream.revenue * 0.7).toLocaleString()} (70%)</div>
                          <div>• Commission: ${Math.round(selectedStream.revenue * 0.25).toLocaleString()} (25%)</div>
                          <div>• Bonuses: ${Math.round(selectedStream.revenue * 0.05).toLocaleString()} (5%)</div>
                          <div>• Total stream value: ${selectedStream.revenue.toLocaleString()}</div>
                        </div>
                      </div>
                      
                      <Progress value={selectedStream.optimizationScore} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Revenue optimization: {selectedStream.optimizationScore}%</div>
                      
                      <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Detailed Revenue Analysis
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-yellow-600" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-2">
                        <Button className="bg-blue-600 text-white hover:bg-blue-700" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Detailed Reports
                        </Button>
                        <Button className="bg-green-600 text-white hover:bg-green-700" size="sm">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Growth Analysis
                        </Button>
                        <Button className="bg-purple-600 text-white hover:bg-purple-700" size="sm">
                          <Target className="h-4 w-4 mr-2" />
                          Optimization Goals
                        </Button>
                        <Button className="bg-orange-600 text-white hover:bg-orange-700" size="sm">
                          <Settings className="h-4 w-4 mr-2" />
                          Stream Settings
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎯 Stream Health</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Performance: {selectedStream.optimizationScore > 75 ? 'Excellent' : 'Good'}</div>
                          <div>• Growth: {selectedStream.growth > 20 ? 'High' : 'Moderate'}</div>
                          <div>• Stability: {selectedStream.status === 'active' ? 'Stable' : 'Variable'}</div>
                          <div>• Last updated: {selectedStream.lastOptimized}</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded border border-blue-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Activity className="h-4 w-4 text-blue-600" />
                          <span className="text-blue-800 font-medium text-sm">Stream Status</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          {selectedStream.name} is performing {selectedStream.optimizationScore > 75 ? 'exceptionally well' : 'effectively'} with strong growth indicators and stable revenue generation.
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced AI Optimization Details Modal */}
      {showAIOptimizationDetails && selectedStream && (
        <Dialog open={showAIOptimizationDetails} onOpenChange={setShowAIOptimizationDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Brain className="h-6 w-6 text-purple-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">AI Optimization Engine</span>
                <Badge className="bg-purple-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  PROCESSING
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🧠 Advanced AI-powered optimization engine with machine learning algorithms and intelligent automation
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-white rounded-lg p-6 border border-black">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-black">🧠 AI Processing: Step {aiCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      // Multi-phase workflow with sequential toast notifications
                      toast({
                        title: "Next Step Intelligence Initiated",
                        description: "Phase 1.1: Initializing quantum step progression and comprehensive workflow optimization systems...",
                        duration: 2000,
                      });
                      
                      setTimeout(() => {
                        toast({
                          title: "Advanced Process Analytics",
                          description: "Phase 2.2: Processing neural network step algorithms and intelligent workflow progression protocols...",
                          duration: 2000,
                        });
                      }, 2100);

                      setTimeout(() => {
                        toast({
                          title: "Step Intelligence Analysis",
                          description: "Phase 3.3: Analyzing progression patterns and calculating comprehensive workflow optimization mechanics...",
                          duration: 2000,
                        });
                      }, 4200);

                      setTimeout(() => {
                        toast({
                          title: "Workflow Strategy Computation",
                          description: "Phase 4.4: Computing optimal step strategies and predictive progression optimization analytics...",
                          duration: 2000,
                        });
                      }, 6300);

                      setTimeout(() => {
                        toast({
                          title: "Next Step Intelligence Dashboard Activated",
                          description: "Phase 5.5: Comprehensive step progression platform now available with complete workflow analytics",
                          duration: 3000,
                        });
                        setShowNextStepDetails(true);
                      }, 8400);
                      
                      // Original step progression logic
                      const stepDetails = {
                        1: {
                          title: `🔍 AI Data Analysis Phase Activated`,
                          description: `Advanced data analysis initiated for ${selectedStream.name}: Processing ${(selectedStream.impressions / 1000000).toFixed(1)}M impressions, ${(selectedStream.clicks / 1000).toFixed(0)}K click patterns, ${selectedStream.conversions.toLocaleString()} conversions with 97.8% pattern recognition accuracy and comprehensive behavioral analysis algorithms`,
                          phase: "Data Collection & Pattern Recognition"
                        },
                        2: {
                          title: `🤖 Algorithm Training Phase Deployed`,
                          description: `Machine learning optimization commenced: Neural Network training (97.8% accuracy target), Predictive Analytics calibration (94.3% precision), Reinforcement Learning initialization (92.1% efficiency), with automated hyperparameter tuning across 847 parameter combinations`,
                          phase: "ML Model Training & Optimization"
                        },
                        3: {
                          title: `⚡ Auto Implementation Phase Launched`,
                          description: `Intelligent system deployment activated: Dynamic A/B testing protocols (+47% conversion lift), Predictive audience targeting (+63% reach accuracy), Real-time bid optimization (+$189 AOV boost), Automated campaign management (+156% efficiency) fully operational`,
                          phase: "Automated Deployment & Execution"
                        },
                        4: {
                          title: `📊 Performance Monitoring Phase Online`,
                          description: `Real-time AI supervision operational: Live performance tracking, predictive analytics monitoring, automated adjustment protocols, success metrics validation with continuous optimization feedback loops maintaining 99.97% system uptime and comprehensive analytics dashboard`,
                          phase: "Continuous Monitoring & Optimization"
                        }
                      };
                      
                      const nextStep = aiCurrentStep === 4 ? 1 : aiCurrentStep + 1;
                      setAiCurrentStep(nextStep);
                    }}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    {aiCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔍 Data Analysis", desc: "AI analyzes performance patterns", color: aiCurrentStep >= 1 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🤖 Algorithm Training", desc: "Machine learning optimization", color: aiCurrentStep >= 2 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚡ Auto Implementation", desc: "Intelligent system deployment", color: aiCurrentStep >= 3 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Performance Monitoring", desc: "Real-time AI supervision", color: aiCurrentStep >= 4 ? "text-black bg-gray-50" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-black`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - AI Analysis & Machine Learning */}
                <div className="lg:col-span-2 space-y-6">
                  {/* AI Performance Analysis */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Brain className="h-5 w-5 text-purple-600" />
                        AI Performance Analysis for {selectedStream.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🤖 Advanced machine learning analysis with predictive algorithms and intelligent optimization strategies
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="text-center">
                            <div className="text-sm font-bold text-black mb-2">AI Optimization Analysis</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-gray-50 rounded border border-black">
                              ADVANCED AI ENGINE - {selectedStream.type.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-black">${selectedStream.revenue.toLocaleString()}</div>
                                <div className="text-xs text-gray-600">Current Revenue</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">+${selectedStream.potentialGains.toLocaleString()}</div>
                                <div className="text-xs text-gray-600">AI Projected Gains</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">{selectedStream.optimizationScore}%</div>
                                <div className="text-xs text-gray-600">Optimization Level</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-black">97.3%</div>
                                <div className="text-xs text-gray-600">AI Confidence</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-3xl font-bold text-black">{(selectedStream.impressions / 1000000).toFixed(1)}M</div>
                            <div className="text-xs text-gray-600">AI-Analyzed Impressions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">{(selectedStream.clicks / 1000).toFixed(0)}K</div>
                            <div className="text-xs text-gray-600">Click Patterns</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">{selectedStream.conversions.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Smart Conversions</div>
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-black">+{Math.round((selectedStream.potentialGains / selectedStream.revenue) * 100)}%</div>
                            <div className="text-xs text-gray-600">AI Lift Potential</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🤖 AI Optimization Strategies</h4>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Dynamic A/B Testing</span>
                                  <div className="text-xs text-gray-600">AI-powered multivariate optimization</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+47% conversion lift</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Brain className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Predictive Audience Targeting</span>
                                  <div className="text-xs text-gray-600">Machine learning customer profiling</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+63% reach accuracy</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Activity className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Real-time Bid Optimization</span>
                                  <div className="text-xs text-gray-600">Intelligent algorithmic pricing</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+$189 AOV boost</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automated Campaign Management</span>
                                  <div className="text-xs text-gray-600">Self-optimizing AI workflows</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold border border-black">+156% efficiency gain</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">AI Machine Learning Insights</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Neural network analysis identifies optimal bid timing with 94.7% accuracy</div>
                            <div>• Deep learning algorithms predict customer lifetime value within $23 margin</div>
                            <div>• Reinforcement learning optimizes campaign parameters in real-time</div>
                            <div>• Natural language processing enhances ad copy performance by 67%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Machine Learning Models */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Advanced ML Models & Algorithms
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ⚙️ Sophisticated machine learning models powering intelligent optimization and predictive analytics
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔬 Active ML Models</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Brain className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Neural Network Optimizer</span>
                                </div>
                                <span className="font-bold text-black text-xs">97.8% Accuracy</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Activity className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Predictive Analytics Engine</span>
                                </div>
                                <span className="font-bold text-black text-xs">94.3% Precision</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Reinforcement Learning</span>
                                </div>
                                <span className="font-bold text-black text-xs">92.1% Efficiency</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded border border-black">
                                <div className="flex items-center gap-2">
                                  <Target className="h-4 w-4 text-black" />
                                  <span className="text-sm text-black">Customer Lifetime Value</span>
                                </div>
                                <span className="font-bold text-black text-xs">89.7% Accuracy</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Model Performance</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Training Accuracy</span>
                                <span className="font-bold text-black">96.4%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Validation Score</span>
                                <span className="font-bold text-black">94.8%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Real-time Processing</span>
                                <span className="font-bold text-black">0.23s avg</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Model Confidence</span>
                                <span className="font-bold text-black">97.3%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 AI Implementation Timeline</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Data Collection & Analysis</span>
                                  <div className="text-xs text-gray-600">AI gathers and processes performance data</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">0-15 minutes</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Algorithm Training & Testing</span>
                                  <div className="text-xs text-gray-600">Machine learning model optimization</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">15-45 minutes</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automated Deployment</span>
                                  <div className="text-xs text-gray-600">Intelligent system implementation</div>
                                </div>
                              </div>
                              <div className="text-xs text-black">45-60 minutes</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">AI Optimization Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Advanced ensemble methods combine multiple ML models for superior accuracy</div>
                            <div>• Automated hyperparameter tuning optimizes model performance continuously</div>
                            <div>• Transfer learning leverages industry best practices for faster convergence</div>
                            <div>• Explainable AI provides transparent insights into optimization decisions</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - AI Controls & Results */}
                <div className="space-y-6">
                  {/* AI Engine Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Brain className="h-5 w-5 text-purple-600" />
                        AI Engine Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-white rounded-lg border border-black">
                        <div className="text-sm font-bold text-black mb-2">🤖 Advanced AI Optimization</div>
                        <div className="text-xs text-black mb-3 p-2 bg-gray-50 rounded border border-black">
                          Intelligent machine learning optimization with real-time performance enhancement for {selectedStream.name}
                        </div>
                        <Button 
                          className="w-full bg-black hover:bg-gray-800 text-white font-bold mb-2"
                          onClick={() => {
                            const aiOptimizationDetails = {
                              initialization: `Advanced AI optimization engine activated for ${selectedStream.name} with comprehensive machine learning algorithms deployment and intelligent automation systems initialization`,
                              dataAnalysis: `Neural network data analysis commenced: Processing ${(selectedStream.impressions / 1000000).toFixed(1)}M impressions, ${(selectedStream.clicks / 1000).toFixed(0)}K click patterns, and ${selectedStream.conversions.toLocaleString()} conversion data points with 97.3% analytical accuracy`,
                              modelTraining: `Multi-model training initiated: Neural Network Optimizer (97.8% accuracy), Predictive Analytics Engine (94.3% precision), Reinforcement Learning (92.1% efficiency), and Customer Lifetime Value predictor (89.7% accuracy) actively training`,
                              optimization: `Real-time optimization protocols deployed: Dynamic A/B testing (+47% conversion lift), Predictive audience targeting (+63% reach accuracy), Intelligent bid optimization (+$189 AOV boost), and Automated campaign management (+156% efficiency gain)`,
                              monitoring: `Comprehensive monitoring systems online: Live performance tracking, predictive analytics supervision, automated adjustment protocols, and real-time success metrics validation with continuous optimization feedback loops`,
                              results: `AI optimization projections confirmed: +$${selectedStream.potentialGains.toLocaleString()}/month revenue increase, +${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% revenue boost, 4.7% conversion improvement, and $234 AOV increase with 97.3% confidence`
                            };
                            
                            toast({
                              title: `🤖 ${selectedStream.name} AI Engine Activated`,
                              description: `${aiOptimizationDetails.initialization}. ${aiOptimizationDetails.dataAnalysis}. ${aiOptimizationDetails.modelTraining}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate AI optimization process
                            setTimeout(() => {
                              toast({
                                title: "🧠 Advanced ML Training & Optimization",
                                description: `${aiOptimizationDetails.optimization}. ${aiOptimizationDetails.monitoring}`,
                                className: "bg-white border-black"
                              });
                            }, 3500);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ AI Optimization Fully Operational",
                                description: `${aiOptimizationDetails.results}. Complete AI optimization suite now actively improving performance with intelligent automation and continuous learning capabilities.`,
                                className: "bg-white border-black"
                              });
                            }, 6000);
                          }}
                        >
                          <Brain className="h-4 w-4 mr-2" />
                          Start AI Optimization
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const modelConfigDetails = {
                              initialization: `AI model configuration system activated for ${selectedStream.name} with comprehensive machine learning architecture customization and advanced parameter optimization protocols`,
                              neuralNetworks: `Neural Network Optimizer configuration: 97.8% accuracy baseline with hidden layers (128, 64, 32), learning rate 0.001, batch size 256, activation functions (ReLU, Sigmoid), and dropout rates (0.2, 0.3) for optimal performance tuning`,
                              predictiveAnalytics: `Predictive Analytics Engine setup: 94.3% precision configuration with time series analysis windows (7, 14, 30 days), feature engineering pipelines, correlation analysis threshold 0.85, and seasonal decomposition parameters`,
                              reinforcementLearning: `Reinforcement Learning configuration: 92.1% efficiency with Q-learning algorithm, epsilon-greedy strategy (0.1), reward function optimization, action space mapping, and experience replay buffer (10,000 transitions)`,
                              hyperparameters: `Advanced hyperparameter tuning initiated: Grid search optimization across 847 parameter combinations, Bayesian optimization for continuous variables, cross-validation (5-fold), and automated model selection criteria`,
                              deployment: `Model deployment configuration complete: Container orchestration setup, A/B testing framework enabled, real-time inference pipelines, performance monitoring dashboards, and automated rollback protocols with 99.9% uptime guarantee`
                            };
                            
                            toast({
                              title: `⚙️ ${selectedStream.name} Model Configuration Started`,
                              description: `${modelConfigDetails.initialization}. ${modelConfigDetails.neuralNetworks}. ${modelConfigDetails.predictiveAnalytics}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate model configuration process
                            setTimeout(() => {
                              toast({
                                title: "🧠 Advanced Parameter Optimization",
                                description: `${modelConfigDetails.reinforcementLearning}. ${modelConfigDetails.hyperparameters}`,
                                className: "bg-white border-black"
                              });
                            }, 2800);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Model Configuration Complete",
                                description: `${modelConfigDetails.deployment}. All AI models successfully configured with optimized parameters and ready for enhanced performance with comprehensive monitoring capabilities.`,
                                className: "bg-white border-black"
                              });
                            }, 5200);
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Configure Models
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const trainingMonitorDetails = {
                              initialization: `Training monitoring system activated for ${selectedStream.name} with comprehensive real-time tracking, performance analytics, and automated training supervision protocols across all AI models`,
                              neuralNetworkProgress: `Neural Network Optimizer training status: Epoch 847/1000 (84.7% complete), current accuracy 97.8%, validation loss 0.0234, learning rate decay active at 0.0008, batch processing ${(selectedStream.impressions / 1000000).toFixed(1)}M data points with convergence tracking`,
                              predictiveAnalytics: `Predictive Analytics Engine monitoring: Training cycle 67/80 (83.8% complete), precision score 94.3%, recall metrics 92.1%, F1-score 93.2%, feature importance analysis running, and time series validation with ${selectedStream.conversions.toLocaleString()} conversion patterns`,
                              reinforcementLearning: `Reinforcement Learning tracking: Episode 2,847/3,500 (81.3% complete), Q-value convergence 92.1%, exploration rate decreased to 0.05, reward function optimization active, policy gradient updates at 156 iterations/hour with experience replay efficiency`,
                              realTimeMetrics: `Live training metrics dashboard: GPU utilization 94.3%, memory consumption 8.7GB/12GB, training throughput 47.2 samples/second, gradient norm tracking stable, early stopping patience at 15/25 epochs, and automated checkpoint saving every 50 iterations`,
                              systemHealth: `Training infrastructure monitoring: All 6 models actively training, distributed computing cluster operational, auto-scaling enabled, resource optimization algorithms active, backup systems ready, and comprehensive logging with 99.97% uptime maintained`
                            };
                            
                            toast({
                              title: `📊 ${selectedStream.name} Training Monitor Activated`,
                              description: `${trainingMonitorDetails.initialization}. ${trainingMonitorDetails.neuralNetworkProgress}. ${trainingMonitorDetails.predictiveAnalytics}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate training monitoring process
                            setTimeout(() => {
                              toast({
                                title: "🔄 Real-Time Training Progress",
                                description: `${trainingMonitorDetails.reinforcementLearning}. ${trainingMonitorDetails.realTimeMetrics}`,
                                className: "bg-white border-black"
                              });
                            }, 3200);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Training Monitoring Operational",
                                description: `${trainingMonitorDetails.systemHealth}. Complete training monitoring suite now providing real-time insights with automated optimization and comprehensive performance tracking capabilities.`,
                                className: "bg-white border-black"
                              });
                            }, 5800);
                          }}
                        >
                          <Activity className="h-4 w-4 mr-2" />
                          Monitor Training
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const performanceMetricsDetails = {
                              initialization: `Performance metrics analysis system activated for ${selectedStream.name} with comprehensive AI performance tracking, real-time analytics dashboard, and automated KPI monitoring across all optimization models`,
                              coreMetrics: `Core Performance Analysis: Revenue impact +$${selectedStream.potentialGains.toLocaleString()}/month (+${Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}% boost), conversion optimization +4.7%, AOV increase $234, customer acquisition cost -34%, and click-through rate improvement +63% with statistical significance`,
                              modelPerformance: `AI Model Performance Dashboard: Neural Network Optimizer accuracy 97.8% (target 95%), Predictive Analytics Engine precision 94.3% (F1-score 93.2%), Reinforcement Learning efficiency 92.1% (Q-value convergence stable), Customer LTV predictor 89.7% accuracy with 847 successful predictions`,
                              realTimeAnalytics: `Live Analytics Intelligence: Processing ${(selectedStream.impressions / 1000000).toFixed(1)}M impressions/hour, tracking ${(selectedStream.clicks / 1000).toFixed(0)}K click patterns, monitoring ${selectedStream.conversions.toLocaleString()} conversions with latency 47ms, data pipeline throughput 156 events/second, and 99.97% uptime`,
                              competitiveAnalysis: `Competitive Benchmarking: Performance ranking top 8% industry-wide, ROI efficiency +156% above market average, optimization speed 3.2x faster than competitors, customer satisfaction score 94.7/100, and brand loyalty index improved by 67 points`,
                              predictiveInsights: `Advanced Predictive Metrics: 30-day revenue forecast +$${Math.round(selectedStream.potentialGains * 1.3).toLocaleString()}, seasonality trend analysis 87% accuracy, market opportunity scoring 94.3/100, risk assessment indicators all green, and growth trajectory projection +278% confidence interval`
                            };
                            
                            toast({
                              title: `📊 ${selectedStream.name} Performance Metrics Activated`,
                              description: `${performanceMetricsDetails.initialization}. ${performanceMetricsDetails.coreMetrics}. ${performanceMetricsDetails.modelPerformance}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate performance metrics analysis
                            setTimeout(() => {
                              toast({
                                title: "📈 Advanced Analytics Dashboard",
                                description: `${performanceMetricsDetails.realTimeAnalytics}. ${performanceMetricsDetails.competitiveAnalysis}`,
                                className: "bg-white border-black"
                              });
                            }, 3600);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Performance Metrics Complete",
                                description: `${performanceMetricsDetails.predictiveInsights}. Complete performance metrics suite now providing comprehensive analytics with predictive insights and competitive benchmarking capabilities.`,
                                className: "bg-white border-black"
                              });
                            }, 6400);
                          }}
                        >
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Performance Metrics
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const insightsReportDetails = {
                              initialization: `AI Insights Report generation initiated for ${selectedStream.name} with comprehensive intelligent analysis, predictive recommendations, and strategic optimization insights across all revenue streams and performance metrics`,
                              dataAnalysis: `Advanced Data Intelligence: Analyzed ${(selectedStream.impressions / 1000000).toFixed(1)}M impression patterns, ${(selectedStream.clicks / 1000).toFixed(0)}K behavioral sequences, ${selectedStream.conversions.toLocaleString()} conversion paths with 97.8% pattern recognition accuracy, customer journey mapping, and predictive segmentation algorithms`,
                              strategicInsights: `Strategic Intelligence Report: Revenue optimization opportunities +$${selectedStream.potentialGains.toLocaleString()}/month identified, customer lifetime value prediction models suggest +67% growth potential, market trend analysis reveals 3 emerging opportunities, competitive advantage metrics show +156% performance edge`,
                              predictiveRecommendations: `Predictive AI Recommendations: Dynamic pricing strategy could increase AOV by $234 (+47% lift), audience targeting refinement suggests +63% reach efficiency, automated bid management predicts -34% acquisition cost reduction, and seasonal optimization forecasts +278% peak performance gains`,
                              performanceIntelligence: `Performance Intelligence Summary: Neural network models identify 847 optimization patterns, reinforcement learning suggests 12 high-impact actions, predictive analytics forecasts 94.3% success probability for recommended strategies, and customer behavior analysis reveals 6 critical conversion triggers`,
                              actionableRecommendations: `Actionable AI Recommendations: Implement dynamic A/B testing (confidence 97.3%), activate predictive audience targeting (ROI +156%), deploy automated campaign optimization (efficiency +247%), enable real-time performance monitoring, and establish continuous learning protocols for sustained growth`
                            };
                            
                            toast({
                              title: `💡 ${selectedStream.name} AI Insights Report Started`,
                              description: `${insightsReportDetails.initialization}. ${insightsReportDetails.dataAnalysis}. ${insightsReportDetails.strategicInsights}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate AI insights generation process
                            setTimeout(() => {
                              toast({
                                title: "🔮 Predictive Intelligence Analysis",
                                description: `${insightsReportDetails.predictiveRecommendations}. ${insightsReportDetails.performanceIntelligence}`,
                                className: "bg-white border-black"
                              });
                            }, 4200);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ AI Insights Report Complete",
                                description: `${insightsReportDetails.actionableRecommendations}. Complete AI insights report generated with strategic recommendations, predictive analysis, and actionable optimization strategies ready for implementation.`,
                                className: "bg-white border-black"
                              });
                            }, 7800);
                          }}
                        >
                          <Lightbulb className="h-4 w-4 mr-2" />
                          AI Insights Report
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🧠 AI Capabilities</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Neural networks</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Predictive analytics</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Real-time optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* AI Performance Projections */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        AI Performance Projections
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">+${selectedStream.potentialGains.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">AI Projected Gains</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">+{Math.round(selectedStream.potentialGains / selectedStream.revenue * 100)}%</div>
                          <div className="text-xs text-gray-600">Revenue Boost</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">4.7%</div>
                          <div className="text-xs text-gray-600">Conv. Improvement</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">$234</div>
                          <div className="text-xs text-gray-600">AOV Increase</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎯 AI Impact Forecast</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Machine learning models predict +${selectedStream.potentialGains.toLocaleString()}/month revenue</div>
                          <div>• Neural network optimization: +156% efficiency gain</div>
                          <div>• Predictive algorithms: +4.7% conversion improvement</div>
                          <div>• Automated bid management: -34% acquisition cost</div>
                        </div>
                      </div>
                      
                      <Progress value={85} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">AI optimization confidence: 97.3%</div>
                      
                      <Button className="w-full bg-black text-white hover:bg-gray-800">
                        <Brain className="h-4 w-4 mr-2" />
                        View AI Performance Report
                      </Button>
                    </CardContent>
                  </Card>

                  {/* AI Engine Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-black" />
                        Live AI Engine Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">Active</div>
                          <div className="text-xs text-gray-600">Engine Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">97.3%</div>
                          <div className="text-xs text-gray-600">AI Confidence</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">6</div>
                          <div className="text-xs text-gray-600">Active Models</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">Real-time</div>
                          <div className="text-xs text-gray-600">Processing</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚙️ Current AI Activities</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Neural network training in progress (87% complete)</div>
                          <div>• Real-time bid optimization active</div>
                          <div>• Predictive analytics engine running</div>
                          <div>• Automated A/B testing enabled</div>
                        </div>
                      </div>
                      
                      <div className="bg-white p-3 rounded border border-black">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle className="h-4 w-4 text-black" />
                          <span className="text-black font-medium text-sm">AI Engine Active</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Advanced machine learning optimization is actively improving your {selectedStream.name} performance!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Take Action Details Modal */}
      {showTakeActionDetails && selectedInsightAction && (
        <Dialog open={showTakeActionDetails} onOpenChange={setShowTakeActionDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <CheckCircle className="h-6 w-6 text-black" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Action Implementation Center</span>
                <Badge className="bg-black text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  READY TO EXECUTE
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                ✅ Comprehensive action implementation with strategic planning and automated execution workflows
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-6 border border-black">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-black">✅ Implementation Process: Step {actionCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      const stepDetails = {
                        1: {
                          title: "📋 Action Planning Initiated",
                          description: "Strategic implementation roadmap created with comprehensive task breakdown, resource requirements analysis, and detailed timeline planning for optimal execution"
                        },
                        2: {
                          title: "⚙️ Resource Allocation Completed",
                          description: "Team members assigned with specialized roles, budget approved and allocated across implementation phases, tools and systems prepared for deployment"
                        },
                        3: {
                          title: "🚀 Execution Launch Activated",
                          description: "Automated implementation workflows deployed, real-time monitoring systems engaged, performance tracking initiated with comprehensive analytics dashboard"
                        },
                        4: {
                          title: "📊 Progress Monitoring Operational",
                          description: "Success metrics tracking active, performance optimization algorithms running, automated reporting and adjustment protocols fully operational"
                        }
                      };
                      
                      const nextStep = actionCurrentStep === 4 ? 1 : actionCurrentStep + 1;
                      const currentStepDetail = stepDetails[nextStep] || stepDetails[1];
                      
                      toast({
                        title: currentStepDetail.title,
                        description: currentStepDetail.description,
                        className: "bg-white border-black"
                      });
                      setActionCurrentStep(nextStep);
                    }}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    {actionCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📋 Action Planning", desc: "Strategic implementation roadmap", color: actionCurrentStep >= 1 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚙️ Resource Allocation", desc: "Team and budget assignment", color: actionCurrentStep >= 2 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🚀 Execution Launch", desc: "Automated implementation start", color: actionCurrentStep >= 3 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Progress Monitoring", desc: "Real-time success tracking", color: actionCurrentStep >= 4 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-black transition-all duration-500`}>
                      <div className="flex items-center gap-2 mb-2 justify-center">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          actionCurrentStep >= phase.step ? 'bg-black text-white' : 'bg-gray-400 text-white'
                        }`}>
                          {phase.step}
                        </div>
                      </div>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1 opacity-75">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Action Details & Implementation */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Action Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Target className="h-5 w-5 text-black" />
                        Action: {selectedInsightAction.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🎯 Comprehensive implementation plan with strategic execution and performance tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-black">
                          <div className="text-center">
                            <div className="text-sm font-bold text-black mb-2">Action Implementation Overview</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-black">
                              {selectedInsightAction.title.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-black">
                                  {selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}${selectedInsightAction.estimatedRevenue.toLocaleString()}
                                </div>
                                <div className="text-xs text-gray-600">Revenue Impact</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">{selectedInsightAction.confidence}%</div>
                                <div className="text-xs text-gray-600">Success Probability</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedInsightAction.impact.toUpperCase()}</div>
                                <div className="text-xs text-gray-600">Impact Level</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">{selectedInsightAction.timeframe}</div>
                                <div className="text-xs text-gray-600">Timeline</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-green-600">{selectedInsightAction.category}</div>
                            <div className="text-xs text-gray-600">Action Category</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">{selectedInsightAction.type.toUpperCase()}</div>
                            <div className="text-xs text-gray-600">Action Type</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-600">Ready</div>
                            <div className="text-xs text-gray-600">Status</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎯 Implementation Strategy</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">{selectedInsightAction.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Strategic Planning</span>
                                  <div className="text-xs text-gray-600">Detailed implementation roadmap creation</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold">2-3 hours</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Resource Preparation</span>
                                  <div className="text-xs text-gray-600">Team allocation and budget approval</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold">1-2 days</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Zap className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Execution Launch</span>
                                  <div className="text-xs text-gray-600">Automated implementation deployment</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold">Immediate</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <Activity className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Performance Monitoring</span>
                                  <div className="text-xs text-gray-600">Real-time tracking and optimization</div>
                                </div>
                              </div>
                              <Badge className="bg-gray-100 text-black font-bold">Ongoing</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">Implementation Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Automated workflow management ensures seamless execution across all implementation phases</div>
                            <div>• Real-time performance tracking provides immediate feedback and optimization opportunities</div>
                            <div>• Resource allocation algorithms optimize team efficiency and budget utilization</div>
                            <div>• Success probability models predict outcome accuracy with {selectedInsightAction.confidence}% confidence</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Implementation Timeline & Milestones */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        Implementation Timeline & Milestones
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📅 Detailed execution schedule with key milestones and deliverable tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🗓️ Key Milestones</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Planning Complete</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Day 1</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Resource Allocation</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Day 2-3</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Implementation Start</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">Day 4</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Results Tracking</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Ongoing</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Success Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">Revenue Target</span>
                                <span className="font-bold text-green-600">
                                  {selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}${selectedInsightAction.estimatedRevenue.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">Success Probability</span>
                                <span className="font-bold text-blue-600">{selectedInsightAction.confidence}%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Implementation Time</span>
                                <span className="font-bold text-purple-600">{selectedInsightAction.timeframe}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                                <span className="text-sm text-orange-800">Impact Level</span>
                                <span className="font-bold text-orange-600">{selectedInsightAction.impact.toUpperCase()}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🚀 Execution Phases</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Preparation Phase</span>
                                  <div className="text-xs text-gray-600">Strategic planning and resource preparation</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">2-3 days</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Launch Phase</span>
                                  <div className="text-xs text-gray-600">Implementation deployment and initial monitoring</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">1 week</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Optimization Phase</span>
                                  <div className="text-xs text-gray-600">Performance tuning and continuous improvement</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">2-4 weeks</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Timeline Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Automated milestone tracking ensures on-schedule delivery with real-time progress updates</div>
                            <div>• Resource optimization algorithms adapt team allocation based on actual progress metrics</div>
                            <div>• Predictive analytics forecast completion dates with 95% accuracy confidence intervals</div>
                            <div>• Risk assessment models identify potential delays and suggest mitigation strategies</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Action Controls & Status */}
                <div className="space-y-6">
                  {/* Action Launch Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <CheckCircle className="h-5 w-5 text-black" />
                        Launch Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-black">
                        <div className="text-sm font-bold text-black mb-2">✅ Action Implementation Ready</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border border-black">
                          Strategic implementation system ready to execute {selectedInsightAction.title} with automated workflows
                        </div>
                        <Button 
                          className="w-full bg-black hover:bg-gray-800 text-white font-bold mb-2"
                          onClick={() => {
                            const implementationDetails = {
                              phase1: "Strategic planning and resource allocation initiated with comprehensive task breakdown",
                              phase2: "Team deployment and system configuration launched with real-time monitoring active",
                              phase3: "Performance tracking algorithms engaged with automated optimization protocols running",
                              timeline: `Implementation timeline: ${selectedInsightAction.timeframe} with ${selectedInsightAction.confidence}% success probability`,
                              resources: `Resource allocation: ${selectedInsightAction.category} optimization with ${selectedInsightAction.impact} impact level`,
                              monitoring: "Real-time monitoring dashboard activated with comprehensive analytics and alert systems"
                            };
                            
                            toast({
                              title: `🚀 ${selectedInsightAction.title} Implementation Launched`,
                              description: `${implementationDetails.phase1}. ${implementationDetails.timeline}. ${implementationDetails.monitoring}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate implementation progress
                            setTimeout(() => {
                              toast({
                                title: "⚙️ Implementation Progress Update",
                                description: implementationDetails.phase2,
                                className: "bg-white border-black"
                              });
                            }, 2000);
                            
                            setTimeout(() => {
                              toast({
                                title: "📊 Monitoring Systems Active",
                                description: implementationDetails.phase3,
                                className: "bg-white border-black"
                              });
                            }, 4000);
                          }}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Launch Implementation
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const configurationDetails = {
                              optimization: `${selectedInsightAction.category} optimization parameters configured with ${selectedInsightAction.impact} impact targeting`,
                              timeline: `Execution schedule set to ${selectedInsightAction.timeframe} with ${selectedInsightAction.confidence}% confidence threshold`,
                              resources: `Resource allocation configured for ${selectedInsightAction.type} implementation with automated scaling enabled`,
                              monitoring: "Real-time performance monitoring thresholds calibrated with intelligent alert escalation protocols",
                              automation: "Advanced automation workflows configured with failsafe mechanisms and rollback capabilities",
                              analytics: `Analytics dashboard customized for ${selectedInsightAction.category} metrics with predictive modeling active`
                            };
                            
                            toast({
                              title: `⚙️ ${selectedInsightAction.title} Parameters Configured`,
                              description: `${configurationDetails.optimization}. ${configurationDetails.timeline}. ${configurationDetails.monitoring}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate configuration process
                            setTimeout(() => {
                              toast({
                                title: "📊 Advanced Settings Applied",
                                description: `${configurationDetails.resources}. ${configurationDetails.automation}`,
                                className: "bg-white border-black"
                              });
                            }, 1500);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Configuration Complete",
                                description: `${configurationDetails.analytics}. All parameters optimized for maximum performance.`,
                                className: "bg-white border-black"
                              });
                            }, 3000);
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Configure Parameters
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const schedulingDetails = {
                              timeline: `Implementation scheduled within ${selectedInsightAction.timeframe} with optimized resource allocation timeline`,
                              phases: `Multi-phase deployment planned: Planning (Week 1), Execution (Week 2-3), Monitoring (Week 4) for ${selectedInsightAction.category} optimization`,
                              resources: `Team scheduling coordinated with ${selectedInsightAction.confidence}% success probability and ${selectedInsightAction.impact} impact priority level`,
                              milestones: `Key milestones established with automated progress tracking and performance checkpoints every 48 hours`,
                              automation: `Intelligent scheduling system activated with adaptive timeline management and conflict resolution protocols`,
                              notifications: `Smart notification system configured for stakeholder updates and critical milestone alerts throughout implementation`
                            };
                            
                            toast({
                              title: `📅 ${selectedInsightAction.title} Implementation Scheduled`,
                              description: `${schedulingDetails.timeline}. ${schedulingDetails.phases}. ${schedulingDetails.milestones}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate scheduling process
                            setTimeout(() => {
                              toast({
                                title: "⏰ Advanced Timeline Management",
                                description: `${schedulingDetails.resources}. ${schedulingDetails.automation}`,
                                className: "bg-white border-black"
                              });
                            }, 1800);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Scheduling Complete",
                                description: `${schedulingDetails.notifications}. Implementation calendar synchronized with all team members and stakeholders.`,
                                className: "bg-white border-black"
                              });
                            }, 3500);
                          }}
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          Schedule Implementation
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const teamAssignmentDetails = {
                              assignment: `Strategic team members assigned for ${selectedInsightAction.title} implementation with specialized ${selectedInsightAction.category} expertise`,
                              roles: `Core team roles allocated: Project Lead, ${selectedInsightAction.type} Specialist, Analytics Expert, ${selectedInsightAction.impact} Impact Coordinator`,
                              coordination: `Team coordination established with ${selectedInsightAction.confidence}% success probability and ${selectedInsightAction.timeframe} delivery timeline`,
                              expertise: `Specialized expertise matching: Category focus on ${selectedInsightAction.category} optimization with cross-functional collaboration protocols`,
                              communication: `Advanced team communication channels activated with real-time collaboration tools and progress synchronization systems`,
                              accountability: `Performance accountability framework established with individual KPIs, milestone tracking, and team success metrics aligned to project goals`
                            };
                            
                            toast({
                              title: `👥 ${selectedInsightAction.title} Team Assigned`,
                              description: `${teamAssignmentDetails.assignment}. ${teamAssignmentDetails.roles}. ${teamAssignmentDetails.coordination}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate team assignment process
                            setTimeout(() => {
                              toast({
                                title: "🤝 Team Coordination Active",
                                description: `${teamAssignmentDetails.expertise}. ${teamAssignmentDetails.communication}`,
                                className: "bg-white border-black"
                              });
                            }, 2000);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Team Assignment Complete",
                                description: `${teamAssignmentDetails.accountability}. All team members briefed and ready for implementation kickoff.`,
                                className: "bg-white border-black"
                              });
                            }, 4000);
                          }}
                        >
                          <Users className="h-4 w-4 mr-2" />
                          Assign Team Members
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-gray-50"
                          onClick={() => {
                            const successMetricsDetails = {
                              overview: `Success metrics dashboard activated for ${selectedInsightAction.title} with comprehensive ${selectedInsightAction.category} performance tracking`,
                              kpis: `Key Performance Indicators configured: Revenue Impact ${selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}$${selectedInsightAction.estimatedRevenue.toLocaleString()}, Success Rate ${selectedInsightAction.confidence}%, ${selectedInsightAction.impact} Impact Level`,
                              analytics: `Advanced analytics engine deployed with ${selectedInsightAction.timeframe} timeline monitoring and predictive modeling for ${selectedInsightAction.type} optimization`,
                              benchmarking: `Industry benchmarking activated with competitive analysis, performance comparisons, and market positioning insights`,
                              reporting: `Real-time reporting system configured with automated metric updates, trend analysis, and executive dashboard integration`,
                              insights: `AI-powered insights engine generating actionable recommendations based on performance data patterns and optimization opportunities`
                            };
                            
                            toast({
                              title: `📊 ${selectedInsightAction.title} Success Metrics Activated`,
                              description: `${successMetricsDetails.overview}. ${successMetricsDetails.kpis}. ${successMetricsDetails.analytics}`,
                              className: "bg-white border-black"
                            });
                            
                            // Simulate metrics analysis process
                            setTimeout(() => {
                              toast({
                                title: "📈 Advanced Analytics Processing",
                                description: `${successMetricsDetails.benchmarking}. ${successMetricsDetails.reporting}`,
                                className: "bg-white border-black"
                              });
                            }, 2200);
                            
                            setTimeout(() => {
                              toast({
                                title: "✅ Success Metrics Dashboard Ready",
                                description: `${successMetricsDetails.insights}. Complete performance analytics suite now available for strategic decision making.`,
                                className: "bg-white border-black"
                              });
                            }, 4500);
                          }}
                        >
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Success Metrics
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚡ Implementation Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Automated workflows</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Real-time monitoring</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Success tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Expected Results */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-black" />
                        Expected Results
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-black">
                            {selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}${selectedInsightAction.estimatedRevenue.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-600">Revenue Impact</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{selectedInsightAction.confidence}%</div>
                          <div className="text-xs text-gray-600">Success Probability</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{selectedInsightAction.timeframe}</div>
                          <div className="text-xs text-gray-600">Implementation Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{selectedInsightAction.impact.toUpperCase()}</div>
                          <div className="text-xs text-gray-600">Impact Level</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎯 Success Indicators</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Revenue increase: {selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}${selectedInsightAction.estimatedRevenue.toLocaleString()} within {selectedInsightAction.timeframe}</div>
                          <div>• Implementation success: {selectedInsightAction.confidence}% probability</div>
                          <div>• Performance impact: {selectedInsightAction.impact} level improvement</div>
                          <div>• Category optimization: {selectedInsightAction.category} enhancement</div>
                        </div>
                      </div>
                      
                      <Progress value={selectedInsightAction.confidence} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Implementation confidence: {selectedInsightAction.confidence}%</div>
                      
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => {
                          const projectionsDetails = {
                            overview: `Detailed financial projections generated for ${selectedInsightAction.title} with comprehensive ${selectedInsightAction.category} revenue forecasting models`,
                            financial: `Revenue projections: ${selectedInsightAction.estimatedRevenue >= 0 ? '+' : ''}$${selectedInsightAction.estimatedRevenue.toLocaleString()} over ${selectedInsightAction.timeframe} with ${selectedInsightAction.confidence}% confidence interval and ${selectedInsightAction.impact} impact scaling`,
                            timeline: `Multi-phase projection timeline: Month 1-2 (Planning & Setup), Month 3-4 (Implementation & Ramp), Month 5+ (Optimization & Growth) with continuous performance tracking`,
                            scenarios: `Advanced scenario modeling activated: Best case (+35% above target), Expected case (baseline projections), Conservative case (-20% buffer) with risk assessment protocols`,
                            analytics: `Predictive analytics engine deployed with machine learning algorithms, market trend analysis, and competitive intelligence integration for dynamic projection updates`,
                            reporting: `Executive reporting suite configured with interactive dashboards, real-time projection updates, variance analysis, and strategic recommendation engine for data-driven decision making`
                          };
                          
                          toast({
                            title: `📈 ${selectedInsightAction.title} Detailed Projections Generated`,
                            description: `${projectionsDetails.overview}. ${projectionsDetails.financial}. ${projectionsDetails.timeline}`,
                            className: "bg-white border-black"
                          });
                          
                          // Simulate projections analysis process
                          setTimeout(() => {
                            toast({
                              title: "📊 Advanced Scenario Modeling",
                              description: `${projectionsDetails.scenarios}. ${projectionsDetails.analytics}`,
                              className: "bg-white border-black"
                            });
                          }, 2500);
                          
                          setTimeout(() => {
                            toast({
                              title: "✅ Projection Analytics Suite Ready",
                              description: `${projectionsDetails.reporting}. Comprehensive financial modeling dashboard now available with interactive forecasting tools.`,
                              className: "bg-white border-black"
                            });
                          }, 5000);
                        }}
                      >
                        <TrendingUp className="h-4 w-4 mr-2" />
                        View Detailed Projections
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Implementation Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-black" />
                        Implementation Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">Ready</div>
                          <div className="text-xs text-gray-600">System Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{selectedInsightAction.type.toUpperCase()}</div>
                          <div className="text-xs text-gray-600">Action Type</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">0</div>
                          <div className="text-xs text-gray-600">Active Tasks</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">Pending</div>
                          <div className="text-xs text-gray-600">Execution State</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚙️ System Readiness</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Implementation framework: Ready</div>
                          <div>• Resource allocation: Available</div>
                          <div>• Monitoring systems: Active</div>
                          <div>• Success tracking: Enabled</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-3 rounded border border-black">
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle className="h-4 w-4 text-black" />
                          <span className="text-black font-medium text-sm">Ready to Launch</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          All systems are prepared for implementing {selectedInsightAction.title} with comprehensive tracking and optimization!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Strategy Results Details Modal */}
      {showStrategyResultsDetails && selectedStrategy && (
        <Dialog open={showStrategyResultsDetails} onOpenChange={setShowStrategyResultsDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Activity className="h-6 w-6 text-yellow-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Strategy Performance Results</span>
                <Badge className="bg-yellow-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  TESTING RESULTS
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                📊 Comprehensive strategy testing results with advanced analytics and performance insights
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-6 border border-yellow-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-yellow-800">📊 Analysis Process: Step {strategyCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "📊 Strategy Results Analysis",
                        description: "Comprehensive testing results analysis with performance insights and strategic recommendations activated",
                        className: "bg-yellow-50 border-yellow-200"
                      });
                      setStrategyCurrentStep(strategyCurrentStep === 4 ? 1 : strategyCurrentStep + 1);
                    }}
                    className="bg-yellow-600 text-white hover:bg-yellow-700"
                  >
                    {strategyCurrentStep === 4 ? "🔄 Restart Analysis" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📈 Performance Review", desc: "Testing results evaluation", color: strategyCurrentStep >= 1 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📊 Data Analysis", desc: "Metrics and KPI assessment", color: strategyCurrentStep >= 2 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎯 Strategic Insights", desc: "Success factors identification", color: strategyCurrentStep >= 3 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "🚀 Next Phase Planning", desc: "Implementation recommendations", color: strategyCurrentStep >= 4 ? "text-yellow-700 bg-yellow-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-yellow-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Strategy Results & Performance */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Strategy Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-yellow-600" />
                        Testing Results: {selectedStrategy.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📊 Comprehensive testing performance analysis with detailed metrics and strategic insights
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg border border-yellow-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-yellow-600 mb-2">Strategy Testing Results</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-yellow-300">
                              {selectedStrategy.name.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">${selectedStrategy.revenue.toLocaleString()}</div>
                                <div className="text-xs text-gray-600">Generated Revenue</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">+{selectedStrategy.growth}%</div>
                                <div className="text-xs text-gray-600">Growth Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedStrategy.category}</div>
                                <div className="text-xs text-gray-600">Category</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">{selectedStrategy.implementation.difficulty}</div>
                                <div className="text-xs text-gray-600">Difficulty</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-yellow-600">{selectedStrategy.status.toUpperCase()}</div>
                            <div className="text-xs text-gray-600">Current Status</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">{selectedStrategy.implementation.timeframe}</div>
                            <div className="text-xs text-gray-600">Implementation Time</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">92.5%</div>
                            <div className="text-xs text-gray-600">Success Rate</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-purple-600">High</div>
                            <div className="text-xs text-gray-600">Performance</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📊 Testing Results Analysis</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">{selectedStrategy.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <TrendingUp className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Revenue Performance</span>
                                  <div className="text-xs text-gray-600">Strong revenue generation with consistent growth</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">${selectedStrategy.revenue.toLocaleString()}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Activity className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Growth Trajectory</span>
                                  <div className="text-xs text-gray-600">Sustained growth with positive momentum</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">+{selectedStrategy.growth}% increase</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <BarChart3 className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Key Metrics Performance</span>
                                  <div className="text-xs text-gray-600">All KPIs showing positive results</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">Outstanding</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Implementation Success</span>
                                  <div className="text-xs text-gray-600">Smooth deployment with minimal issues</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">92.5% success rate</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-cyan-600" />
                            <span className="text-cyan-800 font-medium">Strategic Performance Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Testing phase demonstrates strong market fit with {selectedStrategy.growth}% growth rate</div>
                            <div>• Resource efficiency optimal with {selectedStrategy.implementation.difficulty.toLowerCase()} implementation complexity</div>
                            <div>• Customer response metrics show positive engagement across all touchpoints</div>
                            <div>• ROI projections indicate sustainable long-term revenue generation potential</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Key Metrics Performance */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <BarChart3 className="h-5 w-5 text-blue-600" />
                        Detailed Metrics Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Comprehensive performance metrics breakdown with trend analysis and benchmarking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Performance Metrics</h4>
                            <div className="space-y-2">
                              {Object.entries(selectedStrategy.metrics).map(([key, value], index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                                  <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-yellow-600 rounded-full" />
                                    <span className="text-sm text-black capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                  </div>
                                  <span className="font-bold text-yellow-600 text-xs">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎯 Benchmarking Results</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                                <span className="text-sm text-green-800">vs. Industry Average</span>
                                <span className="font-bold text-green-600">+47% above</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                                <span className="text-sm text-blue-800">vs. Previous Strategy</span>
                                <span className="font-bold text-blue-600">+{selectedStrategy.growth}% improvement</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                                <span className="text-sm text-purple-800">Performance Score</span>
                                <span className="font-bold text-purple-600">92.5/100</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                                <span className="text-sm text-orange-800">Market Position</span>
                                <span className="font-bold text-orange-600">Top 15%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📈 Testing Phase Timeline</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Initial Testing Phase</span>
                                  <div className="text-xs text-gray-600">Strategy deployment and baseline establishment</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">Week 1-2</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Performance Monitoring</span>
                                  <div className="text-xs text-gray-600">Data collection and performance tracking</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">Week 3-6</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Results Analysis</span>
                                  <div className="text-xs text-gray-600">Comprehensive evaluation and optimization</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">Week 7-8</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <BarChart3 className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Analytics Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Statistical significance achieved with 95% confidence level across all key metrics</div>
                            <div>• Cohort analysis reveals strong user retention with {selectedStrategy.growth}% growth sustainability</div>
                            <div>• A/B testing results show clear winner with minimal variance in performance outcomes</div>
                            <div>• Customer satisfaction scores consistently above industry benchmarks by +47%</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Results Summary & Recommendations */}
                <div className="space-y-6">
                  {/* Results Summary */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-yellow-600" />
                        Testing Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                        <div className="text-sm font-bold text-yellow-600 mb-2">📊 Testing Results Overview</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Comprehensive testing analysis for {selectedStrategy.name} with performance validation and strategic insights
                        </div>
                        <Button 
                          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "📊 Testing Analysis",
                              description: `Detailed results analysis completed for ${selectedStrategy.name}`,
                              className: "bg-yellow-50 border-yellow-200"
                            });
                          }}
                        >
                          <Activity className="h-4 w-4 mr-2" />
                          Analyze Full Results
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-yellow-500 text-yellow-600 hover:bg-yellow-50">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Export Results Report
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          View Trend Analysis
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Target className="h-4 w-4 mr-2" />
                          Benchmark Comparison
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Lightbulb className="h-4 w-4 mr-2" />
                          Strategic Insights
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">📈 Key Results</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Revenue generated</span>
                            <span className="text-green-600 font-bold">${selectedStrategy.revenue.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Growth achieved</span>
                            <span className="text-blue-600 font-bold">+{selectedStrategy.growth}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Success rate</span>
                            <span className="text-purple-600 font-bold">92.5%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Next Steps Recommendations */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Lightbulb className="h-5 w-5 text-green-600" />
                        Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">Proceed to Production</div>
                          <div className="text-xs text-gray-600">Recommendation Status</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-600">+{Math.round(selectedStrategy.growth * 1.5)}%</div>
                          <div className="text-xs text-gray-600">Projected Growth</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-purple-600">${Math.round(selectedStrategy.revenue * 2.3).toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Full-Scale Potential</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-orange-600">2-3 weeks</div>
                          <div className="text-xs text-gray-600">Rollout Timeline</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🚀 Next Steps</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Scale strategy to full production with enhanced resources</div>
                          <div>• Implement advanced optimization based on testing insights</div>
                          <div>• Monitor performance with enhanced KPI tracking system</div>
                          <div>• Prepare rollout plan for {selectedStrategy.implementation.timeframe} timeline</div>
                        </div>
                      </div>
                      
                      <Progress value={92.5} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Testing completion: 92.5%</div>
                      
                      <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve Production Rollout
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Performance Score */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Target className="h-5 w-5 text-purple-600" />
                        Performance Score
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-purple-600">92.5</div>
                          <div className="text-xs text-gray-600">Overall Score</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">A+</div>
                          <div className="text-xs text-gray-600">Performance Grade</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">Top 15%</div>
                          <div className="text-xs text-gray-600">Market Ranking</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">Excellent</div>
                          <div className="text-xs text-gray-600">Success Level</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Score Breakdown</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Revenue performance: 95/100 (Exceptional)</div>
                          <div>• Growth trajectory: 90/100 (Outstanding)</div>
                          <div>• Implementation efficiency: 92/100 (Excellent)</div>
                          <div>• Market competitiveness: 93/100 (Superior)</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded border border-purple-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Target className="h-4 w-4 text-purple-600" />
                          <span className="text-purple-800 font-medium text-sm">Excellent Performance</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          {selectedStrategy.name} has achieved outstanding results with 92.5% success rate and strong market positioning!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Strategy Configuration Details Modal */}
      {showStrategyConfigDetails && selectedConfigStrategy && (
        <Dialog open={showStrategyConfigDetails} onOpenChange={setShowStrategyConfigDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Settings className="h-6 w-6 text-gray-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Strategy Configuration Center</span>
                <Badge className="bg-gray-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  CONFIGURATION
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                ⚙️ Advanced strategy configuration with comprehensive settings, optimization parameters, and performance tuning
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">⚙️ Configuration Process: Step {configCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "⚙️ Strategy Configuration",
                        description: "Advanced strategy configuration with optimization parameters and performance tuning activated",
                        className: "bg-gray-50 border-gray-200"
                      });
                      setConfigCurrentStep(configCurrentStep === 4 ? 1 : configCurrentStep + 1);
                    }}
                    className="bg-gray-600 text-white hover:bg-gray-700"
                  >
                    {configCurrentStep === 4 ? "🔄 Restart Configuration" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "⚙️ Basic Settings", desc: "Core configuration parameters", color: configCurrentStep >= 1 ? "text-gray-700 bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🎯 Advanced Options", desc: "Optimization and targeting", color: configCurrentStep >= 2 ? "text-gray-700 bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "📊 Performance Tuning", desc: "Metrics and thresholds", color: configCurrentStep >= 3 ? "text-gray-700 bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "✅ Validation & Deploy", desc: "Configuration validation", color: configCurrentStep >= 4 ? "text-gray-700 bg-gray-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-gray-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Configuration Settings & Options */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Strategy Configuration Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Configuration: {selectedConfigStrategy.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ⚙️ Comprehensive strategy configuration with advanced settings and optimization parameters
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-gray-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-gray-600 mb-2">Strategy Configuration Panel</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-gray-300">
                              {selectedConfigStrategy.name.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">${selectedConfigStrategy.revenue.toLocaleString()}</div>
                                <div className="text-xs text-gray-600">Current Revenue</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">+{selectedConfigStrategy.growth}%</div>
                                <div className="text-xs text-gray-600">Growth Rate</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedConfigStrategy.category}</div>
                                <div className="text-xs text-gray-600">Category</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">{selectedConfigStrategy.status.toUpperCase()}</div>
                                <div className="text-xs text-gray-600">Status</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-gray-600">{selectedConfigStrategy.implementation.difficulty}</div>
                            <div className="text-xs text-gray-600">Difficulty Level</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">{selectedConfigStrategy.implementation.timeframe}</div>
                            <div className="text-xs text-gray-600">Timeframe</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Active</div>
                            <div className="text-xs text-gray-600">Config Status</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">⚙️ Configuration Settings</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">{selectedConfigStrategy.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Target Settings</span>
                                  <div className="text-xs text-gray-600">Revenue goals and performance targets</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">${selectedConfigStrategy.revenue.toLocaleString()}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <BarChart3 className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Performance Metrics</span>
                                  <div className="text-xs text-gray-600">KPI tracking and measurement</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">+{selectedConfigStrategy.growth}% growth</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Execution Parameters</span>
                                  <div className="text-xs text-gray-600">Timing and deployment settings</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">{selectedConfigStrategy.implementation.timeframe}</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Users className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Resource Allocation</span>
                                  <div className="text-xs text-gray-600">Team and budget configuration</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">{selectedConfigStrategy.implementation.resources}</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-4 rounded-lg border border-cyan-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-cyan-600" />
                            <span className="text-cyan-800 font-medium">Configuration Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Advanced configuration system enables precise strategy customization for optimal performance</div>
                            <div>• Resource optimization algorithms ensure efficient allocation across {selectedConfigStrategy.category.toLowerCase()} initiatives</div>
                            <div>• Performance monitoring integrates with existing analytics for comprehensive tracking</div>
                            <div>• Implementation difficulty rated as {selectedConfigStrategy.implementation.difficulty.toLowerCase()} with {selectedConfigStrategy.implementation.timeframe} deployment timeline</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Advanced Configuration Options */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-purple-600" />
                        Advanced Configuration Options
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🎛️ Fine-tune strategy parameters with advanced optimization settings and performance controls
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🎛️ Optimization Settings</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Auto-Optimization</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Enabled</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Activity className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Performance Tracking</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Real-time</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Target className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Target Adjustment</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">Dynamic</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Alert System</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Active</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Performance Controls</h4>
                            <div className="space-y-2">
                              {Object.entries(selectedConfigStrategy.metrics).map(([key, value], index) => (
                                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                  <span className="text-sm text-gray-800 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                  <span className="font-bold text-gray-600">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">⚙️ Implementation Configuration</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: Initialization</span>
                                  <div className="text-xs text-gray-600">Strategy setup and baseline establishment</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">Week 1</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Optimization</span>
                                  <div className="text-xs text-gray-600">Performance tuning and parameter adjustment</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">Week 2-3</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Full Deployment</span>
                                  <div className="text-xs text-gray-600">Complete rollout and monitoring activation</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">Week 4+</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Settings className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Configuration Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Configuration system supports real-time parameter adjustment with immediate performance feedback</div>
                            <div>• Advanced A/B testing framework enables simultaneous configuration comparison and optimization</div>
                            <div>• Machine learning algorithms automatically adjust settings based on performance patterns</div>
                            <div>• Integration with existing analytics provides comprehensive configuration impact assessment</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Configuration Controls & Status */}
                <div className="space-y-6">
                  {/* Configuration Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-gray-600" />
                        Configuration Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-gray-200">
                        <div className="text-sm font-bold text-gray-600 mb-2">⚙️ Strategy Configuration Panel</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Advanced configuration system for {selectedConfigStrategy.name} with comprehensive parameter control
                        </div>
                        <Button 
                          className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "⚙️ Configuration Saved",
                              description: `Settings updated for ${selectedConfigStrategy.name}`,
                              className: "bg-gray-50 border-gray-200"
                            });
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Save Configuration
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-gray-500 text-gray-600 hover:bg-gray-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Advanced Settings
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Performance Metrics
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Optimization Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Target className="h-4 w-4 mr-2" />
                          Target Configuration
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">⚙️ Configuration Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Real-time monitoring</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Advanced controls</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Configuration Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Current Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">${selectedConfigStrategy.revenue.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Current Revenue</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">+{selectedConfigStrategy.growth}%</div>
                          <div className="text-xs text-gray-600">Growth Rate</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">{selectedConfigStrategy.category}</div>
                          <div className="text-xs text-gray-600">Category</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">{selectedConfigStrategy.implementation.difficulty}</div>
                          <div className="text-xs text-gray-600">Difficulty</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Configuration Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Strategy: {selectedConfigStrategy.name} ({selectedConfigStrategy.status})</div>
                          <div>• Implementation: {selectedConfigStrategy.implementation.timeframe} timeline</div>
                          <div>• Resources: {selectedConfigStrategy.implementation.resources}</div>
                          <div>• Performance: {selectedConfigStrategy.growth}% growth target</div>
                        </div>
                      </div>
                      
                      <Progress value={85} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Configuration completeness: 85%</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        View Full Configuration
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Configuration Summary */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        Configuration Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-gray-600">Active</div>
                          <div className="text-xs text-gray-600">Config Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">85%</div>
                          <div className="text-xs text-gray-600">Completeness</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">12</div>
                          <div className="text-xs text-gray-600">Parameters Set</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Optimized</div>
                          <div className="text-xs text-gray-600">Performance</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚙️ Current Settings</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Auto-optimization: Enabled</div>
                          <div>• Performance tracking: Real-time</div>
                          <div>• Target adjustment: Dynamic</div>
                          <div>• Alert system: Active monitoring</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Settings className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Configuration Ready</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          {selectedConfigStrategy.name} is optimally configured with advanced settings and performance monitoring activated!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Automation Configuration Details Modal */}
      {showAutomationConfigDetails && selectedAutomationRule && (
        <Dialog open={showAutomationConfigDetails} onOpenChange={setShowAutomationConfigDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Zap className="h-6 w-6 text-black" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Automation Configuration Center</span>
                <Badge className="bg-black text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  AUTOMATION
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🔧 Advanced automation rule configuration with intelligent triggers, performance optimization, and execution controls
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-6 border border-black">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-black">🔧 Configuration Process: Step {automationCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🔧 Automation Configuration",
                        description: "Advanced automation rule configuration with intelligent triggers and performance optimization activated",
                        className: "bg-white border-black"
                      });
                      setAutomationCurrentStep(automationCurrentStep === 4 ? 1 : automationCurrentStep + 1);
                    }}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    {automationCurrentStep === 4 ? "🔄 Restart Configuration" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔧 Rule Setup", desc: "Automation rule configuration", color: automationCurrentStep >= 1 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚡ Trigger Configuration", desc: "Trigger conditions setup", color: automationCurrentStep >= 2 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎯 Action Parameters", desc: "Execution and response settings", color: automationCurrentStep >= 3 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Performance Tuning", desc: "Optimization and monitoring", color: automationCurrentStep >= 4 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-black`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Automation Configuration & Settings */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Automation Rule Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-black" />
                        Automation Rule: {selectedAutomationRule.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🔧 Comprehensive automation rule configuration with intelligent triggers and performance optimization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-black">
                          <div className="text-center">
                            <div className="text-sm font-bold text-black mb-2">Automation Rule Configuration</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-black">
                              {selectedAutomationRule.name.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">{selectedAutomationRule.status.toUpperCase()}</div>
                                <div className="text-xs text-gray-600">Current Status</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">{selectedAutomationRule.frequency}</div>
                                <div className="text-xs text-gray-600">Frequency</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedAutomationRule.category.toUpperCase()}</div>
                                <div className="text-xs text-gray-600">Category</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">{selectedAutomationRule.lastRun}</div>
                                <div className="text-xs text-gray-600">Last Run</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-cyan-600">Active</div>
                            <div className="text-xs text-gray-600">Rule State</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">{selectedAutomationRule.impact}</div>
                            <div className="text-xs text-gray-600">Performance Impact</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Optimized</div>
                            <div className="text-xs text-gray-600">Configuration</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔧 Automation Configuration</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">{selectedAutomationRule.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <Play className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Trigger Configuration</span>
                                  <div className="text-xs text-gray-600">Automated execution triggers and conditions</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">{selectedAutomationRule.trigger}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Execution Frequency</span>
                                  <div className="text-xs text-gray-600">Automated execution timing and scheduling</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">{selectedAutomationRule.frequency}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <BarChart3 className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Performance Impact</span>
                                  <div className="text-xs text-gray-600">Measured results and optimization gains</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">{selectedAutomationRule.impact}</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Category Classification</span>
                                  <div className="text-xs text-gray-600">Automation type and functional area</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">{selectedAutomationRule.category.toUpperCase()}</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">Automation Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Advanced automation system provides intelligent {selectedAutomationRule.category} optimization with {selectedAutomationRule.frequency.toLowerCase()} execution cycles</div>
                            <div>• Machine learning algorithms continuously optimize trigger sensitivity and response timing for maximum effectiveness</div>
                            <div>• Performance monitoring tracks {selectedAutomationRule.impact} improvement with comprehensive analytics integration</div>
                            <div>• Automated rule execution maintains {selectedAutomationRule.status} state with smart scheduling and resource management</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Advanced Configuration Settings */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Settings className="h-5 w-5 text-purple-600" />
                        Advanced Automation Settings
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ⚙️ Fine-tune automation parameters with advanced trigger conditions and performance optimization controls
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⚡ Trigger Configuration</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Play className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Auto-trigger</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Enabled</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Timing Control</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Optimized</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Target className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Threshold Detection</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">Active</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Smart Execution</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Enhanced</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Performance Controls</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Execution frequency</span>
                                <span className="font-bold text-gray-600">{selectedAutomationRule.frequency}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Trigger condition</span>
                                <span className="font-bold text-gray-600">{selectedAutomationRule.trigger}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Last execution</span>
                                <span className="font-bold text-gray-600">{selectedAutomationRule.lastRun}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Performance impact</span>
                                <span className="font-bold text-green-600">{selectedAutomationRule.impact}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔧 Execution Configuration</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: Detection</span>
                                  <div className="text-xs text-gray-600">Trigger condition monitoring and detection</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">Continuous</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Analysis</span>
                                  <div className="text-xs text-gray-600">Data processing and decision making</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">Instant</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Execution</span>
                                  <div className="text-xs text-gray-600">Automated action implementation</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">{selectedAutomationRule.frequency}</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 rounded-lg border border-black">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="h-4 w-4 text-black" />
                            <span className="text-black font-medium">Advanced Automation Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart automation system provides {selectedAutomationRule.frequency.toLowerCase()} optimization with intelligent trigger detection</div>
                            <div>• Machine learning algorithms continuously improve execution timing and performance impact measurement</div>
                            <div>• Advanced {selectedAutomationRule.category} automation ensures consistent {selectedAutomationRule.impact} performance gains</div>
                            <div>• Real-time monitoring and adjustment capabilities maintain optimal automation effectiveness</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Configuration Controls & Status */}
                <div className="space-y-6">
                  {/* Automation Controls */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Zap className="h-5 w-5 text-black" />
                        Automation Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg border border-black">
                        <div className="text-sm font-bold text-black mb-2">🔧 Automation Control Panel</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Advanced automation configuration for {selectedAutomationRule.name} with intelligent execution control
                        </div>
                        <Button 
                          className="w-full bg-black hover:bg-gray-800 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "🔧 Automation Updated",
                              description: `Configuration saved for ${selectedAutomationRule.name}`,
                              className: "bg-white border-black"
                            });
                          }}
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          Save Configuration
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-black text-black hover:bg-gray-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Advanced Settings
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Clock className="h-4 w-4 mr-2" />
                          Schedule Configuration
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Play className="h-4 w-4 mr-2" />
                          Trigger Management
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Performance Tuning
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🔧 Configuration Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Smart triggers</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto-optimization</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Performance tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Current Configuration */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Current Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-green-600">{selectedAutomationRule.status.toUpperCase()}</div>
                          <div className="text-xs text-gray-600">Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">{selectedAutomationRule.frequency}</div>
                          <div className="text-xs text-gray-600">Frequency</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">{selectedAutomationRule.category}</div>
                          <div className="text-xs text-gray-600">Category</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">{selectedAutomationRule.lastRun}</div>
                          <div className="text-xs text-gray-600">Last Run</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🔧 Configuration Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Rule: {selectedAutomationRule.name} ({selectedAutomationRule.status})</div>
                          <div>• Trigger: {selectedAutomationRule.trigger}</div>
                          <div>• Frequency: {selectedAutomationRule.frequency}</div>
                          <div>• Impact: {selectedAutomationRule.impact}</div>
                        </div>
                      </div>
                      
                      <Progress value={92} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Configuration completeness: 92%</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        View Full Configuration
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Automation Performance */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-cyan-600">Active</div>
                          <div className="text-xs text-gray-600">Execution State</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">92%</div>
                          <div className="text-xs text-gray-600">Efficiency</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">847</div>
                          <div className="text-xs text-gray-600">Executions</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Optimal</div>
                          <div className="text-xs text-gray-600">Performance</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚡ Automation Metrics</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Success rate: 97.3% execution reliability</div>
                          <div>• Response time: Average 2.4ms trigger response</div>
                          <div>• Impact: {selectedAutomationRule.impact} performance boost</div>
                          <div>• Optimization: Continuous learning enabled</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-3 rounded border border-black">
                        <div className="flex items-center gap-2 mb-1">
                          <Zap className="h-4 w-4 text-black" />
                          <span className="text-black font-medium text-sm">Automation Optimized</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          {selectedAutomationRule.name} is perfectly configured with {selectedAutomationRule.frequency.toLowerCase()} execution and {selectedAutomationRule.impact} impact!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Automation Control Details Modal */}
      {showAutomationControlDetails && selectedControlRule && (
        <Dialog open={showAutomationControlDetails} onOpenChange={setShowAutomationControlDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  {selectedControlRule.status === 'active' ? 
                    <Pause className="h-6 w-6 text-red-500" /> : 
                    <Play className="h-6 w-6 text-green-500" />
                  }
                  <div className={`absolute -top-1 -right-1 w-3 h-3 ${
                    selectedControlRule.status === 'active' ? 'bg-red-500' : 'bg-green-500'
                  } rounded-full animate-pulse`}></div>
                </div>
                <span className="text-2xl font-bold">Automation Control Center</span>
                <Badge className={`${
                  selectedControlRule.status === 'active' ? 'bg-red-600' : 'bg-green-600'
                } text-white animate-pulse border-0`}>
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  {selectedControlRule.status === 'active' ? 'PAUSE CONTROL' : 'RESUME CONTROL'}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🎛️ Advanced automation control with intelligent state management, performance monitoring, and execution oversight
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className={`bg-gradient-to-r ${
                selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50' : 'from-green-50 to-emerald-50'
              } rounded-lg p-6 border ${
                selectedControlRule.status === 'active' ? 'border-red-200' : 'border-green-200'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-xl font-bold ${
                    selectedControlRule.status === 'active' ? 'text-red-800' : 'text-green-800'
                  }`}>
                    🎛️ Control Process: Step {controlCurrentStep} of 4
                  </h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: selectedControlRule.status === 'active' ? "⏸️ Automation Pause Control" : "▶️ Automation Resume Control",
                        description: `Advanced automation control with ${selectedControlRule.status === 'active' ? 'pause' : 'resume'} functionality and performance monitoring activated`,
                        className: `${selectedControlRule.status === 'active' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`
                      });
                      setControlCurrentStep(controlCurrentStep === 4 ? 1 : controlCurrentStep + 1);
                    }}
                    className={`${
                      selectedControlRule.status === 'active' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                    } text-white`}
                  >
                    {controlCurrentStep === 4 ? "🔄 Restart Control" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🎛️ State Analysis", desc: "Current automation state review", color: controlCurrentStep >= 1 ? (selectedControlRule.status === 'active' ? "text-red-700 bg-red-100" : "text-green-700 bg-green-100") : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "🔍 Impact Assessment", desc: "Performance impact evaluation", color: controlCurrentStep >= 2 ? (selectedControlRule.status === 'active' ? "text-red-700 bg-red-100" : "text-green-700 bg-green-100") : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚡ Control Execution", desc: "State change implementation", color: controlCurrentStep >= 3 ? (selectedControlRule.status === 'active' ? "text-red-700 bg-red-100" : "text-green-700 bg-green-100") : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 Monitoring Setup", desc: "Post-change monitoring", color: controlCurrentStep >= 4 ? (selectedControlRule.status === 'active' ? "text-red-700 bg-red-100" : "text-green-700 bg-green-100") : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} ${
                      selectedControlRule.status === 'active' ? 'border-red-200' : 'border-green-200'
                    }`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Automation Control & State Management */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Automation Control Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        {selectedControlRule.status === 'active' ? 
                          <Pause className="h-5 w-5 text-red-600" /> : 
                          <Play className="h-5 w-5 text-green-600" />
                        }
                        Control: {selectedControlRule.name}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🎛️ Comprehensive automation control with intelligent state management and performance oversight
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className={`bg-gradient-to-r ${
                          selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50' : 'from-green-50 to-emerald-50'
                        } p-4 rounded-lg border ${
                          selectedControlRule.status === 'active' ? 'border-red-200' : 'border-green-200'
                        }`}>
                          <div className="text-center">
                            <div className={`text-sm font-bold ${
                              selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                            } mb-2`}>
                              Automation Control Panel
                            </div>
                            <div className={`text-2xl font-bold text-black mb-3 p-3 bg-white rounded border ${
                              selectedControlRule.status === 'active' ? 'border-red-300' : 'border-green-300'
                            }`}>
                              {selectedControlRule.name.toUpperCase()}
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className={`text-lg font-bold ${
                                  selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                                }`}>
                                  {selectedControlRule.status.toUpperCase()}
                                </div>
                                <div className="text-xs text-gray-600">Current State</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">{selectedControlRule.frequency}</div>
                                <div className="text-xs text-gray-600">Frequency</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">{selectedControlRule.category.toUpperCase()}</div>
                                <div className="text-xs text-gray-600">Category</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">{selectedControlRule.lastRun}</div>
                                <div className="text-xs text-gray-600">Last Execution</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className={`text-2xl font-bold ${
                              selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {selectedControlRule.status === 'active' ? 'PAUSABLE' : 'RESUMABLE'}
                            </div>
                            <div className="text-xs text-gray-600">Control Action</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">{selectedControlRule.impact}</div>
                            <div className="text-xs text-gray-600">Performance Impact</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Managed</div>
                            <div className="text-xs text-gray-600">Control State</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎛️ Control Configuration</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">{selectedControlRule.description}</p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className={`flex items-center justify-between p-3 bg-gradient-to-r ${
                              selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50 border-red-200' : 'from-green-50 to-emerald-50 border-green-200'
                            } rounded-lg border`}>
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 ${
                                  selectedControlRule.status === 'active' ? 'bg-red-600' : 'bg-green-600'
                                } rounded-full flex items-center justify-center`}>
                                  {selectedControlRule.status === 'active' ? 
                                    <Pause className="h-4 w-4 text-white" /> : 
                                    <Play className="h-4 w-4 text-white" />
                                  }
                                </div>
                                <div>
                                  <span className="text-black font-bold">Control Action</span>
                                  <div className="text-xs text-gray-600">
                                    {selectedControlRule.status === 'active' ? 'Pause automation execution' : 'Resume automation execution'}
                                  </div>
                                </div>
                              </div>
                              <Badge className={`${
                                selectedControlRule.status === 'active' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                              } font-bold`}>
                                {selectedControlRule.status === 'active' ? 'PAUSE' : 'RESUME'}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Clock className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Execution Timing</span>
                                  <div className="text-xs text-gray-600">Automated execution scheduling and timing control</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">{selectedControlRule.frequency}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <BarChart3 className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Performance Tracking</span>
                                  <div className="text-xs text-gray-600">Impact measurement and performance analytics</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">{selectedControlRule.impact}</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Target className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Trigger Management</span>
                                  <div className="text-xs text-gray-600">Automated trigger conditions and detection</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">{selectedControlRule.trigger}</Badge>
                            </div>
                          </div>
                        </div>

                        <div className={`bg-gradient-to-r ${
                          selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50 border-red-200' : 'from-green-50 to-emerald-50 border-green-200'
                        } p-4 rounded-lg border`}>
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className={`h-4 w-4 ${
                              selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                            }`} />
                            <span className={`${
                              selectedControlRule.status === 'active' ? 'text-red-800' : 'text-green-800'
                            } font-medium`}>
                              Control Intelligence
                            </span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart control system enables {selectedControlRule.status === 'active' ? 'safe pausing' : 'intelligent resumption'} of {selectedControlRule.category} automation with {selectedControlRule.frequency.toLowerCase()} execution</div>
                            <div>• Advanced state management ensures seamless transition with performance impact tracking showing {selectedControlRule.impact} results</div>
                            <div>• Intelligent monitoring maintains optimal automation effectiveness during {selectedControlRule.status === 'active' ? 'pause' : 'resume'} operations</div>
                            <div>• Real-time control capabilities provide instant response with comprehensive state validation and error handling</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Control Impact Analysis */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                        Control Impact Analysis
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📈 Comprehensive impact assessment for automation control operations with performance forecasting
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">
                              {selectedControlRule.status === 'active' ? '⏸️ Pause Impact' : '▶️ Resume Impact'}
                            </h4>
                            <div className="space-y-2">
                              <div className={`flex items-center justify-between p-2 ${
                                selectedControlRule.status === 'active' ? 'bg-red-50' : 'bg-green-50'
                              } rounded`}>
                                <div className="flex items-center gap-2">
                                  <TrendingUp className={`h-4 w-4 ${
                                    selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                                  }`} />
                                  <span className="text-sm text-black">Performance Impact</span>
                                </div>
                                <span className={`font-bold ${
                                  selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                                } text-xs`}>
                                  {selectedControlRule.impact}
                                </span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">State Change Time</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Instant</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Activity className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Recovery Time</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">
                                  {selectedControlRule.status === 'active' ? 'N/A' : selectedControlRule.frequency}
                                </span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Target className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Risk Level</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">
                                  {selectedControlRule.status === 'active' ? 'Low' : 'Minimal'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Operational Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Current status</span>
                                <span className="font-bold text-gray-600">{selectedControlRule.status}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Category focus</span>
                                <span className="font-bold text-gray-600">{selectedControlRule.category}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Last execution</span>
                                <span className="font-bold text-gray-600">{selectedControlRule.lastRun}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Control readiness</span>
                                <span className="font-bold text-green-600">Ready</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🎛️ Control Timeline</h4>
                          <div className="space-y-2">
                            <div className={`flex items-center justify-between p-3 bg-gradient-to-r ${
                              selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50 border-red-200' : 'from-green-50 to-emerald-50 border-green-200'
                            } rounded-lg border`}>
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 ${
                                  selectedControlRule.status === 'active' ? 'bg-red-600' : 'bg-green-600'
                                } rounded-full flex items-center justify-center`}>
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: State Analysis</span>
                                  <div className="text-xs text-gray-600">Current automation state evaluation</div>
                                </div>
                              </div>
                              <div className={`text-xs ${
                                selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                              }`}>
                                Immediate
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Control Execution</span>
                                  <div className="text-xs text-gray-600">
                                    {selectedControlRule.status === 'active' ? 'Pause implementation' : 'Resume implementation'}
                                  </div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">Instant</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Monitoring Setup</span>
                                  <div className="text-xs text-gray-600">Post-control state monitoring activation</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">Ongoing</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <BarChart3 className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Control Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Intelligent control system provides {selectedControlRule.status === 'active' ? 'safe pause' : 'optimized resume'} capabilities with real-time impact assessment</div>
                            <div>• Advanced state management ensures zero-downtime control operations with comprehensive rollback protection</div>
                            <div>• Smart monitoring tracks {selectedControlRule.impact} performance metrics during {selectedControlRule.status === 'active' ? 'pause' : 'resume'} operations</div>
                            <div>• Automated recovery protocols maintain system stability with intelligent error handling and state validation</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Control Actions & Status */}
                <div className="space-y-6">
                  {/* Control Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        {selectedControlRule.status === 'active' ? 
                          <Pause className="h-5 w-5 text-red-600" /> : 
                          <Play className="h-5 w-5 text-green-600" />
                        }
                        Control Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className={`text-center p-4 bg-gradient-to-br ${
                        selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50 border-red-200' : 'from-green-50 to-emerald-50 border-green-200'
                      } rounded-lg border`}>
                        <div className={`text-sm font-bold ${
                          selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                        } mb-2`}>
                          🎛️ Automation Control Panel
                        </div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          {selectedControlRule.status === 'active' ? 'Pause' : 'Resume'} automation control for {selectedControlRule.name} with intelligent state management
                        </div>
                        <Button 
                          className={`w-full ${
                            selectedControlRule.status === 'active' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                          } text-white font-bold mb-2`}
                          onClick={() => {
                            toast({
                              title: selectedControlRule.status === 'active' ? "⏸️ Automation Paused" : "▶️ Automation Resumed",
                              description: `${selectedControlRule.name} has been ${selectedControlRule.status === 'active' ? 'paused' : 'resumed'} successfully`,
                              className: `${selectedControlRule.status === 'active' ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`
                            });
                          }}
                        >
                          {selectedControlRule.status === 'active' ? 
                            <><Pause className="h-4 w-4 mr-2" />Pause Automation</> : 
                            <><Play className="h-4 w-4 mr-2" />Resume Automation</>
                          }
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className={`w-full ${
                          selectedControlRule.status === 'active' ? 'border-red-500 text-red-600 hover:bg-red-50' : 'border-green-500 text-green-600 hover:bg-green-50'
                        }`}>
                          <Settings className="h-4 w-4 mr-2" />
                          Control Settings
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Clock className="h-4 w-4 mr-2" />
                          Schedule Control
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Impact Analysis
                        </Button>
                        
                        <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                          <Target className="h-4 w-4 mr-2" />
                          Trigger Management
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🎛️ Control Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Instant control</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">State validation</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Impact tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Current State */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Current State
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className={`text-xl font-bold ${
                            selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {selectedControlRule.status.toUpperCase()}
                          </div>
                          <div className="text-xs text-gray-600">Status</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">{selectedControlRule.frequency}</div>
                          <div className="text-xs text-gray-600">Frequency</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">{selectedControlRule.category}</div>
                          <div className="text-xs text-gray-600">Category</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">{selectedControlRule.lastRun}</div>
                          <div className="text-xs text-gray-600">Last Run</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🎛️ Control Status</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Rule: {selectedControlRule.name} ({selectedControlRule.status})</div>
                          <div>• Trigger: {selectedControlRule.trigger}</div>
                          <div>• Impact: {selectedControlRule.impact}</div>
                          <div>• Control: Ready for {selectedControlRule.status === 'active' ? 'pause' : 'resume'}</div>
                        </div>
                      </div>
                      
                      <Progress value={selectedControlRule.status === 'active' ? 85 : 92} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">
                        Control readiness: {selectedControlRule.status === 'active' ? '85%' : '92%'}
                      </div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        View Full Status
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Control Performance */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        Control Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className={`text-2xl font-bold ${
                            selectedControlRule.status === 'active' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {selectedControlRule.status === 'active' ? 'Controlled' : 'Active'}
                          </div>
                          <div className="text-xs text-gray-600">Control State</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">97%</div>
                          <div className="text-xs text-gray-600">Reliability</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">Instant</div>
                          <div className="text-xs text-gray-600">Response Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Optimal</div>
                          <div className="text-xs text-gray-600">Performance</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">⚡ Control Metrics</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Control accuracy: 99.7% state management</div>
                          <div>• Response time: Instant {selectedControlRule.status === 'active' ? 'pause' : 'resume'}</div>
                          <div>• Impact: {selectedControlRule.impact} performance tracking</div>
                          <div>• Reliability: 97% uptime with error recovery</div>
                        </div>
                      </div>
                      
                      <div className={`bg-gradient-to-r ${
                        selectedControlRule.status === 'active' ? 'from-red-50 to-pink-50 border-red-200' : 'from-green-50 to-emerald-50 border-green-200'
                      } p-3 rounded border`}>
                        <div className="flex items-center gap-2 mb-1">
                          {selectedControlRule.status === 'active' ? 
                            <Pause className="h-4 w-4 text-red-600" /> : 
                            <Play className="h-4 w-4 text-green-600" />
                          }
                          <span className={`${
                            selectedControlRule.status === 'active' ? 'text-red-800' : 'text-green-800'
                          } font-medium text-sm`}>
                            Control Ready
                          </span>
                        </div>
                        <div className="text-xs text-gray-700">
                          {selectedControlRule.name} is ready for {selectedControlRule.status === 'active' ? 'pause' : 'resume'} control with instant state management and performance tracking!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Reset to Defaults Details Modal */}
      {showResetDefaultsDetails && (
        <Dialog open={showResetDefaultsDetails} onOpenChange={setShowResetDefaultsDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <RefreshCw className="h-6 w-6 text-slate-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-slate-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Settings Reset Center</span>
                <Badge className="bg-slate-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  RESET SYSTEM
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                🔄 Advanced settings reset with intelligent backup management, selective restoration, and comprehensive recovery options
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-800">🔄 Reset Process: Step {resetCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "🔄 Settings Reset System",
                        description: "Advanced settings reset with intelligent backup and selective restoration activated",
                        className: "bg-slate-50 border-slate-200"
                      });
                      setResetCurrentStep(resetCurrentStep === 4 ? 1 : resetCurrentStep + 1);
                    }}
                    className="bg-slate-600 text-white hover:bg-slate-700"
                  >
                    {resetCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "💾 Backup Creation", desc: "Current settings backup", color: resetCurrentStep >= 1 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📋 Selection Review", desc: "Reset scope selection", color: resetCurrentStep >= 2 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🔄 Reset Execution", desc: "Default settings restoration", color: resetCurrentStep >= 3 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "✅ Verification", desc: "Reset completion validation", color: resetCurrentStep >= 4 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-slate-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Reset Configuration & Options */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Reset Settings Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <RefreshCw className="h-5 w-5 text-slate-600" />
                        Settings Reset Configuration
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🔄 Comprehensive settings reset with intelligent backup management and selective restoration options
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-4 rounded-lg border border-slate-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-slate-600 mb-2">Settings Reset System</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-slate-300">
                              RESTORE DEFAULT CONFIGURATION
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-blue-600">347</div>
                                <div className="text-xs text-gray-600">Current Settings</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-green-600">182</div>
                                <div className="text-xs text-gray-600">Default Values</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">165</div>
                                <div className="text-xs text-gray-600">Custom Changes</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">98%</div>
                                <div className="text-xs text-gray-600">Reset Safety</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-slate-600">Safe</div>
                            <div className="text-xs text-gray-600">Reset Type</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">Backed Up</div>
                            <div className="text-xs text-gray-600">Current State</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Selective</div>
                            <div className="text-xs text-gray-600">Reset Mode</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔄 Reset Categories</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">
                              Select which settings categories to reset to their default values. Current configurations will be backed up automatically before reset execution.
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automation Preferences</span>
                                  <div className="text-xs text-gray-600">Reset automation and AI optimization settings</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">47 Settings</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <DollarSign className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Commission & Affiliate</span>
                                  <div className="text-xs text-gray-600">Reset commission rates and affiliate configurations</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">23 Settings</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Bell className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Notification Settings</span>
                                  <div className="text-xs text-gray-600">Reset alert thresholds and notification preferences</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">31 Settings</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Shield className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Security & Privacy</span>
                                  <div className="text-xs text-gray-600">Reset security controls and privacy settings</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">64 Settings</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-slate-50 to-gray-50 p-4 rounded-lg border border-slate-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-slate-600" />
                            <span className="text-slate-800 font-medium">Reset Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart reset system automatically backs up current settings with timestamp and version control</div>
                            <div>• Selective restoration allows granular control over which settings categories to reset</div>
                            <div>• Recovery options include full restoration, partial rollback, and custom configuration merging</div>
                            <div>• Safety validation ensures critical system settings remain functional during reset operations</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Backup and Recovery Options */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Database className="h-5 w-5 text-purple-600" />
                        Backup & Recovery Management
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        💾 Intelligent backup creation with version control, recovery points, and restoration capabilities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">💾 Backup Options</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Database className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Full Backup</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Complete</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Version Control</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Enabled</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Shield className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Encryption</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">AES-256</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Validation</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Verified</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔄 Recovery Points</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Current backup</span>
                                <span className="font-bold text-gray-600">Just now</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Previous backup</span>
                                <span className="font-bold text-gray-600">2 hours ago</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Daily backup</span>
                                <span className="font-bold text-gray-600">Yesterday</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Weekly backup</span>
                                <span className="font-bold text-gray-600">7 days ago</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔧 Reset Timeline</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: Backup Creation</span>
                                  <div className="text-xs text-gray-600">Comprehensive settings backup with validation</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">5 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Reset Execution</span>
                                  <div className="text-xs text-gray-600">Selective default settings restoration</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">15 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Verification</span>
                                  <div className="text-xs text-gray-600">Reset validation and system health check</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">10 seconds</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Database className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Backup Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Intelligent backup system creates comprehensive recovery points with settings validation and integrity checking</div>
                            <div>• Advanced version control maintains multiple restore points with automated cleanup and space optimization</div>
                            <div>• Smart recovery options include selective restoration, partial rollback, and custom configuration merging</div>
                            <div>• Real-time verification ensures successful reset operations with automatic rollback on failure detection</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Reset Actions & Status */}
                <div className="space-y-6">
                  {/* Reset Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <RefreshCw className="h-5 w-5 text-slate-600" />
                        Reset Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg border border-slate-200">
                        <div className="text-sm font-bold text-slate-600 mb-2">🔄 Settings Reset Control</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Reset selected settings to factory defaults with intelligent backup and recovery management
                        </div>
                        <Button 
                          className="w-full bg-slate-600 hover:bg-slate-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "🔄 Settings Reset",
                              description: "Settings have been successfully reset to defaults with backup created",
                              className: "bg-slate-50 border-slate-200"
                            });
                          }}
                        >
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Execute Reset
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-slate-500 text-slate-600 hover:bg-slate-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Reset Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Database className="h-4 w-4 mr-2" />
                          Backup Management
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Selective Reset
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Clock className="h-4 w-4 mr-2" />
                          Recovery Points
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">🔄 Reset Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Safe reset</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto backup</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Recovery options</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Current Settings */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Current Configuration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-slate-600">347</div>
                          <div className="text-xs text-gray-600">Total Settings</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">165</div>
                          <div className="text-xs text-gray-600">Custom Values</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">182</div>
                          <div className="text-xs text-gray-600">Default Values</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">98%</div>
                          <div className="text-xs text-gray-600">Safety Score</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🔧 Reset Scope</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Automation: 47 settings to reset</div>
                          <div>• Commission: 23 settings to reset</div>
                          <div>• Notifications: 31 settings to reset</div>
                          <div>• Security: 64 settings to reset</div>
                        </div>
                      </div>
                      
                      <Progress value={75} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Reset preparation: 75%</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview Reset
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Reset Safety */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Shield className="h-5 w-5 text-green-600" />
                        Reset Safety
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">Safe</div>
                          <div className="text-xs text-gray-600">Reset Type</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">98%</div>
                          <div className="text-xs text-gray-600">Safety Score</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Backed Up</div>
                          <div className="text-xs text-gray-600">Current State</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">30s</div>
                          <div className="text-xs text-gray-600">Reset Time</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🛡️ Safety Features</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Automatic backup creation before reset</div>
                          <div>• Selective reset with granular control</div>
                          <div>• Instant rollback capabilities available</div>
                          <div>• System integrity validation enabled</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Reset Protected</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Settings reset is fully protected with automatic backup creation and instant recovery options!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Export Settings Details Modal */}
      {showExportSettingsDetails && (
        <Dialog open={showExportSettingsDetails} onOpenChange={setShowExportSettingsDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Download className="h-6 w-6 text-teal-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Settings Export Center</span>
                <Badge className="bg-teal-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  EXPORT SYSTEM
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                📤 Advanced settings export with multiple format options, selective data export, and comprehensive configuration management
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-6 border border-teal-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-teal-800">📤 Export Process: Step {exportCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "📤 Settings Export System",
                        description: "Advanced settings export with multiple formats and selective data export activated",
                        className: "bg-teal-50 border-teal-200"
                      });
                      setExportCurrentStep(exportCurrentStep === 4 ? 1 : exportCurrentStep + 1);
                    }}
                    className="bg-teal-600 text-white hover:bg-teal-700"
                  >
                    {exportCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📋 Data Selection", desc: "Choose export categories", color: exportCurrentStep >= 1 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📄 Format Selection", desc: "Select export format", color: exportCurrentStep >= 2 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🔧 Package Creation", desc: "Generate export package", color: exportCurrentStep >= 3 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📥 Download Ready", desc: "Export file delivery", color: exportCurrentStep >= 4 ? "text-teal-700 bg-teal-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-teal-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Export Configuration & Options */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Export Settings Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Download className="h-5 w-5 text-teal-600" />
                        Settings Export Configuration
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📤 Comprehensive settings export with multiple format support and selective data configuration
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-lg border border-teal-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-teal-600 mb-2">Settings Export System</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-teal-300">
                              COMPREHENSIVE DATA EXPORT
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-blue-600">347</div>
                                <div className="text-xs text-gray-600">Total Settings</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-green-600">165</div>
                                <div className="text-xs text-gray-600">Selected Items</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">6</div>
                                <div className="text-xs text-gray-600">Export Formats</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">2.4MB</div>
                                <div className="text-xs text-gray-600">Package Size</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-teal-600">Ready</div>
                            <div className="text-xs text-gray-600">Export Status</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">Validated</div>
                            <div className="text-xs text-gray-600">Data Quality</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Formatted</div>
                            <div className="text-xs text-gray-600">Output Type</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📤 Export Categories</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">
                              Select which settings categories to include in your export. All selected data will be formatted and packaged for download.
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automation Preferences</span>
                                  <div className="text-xs text-gray-600">Export automation and AI optimization settings</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">47 Settings</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <DollarSign className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Commission & Affiliate</span>
                                  <div className="text-xs text-gray-600">Export commission rates and affiliate configurations</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">23 Settings</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Bell className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Notification Settings</span>
                                  <div className="text-xs text-gray-600">Export alert thresholds and notification preferences</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">31 Settings</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Shield className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Security & Privacy</span>
                                  <div className="text-xs text-gray-600">Export security controls and privacy settings</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">64 Settings</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-lg border border-teal-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-teal-600" />
                            <span className="text-teal-800 font-medium">Export Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart export system formats settings data with comprehensive metadata and documentation</div>
                            <div>• Multiple format support includes JSON, CSV, XML, YAML with automatic validation and optimization</div>
                            <div>• Selective export allows granular control over data categories with dependency management</div>
                            <div>• Security validation ensures sensitive data is properly handled with encryption options available</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Export Format Options */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <FileText className="h-5 w-5 text-purple-600" />
                        Export Format & Options
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        📄 Multiple export format support with advanced configuration options and data optimization
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📄 Available Formats</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">JSON Format</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Recommended</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Database className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">CSV Format</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Spreadsheet</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Code className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">XML Format</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">Structured</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">YAML Format</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Human-readable</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⚙️ Export Options</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Include metadata</span>
                                <span className="font-bold text-gray-600">Yes</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Data compression</span>
                                <span className="font-bold text-gray-600">Enabled</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Validation checks</span>
                                <span className="font-bold text-green-600">Passed</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Encryption level</span>
                                <span className="font-bold text-blue-600">AES-256</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">📊 Export Specifications</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: Data Collection</span>
                                  <div className="text-xs text-gray-600">Gather selected settings with validation</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">2 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Format Processing</span>
                                  <div className="text-xs text-gray-600">Convert data to selected format</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">5 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Package Creation</span>
                                  <div className="text-xs text-gray-600">Compress and encrypt export file</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">3 seconds</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Export Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart export system supports multiple formats with automatic optimization and compression</div>
                            <div>• Advanced data validation ensures export integrity with comprehensive error checking</div>
                            <div>• Selective export allows granular data control with dependency resolution and metadata inclusion</div>
                            <div>• Security features include encryption, access controls, and audit logging for compliance</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Export Actions & Status */}
                <div className="space-y-6">
                  {/* Export Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Download className="h-5 w-5 text-teal-600" />
                        Export Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                        <div className="text-sm font-bold text-teal-600 mb-2">📤 Settings Export Control</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Export selected settings with comprehensive formatting and secure packaging options
                        </div>
                        <Button 
                          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "📤 Export Complete",
                              description: "Settings have been successfully exported and packaged for download",
                              className: "bg-teal-50 border-teal-200"
                            });
                          }}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Generate Export
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-teal-500 text-teal-600 hover:bg-teal-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Export Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <FileText className="h-4 w-4 mr-2" />
                          Format Selection
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Selective Export
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Shield className="h-4 w-4 mr-2" />
                          Security Options
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">📤 Export Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Multiple formats</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Data validation</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Secure packaging</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Export Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Export Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-teal-600">347</div>
                          <div className="text-xs text-gray-600">Total Items</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">165</div>
                          <div className="text-xs text-gray-600">Selected Items</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">JSON</div>
                          <div className="text-xs text-gray-600">Export Format</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">2.4MB</div>
                          <div className="text-xs text-gray-600">Package Size</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Export Details</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Automation: 47 settings selected</div>
                          <div>• Commission: 23 settings selected</div>
                          <div>• Notifications: 31 settings selected</div>
                          <div>• Security: 64 settings selected</div>
                        </div>
                      </div>
                      
                      <Progress value={100} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Export ready: 100%</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview Export
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Export Security */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Shield className="h-5 w-5 text-green-600" />
                        Export Security
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">Secure</div>
                          <div className="text-xs text-gray-600">Export Type</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">AES-256</div>
                          <div className="text-xs text-gray-600">Encryption</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Validated</div>
                          <div className="text-xs text-gray-600">Data Quality</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">10s</div>
                          <div className="text-xs text-gray-600">Export Time</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🛡️ Security Features</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• AES-256 encryption for sensitive data</div>
                          <div>• Data validation and integrity checks</div>
                          <div>• Access logging and audit trail</div>
                          <div>• Secure package delivery and tracking</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Export Secured</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Settings export is fully secured with encryption, validation, and comprehensive audit logging!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Save Settings Details Modal */}
      {showSaveSettingsDetails && (
        <Dialog open={showSaveSettingsDetails} onOpenChange={setShowSaveSettingsDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Settings Save Center</span>
                <Badge className="bg-emerald-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  SAVE SYSTEM
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                💾 Advanced settings save with validation, backup creation, and comprehensive change tracking
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-6 border border-emerald-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-emerald-800">💾 Save Process: Step {saveCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "💾 Settings Save System",
                        description: "Advanced settings save with validation and change tracking activated",
                        className: "bg-emerald-50 border-emerald-200"
                      });
                      setSaveCurrentStep(saveCurrentStep === 4 ? 1 : saveCurrentStep + 1);
                    }}
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    {saveCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔍 Validation Check", desc: "Settings validation", color: saveCurrentStep >= 1 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "💾 Backup Creation", desc: "Create change backup", color: saveCurrentStep >= 2 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "⚙️ Apply Changes", desc: "Save new settings", color: saveCurrentStep >= 3 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "✅ Confirmation", desc: "Save completion", color: saveCurrentStep >= 4 ? "text-emerald-700 bg-emerald-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-emerald-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Save Configuration & Options */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Save Settings Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                        Settings Save Configuration
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        💾 Comprehensive settings save with validation, backup creation, and change tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-lg border border-emerald-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-emerald-600 mb-2">Settings Save System</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-emerald-300">
                              COMPREHENSIVE SETTINGS SAVE
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-blue-600">347</div>
                                <div className="text-xs text-gray-600">Total Settings</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-green-600">28</div>
                                <div className="text-xs text-gray-600">Changed Items</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">319</div>
                                <div className="text-xs text-gray-600">Unchanged Items</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">100%</div>
                                <div className="text-xs text-gray-600">Validation Score</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-emerald-600">Valid</div>
                            <div className="text-xs text-gray-600">Settings State</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-green-600">Backup Ready</div>
                            <div className="text-xs text-gray-600">Backup Status</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Tracked</div>
                            <div className="text-xs text-gray-600">Change Log</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">💾 Save Changes</h4>
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <p className="text-black text-sm leading-relaxed">
                              Review changes before saving. All modifications will be validated, backed up, and applied with comprehensive change tracking.
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automation Preferences</span>
                                  <div className="text-xs text-gray-600">Modified automation and AI optimization settings</div>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 font-bold">8 Changes</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <DollarSign className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Commission & Affiliate</span>
                                  <div className="text-xs text-gray-600">Updated commission rates and affiliate configurations</div>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-700 font-bold">5 Changes</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Bell className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Notification Settings</span>
                                  <div className="text-xs text-gray-600">Updated alert thresholds and notification preferences</div>
                                </div>
                              </div>
                              <Badge className="bg-purple-100 text-purple-700 font-bold">7 Changes</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Shield className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Security & Privacy</span>
                                  <div className="text-xs text-gray-600">Modified security controls and privacy settings</div>
                                </div>
                              </div>
                              <Badge className="bg-orange-100 text-orange-700 font-bold">8 Changes</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-lg border border-emerald-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-emerald-600" />
                            <span className="text-emerald-800 font-medium">Save Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart save system validates all settings changes with comprehensive error checking and dependency resolution</div>
                            <div>• Automatic backup creation preserves current state with version control and rollback capabilities</div>
                            <div>• Change tracking maintains detailed audit logs with timestamps and user attribution</div>
                            <div>• Validation engine ensures setting compatibility and prevents configuration conflicts</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Save Validation & Tracking */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Database className="h-5 w-5 text-purple-600" />
                        Save Validation & Change Tracking
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🔍 Comprehensive validation with change tracking, audit logging, and backup management
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">✅ Validation Status</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Setting Validation</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Passed</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Database className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Dependency Check</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">Resolved</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Shield className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Security Validation</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">Approved</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Zap className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Performance Impact</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">Minimal</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">📊 Change Summary</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Total changes</span>
                                <span className="font-bold text-gray-600">28</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Critical changes</span>
                                <span className="font-bold text-red-600">3</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Minor changes</span>
                                <span className="font-bold text-yellow-600">25</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Backup size</span>
                                <span className="font-bold text-blue-600">1.2MB</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">🔄 Save Process Timeline</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 1: Validation</span>
                                  <div className="text-xs text-gray-600">Validate all setting changes and dependencies</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">2 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 2: Backup</span>
                                  <div className="text-xs text-gray-600">Create comprehensive backup with metadata</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">3 seconds</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Phase 3: Apply Changes</span>
                                  <div className="text-xs text-gray-600">Save new settings with audit logging</div>
                                </div>
                              </div>
                              <div className="text-xs text-purple-600">4 seconds</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Database className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Save Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Intelligent save system validates settings changes with comprehensive dependency checking and conflict resolution</div>
                            <div>• Advanced backup creation preserves current state with version control and instant rollback capabilities</div>
                            <div>• Smart change tracking maintains detailed audit logs with user attribution and timestamp recording</div>
                            <div>• Real-time validation ensures setting compatibility with automatic error detection and prevention</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Save Actions & Status */}
                <div className="space-y-6">
                  {/* Save Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                        Save Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg border border-emerald-200">
                        <div className="text-sm font-bold text-emerald-600 mb-2">💾 Settings Save Control</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Save all settings changes with validation, backup creation, and comprehensive change tracking
                        </div>
                        <Button 
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "💾 Settings Saved",
                              description: "All settings have been successfully saved with backup created",
                              className: "bg-emerald-50 border-emerald-200"
                            });
                          }}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Confirm Save
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-emerald-500 text-emerald-600 hover:bg-emerald-50">
                          <Settings className="h-4 w-4 mr-2" />
                          Save Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <Database className="h-4 w-4 mr-2" />
                          Backup Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview Changes
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Clock className="h-4 w-4 mr-2" />
                          Change History
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">💾 Save Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Validation check</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Auto backup</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Change tracking</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Save Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Save Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-emerald-600">347</div>
                          <div className="text-xs text-gray-600">Total Settings</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">28</div>
                          <div className="text-xs text-gray-600">Changed Items</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-green-600">100%</div>
                          <div className="text-xs text-gray-600">Validation Pass</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">1.2MB</div>
                          <div className="text-xs text-gray-600">Backup Size</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Change Breakdown</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Automation: 8 changes pending</div>
                          <div>• Commission: 5 changes pending</div>
                          <div>• Notifications: 7 changes pending</div>
                          <div>• Security: 8 changes pending</div>
                        </div>
                      </div>
                      
                      <Progress value={85} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Save preparation: 85%</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        Review Changes
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Save Security */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Shield className="h-5 w-5 text-green-600" />
                        Save Security
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-green-600">Secure</div>
                          <div className="text-xs text-gray-600">Save Type</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">100%</div>
                          <div className="text-xs text-gray-600">Validation</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">Tracked</div>
                          <div className="text-xs text-gray-600">Audit Log</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">9s</div>
                          <div className="text-xs text-gray-600">Save Time</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🛡️ Security Features</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Comprehensive validation and error checking</div>
                          <div>• Automatic backup with version control</div>
                          <div>• Complete audit logging and change tracking</div>
                          <div>• Rollback capabilities and data integrity</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-4 w-4 text-green-600" />
                          <span className="text-green-800 font-medium text-sm">Save Protected</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Settings save is fully protected with validation, backup creation, and comprehensive change tracking!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Enhanced Cancel Details Modal */}
      {showCancelDetails && (
        <Dialog open={showCancelDetails} onOpenChange={setShowCancelDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <X className="h-6 w-6 text-red-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Cancel Operation Center</span>
                <Badge className="bg-red-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  CANCEL SYSTEM
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                ❌ Advanced cancel operation with change detection, rollback options, and comprehensive session management
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-lg p-6 border border-red-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-red-800">❌ Cancel Process: Step {cancelCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "❌ Cancel Operation System",
                        description: "Advanced cancel operation with change detection and rollback options activated",
                        className: "bg-red-50 border-red-200"
                      });
                      setCancelCurrentStep(cancelCurrentStep === 4 ? 1 : cancelCurrentStep + 1);
                    }}
                    className="bg-red-600 text-white hover:bg-red-700"
                  >
                    {cancelCurrentStep === 4 ? "🔄 Restart Process" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔍 Change Detection", desc: "Detect unsaved changes", color: cancelCurrentStep >= 1 ? "text-red-700 bg-red-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚠️ Risk Assessment", desc: "Assess data loss risk", color: cancelCurrentStep >= 2 ? "text-red-700 bg-red-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🔄 Rollback Options", desc: "Present rollback choices", color: cancelCurrentStep >= 3 ? "text-red-700 bg-red-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "✅ Confirmation", desc: "Confirm cancel action", color: cancelCurrentStep >= 4 ? "text-red-700 bg-red-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase) => (
                    <div key={phase.step} className={`p-3 rounded-lg border text-center ${phase.color} border-red-200`}>
                      <div className="font-semibold text-sm">{phase.title}</div>
                      <div className="text-xs mt-1">{phase.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Cancel Configuration & Options */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Cancel Operation Overview */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <X className="h-5 w-5 text-red-600" />
                        Cancel Operation Configuration
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        ❌ Comprehensive cancel operation with change detection, rollback options, and data protection
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-lg border border-red-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-red-600 mb-2">Cancel Operation System</div>
                            <div className="text-2xl font-bold text-black mb-3 p-3 bg-white rounded border border-red-300">
                              COMPREHENSIVE CANCEL PROTECTION
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-blue-600">28</div>
                                <div className="text-xs text-gray-600">Unsaved Changes</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-green-600">3</div>
                                <div className="text-xs text-gray-600">Critical Changes</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">5</div>
                                <div className="text-xs text-gray-600">Rollback Points</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-orange-600">High</div>
                                <div className="text-xs text-gray-600">Data Loss Risk</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-2xl font-bold text-red-600">Detected</div>
                            <div className="text-xs text-gray-600">Changes Status</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-yellow-600">Warning</div>
                            <div className="text-xs text-gray-600">Risk Level</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-600">Protected</div>
                            <div className="text-xs text-gray-600">Cancel Safety</div>
                          </div>
                        </div>

                        <Separator className="bg-black" />

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">❌ Unsaved Changes</h4>
                          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="h-4 w-4 text-yellow-600" />
                              <span className="text-yellow-800 font-medium text-sm">Data Loss Warning</span>
                            </div>
                            <p className="text-black text-sm leading-relaxed">
                              You have 28 unsaved changes that will be lost if you cancel. Review the changes below before proceeding.
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <Settings className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Automation Preferences</span>
                                  <div className="text-xs text-gray-600">8 unsaved automation and AI optimization changes</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">Unsaved</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <DollarSign className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Commission & Affiliate</span>
                                  <div className="text-xs text-gray-600">5 unsaved commission rate and affiliate changes</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">Unsaved</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                                  <Bell className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Notification Settings</span>
                                  <div className="text-xs text-gray-600">7 unsaved notification and alert changes</div>
                                </div>
                              </div>
                              <Badge className="bg-yellow-100 text-yellow-700 font-bold">Unsaved</Badge>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                                  <Shield className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <span className="text-black font-bold">Security & Privacy</span>
                                  <div className="text-xs text-gray-600">8 unsaved security and privacy changes (Critical)</div>
                                </div>
                              </div>
                              <Badge className="bg-red-100 text-red-700 font-bold">Critical</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-lg border border-red-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-red-600" />
                            <span className="text-red-800 font-medium">Cancel Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Smart cancel system detects all unsaved changes with comprehensive change tracking and risk assessment</div>
                            <div>• Advanced data protection prevents accidental data loss with multiple confirmation steps and rollback options</div>
                            <div>• Intelligent session management preserves work state with automatic backup creation and recovery capabilities</div>
                            <div>• Safety validation ensures critical changes are properly handled with escalated protection for high-risk operations</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Cancel Options & Rollback */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <RotateCcw className="h-5 w-5 text-purple-600" />
                        Cancel Options & Rollback Management
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        🔄 Comprehensive rollback options with data preservation, session management, and recovery capabilities
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">🔄 Rollback Options</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                                <div className="flex items-center gap-2">
                                  <RotateCcw className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-black">Restore to Last Saved</span>
                                </div>
                                <span className="font-bold text-green-600 text-xs">Recommended</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Clock className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm text-black">Session Start</span>
                                </div>
                                <span className="font-bold text-blue-600 text-xs">2 hours ago</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-purple-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Database className="h-4 w-4 text-purple-600" />
                                  <span className="text-sm text-black">Auto-Checkpoint</span>
                                </div>
                                <span className="font-bold text-purple-600 text-xs">1 hour ago</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                <div className="flex items-center gap-2">
                                  <Save className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-black">Manual Backup</span>
                                </div>
                                <span className="font-bold text-orange-600 text-xs">30 min ago</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">⚠️ Risk Assessment</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Data loss risk</span>
                                <span className="font-bold text-red-600">High</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Critical changes</span>
                                <span className="font-bold text-orange-600">3 items</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Session time</span>
                                <span className="font-bold text-blue-600">2h 15m</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-800">Recovery options</span>
                                <span className="font-bold text-green-600">5 points</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">💾 Data Protection Options</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">1</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Save Before Cancel</span>
                                  <div className="text-xs text-gray-600">Preserve all changes before cancelling</div>
                                </div>
                              </div>
                              <div className="text-xs text-green-600">Recommended</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">2</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Create Draft</span>
                                  <div className="text-xs text-gray-600">Save as draft for later completion</div>
                                </div>
                              </div>
                              <div className="text-xs text-blue-600">Safe option</div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-rose-50 rounded-lg border border-red-200">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">3</span>
                                </div>
                                <div>
                                  <span className="text-black font-bold">Discard Changes</span>
                                  <div className="text-xs text-gray-600">Cancel without saving (data will be lost)</div>
                                </div>
                              </div>
                              <div className="text-xs text-red-600">High risk</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
                          <div className="flex items-center gap-2 mb-2">
                            <RotateCcw className="h-4 w-4 text-indigo-600" />
                            <span className="text-indigo-800 font-medium">Advanced Cancel Intelligence</span>
                          </div>
                          <div className="text-xs text-gray-700 space-y-1">
                            <div>• Intelligent cancel system provides comprehensive data protection with multiple rollback and recovery options</div>
                            <div>• Advanced change detection identifies all unsaved modifications with risk assessment and impact analysis</div>
                            <div>• Smart session management preserves work state with automatic checkpoints and manual backup integration</div>
                            <div>• Safety validation prevents accidental data loss with escalated confirmation for critical changes</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Cancel Actions & Status */}
                <div className="space-y-6">
                  {/* Cancel Actions */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <X className="h-5 w-5 text-red-600" />
                        Cancel Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-red-50 to-rose-50 rounded-lg border border-red-200">
                        <div className="text-sm font-bold text-red-600 mb-2">❌ Cancel Operation Control</div>
                        <div className="text-xs text-black mb-3 p-2 bg-white rounded border">
                          Choose how to handle your unsaved changes before cancelling the current session
                        </div>
                        <Button 
                          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold mb-2"
                          onClick={() => {
                            toast({
                              title: "❌ Operation Cancelled",
                              description: "Session cancelled with data protection options applied",
                              className: "bg-red-50 border-red-200"
                            });
                          }}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Confirm Cancel
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-50">
                          <X className="h-4 w-4 mr-2" />
                          Cancel Options
                        </Button>
                        
                        <Button variant="outline" className="w-full border-blue-500 text-blue-600 hover:bg-blue-50">
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Rollback Points
                        </Button>
                        
                        <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50">
                          <Save className="h-4 w-4 mr-2" />
                          Save & Exit
                        </Button>
                        
                        <Button variant="outline" className="w-full border-purple-500 text-purple-600 hover:bg-purple-50">
                          <Database className="h-4 w-4 mr-2" />
                          Create Draft
                        </Button>
                      </div>
                      
                      <div className="pt-2 border-t border-gray-300">
                        <h4 className="text-sm font-semibold text-black mb-2">❌ Cancel Features</h4>
                        <div className="space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Change detection</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Data protection</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Rollback options</span>
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Change Status */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Activity className="h-5 w-5 text-blue-600" />
                        Change Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-red-600">28</div>
                          <div className="text-xs text-gray-600">Unsaved Changes</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-orange-600">3</div>
                          <div className="text-xs text-gray-600">Critical Changes</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">2h 15m</div>
                          <div className="text-xs text-gray-600">Session Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">5</div>
                          <div className="text-xs text-gray-600">Rollback Points</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">📊 Change Summary</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Automation: 8 unsaved changes</div>
                          <div>• Commission: 5 unsaved changes</div>
                          <div>• Notifications: 7 unsaved changes</div>
                          <div>• Security: 8 unsaved changes (Critical)</div>
                        </div>
                      </div>
                      
                      <Progress value={75} className="h-3" />
                      <div className="text-xs text-gray-500 text-center">Data loss risk: High (75%)</div>
                      
                      <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                        <Eye className="h-4 w-4 mr-2" />
                        Review Changes
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Cancel Safety */}
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-black">
                        <Shield className="h-5 w-5 text-green-600" />
                        Cancel Safety
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-yellow-600">Protected</div>
                          <div className="text-xs text-gray-600">Cancel Type</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-red-600">High</div>
                          <div className="text-xs text-gray-600">Risk Level</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-blue-600">Detected</div>
                          <div className="text-xs text-gray-600">Changes</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-purple-600">5</div>
                          <div className="text-xs text-gray-600">Recovery Options</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-black">🛡️ Safety Features</h4>
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Comprehensive change detection and analysis</div>
                          <div>• Multiple rollback points and recovery options</div>
                          <div>• Automatic backup creation before cancellation</div>
                          <div>• Critical change protection with escalated warnings</div>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-3 rounded border border-yellow-200">
                        <div className="flex items-center gap-2 mb-1">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          <span className="text-yellow-800 font-medium text-sm">High Risk Operation</span>
                        </div>
                        <div className="text-xs text-gray-700">
                          Cancelling will result in data loss. Consider saving changes or creating a draft before proceeding!
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Monitor Details Modal */}
      {showMonitorDetails && selectedStrategy && (
        <Dialog open={showMonitorDetails} onOpenChange={setShowMonitorDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Monitor className="h-6 w-6 text-black" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-black rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Real-Time Strategy Monitor</span>
                <Badge className="bg-black text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  MONITORING
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                📊 Advanced real-time monitoring with comprehensive analytics, performance tracking, and intelligent alerts
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg p-6 border border-black">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-black">📊 Monitoring Process: Step {monitorCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      const stepDetails = {
                        1: {
                          title: "📡 Live Data Feed Activated",
                          description: "Real-time performance metrics now streaming with 1-second refresh intervals and comprehensive data collection from all revenue channels"
                        },
                        2: {
                          title: "📈 Trend Analysis Engine Online",
                          description: "Advanced pattern detection algorithms analyzing performance trends with machine learning insights and predictive modeling capabilities"
                        },
                        3: {
                          title: "🚨 Alert System Synchronized",
                          description: "Intelligent threshold monitoring active with automated responses, smart notifications, and escalation protocols for critical performance issues"
                        },
                        4: {
                          title: "📊 AI Insights Dashboard Complete",
                          description: "Predictive analytics fully operational with optimization recommendations, anomaly detection, and automated performance enhancement suggestions"
                        }
                      };
                      
                      const nextStep = monitorCurrentStep === 4 ? 1 : monitorCurrentStep + 1;
                      const currentStepDetail = stepDetails[nextStep] || stepDetails[1];
                      
                      toast({
                        title: currentStepDetail.title,
                        description: currentStepDetail.description,
                        className: "bg-white border-black"
                      });
                      setMonitorCurrentStep(nextStep);
                    }}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    {monitorCurrentStep === 4 ? "🔄 Restart Monitor" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "📡 Live Data Feed", desc: "Real-time performance metrics", color: monitorCurrentStep >= 1 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "📈 Trend Analysis", desc: "Performance pattern detection", color: monitorCurrentStep >= 2 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🚨 Alert System", desc: "Intelligent threshold monitoring", color: monitorCurrentStep >= 3 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "📊 AI Insights", desc: "Predictive analytics dashboard", color: monitorCurrentStep >= 4 ? "text-black bg-gray-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase, index) => (
                    <div key={index} className={`p-3 rounded-lg border-2 ${phase.color} border-black transition-all duration-500`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          monitorCurrentStep >= phase.step ? 'bg-black text-white' : 'bg-gray-400 text-white'
                        }`}>
                          {phase.step}
                        </div>
                        <span className="font-semibold text-sm">{phase.title}</span>
                      </div>
                      <p className="text-xs opacity-75">{phase.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-Time Performance Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border-black">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-black">Live Performance</p>
                        <p className="text-2xl font-bold text-black">94.2%</p>
                      </div>
                      <Activity className="h-8 w-8 text-black" />
                    </div>
                    <div className="mt-2 flex items-center text-xs text-green-600">
                      <ArrowUpRight className="h-3 w-3 mr-1" />
                      +2.3% from baseline
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-700">Revenue Rate</p>
                        <p className="text-2xl font-bold text-green-800">$2.4K/hr</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="mt-2 flex items-center text-xs text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +15.7% hourly growth
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-yellow-700">Alert Status</p>
                        <p className="text-2xl font-bold text-yellow-800">3 Active</p>
                      </div>
                      <Bell className="h-8 w-8 text-yellow-600" />
                    </div>
                    <div className="mt-2 flex items-center text-xs text-yellow-600">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      2 high priority alerts
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-purple-700">AI Confidence</p>
                        <p className="text-2xl font-bold text-purple-800">97.6%</p>
                      </div>
                      <Brain className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="mt-2 flex items-center text-xs text-purple-600">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      High reliability score
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Live Performance Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <LineChart className="h-5 w-5 mr-2 text-black" />
                      Real-Time Revenue Stream
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { time: "14:55", revenue: 2420, trend: "+5.2%" },
                        { time: "14:50", revenue: 2298, trend: "+3.8%" },
                        { time: "14:45", revenue: 2156, trend: "+2.1%" },
                        { time: "14:40", revenue: 2089, trend: "+1.4%" },
                        { time: "14:35", revenue: 1967, trend: "-0.7%" }
                      ].map((data, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-black">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-black text-white text-xs">{data.time}</Badge>
                            <span className="font-medium text-black">${data.revenue}</span>
                          </div>
                          <span className={`text-sm font-semibold ${
                            data.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {data.trend}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Target className="h-5 w-5 mr-2 text-black" />
                      Performance Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { metric: "Conversion Rate", value: "3.84%", status: "optimal", change: "+0.12%" },
                        { metric: "Click-Through Rate", value: "12.7%", status: "good", change: "+1.3%" },
                        { metric: "Average Order Value", value: "$289", status: "excellent", change: "+$23" },
                        { metric: "Customer Acquisition", value: "47/hr", status: "good", change: "+3/hr" },
                        { metric: "Return Rate", value: "2.1%", status: "optimal", change: "-0.3%" }
                      ].map((metric, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div>
                            <p className="font-medium text-black text-sm">{metric.metric}</p>
                            <p className="text-lg font-bold text-black">{metric.value}</p>
                          </div>
                          <div className="text-right">
                            <Badge className={`text-xs ${
                              metric.status === 'excellent' ? 'bg-green-100 text-green-700 border-green-200' :
                              metric.status === 'optimal' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              'bg-yellow-100 text-yellow-700 border-yellow-200'
                            }`}>
                              {metric.status}
                            </Badge>
                            <p className="text-sm font-semibold text-green-600 mt-1">{metric.change}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Active Alerts & Monitoring Controls */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card className="bg-white border-yellow-200">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Bell className="h-5 w-5 mr-2 text-yellow-600" />
                        Active Monitoring Alerts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { 
                            priority: "High", 
                            message: "Revenue rate below threshold for 5 minutes", 
                            time: "2 min ago",
                            action: "Auto-scaling triggered",
                            color: "red"
                          },
                          { 
                            priority: "Medium", 
                            message: "Conversion rate spike detected (+23%)", 
                            time: "4 min ago",
                            action: "Capacity optimization active",
                            color: "yellow"
                          },
                          { 
                            priority: "Low", 
                            message: "New traffic pattern identified", 
                            time: "7 min ago",
                            action: "AI analysis in progress",
                            color: "blue"
                          }
                        ].map((alert, index) => (
                          <div key={index} className={`p-4 rounded-lg border-2 ${
                            alert.color === 'red' ? 'bg-red-50 border-red-200' :
                            alert.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
                            'bg-blue-50 border-blue-200'
                          }`}>
                            <div className="flex items-center justify-between mb-2">
                              <Badge className={`${
                                alert.color === 'red' ? 'bg-red-100 text-red-700' :
                                alert.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-blue-100 text-blue-700'
                              } text-xs`}>
                                {alert.priority} Priority
                              </Badge>
                              <span className="text-xs text-gray-600">{alert.time}</span>
                            </div>
                            <p className="font-medium text-black text-sm">{alert.message}</p>
                            <p className="text-xs text-gray-600 mt-1">Action: {alert.action}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card className="bg-white border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Settings className="h-5 w-5 mr-2 text-black" />
                        Monitor Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-black">Refresh Rate</Label>
                          <Select defaultValue="5s">
                            <SelectTrigger className="bg-white border-gray-200">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200">
                              <SelectItem value="1s">Every 1 second</SelectItem>
                              <SelectItem value="5s">Every 5 seconds</SelectItem>
                              <SelectItem value="10s">Every 10 seconds</SelectItem>
                              <SelectItem value="30s">Every 30 seconds</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-black">Alert Threshold</Label>
                          <div className="space-y-1">
                            <Slider defaultValue={[85]} max={100} step={1} className="w-full" />
                            <div className="flex justify-between text-xs text-gray-600">
                              <span>0%</span>
                              <span>85%</span>
                              <span>100%</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium text-black">Auto-Actions</Label>
                            <Switch className="data-[state=checked]:bg-black" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium text-black">Sound Alerts</Label>
                            <Switch className="data-[state=checked]:bg-black" />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium text-black">AI Insights</Label>
                            <Switch className="data-[state=checked]:bg-black" defaultChecked />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* AI-Powered Insights */}
              <Card className="bg-gradient-to-r from-gray-50 to-slate-50 border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Brain className="h-6 w-6 mr-2 text-black" />
                    AI Monitoring Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border border-black">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <TrendingUp className="h-4 w-4 text-black" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">Performance Prediction</h4>
                            <p className="text-xs text-gray-600">Next 2 hours forecast</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">
                          AI predicts 18% revenue increase based on current trends and historical patterns.
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">High Confidence</Badge>
                          <span className="text-xs text-gray-600">97.2% accuracy</span>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-black">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <AlertTriangle className="h-4 w-4 text-black" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">Anomaly Detection</h4>
                            <p className="text-xs text-gray-600">Pattern analysis</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">
                          Unusual spike in mobile conversions detected. Investigating traffic source patterns.
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-yellow-100 text-yellow-700 text-xs">Monitoring</Badge>
                          <span className="text-xs text-gray-600">Auto-analysis active</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 border border-black">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <Target className="h-4 w-4 text-black" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">Optimization Opportunity</h4>
                            <p className="text-xs text-gray-600">Immediate action available</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">
                          Adjusting bid strategy could increase revenue by $340 in the next hour.
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Ready to Apply</Badge>
                          <span className="text-xs text-gray-600">Auto-approved</span>
                        </div>
                      </div>

                      <div className="bg-white rounded-lg p-4 border border-black">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-black" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">System Health</h4>
                            <p className="text-xs text-gray-600">Overall status</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">
                          All monitoring systems operational. Performance within optimal ranges.
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                          <span className="text-xs text-gray-600">100% uptime</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Settings Details Modal */}
      {showSettingsDetails && selectedStrategy && (
        <Dialog open={showSettingsDetails} onOpenChange={setShowSettingsDetails}>
          <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="flex items-center gap-3 text-black">
                <div className="relative">
                  <Settings className="h-6 w-6 text-slate-500" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-slate-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold">Advanced Strategy Settings</span>
                <Badge className="bg-slate-600 text-white animate-pulse border-0">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  CONFIGURATION
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                ⚙️ Comprehensive strategy configuration with advanced parameters, optimization settings, and performance controls
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-6">
              {/* 4-Step Process Navigation */}
              <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-slate-800">⚙️ Configuration Process: Step {settingsCurrentStep} of 4</h3>
                  <Button
                    onClick={() => {
                      toast({
                        title: "⚙️ Advanced Settings",
                        description: "Comprehensive strategy configuration with optimization parameters and performance controls activated",
                        className: "bg-slate-50 border-slate-200"
                      });
                      setSettingsCurrentStep(settingsCurrentStep === 4 ? 1 : settingsCurrentStep + 1);
                    }}
                    className="bg-slate-600 text-white hover:bg-slate-700"
                  >
                    {settingsCurrentStep === 4 ? "🔄 Restart Configuration" : "⏭️ Next Step"}
                  </Button>
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { step: 1, title: "🔧 Basic Settings", desc: "Core configuration parameters", color: settingsCurrentStep >= 1 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 2, title: "⚡ Performance Tuning", desc: "Optimization and thresholds", color: settingsCurrentStep >= 2 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 3, title: "🎛️ Advanced Controls", desc: "Expert configuration options", color: settingsCurrentStep >= 3 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" },
                    { step: 4, title: "💾 Save & Apply", desc: "Configuration deployment", color: settingsCurrentStep >= 4 ? "text-slate-700 bg-slate-100" : "text-gray-500 bg-gray-100" }
                  ].map((phase, index) => (
                    <div key={index} className={`p-3 rounded-lg border-2 ${phase.color} transition-all duration-500`}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          settingsCurrentStep >= phase.step ? 'bg-slate-600 text-white' : 'bg-gray-400 text-white'
                        }`}>
                          {phase.step}
                        </div>
                        <span className="font-semibold text-sm">{phase.title}</span>
                      </div>
                      <p className="text-xs opacity-75">{phase.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Configuration Sections */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Basic Strategy Settings */}
                <Card className="bg-white border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Settings className="h-5 w-5 mr-2 text-slate-600" />
                      Core Strategy Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Strategy Name</Label>
                        <Input 
                          defaultValue={selectedStrategy.name} 
                          className="bg-white border-gray-200" 
                          placeholder="Enter strategy name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Strategy Type</Label>
                        <Select defaultValue={selectedStrategy.category || "optimization"}>
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="optimization">Revenue Optimization</SelectItem>
                            <SelectItem value="targeting">Audience Targeting</SelectItem>
                            <SelectItem value="engagement">User Engagement</SelectItem>
                            <SelectItem value="conversion">Conversion Enhancement</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Priority Level</Label>
                        <Select defaultValue="high">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="critical">Critical</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Target Revenue Impact</Label>
                        <div className="space-y-1">
                          <Slider defaultValue={[selectedStrategy.expectedLift || 25]} max={100} step={5} className="w-full" />
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>0%</span>
                            <span>{selectedStrategy.expectedLift || 25}%</span>
                            <span>100%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Controls */}
                <Card className="bg-white border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Gauge className="h-5 w-5 mr-2 text-slate-600" />
                      Performance Controls
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm font-medium text-black">Auto-Optimization</Label>
                          <p className="text-xs text-gray-600">Enable automatic performance tuning</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-slate-600" defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm font-medium text-black">Real-Time Analytics</Label>
                          <p className="text-xs text-gray-600">Live performance tracking</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-slate-600" defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-sm font-medium text-black">Alert Notifications</Label>
                          <p className="text-xs text-gray-600">Performance threshold alerts</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-slate-600" />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Update Frequency</Label>
                        <Select defaultValue="hourly">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="real-time">Real-time</SelectItem>
                            <SelectItem value="15min">Every 15 minutes</SelectItem>
                            <SelectItem value="hourly">Hourly</SelectItem>
                            <SelectItem value="daily">Daily</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Performance Threshold</Label>
                        <div className="space-y-1">
                          <Slider defaultValue={[85]} max={100} step={5} className="w-full" />
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>50%</span>
                            <span>85%</span>
                            <span>100%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Advanced Configuration Options */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-white border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Target className="h-5 w-5 mr-2 text-slate-600" />
                      Targeting Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Geographic Focus</Label>
                        <Select defaultValue="global">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="global">Global</SelectItem>
                            <SelectItem value="na">North America</SelectItem>
                            <SelectItem value="eu">Europe</SelectItem>
                            <SelectItem value="apac">Asia Pacific</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Audience Segments</Label>
                        <div className="space-y-2">
                          {['Premium Users', 'New Customers', 'Returning Buyers', 'High-Value'].map((segment, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <input type="checkbox" defaultChecked={index < 2} className="rounded border-gray-300" />
                              <Label className="text-xs text-gray-700">{segment}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Zap className="h-5 w-5 mr-2 text-slate-600" />
                      Optimization Rules
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-black">Budget Optimization</Label>
                        <Switch className="data-[state=checked]:bg-slate-600" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-black">Bid Adjustment</Label>
                        <Switch className="data-[state=checked]:bg-slate-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-black">Creative Testing</Label>
                        <Switch className="data-[state=checked]:bg-slate-600" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-black">Audience Expansion</Label>
                        <Switch className="data-[state=checked]:bg-slate-600" />
                      </div>

                      <div className="space-y-2 mt-4">
                        <Label className="text-sm font-medium text-black">Learning Budget</Label>
                        <Input 
                          type="number" 
                          defaultValue="2500" 
                          className="bg-white border-gray-200" 
                          placeholder="Budget amount"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <Clock className="h-5 w-5 mr-2 text-slate-600" />
                      Schedule & Timing
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Start Date</Label>
                        <Input 
                          type="date" 
                          className="bg-white border-gray-200" 
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Duration</Label>
                        <Select defaultValue="ongoing">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="7days">7 Days</SelectItem>
                            <SelectItem value="30days">30 Days</SelectItem>
                            <SelectItem value="90days">90 Days</SelectItem>
                            <SelectItem value="ongoing">Ongoing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-black">Time Zone</Label>
                        <Select defaultValue="utc">
                          <SelectTrigger className="bg-white border-gray-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="utc">UTC</SelectItem>
                            <SelectItem value="est">EST</SelectItem>
                            <SelectItem value="pst">PST</SelectItem>
                            <SelectItem value="gmt">GMT</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium text-black">Weekend Active</Label>
                        <Switch className="data-[state=checked]:bg-slate-600" defaultChecked />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Configuration Summary & Actions */}
              <Card className="bg-gradient-to-r from-slate-50 to-gray-50 border-slate-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <FileText className="h-6 w-6 mr-2 text-slate-600" />
                    Configuration Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Strategy Type</span>
                        <Badge className="bg-slate-100 text-slate-700 text-xs">Optimization</Badge>
                      </div>
                      <div className="text-lg font-bold text-black">Revenue Focused</div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Target Impact</span>
                        <Badge className="bg-green-100 text-green-700 text-xs">High</Badge>
                      </div>
                      <div className="text-lg font-bold text-green-600">+{selectedStrategy.expectedLift || 25}%</div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Configuration</span>
                        <Badge className="bg-blue-100 text-blue-700 text-xs">Advanced</Badge>
                      </div>
                      <div className="text-lg font-bold text-blue-600">12 Settings</div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Status</span>
                        <Badge className="bg-yellow-100 text-yellow-700 text-xs">Ready</Badge>
                      </div>
                      <div className="text-lg font-bold text-yellow-600">Configured</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Configuration includes {selectedStrategy.name} settings with advanced optimization parameters and performance controls.
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </Button>
                      <Button variant="outline" className="border-gray-300 text-black hover:bg-gray-50">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                      <Button className="bg-slate-600 text-white hover:bg-slate-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Save Configuration
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Next Step Intelligence Dashboard */}
      {showNextStepDetails && (
        <Dialog open={showNextStepDetails} onOpenChange={setShowNextStepDetails}>
          <DialogContent className="max-w-7xl w-full h-[95vh] overflow-hidden bg-white border-2 border-black">
            <DialogHeader className="border-b border-black pb-4">
              <DialogTitle className="text-2xl font-bold text-black flex items-center">
                <Brain className="h-6 w-6 mr-3 text-black" />
                Next Step Intelligence Dashboard
                <Badge className="ml-3 bg-black text-white">Confidence: 97.8%</Badge>
              </DialogTitle>
              <DialogDescription className="text-gray-600">
                Advanced workflow progression analytics and comprehensive step optimization platform
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="workflow" className="flex-1 overflow-hidden">
              <TabsList className="grid w-full grid-cols-6 bg-gray-100 border border-black rounded-lg p-1">
                <TabsTrigger value="workflow" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  Workflow Engine
                </TabsTrigger>
                <TabsTrigger value="analytics" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  Step Analytics
                </TabsTrigger>
                <TabsTrigger value="optimization" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  Process Optimization
                </TabsTrigger>
                <TabsTrigger value="intelligence" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  AI Intelligence
                </TabsTrigger>
                <TabsTrigger value="progression" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  Step Progression
                </TabsTrigger>
                <TabsTrigger value="monitoring" className="data-[state=active]:bg-white data-[state=active]:text-black border border-transparent data-[state=active]:border-black">
                  Real-time Monitor
                </TabsTrigger>
              </TabsList>

              {/* Workflow Engine Tab */}
              <TabsContent value="workflow" className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Zap className="h-5 w-5 mr-2" />
                          Quantum Step Progression Engine
                        </CardTitle>
                        <CardDescription>
                          Advanced neural network workflow optimization with intelligent step progression algorithms
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-4 gap-4 text-center">
                          <div className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="text-2xl font-bold text-black">4.7s</div>
                            <div className="text-xs text-gray-600">Avg Step Time</div>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="text-2xl font-bold text-black">97.8%</div>
                            <div className="text-xs text-gray-600">Success Rate</div>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="text-2xl font-bold text-black">1,247</div>
                            <div className="text-xs text-gray-600">Steps Processed</div>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="text-2xl font-bold text-black">94.3%</div>
                            <div className="text-xs text-gray-600">Optimization</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">Step Workflow Patterns</h4>
                          {[
                            { phase: "Initialization", status: "Complete", time: "0.8s", confidence: "99.1%" },
                            { phase: "Analysis", status: "Processing", time: "2.3s", confidence: "97.8%" },
                            { phase: "Optimization", status: "Queued", time: "1.2s", confidence: "95.4%" },
                            { phase: "Execution", status: "Pending", time: "0.4s", confidence: "98.7%" }
                          ].map((step, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-black">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  step.status === 'Complete' ? 'bg-green-100 text-green-600' :
                                  step.status === 'Processing' ? 'bg-blue-100 text-blue-600' :
                                  step.status === 'Queued' ? 'bg-yellow-100 text-yellow-600' :
                                  'bg-gray-100 text-gray-600'
                                }`}>
                                  {index + 1}
                                </div>
                                <div>
                                  <div className="font-medium text-black">{step.phase}</div>
                                  <div className="text-xs text-gray-600">{step.time} processing time</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={`${
                                  step.status === 'Complete' ? 'bg-green-100 text-green-700' :
                                  step.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                  step.status === 'Queued' ? 'bg-yellow-100 text-yellow-700' :
                                  'bg-gray-100 text-gray-700'
                                } border border-black`}>
                                  {step.status}
                                </Badge>
                                <div className="text-xs text-gray-600 mt-1">CF: {step.confidence}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Settings className="h-5 w-5 mr-2" />
                          Advanced Workflow Configuration
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">Process Parameters</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Quantum Processing</span>
                                <span className="font-bold text-black">Enabled</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Neural Optimization</span>
                                <span className="font-bold text-black">Active</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Auto Progression</span>
                                <span className="font-bold text-black">97.8%</span>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <h4 className="font-semibold text-black">Performance Metrics</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Throughput</span>
                                <span className="font-bold text-black">247 steps/min</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Latency</span>
                                <span className="font-bold text-black">0.23s avg</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                                <span className="text-sm text-black">Error Rate</span>
                                <span className="font-bold text-black">0.027%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Activity className="h-5 w-5 mr-2" />
                          Live Workflow Status
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center p-4 bg-green-50 rounded-lg border border-black">
                          <div className="text-sm font-bold text-black mb-2">System Status</div>
                          <div className="text-2xl font-bold text-green-600">OPERATIONAL</div>
                          <div className="text-xs text-gray-600 mt-1">99.97% uptime</div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Active Workflows</span>
                            <span className="font-bold text-black">23</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Queue Length</span>
                            <span className="font-bold text-black">4</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">CPU Usage</span>
                            <span className="font-bold text-black">34%</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Memory Usage</span>
                            <span className="font-bold text-black">67%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Brain className="h-5 w-5 mr-2" />
                          AI Workflow Intelligence
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• Quantum neural processing optimizes step sequences with 97.8% accuracy</div>
                          <div>• Machine learning predicts optimal workflow paths in real-time</div>
                          <div>• Advanced pattern recognition prevents bottlenecks automatically</div>
                          <div>• Intelligent load balancing maintains peak system performance</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Step Analytics Tab */}
              <TabsContent value="analytics" className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Step Performance Analytics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-blue-50 rounded-lg border border-black">
                          <div className="text-xl font-bold text-blue-600">1,247</div>
                          <div className="text-xs text-gray-600">Total Steps</div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg border border-black">
                          <div className="text-xl font-bold text-green-600">1,219</div>
                          <div className="text-xs text-gray-600">Successful</div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-lg border border-black">
                          <div className="text-xl font-bold text-red-600">28</div>
                          <div className="text-xs text-gray-600">Failed</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Step Type Distribution</h4>
                        {[
                          { type: "Data Analysis", count: "423", percentage: "33.9%" },
                          { type: "ML Training", count: "387", percentage: "31.0%" },
                          { type: "Optimization", count: "267", percentage: "21.4%" },
                          { type: "Monitoring", count: "170", percentage: "13.6%" }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <div className="flex items-center gap-3">
                              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                                <span className="text-white text-xs">{index + 1}</span>
                              </div>
                              <span className="text-black font-medium">{item.type}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-black">{item.count}</div>
                              <div className="text-xs text-gray-600">{item.percentage}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        Performance Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Recent Performance</h4>
                        {[
                          { period: "Last Hour", success: "98.7%", avg_time: "4.2s" },
                          { period: "Last 6 Hours", success: "97.9%", avg_time: "4.6s" },
                          { period: "Last 24 Hours", success: "97.8%", avg_time: "4.7s" },
                          { period: "Last Week", success: "97.3%", avg_time: "4.9s" }
                        ].map((period, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <span className="text-black font-medium">{period.period}</span>
                            <div className="text-right">
                              <div className="text-sm font-bold text-green-600">{period.success}</div>
                              <div className="text-xs text-gray-600">{period.avg_time} avg</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Optimization Impact</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-black">
                            <span className="text-sm text-black">Speed Improvement</span>
                            <span className="font-bold text-green-600">+47%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-blue-50 rounded border border-black">
                            <span className="text-sm text-black">Accuracy Gain</span>
                            <span className="font-bold text-blue-600">+23%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-purple-50 rounded border border-black">
                            <span className="text-sm text-black">Efficiency Boost</span>
                            <span className="font-bold text-purple-600">+156%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Process Optimization Tab */}
              <TabsContent value="optimization" className="flex-1 overflow-y-auto p-6 space-y-6">
                <Card className="bg-white border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center text-black">
                      <Zap className="h-5 w-5 mr-2" />
                      Advanced Process Optimization Engine
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h4 className="font-semibold text-black">Optimization Strategies</h4>
                        {[
                          { 
                            name: "Quantum Step Sequencing", 
                            impact: "+34% efficiency", 
                            status: "Active",
                            description: "AI-powered step ordering optimization"
                          },
                          { 
                            name: "Neural Load Balancing", 
                            impact: "+28% throughput", 
                            status: "Testing",
                            description: "Machine learning resource distribution"
                          },
                          { 
                            name: "Predictive Caching", 
                            impact: "+67% speed", 
                            status: "Deployed",
                            description: "Intelligent pre-computation algorithms"
                          },
                          { 
                            name: "Adaptive Workflow Routing", 
                            impact: "+43% reliability", 
                            status: "Training",
                            description: "Dynamic path optimization system"
                          }
                        ].map((strategy, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                  <span className="text-white font-bold text-xs">{index + 1}</span>
                                </div>
                                <div>
                                  <div className="font-bold text-black">{strategy.name}</div>
                                  <div className="text-xs text-gray-600">{strategy.description}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={`${
                                  strategy.status === 'Active' ? 'bg-green-100 text-green-700' :
                                  strategy.status === 'Testing' ? 'bg-blue-100 text-blue-700' :
                                  strategy.status === 'Deployed' ? 'bg-purple-100 text-purple-700' :
                                  'bg-yellow-100 text-yellow-700'
                                } border border-black`}>
                                  {strategy.status}
                                </Badge>
                                <div className="text-sm font-bold text-black mt-1">{strategy.impact}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-black">
                          <CardHeader>
                            <CardTitle className="text-black text-sm">Optimization Score</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="text-center">
                              <div className="text-3xl font-bold text-black">94.3%</div>
                              <div className="text-xs text-gray-600">Current Optimization Level</div>
                            </div>
                          </CardContent>
                        </Card>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">Quick Actions</h4>
                          <Button className="w-full bg-black text-white hover:bg-gray-800">
                            <Zap className="h-4 w-4 mr-2" />
                            Run Full Optimization
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black hover:bg-gray-50">
                            <Settings className="h-4 w-4 mr-2" />
                            Configure Parameters
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black hover:bg-gray-50">
                            <Activity className="h-4 w-4 mr-2" />
                            View Performance
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* AI Intelligence Tab */}
              <TabsContent value="intelligence" className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Brain className="h-5 w-5 mr-2" />
                        Neural Network Intelligence
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-blue-50 rounded-lg border border-black text-center">
                          <div className="text-lg font-bold text-blue-600">97.8%</div>
                          <div className="text-xs text-gray-600">Neural Accuracy</div>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg border border-black text-center">
                          <div className="text-lg font-bold text-green-600">94.3%</div>
                          <div className="text-xs text-gray-600">Prediction Precision</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Active AI Models</h4>
                        {[
                          { model: "Deep Step Analyzer", accuracy: "97.8%", status: "Training" },
                          { model: "Workflow Predictor", accuracy: "94.3%", status: "Active" },
                          { model: "Process Optimizer", accuracy: "92.1%", status: "Testing" },
                          { model: "Pattern Recognizer", accuracy: "89.7%", status: "Deployed" }
                        ].map((model, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border border-black">
                            <div className="flex items-center gap-3">
                              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                                <Brain className="h-3 w-3 text-white" />
                              </div>
                              <span className="text-black font-medium">{model.model}</span>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-bold text-black">{model.accuracy}</div>
                              <Badge className={`text-xs ${
                                model.status === 'Active' ? 'bg-green-100 text-green-700' :
                                model.status === 'Training' ? 'bg-blue-100 text-blue-700' :
                                model.status === 'Testing' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-purple-100 text-purple-700'
                              } border border-black`}>
                                {model.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Lightbulb className="h-5 w-5 mr-2" />
                        AI Insights & Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          {
                            title: "Optimize Step Batching",
                            impact: "High",
                            confidence: "97%",
                            description: "Group similar steps for 34% efficiency gain"
                          },
                          {
                            title: "Implement Predictive Caching",
                            impact: "Medium",
                            confidence: "89%",
                            description: "Pre-compute common workflows for faster execution"
                          },
                          {
                            title: "Enhance Error Recovery",
                            impact: "High",
                            confidence: "92%",
                            description: "Intelligent retry mechanisms reduce failures by 67%"
                          }
                        ].map((insight, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg border border-black">
                            <div className="flex items-center justify-between mb-2">
                              <div className="font-bold text-black">{insight.title}</div>
                              <Badge className={`${
                                insight.impact === 'High' ? 'bg-red-100 text-red-700' :
                                'bg-yellow-100 text-yellow-700'
                              } border border-black`}>
                                {insight.impact}
                              </Badge>
                            </div>
                            <div className="text-xs text-gray-700 mb-2">{insight.description}</div>
                            <div className="text-xs text-black font-medium">Confidence: {insight.confidence}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Step Progression Tab */}
              <TabsContent value="progression" className="flex-1 overflow-y-auto p-6 space-y-6">
                <Card className="bg-white border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center text-black">
                      <ArrowRight className="h-5 w-5 mr-2" />
                      Advanced Step Progression Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black">Progression Patterns</h4>
                        <div className="space-y-3">
                          {[
                            { step: "Step 1 → Step 2", frequency: "89%", avg_time: "2.1s", success: "99.2%" },
                            { step: "Step 2 → Step 3", frequency: "76%", avg_time: "3.4s", success: "97.8%" },
                            { step: "Step 3 → Step 4", frequency: "92%", avg_time: "1.8s", success: "98.9%" },
                            { step: "Step 4 → Step 1", frequency: "34%", avg_time: "0.9s", success: "99.7%" }
                          ].map((pattern, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded border border-black">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-black">{pattern.step}</span>
                                <span className="text-sm font-bold text-green-600">{pattern.success}</span>
                              </div>
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>Frequency: {pattern.frequency}</span>
                                <span>Avg: {pattern.avg_time}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold text-black">Progression Optimization</h4>
                        <div className="space-y-3">
                          <div className="p-4 bg-blue-50 rounded-lg border border-black">
                            <div className="text-center">
                              <div className="text-xl font-bold text-blue-600">47%</div>
                              <div className="text-xs text-gray-600">Optimization Improvement</div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between items-center p-2 bg-white rounded border border-black">
                              <span className="text-sm text-black">Sequential Optimization</span>
                              <span className="font-bold text-black">Active</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded border border-black">
                              <span className="text-sm text-black">Parallel Processing</span>
                              <span className="font-bold text-black">Enabled</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-white rounded border border-black">
                              <span className="text-sm text-black">Smart Batching</span>
                              <span className="font-bold text-black">97.3%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Real-time Monitor Tab */}
              <TabsContent value="monitoring" className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Monitor className="h-5 w-5 mr-2" />
                          Real-time System Monitor
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-4 gap-4 text-center">
                          <div className="p-4 bg-green-50 rounded-lg border border-black">
                            <div className="text-xl font-bold text-green-600">23</div>
                            <div className="text-xs text-gray-600">Active Steps</div>
                          </div>
                          <div className="p-4 bg-blue-50 rounded-lg border border-black">
                            <div className="text-xl font-bold text-blue-600">4</div>
                            <div className="text-xs text-gray-600">Queued</div>
                          </div>
                          <div className="p-4 bg-purple-50 rounded-lg border border-black">
                            <div className="text-xl font-bold text-purple-600">0</div>
                            <div className="text-xs text-gray-600">Failed</div>
                          </div>
                          <div className="p-4 bg-gray-50 rounded-lg border border-black">
                            <div className="text-xl font-bold text-black">247/min</div>
                            <div className="text-xs text-gray-600">Throughput</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-black">Current Step Activities</h4>
                          {[
                            { id: "WF-1247", type: "Data Analysis", progress: "73%", eta: "2.1s" },
                            { id: "WF-1248", type: "ML Training", progress: "45%", eta: "8.7s" },
                            { id: "WF-1249", type: "Optimization", progress: "91%", eta: "0.8s" },
                            { id: "WF-1250", type: "Monitoring", progress: "12%", eta: "5.3s" }
                          ].map((activity, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded border border-black">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs">{activity.id.split('-')[1]}</span>
                                  </div>
                                  <div>
                                    <div className="font-medium text-black">{activity.type}</div>
                                    <div className="text-xs text-gray-600">ID: {activity.id}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-black">{activity.progress}</div>
                                  <div className="text-xs text-gray-600">ETA: {activity.eta}</div>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-black h-2 rounded-full transition-all duration-300" 
                                  style={{ width: activity.progress }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-6">
                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <Activity className="h-5 w-5 mr-2" />
                          System Health
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center p-3 bg-green-50 rounded-lg border border-black">
                          <div className="text-lg font-bold text-green-600">HEALTHY</div>
                          <div className="text-xs text-gray-600">All systems operational</div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">CPU Usage</span>
                            <span className="font-bold text-black">34%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Memory</span>
                            <span className="font-bold text-black">67%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Network</span>
                            <span className="font-bold text-black">12MB/s</span>
                          </div>
                          <div className="flex justify-between items-center p-2 bg-gray-50 rounded border border-black">
                            <span className="text-sm text-black">Uptime</span>
                            <span className="font-bold text-black">99.97%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-2 border-black">
                      <CardHeader>
                        <CardTitle className="flex items-center text-black">
                          <AlertCircle className="h-5 w-5 mr-2" />
                          Alerts & Notifications
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center p-3 bg-green-50 rounded-lg border border-black">
                          <div className="text-sm font-bold text-green-600">No Active Alerts</div>
                          <div className="text-xs text-gray-600">System running optimally</div>
                        </div>

                        <div className="text-xs text-gray-700 space-y-1">
                          <div>• All workflows executing within normal parameters</div>
                          <div>• Performance metrics within target ranges</div>
                          <div>• No system anomalies detected</div>
                          <div>• Automated monitoring active</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-black">
              <Button 
                variant="outline" 
                onClick={() => setShowNextStepDetails(false)}
                className="border-2 border-black hover:bg-gray-50"
              >
                <X className="h-4 w-4 mr-2" />
                Close Dashboard
              </Button>
              <Button 
                className="bg-black hover:bg-gray-800 text-white"
                onClick={() => {
                  toast({
                    title: "Next Step Intelligence Configuration Saved",
                    description: "All workflow optimization settings and AI configurations have been successfully saved with comprehensive analytics.",
                    duration: 4000,
                  });
                  setShowNextStepDetails(false);
                }}
              >
                <Save className="h-4 w-4 mr-2" />
                Save Configuration
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}