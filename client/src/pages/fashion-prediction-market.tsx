import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, Star, Brain, Zap, Target, Trophy, Flame, ArrowUp, ArrowDown, Activity, BarChart3, PieChart, LineChart, Timer, Crown, Sparkles, Banknote, Coins, Wallet, Award, Medal, Shield, Bolt } from 'lucide-react';

// Mock data for fashion trend predictions
const mockPredictions = [
  {
    id: 1,
    title: "Y2K Revival Will Peak in Q2 2025",
    category: "Aesthetic Trends",
    description: "Low-rise jeans, metallic fabrics, and cyber-inspired accessories will dominate spring collections",
    currentOdds: { yes: 1.8, no: 2.1 },
    totalPool: 245000,
    myPosition: 5000,
    confidence: 87,
    timeLeft: "45 days",
    volume24h: 12400,
    participants: 1250,
    creator: "TrendAnalyst_Pro",
    status: "active",
    tags: ["Y2K", "Revival", "Spring2025"],
    aiPrediction: "Bullish",
    expertRating: 4.2,
    socialMentions: 15600,
    brandAdoption: 78
  },
  {
    id: 2,
    title: "Sustainable Luxury Will Capture 40% Market Share",
    category: "Market Dynamics",
    description: "Eco-conscious luxury brands will significantly outperform traditional luxury in 2025",
    currentOdds: { yes: 2.3, no: 1.7 },
    totalPool: 180000,
    myPosition: 0,
    confidence: 92,
    timeLeft: "120 days",
    volume24h: 8900,
    participants: 890,
    creator: "SustainableFashionGuru",
    status: "active",
    tags: ["Sustainability", "Luxury", "EcoFashion"],
    aiPrediction: "Bullish",
    expertRating: 4.7,
    socialMentions: 23400,
    brandAdoption: 65
  },
  {
    id: 3,
    title: "Gender-Neutral Fashion Will Mainstream",
    category: "Social Trends",
    description: "Major fashion weeks will feature 50%+ gender-neutral collections by Fall 2025",
    currentOdds: { yes: 1.9, no: 1.95 },
    totalPool: 95000,
    myPosition: 2500,
    confidence: 74,
    timeLeft: "180 days",
    volume24h: 5600,
    participants: 650,
    creator: "InclusiveFashion_Expert",
    status: "active",
    tags: ["GenderNeutral", "Inclusive", "FashionWeek"],
    aiPrediction: "Neutral",
    expertRating: 3.9,
    socialMentions: 8900,
    brandAdoption: 45
  }
];

const mockLeaderboard = [
  { rank: 1, username: "FashionOracle", profit: 125000, accuracy: 89, trades: 245, badge: "elite" },
  { rank: 2, username: "TrendMaster_AI", profit: 98500, accuracy: 85, trades: 189, badge: "pro" },
  { rank: 3, username: "StylePredictor", profit: 87200, accuracy: 82, trades: 167, badge: "pro" },
  { rank: 4, username: "FashionFuturist", profit: 76800, accuracy: 79, trades: 203, badge: "advanced" },
  { rank: 5, username: "TrendSpotter_2024", profit: 65400, accuracy: 77, trades: 145, badge: "advanced" }
];

const mockPortfolio = [
  { prediction: "Cottagecore Aesthetic Decline", position: "Short", value: 8500, pnl: 1200, status: "winning" },
  { prediction: "Tech Wear Mainstream Adoption", position: "Long", value: 12000, pnl: -800, status: "losing" },
  { prediction: "Vintage Band Tees Revival", position: "Long", value: 5500, pnl: 2100, status: "winning" },
  { prediction: "Minimalist Jewelry Trend", position: "Long", value: 7800, pnl: 950, status: "winning" }
];

