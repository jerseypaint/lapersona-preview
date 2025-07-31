import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Target, 
  Users, 
  Globe, 
  Brain, 
  Zap,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Activity,
  Crown,
  Trophy,
  Sparkles
} from 'lucide-react';

export default function MarketIntelligence() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const marketData = {
    totalVolume: 2400000,
    activeMarkets: 127,
    participants: 48300,
    maxReturn: 6.5,
    trendsAccuracy: 94.7,
    predictiveScore: 847
  };

  const trendingMarkets = [
    {
      id: 1,
      title: "Will Zendaya wear vintage Versace to the Met Gala?",
      category: "Celebrity Style",
      volume: 245000,
      participants: 1247,
      odds: { yes: 2.4, no: 1.6 },
      confidence: 87,
      trend: 'up',
      change: 12.3
    },
    {
      id: 2,
      title: "Will Rihanna's Fenty launch exceed $100M in Q1?",
      category: "Brand Performance",
      volume: 189000,
      participants: 892,
      odds: { yes: 1.8, no: 2.1 },
      confidence: 91,
      trend: 'up',
      change: 8.7
    },
    {
      id: 3,
      title: "Will sustainable fashion be the top trend on TikTok?",
      category: "Fashion Trends",
      volume: 156000,
      participants: 734,
      odds: { yes: 3.2, no: 1.3 },
      confidence: 76,
      trend: 'down',
      change: -5.2
    }
  ];

  const insights = [
    {
      type: 'trend',
      title: 'Sustainable Fashion Surge',
      description: 'Eco-friendly fashion markets showing 340% growth this month',
      impact: 'high',
      confidence: 94
    },
    {
      type: 'prediction',
      title: 'Celebrity Collaborations Peak',
      description: 'AI predicts 67% increase in celebrity brand partnerships',
      impact: 'medium',
      confidence: 82
    },
    {
      type: 'alert',
      title: 'Luxury Market Volatility',
      description: 'High-end fashion predictions showing unusual patterns',
      impact: 'medium',
      confidence: 78
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="h-8 w-8 text-black" />
            <h1 className="text-3xl font-bold text-black">Market Intelligence</h1>
            <Badge className="bg-black text-white">
              AI-Powered
            </Badge>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Advanced fashion market analytics and prediction intelligence powered by quantum AI algorithms
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Volume</p>
                  <p className="text-xl font-bold">${(marketData.totalVolume/1000000).toFixed(1)}M</p>
                </div>
                <DollarSign className="h-6 w-6 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Markets</p>
                  <p className="text-xl font-bold">{marketData.activeMarkets}</p>
                </div>
                <Target className="h-6 w-6 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Participants</p>
                  <p className="text-xl font-bold">{(marketData.participants/1000).toFixed(1)}K</p>
                </div>
                <Users className="h-6 w-6 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Max Return</p>
                  <p className="text-xl font-bold">{marketData.maxReturn}x</p>
                </div>
                <TrendingUp className="h-6 w-6 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">AI Accuracy</p>
                  <p className="text-xl font-bold">{marketData.trendsAccuracy}%</p>
                </div>
                <Brain className="h-6 w-6 text-cyan-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Prediction Score</p>
                  <p className="text-xl font-bold">{marketData.predictiveScore}</p>
                </div>
                <Sparkles className="h-6 w-6 text-pink-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Market Overview</TabsTrigger>
            <TabsTrigger value="trending">Trending Markets</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="analytics">Deep Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Market Health */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-600" />
                    <CardTitle>Market Health</CardTitle>
                  </div>
                  <CardDescription>
                    Real-time fashion prediction market status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Market Liquidity</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '87%' }} />
                        </div>
                        <span className="text-sm font-bold">87%</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Trading Activity</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }} />
                        </div>
                        <span className="text-sm font-bold">92%</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Prediction Accuracy</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94%' }} />
                        </div>
                        <span className="text-sm font-bold">94%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Categories */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    <CardTitle>Top Categories</CardTitle>
                  </div>
                  <CardDescription>
                    Most active prediction categories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Celebrity Style', volume: 892000, markets: 47 },
                      { name: 'Fashion Trends', volume: 654000, markets: 32 },
                      { name: 'Brand Performance', volume: 543000, markets: 28 },
                      { name: 'Fashion Events', volume: 321000, markets: 20 }
                    ].map((category, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <p className="font-medium">{category.name}</p>
                          <p className="text-sm text-gray-500">{category.markets} active markets</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">${(category.volume/1000).toFixed(0)}K</p>
                          <p className="text-xs text-gray-500">volume</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {trendingMarkets.map((market) => (
                <Card key={market.id} className="border-2 border-purple-200 dark:border-purple-800">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">{market.category}</Badge>
                          <Badge className={`${market.trend === 'up' ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                            {market.trend === 'up' ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                            {Math.abs(market.change)}%
                          </Badge>
                          <Badge className="bg-black text-white">
                            AI: {market.confidence}%
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{market.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Volume</p>
                        <p className="font-semibold">${market.volume.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Participants</p>
                        <p className="font-semibold">{market.participants.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Yes Odds</p>
                        <p className="font-semibold text-green-600">{market.odds.yes}x</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">No Odds</p>
                        <p className="font-semibold text-red-600">{market.odds.no}x</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex gap-2">
                      <Button className="bg-black text-white hover:bg-gray-800">
                        <Zap className="h-4 w-4 mr-2" />
                        Quick Bet
                      </Button>
                      <Button variant="outline">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {insights.map((insight, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      {insight.type === 'trend' && <TrendingUp className="h-5 w-5 text-green-600" />}
                      {insight.type === 'prediction' && <Brain className="h-5 w-5 text-blue-600" />}
                      {insight.type === 'alert' && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <Badge variant="outline">
                        {insight.confidence}% confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {insight.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge className={`${
                        insight.impact === 'high' ? 'bg-red-600' :
                        insight.impact === 'medium' ? 'bg-yellow-600' : 'bg-green-600'
                      } text-white`}>
                        {insight.impact} impact
                      </Badge>
                      <Button variant="outline" size="sm">
                        View Analysis
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Brain className="h-6 w-6 text-purple-600" />
                  <CardTitle>Advanced Analytics</CardTitle>
                </div>
                <CardDescription>
                  Deep market intelligence and predictive modeling
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Advanced Analytics Dashboard</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Comprehensive market intelligence tools and predictive modeling coming soon
                  </p>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Request Early Access
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}