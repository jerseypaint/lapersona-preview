import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Zap,
  Star,
  Crown,
  Gift,
  Target,
  Eye,
  Heart,
  MessageCircle,
  Share,
  ShoppingBag,
  Camera,
  Video,
  Clock,
  Wallet,
  CreditCard,
  Banknote,
  Coins,
  Trophy,
  Flame,
  ArrowUp,
  CheckCircle
} from 'lucide-react';

interface CreatorPost {
  id: number;
  creatorId: string;
  creatorName: string;
  creatorTier: 'nano' | 'micro' | 'macro' | 'mega';
  content: {
    type: 'image' | 'video' | 'reel' | 'story';
    caption: string;
    hashtags: string[];
    products: number;
  };
  performance: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    purchases: number;
    engagementRate: number;
    viewsPerHour: number;
    viralityScore: number;
  };
  earnings: {
    viewsPayment: number;
    engagementPayment: number;
    viralBonus: number;
    qualityBonus: number;
    totalEarned: number;
    projectedEarnings: number;
  };
  paymentMetrics: {
    cpm: number; // Cost per mille (thousand views)
    cpe: number; // Cost per engagement
    hourlyRate: number;
    peakPerformancePeriod: string;
  };
  timestamp: string;
  status: 'live' | 'trending' | 'completed' | 'paid';
  liveTracking: {
    isLive: boolean;
    lastUpdate: string;
    nextPayout: string;
    realTimeEarnings: number;
  };
}

interface PaymentTier {
  tier: string;
  minFollowers: number;
  maxFollowers: number;
  viewsPayment: {
    perThousandViews: number;
    bonusThreshold: number;
    viralMultiplier: number;
  };
  engagementPayment: {
    perLike: number;
    perComment: number;
    perShare: number;
    perSave: number;
  };
  performanceBonuses: {
    trendingBonus: number;
    qualityScore: number;
    consistencyBonus: number;
  };
  premiumPerks: string[];
}

interface RevenueStream {
  name: string;
  description: string;
  revenueShare: number;
  monthlyRevenue: number;
  creatorPayout: number;
}