export default function FashionPredictionMarket() {
  const [selectedPrediction, setSelectedPrediction] = useState<any>(null);
  const [betAmount, setBetAmount] = useState('');
  const [betSide, setBetSide] = useState('yes');
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('market');

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-black to-gray-800 p-3 rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-black to-gray-800 bg-clip-text text-transparent">
                Fashion Prediction Market
              </h1>
              <p className="text-gray-600 text-lg">Real-money betting on fashion trends with AI-powered insights</p>
            </div>
          </div>

          {/* Market Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Total Volume</p>
                    <p className="text-xl font-bold text-black">$2.4M</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Active Traders</p>
                    <p className="text-xl font-bold text-black">8,450</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">24h Volume</p>
                    <p className="text-xl font-bold text-black">$189K</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-black" />
                  <div>
                    <p className="text-sm text-gray-600">Top Accuracy</p>
                    <p className="text-xl font-bold text-black">89%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-100 p-1 rounded-xl grid grid-cols-6 w-full">
            <TabsTrigger value="market" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Market
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Wallet className="w-4 h-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Crown className="w-4 h-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <LineChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Brain className="w-4 h-4 mr-2" />
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-black data-[state=active]:text-white">
              <Sparkles className="w-4 h-4 mr-2" />
              Create
            </TabsTrigger>
          </TabsList>

          {/* Market Tab */}
          <TabsContent value="market" className="space-y-6">
            {/* Filters */}
            <div className="flex gap-4 mb-6">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-48 bg-gray-900 border-gray-700">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="aesthetic">Aesthetic Trends</SelectItem>
                  <SelectItem value="market">Market Dynamics</SelectItem>
                  <SelectItem value="social">Social Trends</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-gray-700">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Hot
                </Button>
                <Button variant="outline" size="sm" className="border-gray-700">
                  <Timer className="w-4 h-4 mr-2" />
                  Ending Soon
                </Button>
                <Button variant="outline" size="sm" className="border-gray-700">
                  <Bolt className="w-4 h-4 mr-2" />
                  High Volume
                </Button>
              </div>
            </div>

            {/* Prediction Cards */}
            <div className="grid gap-6">
              {mockPredictions.map((prediction) => (
                <Card key={prediction.id} className="bg-white border-gray-200 hover:border-black transition-colors shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-black">{prediction.title}</h3>
                          <Badge variant="secondary" className="bg-black text-white">
                            {prediction.category}
                          </Badge>
                          <Badge variant="outline" className={`${
                            prediction.aiPrediction === 'Bullish' ? 'border-green-500 text-green-600' :
                            prediction.aiPrediction === 'Bearish' ? 'border-red-500 text-red-600' :
                            'border-yellow-500 text-yellow-600'
                          }`}>
                            AI: {prediction.aiPrediction}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-4">{prediction.description}</p>
                        
                        <div className="flex gap-6 mb-4">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">Pool: ${prediction.totalPool.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">{prediction.participants} traders</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">{prediction.timeLeft} left</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-black" />
                            <span className="text-sm text-gray-600">{prediction.expertRating}/5 expert rating</span>
                          </div>
                        </div>

                        <div className="flex gap-2 mb-4">
                          {prediction.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-700">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="mb-4">
                          <div className="flex gap-4">
                            <div className="text-center">
                              <p className="text-sm text-gray-600">YES</p>
                              <p className="text-2xl font-bold text-green-600">{prediction.currentOdds.yes}x</p>
                            </div>
                            <div className="text-center">
                              <p className="text-sm text-gray-600">NO</p>
                              <p className="text-2xl font-bold text-red-600">{prediction.currentOdds.no}x</p>
                            </div>
                          </div>
                        </div>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              className="bg-black hover:bg-gray-800"
                              onClick={() => setSelectedPrediction(prediction)}
                            >
                              Place Bet
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-xl">{prediction.title}</DialogTitle>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              {/* Betting Interface */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                  <label className="text-sm font-medium">Position</label>
                                  <Select value={betSide} onValueChange={setBetSide}>
                                    <SelectTrigger className="bg-gray-800 border-gray-700">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-gray-800 border-gray-700">
                                      <SelectItem value="yes">
                                        <div className="flex items-center gap-2">
                                          <ArrowUp className="w-4 h-4 text-green-400" />
                                          YES ({prediction.currentOdds.yes}x)
                                        </div>
                                      </SelectItem>
                                      <SelectItem value="no">
                                        <div className="flex items-center gap-2">
                                          <ArrowDown className="w-4 h-4 text-red-400" />
                                          NO ({prediction.currentOdds.no}x)
                                        </div>
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-3">
                                  <label className="text-sm font-medium">Bet Amount ($)</label>
                                  <Input
                                    type="number"
                                    placeholder="100"
                                    value={betAmount}
                                    onChange={(e) => setBetAmount(e.target.value)}
                                    className="bg-gray-800 border-gray-700"
                                  />
                                </div>
                              </div>

                              {/* Potential Returns */}
                              {betAmount && (
                                <div className="bg-gray-800 p-4 rounded-lg">
                                  <div className="flex justify-between items-center">
                                    <span>Potential Return:</span>
                                    <span className="text-xl font-bold text-green-400">
                                      ${(parseFloat(betAmount) * (betSide === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no)).toFixed(2)}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm text-gray-400">
                                    <span>Profit:</span>
                                    <span>
                                      ${((parseFloat(betAmount) * (betSide === 'yes' ? prediction.currentOdds.yes : prediction.currentOdds.no)) - parseFloat(betAmount)).toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                              )}

                              {/* Market Insights */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="bg-gray-800 p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-400">AI Confidence</div>
                                  <div className="text-lg font-bold">{prediction.confidence}%</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-400">Social Buzz</div>
                                  <div className="text-lg font-bold">{prediction.socialMentions.toLocaleString()}</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-lg text-center">
                                  <div className="text-sm text-gray-400">Brand Adoption</div>
                                  <div className="text-lg font-bold">{prediction.brandAdoption}%</div>
                                </div>
                              </div>

                              <Button 
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                                disabled={!betAmount}
                              >
                                Confirm Bet - ${betAmount}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>

                    {/* Progress Bar for Confidence */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Market Confidence</span>
                        <span>{prediction.confidence}%</span>
                      </div>
                      <Progress value={prediction.confidence} className="h-2" />
                    </div>

                    {/* Quick Stats */}
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>24h Volume: ${prediction.volume24h.toLocaleString()}</span>
                      <span>Created by: {prediction.creator}</span>
                      {prediction.myPosition > 0 && (
                        <span className="text-black font-medium">Your position: ${prediction.myPosition.toLocaleString()}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Portfolio Value</p>
                      <p className="text-2xl font-bold text-black">$34,750</p>
                      <p className="text-sm text-green-600">+12.5% (24h)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Total P&L</p>
                      <p className="text-2xl font-bold text-green-600">+$4,450</p>
                      <p className="text-sm text-gray-600">All time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-black" />
                    <div>
                      <p className="text-sm text-gray-600">Win Rate</p>
                      <p className="text-2xl font-bold text-black">73%</p>
                      <p className="text-sm text-gray-600">45 trades</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Coins className="w-5 h-5 text-black" />
                  Active Positions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPortfolio.map((position, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex-1">
                        <h4 className="font-semibold text-black">{position.prediction}</h4>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge variant={position.position === 'Long' ? 'default' : 'destructive'} className={position.position === 'Long' ? 'bg-black text-white' : 'bg-red-600 text-white'}>
                            {position.position}
                          </Badge>
                          <span className="text-sm text-gray-600">Value: ${position.value.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${position.status === 'winning' ? 'text-green-600' : 'text-red-600'}`}>
                          {position.pnl > 0 ? '+' : ''}${position.pnl}
                        </div>
                        <div className="text-sm text-gray-600">
                          {((position.pnl / position.value) * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Trophy className="w-5 h-5 text-black" />
                  Top Traders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLeaderboard.map((trader) => (
                    <div key={trader.rank} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          trader.rank === 1 ? 'bg-yellow-500 text-black' :
                          trader.rank === 2 ? 'bg-gray-400 text-black' :
                          trader.rank === 3 ? 'bg-orange-500 text-black' :
                          'bg-gray-600 text-white'
                        }`}>
                          {trader.rank}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-black">{trader.username}</span>
                            <Badge variant={
                              trader.badge === 'elite' ? 'default' :
                              trader.badge === 'pro' ? 'secondary' :
                              'outline'
                            } className={
                              trader.badge === 'elite' ? 'bg-black text-white' :
                              trader.badge === 'pro' ? 'bg-black text-white' :
                              'border-blue-500 text-blue-600'
                            }>
                              {trader.badge}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600">
                            {trader.trades} trades • {trader.accuracy}% accuracy
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">
                          +${trader.profit.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-600">Total Profit</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="ai-insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Brain className="w-5 h-5 text-black" />
                    AI Market Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-2 text-black">Trending Predictions</h4>
                    <p className="text-sm text-gray-600">
                      AI identifies 73% probability of cottagecore aesthetic decline based on social sentiment analysis and search trends.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-semibold mb-2 text-black">Market Opportunity</h4>
                    <p className="text-sm text-gray-600">
                      Undervalued markets detected in sustainable luxury segment. 15% arbitrage opportunity identified.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Zap className="w-5 h-5 text-black" />
                    Smart Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <Shield className="w-5 h-5 text-black" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">Risk Alert</div>
                      <div className="text-gray-600">High volatility detected in Y2K revival market</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <Bolt className="w-5 h-5 text-black" />
                    <div className="text-sm">
                      <div className="font-semibold text-black">Opportunity</div>
                      <div className="text-gray-600">New arbitrage opportunity in sustainable luxury</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Create Prediction Tab */}
          <TabsContent value="create" className="space-y-6">
            <Card className="bg-white border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Sparkles className="w-5 h-5 text-black" />
                  Create New Prediction Market
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Prediction Title</label>
                      <Input placeholder="Enter prediction title..." className="bg-white border-gray-300 text-black" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Category</label>
                      <Select>
                        <SelectTrigger className="bg-white border-gray-300 text-black">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-300">
                          <SelectItem value="aesthetic">Aesthetic Trends</SelectItem>
                          <SelectItem value="market">Market Dynamics</SelectItem>
                          <SelectItem value="social">Social Trends</SelectItem>
                          <SelectItem value="technology">Technology</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">End Date</label>
                      <Input type="date" className="bg-white border-gray-300 text-black" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Description</label>
                      <textarea 
                        className="w-full h-32 p-3 bg-white border border-gray-300 rounded-lg resize-none text-black placeholder-gray-500"
                        placeholder="Describe your prediction in detail..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block text-black">Initial Pool (USDC)</label>
                      <Input placeholder="1000" className="bg-white border-gray-300 text-black" />
                    </div>
                  </div>
                </div>
                
                <Button className="w-full bg-black hover:bg-gray-800 text-white">
                  Create Prediction Market
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}