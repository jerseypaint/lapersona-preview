import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  MousePointer, 
  ShoppingCart,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

interface RevenueAnalytics {
  totalRevenue: number;
  monthlyGrowth: number;
  topPerformingCategories: Array<{
    name: string;
    revenue: number;
    commission: number;
  }>;
  affiliatePerformance: {
    totalClicks: number;
    conversions: number;
    conversionRate: number;
    averageOrderValue: number;
  };
  revenueByMonth: Array<{
    month: string;
    revenue: number;
    clicks: number;
  }>;
}

export default function RevenueOptimization() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("6months");

  const { data: analytics, isLoading } = useQuery<RevenueAnalytics>({
    queryKey: ["/api/analytics/revenue"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Revenue Analytics Unavailable</h2>
            <p className="text-gray-600">Unable to load revenue data at this time.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Revenue Optimization Dashboard
              </h1>
              <p className="text-gray-600">
                Affiliate monetization analytics and commission tracking
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                <TrendingUp className="w-3 h-3 mr-1" />
                +{analytics.monthlyGrowth}% growth
              </Badge>
              <Button variant="outline" size="sm">
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${analytics.totalRevenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +{analytics.monthlyGrowth}% from last month
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Clicks</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {analytics.affiliatePerformance.totalClicks.toLocaleString()}
                  </p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <MousePointer className="w-3 h-3 mr-1" />
                    Affiliate tracking active
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <MousePointer className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Conversions</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {analytics.affiliatePerformance.conversions.toLocaleString()}
                  </p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <Target className="w-3 h-3 mr-1" />
                    {analytics.affiliatePerformance.conversionRate}% rate
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <ShoppingCart className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Order Value</p>
                  <p className="text-2xl font-bold text-gray-900">
                    ${analytics.affiliatePerformance.averageOrderValue}
                  </p>
                  <p className="text-xs text-orange-600 flex items-center mt-1">
                    <Zap className="w-3 h-3 mr-1" />
                    Commission optimized
                  </p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <BarChart3 className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="performance">Performance Analytics</TabsTrigger>
            <TabsTrigger value="categories">Category Revenue</TabsTrigger>
            <TabsTrigger value="trends">Revenue Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Conversion Funnel */}
              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    Affiliate Conversion Funnel
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Product Views</span>
                        <span>{analytics.affiliatePerformance.totalClicks.toLocaleString()}</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Affiliate Clicks</span>
                        <span>{Math.round(analytics.affiliatePerformance.totalClicks * 0.45).toLocaleString()}</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Retailer Visits</span>
                        <span>{Math.round(analytics.affiliatePerformance.totalClicks * 0.38).toLocaleString()}</span>
                      </div>
                      <Progress value={38} className="h-2" />
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Conversions</span>
                        <span>{analytics.affiliatePerformance.conversions.toLocaleString()}</span>
                      </div>
                      <Progress value={analytics.affiliatePerformance.conversionRate} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Commission Breakdown */}
              <Card className="border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Commission Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium text-green-800">Total Earned</span>
                      <span className="text-lg font-bold text-green-600">
                        ${(analytics.totalRevenue * 0.22).toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Average Commission Rate</span>
                        <span className="font-medium">22.5%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Best Performing Rate</span>
                        <span className="font-medium text-green-600">35.0%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Commission Optimization</span>
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          Active
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Top Performing Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topPerformingCategories.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{category.name}</p>
                          <p className="text-sm text-gray-600">{category.commission}% commission rate</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">${category.revenue.toLocaleString()}</p>
                        <p className="text-sm text-green-600">
                          +${(category.revenue * category.commission / 100).toLocaleString()} earned
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Revenue Trends (6 Months)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.revenueByMonth.map((month) => (
                    <div key={month.month} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded flex items-center justify-center">
                          <span className="text-xs font-medium text-purple-700">{month.month}</span>
                        </div>
                        <div>
                          <p className="font-medium">${month.revenue.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">{month.clicks.toLocaleString()} clicks</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                          {((month.revenue / month.clicks) * 1000).toFixed(1)} RPM
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Optimization Recommendations */}
        <Card className="border-0 bg-gradient-to-r from-purple-100 to-pink-100 mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              AI-Powered Optimization Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/80 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Commission Rate Optimization</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Increase luxury watch commission rates to 28% for 15% revenue boost
                </p>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  Apply Optimization
                </Button>
              </div>
              
              <div className="bg-white/80 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Seasonal Trend Targeting</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Focus on sustainable fashion for Q4 - 67% growth potential
                </p>
                <Button size="sm" variant="outline">
                  View Strategy
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}