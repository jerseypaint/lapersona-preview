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

interface AdvertisingRevenue {
  adImpressions: number;
  adClicks: number;
  adRevenue: number;
  creatorShare: number;
  ctr: number;
  rpm: number;
}

interface CreatorFundEarnings {
  fundType: 'platform_fund' | 'brand_fund' | 'viral_bonus' | 'quality_fund';
  amount: number;
  criteria: string;
  eligibilityScore: number;
}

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
    duration?: number;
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
    watchTime: number;
    retention: number;
  };
  earnings: {
    viewsPayment: number;
    engagementPayment: number;
    viralBonus: number;
    qualityBonus: number;
    advertisingRevenue: AdvertisingRevenue;
    creatorFundEarnings: CreatorFundEarnings[];
    totalEarned: number;
    projectedEarnings: number;
  };
  paymentMetrics: {
    cpm: number;
    cpe: number;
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
        products: 5,
        duration: 90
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
        viralityScore: 9.3,
        watchTime: 78,
        retention: 85.4
      },
      earnings: {
        viewsPayment: 7487,
        engagementPayment: 3247,
        viralBonus: 1500,
        qualityBonus: 850,
        advertisingRevenue: {
          adImpressions: 1247856,
          adClicks: 18718,
          adRevenue: 2496,
          creatorShare: 1747,
          ctr: 1.5,
          rpm: 2.0
        },
        creatorFundEarnings: [
          {
            fundType: 'platform_fund',
            amount: 2500,
            criteria: 'Viral Content Reward (>1M views)',
            eligibilityScore: 9.3
          },
          {
            fundType: 'quality_fund',
            amount: 850,
            criteria: 'High Retention Rate (>80%)',
            eligibilityScore: 8.5
          }
        ],
        totalEarned: 17134,
        projectedEarnings: 19850
      },
      paymentMetrics: {
        cpm: 6.0,
        cpe: 0.45,
        hourlyRate: 714,
        peakPerformancePeriod: '14:00-18:00'
      },
      timestamp: '2024-01-20T14:30:00Z',
      status: 'trending',
      liveTracking: {
        isLive: true,
        lastUpdate: '2024-01-20T16:45:00Z',
        nextPayout: '2024-01-20T20:00:00Z',
        realTimeEarnings: 17134
      }
    },
    {
      id: 2,
      creatorId: 'fashion_forward_alex',
      creatorName: 'Alex Fashion Forward',
      creatorTier: 'micro',
      content: {
        type: 'video',
        caption: 'Styling this vintage jacket 3 different ways! Which look is your fav? 💫',
        hashtags: ['#StyleChallenge', '#VintageFashion', '#OOTD'],
        products: 3,
        duration: 180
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
        viralityScore: 7.8,
        watchTime: 145,
        retention: 80.6
      },
      earnings: {
        viewsPayment: 627,
        engagementPayment: 586,
        viralBonus: 100,
        qualityBonus: 75,
        advertisingRevenue: {
          adImpressions: 156789,
          adClicks: 1881,
          adRevenue: 314,
          creatorShare: 220,
          ctr: 1.2,
          rpm: 2.0
        },
        creatorFundEarnings: [
          {
            fundType: 'platform_fund',
            amount: 400,
            criteria: 'Quality Content Bonus (>100K views)',
            eligibilityScore: 7.8
          },
          {
            fundType: 'brand_fund',
            amount: 250,
            criteria: 'Fashion Brand Partnership Pool',
            eligibilityScore: 8.2
          }
        ],
        totalEarned: 2258,
        projectedEarnings: 2650
      },
      paymentMetrics: {
        cpm: 4.0,
        cpe: 0.27,
        hourlyRate: 94,
        peakPerformancePeriod: '10:00-14:00'
      },
      timestamp: '2024-01-20T10:15:00Z',
      status: 'live',
      liveTracking: {
        isLive: true,
        lastUpdate: '2024-01-20T16:30:00Z',
        nextPayout: '2024-01-20T18:00:00Z',
        realTimeEarnings: 2258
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

  const AdvertisingRevenueTracker = () => {
    const [adRevenue, setAdRevenue] = useState(4967);
    const [creatorFunds, setCreatorFunds] = useState(8750);
    const [isTracking, setIsTracking] = useState(true);

    useEffect(() => {
      if (isTracking) {
        const interval = setInterval(() => {
          setAdRevenue(prev => prev + Math.random() * 8);
          setCreatorFunds(prev => prev + Math.random() * 12);
        }, 3000);
        return () => clearInterval(interval);
      }
    }, [isTracking]);

    return (
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-black dark:text-white">Ad Revenue & Creator Funds</CardTitle>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-500">LIVE</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${adRevenue.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Ad Revenue Share</p>
              <p className="text-xs text-blue-500">65% creator share</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                ${creatorFunds.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Creator Fund Pools</p>
              <p className="text-xs text-purple-500">4 active funds</p>
            </div>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-green-600 dark:text-green-400 font-medium">Platform Fund</span>
                <span className="font-bold text-black dark:text-white">$3,250</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Viral content rewards (&gt;1M views)
              </p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-blue-600 dark:text-blue-400 font-medium">Quality Fund</span>
                <span className="font-bold text-black dark:text-white">$2,150</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                High retention rate bonuses (&gt;80%)
              </p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-yellow-600 dark:text-yellow-400 font-medium">Brand Fund</span>
                <span className="font-bold text-black dark:text-white">$1,950</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Fashion brand partnership pool
              </p>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-red-600 dark:text-red-400 font-medium">Viral Bonus</span>
                <span className="font-bold text-black dark:text-white">$1,400</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Trending content multipliers
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-black dark:text-white">Total Available:</span>
              <span className="text-lg font-bold text-green-600 dark:text-green-400">
                ${(adRevenue + creatorFunds).toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Updated every 24 hours • Next distribution in 18h 42m
            </p>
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Ad Revenue Share</p>
                <p className="text-2xl font-bold text-black dark:text-white">$4,967</p>
                <p className="text-xs text-blue-500">65% creator cut</p>
              </div>
              <div className="relative">
                <DollarSign className="h-8 w-8 text-blue-500" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Creator Fund Pools</p>
                <p className="text-2xl font-bold text-black dark:text-white">$8,750</p>
                <p className="text-xs text-purple-500">4 active funds</p>
              </div>
              <Coins className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Performance Bonus</p>
                <p className="text-2xl font-bold text-black dark:text-white">$3,350</p>
                <p className="text-xs text-yellow-500">Quality + viral</p>
              </div>
              <Trophy className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Earnings</p>
                <p className="text-2xl font-bold text-black dark:text-white">$19,392</p>
                <p className="text-xs text-green-500">Daily total</p>
              </div>
              <Wallet className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Creator Posts - YouTube Style Horizontal Grid */}
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Active Posts Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {creatorPosts.map((post) => (
              <div key={post.id} className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                {/* Video Thumbnail */}
                <div className="relative aspect-video bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center">
                  {post.content.type === 'reel' ? (
                    <Video size={32} className="text-white" />
                  ) : (
                    <Camera size={32} className="text-white" />
                  )}
                  
                  {/* Duration Badge */}
                  {post.content.duration && (
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {Math.floor(post.content.duration / 60)}:{(post.content.duration % 60).toString().padStart(2, '0')}
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  <div className="absolute top-2 left-2">
                    <Badge 
                      variant={post.status === 'trending' ? 'default' : 'secondary'} 
                      className={`text-xs ${post.status === 'trending' ? 'bg-red-500 text-white animate-pulse' : ''}`}
                    >
                      {post.status === 'trending' ? '🔥 TRENDING' : post.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Post Info */}
                <div className="p-3">
                  <div className="mb-2">
                    <h4 className="font-medium text-black dark:text-white text-sm line-clamp-2 mb-1">
                      {post.content.caption}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{post.creatorName}</p>
                  </div>

                  <div className="flex items-center justify-between mb-2 text-xs text-gray-600 dark:text-gray-400">
                    <span>{(post.performance.views / 1000).toFixed(0)}K views</span>
                    <span>{post.performance.engagementRate}% engagement</span>
                  </div>

                  {/* Earnings */}
                  <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-green-600 dark:text-green-400">Total Earned:</span>
                      <span className="text-sm font-bold text-green-600 dark:text-green-400">
                        ${post.earnings.totalEarned.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      ${post.paymentMetrics.hourlyRate}/hr • {post.performance.retention}% retention
                    </div>
                  </div>

                  {post.liveTracking.isLive && (
                    <div className="mt-2 flex items-center gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-red-500">LIVE EARNING</span>
                    </div>
                  )}
                </div>
              </div>
              ))}
            </div>
          </CardContent>
        </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdvertisingRevenueTracker />
        
        <Card className="border border-gray-200 dark:border-gray-800">
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Creator Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">156.2K</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Views Today</p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">$1,847</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Earnings Today</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-black dark:text-white">Engagement Rate</span>
                  <span className="text-sm font-medium text-black dark:text-white">8.4%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '84%' }}></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-black dark:text-white">Watch Time</span>
                  <span className="text-sm font-medium text-black dark:text-white">76%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '76%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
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
                    <span className="text-gray-600 dark:text-gray-400">Per 1K Views:</span>
                    <span className="text-black dark:text-white">${tier.viewsPayment.perThousandViews}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Viral Multiplier:</span>
                    <span className="text-black dark:text-white">{tier.viewsPayment.viralMultiplier}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Per Like:</span>
                    <span className="text-black dark:text-white">${tier.engagementPayment.perLike}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Per Comment:</span>
                    <span className="text-black dark:text-white">${tier.engagementPayment.perComment}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-medium text-black dark:text-white mb-2">Performance Bonuses</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Trending:</span>
                    <span className="text-green-500">${tier.performanceBonuses.trendingBonus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Quality Score:</span>
                    <span className="text-green-500">{tier.performanceBonuses.qualityScore}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Consistency:</span>
                    <span className="text-green-500">${tier.performanceBonuses.consistencyBonus}</span>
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
          <TabsList className="grid w-full grid-cols-5 bg-gray-100 dark:bg-gray-900">
            <TabsTrigger value="dashboard" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="calculator" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Calculator
            </TabsTrigger>
            <TabsTrigger value="funds" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Creator Funds
            </TabsTrigger>
            <TabsTrigger value="tiers" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Payment Tiers
            </TabsTrigger>
            <TabsTrigger value="revenue" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Revenue Streams
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <CreatorDashboard />
          </TabsContent>

          <TabsContent value="calculator">
            <CreatorPaymentCalculator />
          </TabsContent>

          <TabsContent value="funds">
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {[
                  {
                    name: 'Platform Creator Fund',
                    description: 'TikTok Creator Fund equivalent - viral content rewards',
                    totalPool: 250000,
                    activeCreators: 847,
                    criteria: 'Viral content (>1M views)',
                    payout: '$2.50 per 1K views'
                  },
                  {
                    name: 'Quality Content Fund',
                    description: 'Instagram Reels Play Bonus - high retention rewards',
                    totalPool: 180000,
                    activeCreators: 523,
                    criteria: 'High retention (>80%)',
                    payout: '$1.50-$5.00 per 1K views'
                  },
                  {
                    name: 'Brand Partnership Fund',
                    description: 'Brand-sponsored creator rewards for fashion content',
                    totalPool: 320000,
                    activeCreators: 342,
                    criteria: 'Fashion/beauty content',
                    payout: '$3.00-$8.00 per 1K views'
                  },
                  {
                    name: 'Viral Spotlight Fund',
                    description: 'Snapchat Spotlight style rewards for trending content',
                    totalPool: 150000,
                    activeCreators: 128,
                    criteria: 'Trending fashion content',
                    payout: 'Up to $25,000 for viral hits'
                  }
                ].map((fund, index) => (
                  <Card key={index} className="border border-gray-200 dark:border-gray-800">
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="font-bold text-black dark:text-white text-sm mb-2">{fund.name}</h3>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ${fund.totalPool.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Total Pool</p>
                        <p className="text-sm font-medium text-black dark:text-white mt-2">
                          {fund.activeCreators} Active Creators
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                          {fund.criteria}
                        </p>
                        <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-1">
                          {fund.payout}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border border-gray-200 dark:border-gray-800">
                <CardHeader>
                  <CardTitle className="text-black dark:text-white">Creator Fund Application</CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">Apply to multiple creator funds simultaneously</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black dark:text-white">Creator Handle</Label>
                      <Input
                        placeholder="@fashioninfluencer"
                        className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-black dark:text-white">Average Monthly Views</Label>
                      <Input
                        type="number"
                        placeholder="2500000"
                        className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black dark:text-white">Content Category</Label>
                      <Select>
                        <SelectTrigger className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                          <SelectItem value="fashion">Fashion & Style</SelectItem>
                          <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                          <SelectItem value="lifestyle">Lifestyle</SelectItem>
                          <SelectItem value="luxury">Luxury Fashion</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black dark:text-white">Engagement Rate</Label>
                      <Input
                        type="number"
                        placeholder="8.5"
                        className="mt-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-medium text-green-600 dark:text-green-400 mb-3">Potential Monthly Earnings</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Platform Fund:</span>
                        <span className="font-bold text-black dark:text-white ml-2">$6,250</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Quality Fund:</span>
                        <span className="font-bold text-black dark:text-white ml-2">$12,500</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Brand Fund:</span>
                        <span className="font-bold text-black dark:text-white ml-2">$20,000</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Spotlight Fund:</span>
                        <span className="font-bold text-black dark:text-white ml-2">$25,000</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-800">
                      <div className="flex justify-between">
                        <span className="font-medium text-green-600 dark:text-green-400">Total Potential:</span>
                        <span className="text-xl font-bold text-green-600 dark:text-green-400">$63,750/month</span>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-black text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200">
                    Apply to All Eligible Funds
                  </Button>
                </CardContent>
              </Card>
            </div>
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