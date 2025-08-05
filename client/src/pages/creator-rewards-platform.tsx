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
import { useToast } from '@/hooks/use-toast';
import { 
  DollarSign, TrendingUp, Users, Star, Crown, Zap, Target, Gift,
  Wallet, CreditCard, Coins, Trophy, Flame, Lightning, Gem, Diamond,
  Award, ShoppingBag, Eye, Heart, MessageCircle, Share2, Calendar,
  Clock, CheckCircle, AlertCircle, ArrowUp, ArrowDown, Plus, Minus,
  BarChart3, PieChart, LineChart, Activity, Layers, Settings, Filter,
  Search, Bell, Mail, Phone, MapPin, Globe, Instagram, Youtube,
  Play, Pause, Download, Upload, Archive, Bookmark, Edit, Copy,
  ExternalLink, ChevronRight, RefreshCw, Sparkles, Brain, Cpu,
  Palette, Wand2, Building, Store, Package, Truck, Shield, Verified
} from 'lucide-react';
import { SiInstagram, SiTiktok, SiYoutube, SiTwitter, SiLinkedin } from "react-icons/si";

interface Creator {
  id: string;
  name: string;
  username: string;
  profileImage: string;
  coverImage: string;
  tier: 'nano' | 'micro' | 'macro' | 'mega' | 'elite';
  followers: number;
  totalEarnings: number;
  monthlyEarnings: number;
  performanceScore: number;
  level: number;
  xp: number;
  nextLevelXp: number;
  badges: string[];
  streakDays: number;
  verified: boolean;
  platforms: {
    instagram?: { followers: number; engagement: number };
    tiktok?: { followers: number; engagement: number };
    youtube?: { followers: number; engagement: number };
    twitter?: { followers: number; engagement: number };
  };
  recentActivity: Activity[];
  rewards: Reward[];
  achievements: Achievement[];
  payoutHistory: PayoutRecord[];
  currentChallenges: Challenge[];
}

interface Activity {
  id: string;
  type: 'post' | 'engagement' | 'milestone' | 'payout' | 'bonus';
  description: string;
  earnings: number;
  timestamp: string;
  metrics?: {
    views?: number;
    likes?: number;
    comments?: number;
    shares?: number;
  };
}

interface Reward {
  id: string;
  type: 'cash' | 'bonus' | 'gift' | 'experience' | 'unlock';
  title: string;
  description: string;
  value: number;
  status: 'available' | 'claimed' | 'locked';
  requirements?: string[];
  expiresAt?: string;
  category: 'performance' | 'engagement' | 'streak' | 'milestone' | 'special';
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  progress: number;
  maxProgress: number;
  reward: number;
  unlockedAt?: string;
  category: 'content' | 'engagement' | 'earnings' | 'community' | 'special';
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly' | 'special';
  target: number;
  current: number;
  reward: number;
  bonusReward?: number;
  deadline: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  category: string;
  participants: number;
  featured: boolean;
}

interface PayoutRecord {
  id: string;
  amount: number;
  date: string;
  method: 'paypal' | 'bank' | 'crypto' | 'gift_card';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  breakdown: {
    base: number;
    bonuses: number;
    challenges: number;
    achievements: number;
  };
}

interface RewardTier {
  name: string;
  minFollowers: number;
  maxFollowers: number;
  baseRate: number;
  bonusMultiplier: number;
  perks: string[];
  color: string;
  icon: string;
}

interface PlatformStats {
  totalCreators: number;
  totalPaidOut: number;
  averageEarnings: number;
  topEarners: number;
  activeChallenges: number;
  rewardsDistributed: number;
}

