import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  TrendingUp, Users, DollarSign, Eye, Heart, MessageSquare,
  Crown, Video, Clock, Gift, Star, Activity, Calendar,
  Download, Share2, Filter, RefreshCw, Target, Zap,
  Award, Sparkles, ArrowUp, ArrowDown, PlayCircle
} from 'lucide-react';

export default function CreatorAnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('engagement');

  // Single space watch party metrics
  const watchPartyMetrics = {
    totalViewers: 347,
    avgWatchTime: '42m 18s',
    monthlyRevenue: 8945,
    intimacyScore: 98,
    engagementRate: 87.3,
    retentionRate: 94.1
  };

  // Revenue trend data showing single space premium
  const revenueData = [
    { month: 'Jul', singleSpace: 6200, multiSpace: 4800 },
    { month: 'Aug', singleSpace: 7100, multiSpace: 5200 },
    { month: 'Sep', singleSpace: 7800, multiSpace: 5900 },
    { month: 'Oct', singleSpace: 8400, multiSpace: 6400 },
    { month: 'Nov', singleSpace: 8945, multiSpace: 7200 },
  ];

  // Engagement comparison data
  const engagementData = [
    { name: 'Watch Party', singleSpace: 98, multiSpace: 74 },
    { name: 'Chat Room', singleSpace: 92, multiSpace: 68 },
    { name: 'Live Stream', singleSpace: 89, multiSpace: 71 },
    { name: 'Content Posts', singleSpace: 85, multiSpace: 62 }
  ];

  // Daily viewer activity for single space
  const dailyActivity = [
    { time: '6AM', viewers: 12 },
    { time: '9AM', viewers: 45 },
    { time: '12PM', viewers: 89 },
    { time: '3PM', viewers: 156 },
    { time: '6PM', viewers: 347 },
    { time: '9PM', viewers: 298 },
    { time: '12AM', viewers: 134 }
  ];

  const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black text-black">Creator Analytics Dashboard</h1>
            <p className="text-gray-600 mt-2">Single personal space performance insights</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-green-600 text-white px-4 py-2">
              <Crown className="h-4 w-4 mr-2" />
              Single Space Premium
            </Badge>
            <Button className="bg-black text-white hover:bg-gray-800">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Viewers</p>
                  <p className="text-3xl font-bold text-black">{watchPartyMetrics.totalViewers}</p>
                  <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                    <ArrowUp className="h-3 w-3" />
                    +24.3% vs multi-space
                  </p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-black">${watchPartyMetrics.monthlyRevenue.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3" />
                    24.3% premium
                  </p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Intimacy Score</p>
                  <p className="text-3xl font-bold text-black">{watchPartyMetrics.intimacyScore}%</p>
                  <p className="text-sm text-purple-600 flex items-center gap-1 mt-1">
                    <Heart className="h-3 w-3" />
                    Maximum intimacy
                  </p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Watch Time</p>
                  <p className="text-3xl font-bold text-black">{watchPartyMetrics.avgWatchTime}</p>
                  <p className="text-sm text-orange-600 flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    +18% retention
                  </p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <PlayCircle className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Revenue Comparison Chart */}
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Revenue: Single vs Multi-Space
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="singleSpace" fill="#22c55e" name="Single Space" />
                  <Bar dataKey="multiSpace" fill="#94a3b8" name="Multi Space" />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">Single Personal Space</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded"></div>
                  <span className="text-sm">Multi-Space Approach</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Engagement Comparison */}
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Engagement: Single vs Multi-Space
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="singleSpace" fill="#3b82f6" name="Single Space" />
                  <Bar dataKey="multiSpace" fill="#94a3b8" name="Multi Space" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Daily Activity & Performance Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Daily Viewer Activity */}
          <Card className="lg:col-span-2 border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Daily Viewer Activity (Single Space)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={dailyActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="viewers" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Performance Insights */}
          <Card className="border-2 border-black">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Single Space Benefits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Creator Focus</span>
                  <span className="text-sm font-semibold text-green-600">+98%</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Follower Intimacy</span>
                  <span className="text-sm font-semibold text-green-600">+98%</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Revenue Premium</span>
                  <span className="text-sm font-semibold text-green-600">+24.3%</span>
                </div>
                <Progress value={24} className="h-2" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Management Ease</span>
                  <span className="text-sm font-semibold text-green-600">+95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200 mt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-semibold text-green-800">Optimal Strategy</span>
                </div>
                <p className="text-xs text-green-700">
                  Your single personal space approach prevents creator overwhelm while maximizing follower intimacy and revenue.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Video className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black">Watch Party Success</h3>
              <p className="text-3xl font-black text-blue-600 mt-2">347</p>
              <p className="text-sm text-gray-600">Unified viewers in single space</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black">Intimacy Score</h3>
              <p className="text-3xl font-black text-purple-600 mt-2">98%</p>
              <p className="text-sm text-gray-600">Maximum personal connection</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-black">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-black">Revenue Premium</h3>
              <p className="text-3xl font-black text-green-600 mt-2">+24.3%</p>
              <p className="text-sm text-gray-600">Above multi-space approaches</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}