export default function CreatorRewardsPlatform() {
  const [selectedCreator, setSelectedCreator] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTier, setSelectedTier] = useState('micro');
  const { toast } = useToast();

  const paymentTiers: PaymentTier[] = [
    {
      tier: 'Nano Influencer',
      minFollowers: 1000,
      maxFollowers: 10000,
      viewsPayment: {
        perThousandViews: 2.5,
        bonusThreshold: 50000,
        viralMultiplier: 2.0
      },
      engagementPayment: {
        perLike: 0.02,
        perComment: 0.15,
        perShare: 0.25,
        perSave: 0.30
      },
      performanceBonuses: {
        trendingBonus: 50,
        qualityScore: 1.2,
        consistencyBonus: 25
      },
      premiumPerks: ['Real-time Analytics', 'Instant Payouts', 'Performance Coaching']
    },
    {
      tier: 'Micro Influencer',
      minFollowers: 10000,
      maxFollowers: 100000,
      viewsPayment: {
        perThousandViews: 4.0,
        bonusThreshold: 100000,
        viralMultiplier: 2.5
      },
      engagementPayment: {
        perLike: 0.03,
        perComment: 0.20,
        perShare: 0.35,
        perSave: 0.40
      },
      performanceBonuses: {
        trendingBonus: 100,
        qualityScore: 1.5,
        consistencyBonus: 50
      },
      premiumPerks: ['Priority Support', 'Brand Partnerships', 'Advanced Analytics']
    },
    {
      tier: 'Macro Influencer',
      minFollowers: 100000,
      maxFollowers: 1000000,
      viewsPayment: {
        perThousandViews: 6.0,
        bonusThreshold: 500000,
        viralMultiplier: 3.0
      },
      engagementPayment: {
        perLike: 0.05,
        perComment: 0.30,
        perShare: 0.50,
        perSave: 0.60
      },
      performanceBonuses: {
        trendingBonus: 250,
        qualityScore: 2.0,
        consistencyBonus: 100
      },
      premiumPerks: ['Account Manager', 'Custom Campaigns', 'Revenue Optimization']
    },
    {
      tier: 'Mega Influencer',
      minFollowers: 1000000,
      maxFollowers: 10000000,
      viewsPayment: {
        perThousandViews: 10.0,
        bonusThreshold: 1000000,
        viralMultiplier: 4.0
      },
      engagementPayment: {
        perLike: 0.08,
        perComment: 0.50,
        perShare: 0.75,
        perSave: 1.00
      },
      performanceBonuses: {
        trendingBonus: 500,
        qualityScore: 3.0,
        consistencyBonus: 200
      },
      premiumPerks: ['Celebrity Treatment', 'Equity Options', 'Global Campaigns']
    }
  ];

  const revenueStreams: RevenueStream[] = [
    {
      name: 'Premium Content Subscriptions',
      description: 'Users pay for exclusive content access',
      revenueShare: 70,
      monthlyRevenue: 2400000,
      creatorPayout: 1680000
    },
    {
      name: 'Live Shopping Events',
      description: 'Real-time product sales during live streams',
      revenueShare: 60,
      monthlyRevenue: 1800000,
      creatorPayout: 1080000
    },
    {
      name: 'AI Beauty Consultations',
      description: 'Personalized beauty advice powered by creator expertise',
      revenueShare: 80,
      monthlyRevenue: 950000,
      creatorPayout: 760000
    },
    {
      name: 'Virtual Try-On Technology',
      description: 'AR filters and virtual makeup trials',
      revenueShare: 50,
      monthlyRevenue: 1200000,
      creatorPayout: 600000
    },
    {
      name: 'Fashion Trend Predictions',
      description: 'Creator insights monetized as market intelligence',
      revenueShare: 75,
      monthlyRevenue: 680000,
      creatorPayout: 510000
    }
  ];

  const creatorPosts: CreatorPost[] = [
    {
      id: 1,
      creatorId: 'beauty_maven_sarah',
      creatorName: 'Sarah Beauty Maven',
      creatorTier: 'macro',
      content: {
        type: 'reel',
        caption: 'Get ready with me using this amazing skincare routine! ✨ #GRWM #SkincareRoutine #GlowUp',
        hashtags: ['#GRWM', '#SkincareRoutine', '#GlowUp', '#BeautyTips'],
        products: 5
      },
      performance: {
        views: 1247856,
        likes: 89425,
        comments: 4567,
        shares: 2341,
        saves: 8965,
        purchases: 234,
        engagementRate: 8.2,
        viewsPerHour: 52327,
        viralityScore: 9.3
      },
      earnings: {
        viewsPayment: 7487,
        engagementPayment: 3247,
        viralBonus: 1500,
        qualityBonus: 850,
        totalEarned: 13084,
        projectedEarnings: 15250
      },
      paymentMetrics: {
        cpm: 6.0,
        cpe: 0.45,
        hourlyRate: 547,
        peakPerformancePeriod: '14:00-18:00'
      },
      timestamp: '2024-01-20T14:30:00Z',
      status: 'trending',
      liveTracking: {
        isLive: true,
        lastUpdate: '2024-01-20T16:45:00Z',
        nextPayout: '2024-01-20T20:00:00Z',
        realTimeEarnings: 13084
      }
    },
    {
      id: 2,
      creatorId: 'fashion_forward_alex',
      creatorName: 'Alex Fashion Forward',
      creatorTier: 'micro',
      content: {
        type: 'post',
        caption: 'Styling this vintage jacket 3 different ways! Which look is your fav? 💫',
        hashtags: ['#StyleChallenge', '#VintageFashion', '#OOTD'],
        products: 3
      },
      performance: {
        views: 156789,
        likes: 12456,
        comments: 987,
        shares: 456,
        saves: 1234,
        purchases: 67,
        engagementRate: 9.6,
        viewsPerHour: 6533,
        viralityScore: 7.8
      },
      earnings: {
        viewsPayment: 627,
        engagementPayment: 586,
        viralBonus: 100,
        qualityBonus: 75,
        totalEarned: 1388,
        projectedEarnings: 1650
      },
      paymentMetrics: {
        cpm: 4.0,
        cpe: 0.27,
        hourlyRate: 87,
        peakPerformancePeriod: '10:00-14:00'
      },
      timestamp: '2024-01-20T10:15:00Z',
      status: 'live',
      liveTracking: {
        isLive: true,
        lastUpdate: '2024-01-20T16:30:00Z',
        nextPayout: '2024-01-20T18:00:00Z',
        realTimeEarnings: 1388
      }
    }
  ];

  const CreatorPaymentCalculator = () => {
    const [followers, setFollowers] = useState(50000);
    const [views, setViews] = useState(100000);
    const [likes, setLikes] = useState(8500);
    const [comments, setComments] = useState(450);
    const [shares, setShares] = useState(230);
    const [saves, setSaves] = useState(670);

    const getTierFromFollowers = (count: number) => {
      return paymentTiers.find(tier => count >= tier.minFollowers && count <= tier.maxFollowers) || paymentTiers[0];
    };

    const calculateViewsPayment = () => {
      const tier = getTierFromFollowers(followers);
      const baseViewsPayment = (views / 1000) * tier.viewsPayment.perThousandViews;
      const viralBonus = views > tier.viewsPayment.bonusThreshold ? 
        baseViewsPayment * (tier.viewsPayment.viralMultiplier - 1) : 0;
      return baseViewsPayment + viralBonus;
    };

    const calculateEngagementPayment = () => {
      const tier = getTierFromFollowers(followers);
      return (
        likes * tier.engagementPayment.perLike +
        comments * tier.engagementPayment.perComment +
        shares * tier.engagementPayment.perShare +
        saves * tier.engagementPayment.perSave
      );
    };

    const calculatePerformanceBonuses = () => {
      const tier = getTierFromFollowers(followers);
      const engagementRate = ((likes + comments + shares + saves) / views) * 100;
      const trendingBonus = engagementRate > 5 ? tier.performanceBonuses.trendingBonus : 0;
      const qualityBonus = engagementRate > 8 ? tier.performanceBonuses.qualityScore * 50 : 0;
      return trendingBonus + qualityBonus;
    };

    const tier = getTierFromFollowers(followers);
    const viewsPayment = calculateViewsPayment();
    const engagementPayment = calculateEngagementPayment();
    const bonuses = calculatePerformanceBonuses();
    const totalPayment = viewsPayment + engagementPayment + bonuses;
    const engagementRate = ((likes + comments + shares + saves) / views) * 100;

    return (
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Real-Time Payment Calculator</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-black dark:text-white">Follower Count: {followers.toLocaleString()}</Label>
            <Slider
              value={[followers]}
              onValueChange={(value) => setFollowers(value[0])}
              max={5000000}
              min={1000}
              step={1000}
              className="mt-2"
            />
            <Badge className="mt-2 bg-black text-white dark:bg-white dark:text-black">
              {tier.tier}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-black dark:text-white">Views: {views.toLocaleString()}</Label>
              <Slider
                value={[views]}
                onValueChange={(value) => setViews(value[0])}
                max={5000000}
                min={1000}
                step={1000}
                className="mt-2"
              />
            </div>
            <div>
              <Label className="text-black dark:text-white">Likes: {likes.toLocaleString()}</Label>
              <Slider
                value={[likes]}
                onValueChange={(value) => setLikes(value[0])}
                max={views * 0.2}
                min={0}
                step={10}
                className="mt-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-black dark:text-white">Comments: {comments.toLocaleString()}</Label>
              <Slider
                value={[comments]}
                onValueChange={(value) => setComments(value[0])}
                max={views * 0.05}
                min={0}
                step={5}
                className="mt-2"
              />
            </div>
            <div>
              <Label className="text-black dark:text-white">Shares: {shares.toLocaleString()}</Label>
              <Slider
                value={[shares]}
                onValueChange={(value) => setShares(value[0])}
                max={views * 0.02}
                min={0}
                step={5}
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <Label className="text-black dark:text-white">Saves: {saves.toLocaleString()}</Label>
            <Slider
              value={[saves]}
              onValueChange={(value) => setSaves(value[0])}
              max={views * 0.03}
              min={0}
              step={5}
              className="mt-2"
            />
          </div>

          <div className="space-y-3">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black dark:text-white">Views Payment:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">${viewsPayment.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                ${tier.viewsPayment.perThousandViews}/1K views
              </p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black dark:text-white">Engagement Payment:</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">${engagementPayment.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Rate: {engagementRate.toFixed(1)}%
              </p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-black dark:text-white">Performance Bonus:</span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">${bonuses.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {engagementRate > 8 ? 'High Quality' : engagementRate > 5 ? 'Trending' : 'Standard'}
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border-2 border-green-200 dark:border-green-800">
              <div className="flex items-center justify-between">
                <span className="text-black dark:text-white font-medium">Total Payment:</span>
                <span className="text-3xl font-bold text-green-600 dark:text-green-400">
                  ${totalPayment.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
                <span>CPM: ${(totalPayment / (views/1000)).toFixed(2)}</span>
                <span>Per Hour: ${(totalPayment / 24).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const LiveEarningsTracker = () => {
    const [currentEarnings, setCurrentEarnings] = useState(14472);
    const [isTracking, setIsTracking] = useState(true);

    useEffect(() => {
      if (isTracking) {
        const interval = setInterval(() => {
          setCurrentEarnings(prev => prev + Math.random() * 15);
        }, 2000);
        return () => clearInterval(interval);
      }
    }, [isTracking]);

    return (
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-black dark:text-white">Live Earnings Tracker</CardTitle>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-500">LIVE</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              ${currentEarnings.toFixed(2)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Real-time earnings today</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <p className="text-blue-600 dark:text-blue-400 font-medium">Views Payment</p>
              <p className="text-lg font-bold text-black dark:text-white">$8,234</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">+$12.50/min</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
              <p className="text-purple-600 dark:text-purple-400 font-medium">Engagement</p>
              <p className="text-lg font-bold text-black dark:text-white">$4,833</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">+$8.25/min</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Viral Bonus Pool</span>
              <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">$1,405</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-yellow-500 h-2 rounded-full w-3/4 animate-pulse"></div>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">Trending threshold: 75% reached</p>
          </div>
        </CardContent>
      </Card>
    );
  };

  const CreatorDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Earnings</p>
                <p className="text-2xl font-bold text-black dark:text-white">$14,472</p>
                <p className="text-xs text-green-500">+347% vs yesterday</p>
              </div>
              <div className="relative">
                <Wallet className="h-8 w-8 text-green-500" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Live Performance</p>
                <p className="text-2xl font-bold text-black dark:text-white">52K/hr</p>
                <p className="text-xs text-blue-500">Views per hour</p>
              </div>
              <Eye className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Engagement Rate</p>
                <p className="text-2xl font-bold text-black dark:text-white">8.7%</p>
                <p className="text-xs text-purple-500">Above average</p>
              </div>
              <Heart className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Next Payout</p>
                <p className="text-2xl font-bold text-black dark:text-white">3h 42m</p>
                <p className="text-xs text-orange-500">$14,472 pending</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Active Posts Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {creatorPosts.map((post) => (
                <div key={post.id} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        {post.content.type === 'reel' ? <Video size={16} /> : <Camera size={16} />}
                        <span className="font-medium text-black dark:text-white">{post.content.type.toUpperCase()}</span>
                      </div>
                      <Badge 
                        variant={post.status === 'trending' ? 'default' : 'secondary'} 
                        className={`text-xs ${post.status === 'trending' ? 'bg-red-500 text-white animate-pulse' : ''}`}
                      >
                        {post.status === 'trending' ? '🔥 TRENDING' : post.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-500">${post.earnings.totalEarned.toLocaleString()}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        ${post.paymentMetrics.hourlyRate}/hr
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-3 text-sm">
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">Views</p>
                      <p className="font-medium text-black dark:text-white">{(post.performance.views / 1000).toFixed(0)}K</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">Engagement</p>
                      <p className="font-medium text-black dark:text-white">{post.performance.engagementRate}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">CPM</p>
                      <p className="font-medium text-black dark:text-white">${post.paymentMetrics.cpm}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-600 dark:text-gray-400">Viral Score</p>
                      <p className="font-medium text-black dark:text-white">{post.performance.viralityScore}/10</p>
                    </div>
                  </div>

                  {post.liveTracking.isLive && (
                    <div className="mt-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-green-600 dark:text-green-400">
                            Earning ${post.paymentMetrics.hourlyRate}/hour
                          </span>
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Next payout: {new Date(post.liveTracking.nextPayout).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <LiveEarningsTracker />
      </div>
    </div>
  );

  const PaymentTierDisplay = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {paymentTiers.map((tier, index) => (
          <Card key={tier.tier} className={`border-2 ${index === 1 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-800'}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-black dark:text-white">{tier.tier}</CardTitle>
                {index === 1 && <Badge className="bg-blue-500 text-white">Popular</Badge>}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {tier.minFollowers.toLocaleString()} - {tier.maxFollowers.toLocaleString()} followers
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium text-black dark:text-white mb-2">Base Rates</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Post:</span>
                    <span className="text-black dark:text-white">${tier.baseRate.post}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Story:</span>
                    <span className="text-black dark:text-white">${tier.baseRate.story}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Reel:</span>
                    <span className="text-black dark:text-white">${tier.baseRate.reel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Video:</span>
                    <span className="text-black dark:text-white">${tier.baseRate.video}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-medium text-black dark:text-white mb-2">Bonus Multipliers</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Engagement:</span>
                    <span className="text-green-500">{tier.bonusMultipliers.engagement}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Conversion:</span>
                    <span className="text-green-500">{tier.bonusMultipliers.conversion}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Quality:</span>
                    <span className="text-green-500">{tier.bonusMultipliers.quality}x</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-medium text-black dark:text-white mb-2">Premium Perks</p>
                <div className="space-y-1">
                  {tier.premiumPerks.map((perk) => (
                    <div key={perk} className="flex items-center gap-2">
                      <CheckCircle size={12} className="text-green-500" />
                      <span className="text-xs text-gray-600 dark:text-gray-400">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const RevenueStreamDisplay = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Monthly Revenue Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueStreams.map((stream) => (
                <div key={stream.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-black dark:text-white">{stream.name}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{stream.revenueShare}% to creators</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(stream.monthlyRevenue / 2400000) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-400">${stream.monthlyRevenue.toLocaleString()} total</span>
                    <span className="text-green-500 font-medium">${stream.creatorPayout.toLocaleString()} to creators</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Creator Payout Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Monthly Creator Payments</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                  ${revenueStreams.reduce((sum, stream) => sum + stream.creatorPayout, 0).toLocaleString()}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Average: ${Math.round(revenueStreams.reduce((sum, stream) => sum + stream.creatorPayout, 0) / revenueStreams.length).toLocaleString()} per stream
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium text-black dark:text-white">Payment Benefits</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Instant payments upon content approval</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Performance bonuses up to 4x base rate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Multiple revenue streams per post</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">No minimum payout threshold</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">Creator Rewards Platform</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Revolutionary payment system that pays fashion and beauty creators for every post
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100 dark:bg-gray-900">
            <TabsTrigger value="dashboard" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Creator Dashboard
            </TabsTrigger>
            <TabsTrigger value="tiers" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Payment Tiers
            </TabsTrigger>
            <TabsTrigger value="revenue" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Revenue Streams
            </TabsTrigger>
            <TabsTrigger value="apply" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Apply Now
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <CreatorDashboard />
          </TabsContent>

          <TabsContent value="tiers">
            <PaymentTierDisplay />
          </TabsContent>

          <TabsContent value="revenue">
            <RevenueStreamDisplay />
          </TabsContent>

          <TabsContent value="apply" className="space-y-6">
            <Card className="max-w-2xl mx-auto border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Apply to Creator Rewards Program</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-black dark:text-white">Instagram Handle</Label>
                    <Input
                      placeholder="@yourusername"
                      className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-black dark:text-white">Follower Count</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-black dark:text-white">Content Category</Label>
                  <Select>
                    <SelectTrigger className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                      <SelectValue placeholder="Select your niche" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                      <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                      <SelectItem value="fashion">Fashion & Style</SelectItem>
                      <SelectItem value="lifestyle">Lifestyle</SelectItem>
                      <SelectItem value="fitness">Fitness & Wellness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-black dark:text-white">Bio/Description</Label>
                  <Textarea
                    placeholder="Tell us about your content and audience..."
                    className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                  />
                </div>

                <Button className="w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
                  Submit Application
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}