export default function CreatorRewardsPlatform() {
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState('all');
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [timeRange, setTimeRange] = useState('7d');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const { toast } = useToast();

  // Mock platform statistics
  const platformStats: PlatformStats = {
    totalCreators: 25847,
    totalPaidOut: 18500000,
    averageEarnings: 2840,
    topEarners: 1256,
    activeChallenges: 47,
    rewardsDistributed: 156890
  };

  // Reward tiers configuration
  const rewardTiers: RewardTier[] = [
    {
      name: 'Nano Creator',
      minFollowers: 1000,
      maxFollowers: 10000,
      baseRate: 2.5,
      bonusMultiplier: 1.0,
      perks: ['Real-time Analytics', 'Instant Payouts'],
      color: 'from-green-600 to-green-800',
      icon: '🌱'
    },
    {
      name: 'Micro Influencer',
      minFollowers: 10000,
      maxFollowers: 100000,
      baseRate: 4.0,
      bonusMultiplier: 1.25,
      perks: ['Priority Support', 'Exclusive Challenges', 'Brand Collaborations'],
      color: 'from-blue-600 to-blue-800',
      icon: '⭐'
    },
    {
      name: 'Macro Creator',
      minFollowers: 100000,
      maxFollowers: 1000000,
      baseRate: 6.5,
      bonusMultiplier: 1.5,
      perks: ['Personal Manager', 'Premium Analytics', 'Custom Campaigns'],
      color: 'from-purple-600 to-purple-800',
      icon: '👑'
    },
    {
      name: 'Mega Influencer',
      minFollowers: 1000000,
      maxFollowers: 10000000,
      baseRate: 10.0,
      bonusMultiplier: 2.0,
      perks: ['VIP Treatment', 'Guaranteed Minimums', 'Revenue Sharing'],
      color: 'from-yellow-600 to-yellow-800',
      icon: '💎'
    },
    {
      name: 'Elite Creator',
      minFollowers: 10000000,
      maxFollowers: 999999999,
      baseRate: 15.0,
      bonusMultiplier: 3.0,
      perks: ['Custom Contracts', 'Equity Opportunities', 'Platform Partnership'],
      color: 'from-pink-600 to-pink-800',
      icon: '🚀'
    }
  ];

  // Mock creators data
  const creators: Creator[] = [
    {
      id: '1',
      name: 'Sophia Martinez',
      username: '@sophiastyle',
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b515?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop',
      tier: 'mega',
      followers: 2400000,
      totalEarnings: 485000,
      monthlyEarnings: 45800,
      performanceScore: 94,
      level: 47,
      xp: 18650,
      nextLevelXp: 20000,
      badges: ['Top Performer', 'Consistency King', 'Viral Sensation', 'Community Favorite'],
      streakDays: 89,
      verified: true,
      platforms: {
        instagram: { followers: 1800000, engagement: 7.2 },
        tiktok: { followers: 600000, engagement: 12.1 },
        youtube: { followers: 450000, engagement: 6.8 }
      },
      recentActivity: [
        {
          id: '1',
          type: 'post',
          description: 'New fashion post went viral',
          earnings: 2840,
          timestamp: '2024-08-05T10:30:00Z',
          metrics: { views: 890000, likes: 125000, comments: 8400, shares: 15600 }
        },
        {
          id: '2',
          type: 'milestone',
          description: 'Reached 2.4M followers milestone',
          earnings: 5000,
          timestamp: '2024-08-04T15:45:00Z'
        },
        {
          id: '3',
          type: 'bonus',
          description: 'Weekly consistency bonus',
          earnings: 1200,
          timestamp: '2024-08-03T09:00:00Z'
        }
      ],
      rewards: [
        {
          id: '1',
          type: 'cash',
          title: 'Performance Bonus',
          description: 'For exceeding engagement targets this month',
          value: 2500,
          status: 'available',
          category: 'performance'
        },
        {
          id: '2',
          type: 'experience',
          title: 'Double XP Weekend',
          description: 'Earn 2x experience points for all activities',
          value: 0,
          status: 'available',
          category: 'special',
          expiresAt: '2024-08-10T23:59:59Z'
        }
      ],
      achievements: [
        {
          id: '1',
          title: 'Viral Master',
          description: 'Create 10 viral posts (1M+ views)',
          icon: '🔥',
          rarity: 'epic',
          progress: 8,
          maxProgress: 10,
          reward: 5000,
          category: 'content'
        },
        {
          id: '2',
          title: 'Community Builder',
          description: 'Reach 2M followers',
          icon: '👥',
          rarity: 'rare',
          progress: 2400000,
          maxProgress: 2000000,
          reward: 10000,
          category: 'community',
          unlockedAt: '2024-08-04T15:45:00Z'
        }
      ],
      payoutHistory: [
        {
          id: '1',
          amount: 12500,
          date: '2024-08-01',
          method: 'paypal',
          status: 'completed',
          breakdown: { base: 10000, bonuses: 1500, challenges: 800, achievements: 200 }
        }
      ],
      currentChallenges: [
        {
          id: '1',
          title: 'Engagement Master',
          description: 'Achieve 15% average engagement rate this week',
          type: 'weekly',
          target: 15,
          current: 12.4,
          reward: 1000,
          bonusReward: 500,
          deadline: '2024-08-11T23:59:59Z',
          difficulty: 'hard',
          category: 'Engagement',
          participants: 1247,
          featured: true
        }
      ]
    },
    {
      id: '2',
      name: 'Marcus Johnson',
      username: '@marcusstyle',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=400&fit=crop',
      tier: 'macro',
      followers: 850000,
      totalEarnings: 186000,
      monthlyEarnings: 18600,
      performanceScore: 87,
      level: 32,
      xp: 12400,
      nextLevelXp: 15000,
      badges: ['Rising Star', 'Authentic Creator', 'Trendsetter'],
      streakDays: 45,
      verified: true,
      platforms: {
        instagram: { followers: 600000, engagement: 8.1 },
        tiktok: { followers: 150000, engagement: 15.3 },
        youtube: { followers: 100000, engagement: 7.4 }
      },
      recentActivity: [
        {
          id: '1',
          type: 'post',
          description: 'Lifestyle content performing well',
          earnings: 1560,
          timestamp: '2024-08-05T14:20:00Z',
          metrics: { views: 425000, likes: 65000, comments: 3200, shares: 8900 }
        }
      ],
      rewards: [
        {
          id: '1',
          type: 'cash',
          title: 'Monthly Goal Bonus',
          description: 'For reaching monthly content goal',
          value: 800,
          status: 'available',
          category: 'milestone'
        }
      ],
      achievements: [
        {
          id: '1',
          title: 'Consistency Champion',
          description: 'Post content for 30 consecutive days',
          icon: '📅',
          rarity: 'rare',
          progress: 28,
          maxProgress: 30,
          reward: 2000,
          category: 'content'
        }
      ],
      payoutHistory: [
        {
          id: '1',
          amount: 5400,
          date: '2024-08-01',
          method: 'bank',
          status: 'completed',
          breakdown: { base: 4500, bonuses: 600, challenges: 200, achievements: 100 }
        }
      ],
      currentChallenges: [
        {
          id: '1',
          title: 'Content Creator Sprint',
          description: 'Create 7 posts this week',
          type: 'weekly',
          target: 7,
          current: 5,
          reward: 500,
          deadline: '2024-08-11T23:59:59Z',
          difficulty: 'medium',
          category: 'Content',
          participants: 3456,
          featured: false
        }
      ]
    },
    {
      id: '3',
      name: 'Aria Chen',
      username: '@ariabeauty',
      profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      coverImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=400&fit=crop',
      tier: 'micro',
      followers: 95000,
      totalEarnings: 45000,
      monthlyEarnings: 6800,
      performanceScore: 92,
      level: 24,
      xp: 8900,
      nextLevelXp: 10000,
      badges: ['Beauty Expert', 'Tutorial Master', 'Engagement Pro'],
      streakDays: 67,
      verified: true,
      platforms: {
        instagram: { followers: 70000, engagement: 9.8 },
        tiktok: { followers: 20000, engagement: 18.2 },
        youtube: { followers: 5000, engagement: 8.9 }
      },
      recentActivity: [
        {
          id: '1',
          type: 'post',
          description: 'Beauty tutorial trending',
          earnings: 680,
          timestamp: '2024-08-05T11:15:00Z',
          metrics: { views: 156000, likes: 28000, comments: 1200, shares: 3400 }
        }
      ],
      rewards: [
        {
          id: '1',
          type: 'gift',
          title: 'Beauty Brand Collaboration',
          description: 'Exclusive partnership opportunity',
          value: 1500,
          status: 'available',
          category: 'special'
        }
      ],
      achievements: [
        {
          id: '1',
          title: 'Tutorial Expert',
          description: 'Create 50 tutorial videos',
          icon: '🎥',
          rarity: 'rare',
          progress: 42,
          maxProgress: 50,
          reward: 1000,
          category: 'content'
        }
      ],
      payoutHistory: [
        {
          id: '1',
          amount: 2100,
          date: '2024-08-01',
          method: 'paypal',
          status: 'completed',
          breakdown: { base: 1800, bonuses: 200, challenges: 80, achievements: 20 }
        }
      ],
      currentChallenges: [
        {
          id: '1',
          title: 'Beauty Challenge',
          description: 'Get 100K total views this week',
          type: 'weekly',
          target: 100000,
          current: 78500,
          reward: 300,
          deadline: '2024-08-11T23:59:59Z',
          difficulty: 'medium',
          category: 'Views',
          participants: 892,
          featured: false
        }
      ]
    }
  ];

  const handleClaimReward = (reward: Reward) => {
    setSelectedReward(reward);
    setShowRewardModal(true);
  };

  const confirmClaimReward = () => {
    if (selectedReward) {
      toast({
        title: "Reward Claimed!",
        description: `You've claimed ${selectedReward.title} worth $${selectedReward.value}`,
      });
      setShowRewardModal(false);
    }
  };

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = filterTier === 'all' || creator.tier === filterTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LAPERSONA Creator Rewards
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Earn, level up, and unlock exclusive rewards for your creative content
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <DollarSign className="h-4 w-4 mr-2" />
                ${platformStats.totalPaidOut.toLocaleString()} Paid Out
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                {platformStats.totalCreators.toLocaleString()} Creators
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="earnings" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <DollarSign className="h-4 w-4 mr-2" />
              Earnings
            </TabsTrigger>
            <TabsTrigger value="rewards" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Gift className="h-4 w-4 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="challenges" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Trophy className="h-4 w-4 mr-2" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Crown className="h-4 w-4 mr-2" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="payouts" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <CreditCard className="h-4 w-4 mr-2" />
              Payouts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Activity className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Platform Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Total Paid Out</p>
                      <p className="text-3xl font-bold text-white">${(platformStats.totalPaidOut / 1000000).toFixed(1)}M</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+24% this month</span>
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
                      <p className="text-blue-300 text-sm font-medium">Active Creators</p>
                      <p className="text-3xl font-bold text-white">{(platformStats.totalCreators / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <Users className="h-3 w-3 text-blue-400 mr-1" />
                        <span className="text-xs text-blue-400">Growing daily</span>
                      </div>
                    </div>
                    <Users className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Avg Earnings</p>
                      <p className="text-3xl font-bold text-white">${platformStats.averageEarnings.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">Per creator/month</span>
                      </div>
                    </div>
                    <BarChart3 className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Rewards Given</p>
                      <p className="text-3xl font-bold text-white">{(platformStats.rewardsDistributed / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <Gift className="h-3 w-3 text-pink-400 mr-1" />
                        <span className="text-xs text-pink-400">This month</span>
                      </div>
                    </div>
                    <Gift className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reward Tiers Overview */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Crown className="h-6 w-6 mr-2 text-yellow-400" />
                  Creator Reward Tiers
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Unlock higher earnings and exclusive perks as you grow your following
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rewardTiers.slice(0, 3).map((tier) => (
                    <Card key={tier.name} className={`bg-gradient-to-r ${tier.color} border-0 text-white`}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold">{tier.name}</h3>
                            <p className="text-white/80 text-sm">
                              {tier.minFollowers.toLocaleString()} - {tier.maxFollowers.toLocaleString()} followers
                            </p>
                          </div>
                          <div className="text-3xl">{tier.icon}</div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-white/80">Base Rate</span>
                            <span className="font-bold">${tier.baseRate}/1K views</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-white/80">Bonus Multiplier</span>
                            <span className="font-bold">{tier.bonusMultiplier}x</span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <h4 className="font-semibold mb-2">Perks:</h4>
                          <ul className="space-y-1 text-sm text-white/90">
                            {tier.perks.slice(0, 2).map((perk, index) => (
                              <li key={index} className="flex items-center">
                                <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                                {perk}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Trophy className="h-6 w-6 mr-2 text-yellow-400" />
                  Top Performing Creators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {creators.slice(0, 3).map((creator, index) => (
                    <Card key={creator.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="relative">
                            <img 
                              src={creator.profileImage} 
                              alt={creator.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                              index === 0 ? 'bg-yellow-500' :
                              index === 1 ? 'bg-gray-400' : 'bg-amber-600'
                            }`}>
                              {index + 1}
                            </div>
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">{creator.name}</h3>
                            <p className="text-purple-400 text-sm">{creator.username}</p>
                            <Badge className={`text-xs ${
                              creator.tier === 'mega' ? 'bg-yellow-500/20 text-yellow-400' :
                              creator.tier === 'macro' ? 'bg-purple-500/20 text-purple-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {creator.tier.charAt(0).toUpperCase() + creator.tier.slice(1)}
                            </Badge>
                          </div>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Monthly Earnings</span>
                            <span className="text-green-400 font-semibold">${creator.monthlyEarnings.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Performance Score</span>
                            <span className="text-white font-semibold">{creator.performanceScore}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Streak</span>
                            <span className="text-orange-400 font-semibold">{creator.streakDays} days</span>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-400">Level {creator.level}</span>
                            <span className="text-gray-400">{creator.xp}/{creator.nextLevelXp} XP</span>
                          </div>
                          <Progress value={(creator.xp / creator.nextLevelXp) * 100} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings" className="space-y-6">
            <Card className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <DollarSign className="h-8 w-8 mr-3 text-green-400" />
                  Earnings Overview
                </CardTitle>
                <CardDescription className="text-green-200 text-lg">
                  Track your revenue streams and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-4xl font-bold text-green-400 mb-2">
                      ${creators.reduce((sum, creator) => sum + creator.totalEarnings, 0).toLocaleString()}
                    </div>
                    <div className="text-green-300 text-sm">Total Lifetime Earnings</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-4xl font-bold text-blue-400 mb-2">
                      ${creators.reduce((sum, creator) => sum + creator.monthlyEarnings, 0).toLocaleString()}
                    </div>
                    <div className="text-green-300 text-sm">This Month</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-4xl font-bold text-purple-400 mb-2">
                      ${Math.floor(creators.reduce((sum, creator) => sum + creator.monthlyEarnings, 0) / 30).toLocaleString()}
                    </div>
                    <div className="text-green-300 text-sm">Daily Average</div>
                  </div>
                </div>

                {/* Earnings Breakdown */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white">Revenue Streams</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { name: 'Content Views', percentage: 45, amount: 18500, color: 'bg-blue-500' },
                        { name: 'Engagement Bonus', percentage: 25, amount: 10200, color: 'bg-purple-500' },
                        { name: 'Challenge Rewards', percentage: 15, amount: 6150, color: 'bg-green-500' },
                        { name: 'Achievement Bonuses', percentage: 10, amount: 4100, color: 'bg-yellow-500' },
                        { name: 'Special Rewards', percentage: 5, amount: 2050, color: 'bg-pink-500' }
                      ].map((stream) => (
                        <div key={stream.name} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-300">{stream.name}</span>
                            <span className="text-white font-semibold">${stream.amount.toLocaleString()}</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className={`${stream.color} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${stream.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-800/50 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white">Recent Earnings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {creators[0].recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              activity.type === 'post' ? 'bg-blue-500/20 text-blue-400' :
                              activity.type === 'milestone' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {activity.type === 'post' ? <Eye className="h-5 w-5" /> :
                               activity.type === 'milestone' ? <Trophy className="h-5 w-5" /> :
                               <Gift className="h-5 w-5" />}
                            </div>
                            <div>
                              <p className="text-white font-medium">{activity.description}</p>
                              <p className="text-gray-400 text-sm">
                                {new Date(activity.timestamp).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-green-400 font-bold">
                            +${activity.earnings.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-6">
            <Card className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 border-amber-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Gift className="h-8 w-8 mr-3 text-amber-400" />
                  Available Rewards
                </CardTitle>
                <CardDescription className="text-amber-200 text-lg">
                  Claim your earned rewards and unlock exclusive benefits
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {creators.flatMap(creator => creator.rewards).map((reward) => (
                    <Card key={reward.id} className={`border-gray-700 transition-all duration-300 hover:scale-105 ${
                      reward.status === 'available' ? 'bg-gray-800/50 hover:border-amber-500/50' :
                      reward.status === 'claimed' ? 'bg-green-900/30 border-green-500/30' :
                      'bg-gray-900/80 border-gray-600/30'
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              reward.type === 'cash' ? 'bg-green-500/20 text-green-400' :
                              reward.type === 'experience' ? 'bg-purple-500/20 text-purple-400' :
                              reward.type === 'gift' ? 'bg-pink-500/20 text-pink-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {reward.type === 'cash' ? <DollarSign className="h-6 w-6" /> :
                               reward.type === 'experience' ? <Zap className="h-6 w-6" /> :
                               reward.type === 'gift' ? <Gift className="h-6 w-6" /> :
                               <Star className="h-6 w-6" />}
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">{reward.title}</h3>
                              <Badge className={`text-xs ${
                                reward.category === 'performance' ? 'bg-blue-500/20 text-blue-400' :
                                reward.category === 'special' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {reward.category}
                              </Badge>
                            </div>
                          </div>
                          {reward.value > 0 && (
                            <div className="text-green-400 font-bold text-lg">
                              ${reward.value}
                            </div>
                          )}
                        </div>

                        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                          {reward.description}
                        </p>

                        {reward.expiresAt && (
                          <div className="flex items-center gap-2 mb-4 text-orange-400 text-sm">
                            <Clock className="h-4 w-4" />
                            Expires: {new Date(reward.expiresAt).toLocaleDateString()}
                          </div>
                        )}

                        <Button
                          onClick={() => handleClaimReward(reward)}
                          disabled={reward.status !== 'available'}
                          className={`w-full ${
                            reward.status === 'available' 
                              ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700'
                              : reward.status === 'claimed'
                              ? 'bg-green-600 cursor-not-allowed'
                              : 'bg-gray-600 cursor-not-allowed'
                          }`}
                        >
                          {reward.status === 'available' ? (
                            <>
                              <Gift className="h-4 w-4 mr-2" />
                              Claim Reward
                            </>
                          ) : reward.status === 'claimed' ? (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Claimed
                            </>
                          ) : (
                            <>
                              <AlertCircle className="h-4 w-4 mr-2" />
                              Locked
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="space-y-6">
            <Card className="bg-gradient-to-r from-red-900/50 to-pink-900/50 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Target className="h-8 w-8 mr-3 text-red-400" />
                  Active Challenges
                </CardTitle>
                <CardDescription className="text-red-200 text-lg">
                  Complete challenges to earn rewards and level up your creator status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {creators.flatMap(creator => creator.currentChallenges).map((challenge) => (
                    <Card key={challenge.id} className={`bg-gray-800/50 border-gray-700 hover:border-red-500/50 transition-all duration-300 ${
                      challenge.featured ? 'ring-2 ring-red-500/30' : ''
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-white font-semibold text-lg">{challenge.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={`text-xs ${
                                challenge.type === 'daily' ? 'bg-green-500/20 text-green-400' :
                                challenge.type === 'weekly' ? 'bg-blue-500/20 text-blue-400' :
                                challenge.type === 'monthly' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-pink-500/20 text-pink-400'
                              }`}>
                                {challenge.type}
                              </Badge>
                              <Badge className={`text-xs ${
                                challenge.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                                challenge.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                challenge.difficulty === 'hard' ? 'bg-orange-500/20 text-orange-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {challenge.difficulty}
                              </Badge>
                              {challenge.featured && (
                                <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white">
                                  <Crown className="h-3 w-3 mr-1" />
                                  Featured
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-green-400 font-bold text-lg">${challenge.reward}</div>
                            {challenge.bonusReward && (
                              <div className="text-yellow-400 text-sm">+${challenge.bonusReward} bonus</div>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                          {challenge.description}
                        </p>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-white font-medium">
                              {challenge.current.toLocaleString()} / {challenge.target.toLocaleString()}
                            </span>
                          </div>
                          <Progress value={(challenge.current / challenge.target) * 100} className="h-3" />
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {challenge.participants.toLocaleString()} participating
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Ends {new Date(challenge.deadline).toLocaleDateString()}
                          </span>
                        </div>

                        <Button 
                          className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700"
                          disabled={challenge.current >= challenge.target}
                        >
                          {challenge.current >= challenge.target ? (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Completed
                            </>
                          ) : (
                            <>
                              <Target className="h-4 w-4 mr-2" />
                              Join Challenge
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <Card className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Trophy className="h-8 w-8 mr-3 text-yellow-400" />
                  Achievement Gallery
                </CardTitle>
                <CardDescription className="text-yellow-200 text-lg">
                  Unlock achievements to showcase your creator journey and earn rewards
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {creators.flatMap(creator => creator.achievements).map((achievement) => (
                    <Card key={achievement.id} className={`border-gray-700 transition-all duration-300 hover:scale-105 ${
                      achievement.unlockedAt ? 'bg-yellow-900/30 border-yellow-500/30' : 'bg-gray-800/50 hover:border-yellow-500/50'
                    }`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`text-4xl ${achievement.unlockedAt ? 'grayscale-0' : 'grayscale'}`}>
                              {achievement.icon}
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">{achievement.title}</h3>
                              <Badge className={`text-xs ${
                                achievement.rarity === 'legendary' ? 'bg-purple-500/20 text-purple-400' :
                                achievement.rarity === 'epic' ? 'bg-pink-500/20 text-pink-400' :
                                achievement.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {achievement.rarity}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-green-400 font-bold">
                            ${achievement.reward}
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                          {achievement.description}
                        </p>

                        {!achievement.unlockedAt && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-400">Progress</span>
                              <span className="text-white font-medium">
                                {achievement.progress.toLocaleString()} / {achievement.maxProgress.toLocaleString()}
                              </span>
                            </div>
                            <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                          </div>
                        )}

                        {achievement.unlockedAt && (
                          <div className="flex items-center gap-2 text-yellow-400 text-sm">
                            <CheckCircle className="h-4 w-4" />
                            Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border-indigo-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Crown className="h-8 w-8 mr-3 text-indigo-400" />
                  Creator Leaderboard
                </CardTitle>
                <CardDescription className="text-indigo-200 text-lg">
                  See how you rank against other creators in the community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {creators.map((creator, index) => (
                    <Card key={creator.id} className="bg-gray-800/50 border-gray-700 hover:border-indigo-500/50 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-6">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                            index === 0 ? 'bg-yellow-500' :
                            index === 1 ? 'bg-gray-400' :
                            index === 2 ? 'bg-amber-600' : 'bg-indigo-500'
                          }`}>
                            {index + 1}
                          </div>
                          
                          <img 
                            src={creator.profileImage} 
                            alt={creator.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-white font-semibold text-lg">{creator.name}</h3>
                              <p className="text-indigo-400">{creator.username}</p>
                              {creator.verified && (
                                <CheckCircle className="h-5 w-5 text-blue-400" />
                              )}
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                              <span className="text-gray-400">
                                Level {creator.level}
                              </span>
                              <span className="text-gray-400">
                                {creator.followers >= 1000000 ? `${(creator.followers / 1000000).toFixed(1)}M` : `${Math.floor(creator.followers / 1000)}K`} followers
                              </span>
                              <Badge className={`${
                                creator.tier === 'mega' ? 'bg-yellow-500/20 text-yellow-400' :
                                creator.tier === 'macro' ? 'bg-purple-500/20 text-purple-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {creator.tier.charAt(0).toUpperCase() + creator.tier.slice(1)}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-green-400 font-bold text-xl">
                              ${creator.monthlyEarnings.toLocaleString()}
                            </div>
                            <div className="text-gray-400 text-sm">this month</div>
                            <div className="flex items-center gap-1 mt-1">
                              <Flame className="h-4 w-4 text-orange-400" />
                              <span className="text-orange-400 text-sm">{creator.streakDays} day streak</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payouts Tab */}
          <TabsContent value="payouts" className="space-y-6">
            <Card className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border-emerald-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <CreditCard className="h-8 w-8 mr-3 text-emerald-400" />
                  Payout Management
                </CardTitle>
                <CardDescription className="text-emerald-200 text-lg">
                  Manage your payment methods and view payout history
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-400 mb-2">$12,500</div>
                    <div className="text-emerald-300 text-sm">Available Balance</div>
                    <Button size="sm" className="mt-3 bg-emerald-600 hover:bg-emerald-700">
                      Request Payout
                    </Button>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-blue-400 mb-2">$8,750</div>
                    <div className="text-emerald-300 text-sm">Pending Payments</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">$125,000</div>
                    <div className="text-emerald-300 text-sm">Total Paid Out</div>
                  </div>
                </div>

                <Card className="bg-gray-800/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Payouts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {creators[0].payoutHistory.map((payout) => (
                      <div key={payout.id} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            payout.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            payout.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            payout.status === 'processing' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            <CreditCard className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-white font-medium">${payout.amount.toLocaleString()}</p>
                            <p className="text-gray-400 text-sm">
                              {payout.method.charAt(0).toUpperCase() + payout.method.slice(1)} • {payout.date}
                            </p>
                          </div>
                        </div>
                        <Badge className={`${
                          payout.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          payout.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          payout.status === 'processing' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {payout.status.charAt(0).toUpperCase() + payout.status.slice(1)}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-gradient-to-r from-slate-900/50 to-gray-900/50 border-slate-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center text-2xl">
                  <Activity className="h-8 w-8 mr-3 text-slate-400" />
                  Performance Analytics
                </CardTitle>
                <CardDescription className="text-slate-200 text-lg">
                  Deep insights into your creator performance and earning patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Avg Engagement Rate', value: '8.4%', trend: 'up', color: 'text-green-400' },
                    { label: 'Content Performance', value: '94%', trend: 'stable', color: 'text-blue-400' },
                    { label: 'Earning Growth', value: '+34%', trend: 'up', color: 'text-purple-400' },
                    { label: 'Audience Retention', value: '92%', trend: 'up', color: 'text-yellow-400' }
                  ].map((metric) => (
                    <Card key={metric.label} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-4">
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                          <div className="text-gray-400 text-sm">{metric.label}</div>
                          <div className="flex items-center justify-center mt-2">
                            <TrendingUp className={`h-3 w-3 ${metric.color}`} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Reward Claim Modal */}
      {showRewardModal && selectedReward && (
        <Dialog open={showRewardModal} onOpenChange={setShowRewardModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Gift className="h-6 w-6 text-amber-400" />
                Claim Reward
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                You're about to claim this reward
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-2">{selectedReward.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{selectedReward.description}</p>
                {selectedReward.value > 0 && (
                  <div className="text-3xl font-bold text-green-400">
                    ${selectedReward.value}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowRewardModal(false)}
                  className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmClaimReward}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Claim Now
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}