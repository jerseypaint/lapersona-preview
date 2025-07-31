import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingBag,
  Star,
  Crown,
  Gem,
  Target,
  Zap,
  BarChart3,
  PieChart,
  LineChart,
  Activity
} from "lucide-react";

interface LuxuryAnalyticsProps {
  brandId?: number;
  timeframe?: string;
}

interface BrandMetrics {
  monthlyRevenue: number;
  averageOrderValue: number;
  customerRetentionRate: number;
  exclusivityScore: number;
  trendingScore: number;
  inventoryTurnover: number;
  profitMargin: number;
}

interface TrendPrediction {
  trendScore: number;
  trendDirection: 'Rising' | 'Stable' | 'Declining';
  confidenceLevel: number;
  recommendations: string[];
  timeframe: string;
}

export function LuxuryAnalyticsDashboard({ brandId = 1, timeframe = "monthly" }: LuxuryAnalyticsProps) {
  const [metrics, setMetrics] = useState<BrandMetrics | null>(null);
  const [trends, setTrends] = useState<TrendPrediction | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  useEffect(() => {
    const loadAnalytics = async () => {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMetrics({
        monthlyRevenue: 2850000,
        averageOrderValue: 4200,
        customerRetentionRate: 87,
        exclusivityScore: 94,
        trendingScore: 78,
        inventoryTurnover: 6.2,
        profitMargin: 42.5
      });

      setTrends({
        trendScore: 82,
        trendDirection: 'Rising',
        confidenceLevel: 89,
        recommendations: [
          "Increase inventory levels for high-demand items",
          "Expand premium product lines",
          "Enhance exclusive customer experiences",
          "Consider limited edition releases"
        ],
        timeframe: "Next 6 months"
      });

      setLoading(false);
    };

    loadAnalytics();
  }, [brandId, timeframe]);

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getTrendIcon = (direction: string) => {
    switch (direction) {
      case 'Rising':
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case 'Declining':
        return <TrendingDown className="h-5 w-5 text-red-600" />;
      default:
        return <Activity className="h-5 w-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Crown className="h-8 w-8 text-yellow-500" />
            Luxury Analytics Dashboard
          </h2>
          <p className="text-gray-600 mt-2">
            Advanced insights and performance metrics for luxury fashion brands
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm" className="bg-black hover:bg-gray-800">
            <Zap className="h-4 w-4 mr-2" />
            Real-time Update
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(metrics?.monthlyRevenue || 0)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.3%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <ShoppingBag className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(metrics?.averageOrderValue || 0)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-blue-600">+5.7%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Retention</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(metrics?.customerRetentionRate || 0)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-purple-600">+2.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exclusivity Score</CardTitle>
            <Crown className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics?.exclusivityScore}/100</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">Ultra Luxury</span> tier
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="performance" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trend Analysis</TabsTrigger>
          <TabsTrigger value="customers">Customer Insights</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Performance Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance Scores
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Trending Score</span>
                    <Badge className={getScoreColor(metrics?.trendingScore || 0)}>
                      {metrics?.trendingScore}/100
                    </Badge>
                  </div>
                  <Progress value={metrics?.trendingScore || 0} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Exclusivity Score</span>
                    <Badge className={getScoreColor(metrics?.exclusivityScore || 0)}>
                      {metrics?.exclusivityScore}/100
                    </Badge>
                  </div>
                  <Progress value={metrics?.exclusivityScore || 0} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Customer Retention</span>
                    <Badge className={getScoreColor(metrics?.customerRetentionRate || 0)}>
                      {formatPercentage(metrics?.customerRetentionRate || 0)}
                    </Badge>
                  </div>
                  <Progress value={metrics?.customerRetentionRate || 0} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Profit Margin</span>
                    <Badge className={getScoreColor(metrics?.profitMargin || 0)}>
                      {formatPercentage(metrics?.profitMargin || 0)}
                    </Badge>
                  </div>
                  <Progress value={metrics?.profitMargin || 0} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Inventory Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Inventory Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Inventory Turnover</span>
                  <Badge variant="outline">{metrics?.inventoryTurnover}x/year</Badge>
                </div>
                <div className="text-sm text-gray-600">
                  Excellent turnover rate indicates strong demand and efficient inventory management
                </div>
                
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between text-sm">
                    <span>Fast Moving (0-30 days)</span>
                    <span className="text-green-600 font-medium">68%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Medium Moving (30-90 days)</span>
                    <span className="text-yellow-600 font-medium">24%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Slow Moving (90+ days)</span>
                    <span className="text-red-600 font-medium">8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="h-5 w-5" />
                Trend Analysis & Predictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Trend Overview */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Overall Trend</h3>
                    <div className="flex items-center gap-2">
                      {getTrendIcon(trends?.trendDirection || 'Stable')}
                      <Badge className={`${
                        trends?.trendDirection === 'Rising' ? 'bg-green-100 text-green-700' :
                        trends?.trendDirection === 'Declining' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {trends?.trendDirection}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">Trend Score</span>
                        <span className="font-bold">{trends?.trendScore}/100</span>
                      </div>
                      <Progress value={trends?.trendScore || 0} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">Confidence Level</span>
                        <span className="font-bold">{trends?.confidenceLevel}%</span>
                      </div>
                      <Progress value={trends?.confidenceLevel || 0} className="h-3" />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Forecast Period</p>
                    <p className="font-medium">{trends?.timeframe}</p>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Gem className="h-5 w-5 text-purple-500" />
                    AI Recommendations
                  </h3>
                  <div className="space-y-3">
                    {trends?.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                        <Star className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gold-50 rounded-lg border-l-4 border-yellow-500">
                    <div>
                      <p className="font-medium">Ultra VIP Collectors</p>
                      <p className="text-sm text-gray-600">$100K+ annual spend</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">12%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <div>
                      <p className="font-medium">Luxury Enthusiasts</p>
                      <p className="text-sm text-gray-600">$25K+ annual spend</p>
                    </div>
                    <Badge className="bg-purple-100 text-purple-800">28%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div>
                      <p className="font-medium">Aspiring Luxury</p>
                      <p className="text-sm text-gray-600">Regular purchasers</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">35%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border-l-4 border-gray-500">
                    <div>
                      <p className="font-medium">Luxury Explorers</p>
                      <p className="text-sm text-gray-600">Occasional buyers</p>
                    </div>
                    <Badge className="bg-gray-100 text-gray-800">25%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Lifetime Value */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Lifetime Value</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">$24,750</div>
                  <p className="text-sm text-gray-600">Average CLV</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Ultra VIP</span>
                    <span className="font-medium">$78,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Luxury Enthusiasts</span>
                    <span className="font-medium">$32,200</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Aspiring Luxury</span>
                    <span className="font-medium">$12,800</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Explorers</span>
                    <span className="font-medium">$4,600</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                AI-Powered Strategic Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Immediate Actions */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-green-600">Immediate Actions (0-30 days)</h3>
                  <div className="space-y-3">
                    <div className="p-3 border border-green-200 rounded-lg">
                      <p className="font-medium">Increase Premium Inventory</p>
                      <p className="text-sm text-gray-600">High demand detected for luxury handbags ($5K+ range)</p>
                      <Badge className="mt-2 bg-green-100 text-green-700">High Priority</Badge>
                    </div>
                    <div className="p-3 border border-green-200 rounded-lg">
                      <p className="font-medium">Launch VIP Early Access</p>
                      <p className="text-sm text-gray-600">Create exclusivity for new collection launch</p>
                      <Badge className="mt-2 bg-green-100 text-green-700">High Priority</Badge>
                    </div>
                  </div>
                </div>

                {/* Strategic Initiatives */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-blue-600">Strategic Initiatives (30-90 days)</h3>
                  <div className="space-y-3">
                    <div className="p-3 border border-blue-200 rounded-lg">
                      <p className="font-medium">Enhance Authentication Program</p>
                      <p className="text-sm text-gray-600">Implement blockchain verification for ultra-luxury items</p>
                      <Badge className="mt-2 bg-blue-100 text-blue-700">Medium Priority</Badge>
                    </div>
                    <div className="p-3 border border-blue-200 rounded-lg">
                      <p className="font-medium">Personalization Engine</p>
                      <p className="text-sm text-gray-600">Deploy AI recommendations for customer segments</p>
                      <Badge className="mt-2 bg-blue-100 text-blue-700">Medium Priority</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}