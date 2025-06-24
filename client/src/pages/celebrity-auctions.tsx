import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  Crown, Gavel, Star, Clock, Eye, Heart, Share, TrendingUp, Flame,
  Camera, Video, Sparkles, Gift, Timer, DollarSign, Users, Zap,
  Shield, CheckCircle, AlertCircle, Play, Pause, Volume2, VolumeX,
  Maximize2, MessageCircle, Award, Target, Globe, Filter, Search,
  Calendar, MapPin, ExternalLink, ChevronRight, ArrowRight, Plus,
  Verified, Diamond, Scissors, Shirt, Watch, Gem, Palette, Lock
} from 'lucide-react';

interface Celebrity {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified: boolean;
  followers: number;
  category: 'actor' | 'musician' | 'athlete' | 'influencer' | 'model';
  tier: 'A-list' | 'rising' | 'icon';
}

interface Bid {
  id: string;
  bidder: {
    username: string;
    avatar?: string;
    verified: boolean;
    reputation: number;
  };
  amount: number;
  timestamp: Date;
  autobid?: boolean;
}

interface AuctionItem {
  id: string;
  celebrity: Celebrity;
  title: string;
  description: string;
  category: 'clothing' | 'accessories' | 'shoes' | 'jewelry' | 'bags';
  brand: string;
  condition: 'new' | 'excellent' | 'good' | 'fair';
  images: string[];
  video?: string;
  story: string;
  occasion: string;
  startingBid: number;
  currentBid: number;
  buyNowPrice?: number;
  endTime: Date;
  totalBids: number;
  watchers: number;
  authenticated: boolean;
  charity?: string;
  charityPercentage?: number;
  featured: boolean;
  exclusive: boolean;
  liveAuction: boolean;
  estimatedValue: number;
  bidHistory: Bid[];
}

export default function CelebrityAuctions() {
  const [activeTab, setActiveTab] = useState('live');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBidModal, setShowBidModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AuctionItem | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLive, setIsLive] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{[key: string]: string}>({});
  const [showBidHistory, setShowBidHistory] = useState<{[key: string]: boolean}>({});
  const { toast } = useToast();

  const celebrities: Celebrity[] = [
    {
      id: 'zendaya',
      name: 'Zendaya',
      username: '@zendaya',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 151000000,
      category: 'actor',
      tier: 'A-list'
    },
    {
      id: 'rihanna',
      name: 'Rihanna',
      username: '@badgalriri',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 107000000,
      category: 'musician',
      tier: 'icon'
    },
    {
      id: 'bella_hadid',
      name: 'Bella Hadid',
      username: '@bellahadid',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      verified: true,
      followers: 59000000,
      category: 'model',
      tier: 'A-list'
    }
  ];

  const auctionItems: AuctionItem[] = [
    {
      id: '1',
      celebrity: celebrities[0],
      title: 'Versace Met Gala 2024 Custom Gown',
      description: 'The iconic custom Versace gown worn to the Met Gala 2024. Hand-beaded with over 10,000 crystals, this one-of-a-kind piece took 400 hours to create.',
      category: 'clothing',
      brand: 'Versace',
      condition: 'excellent',
      images: [
        'https://images.unsplash.com/photo-1566479179817-c5b2d01ba59e?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop'
      ],
      video: 'met_gala_behind_scenes.mp4',
      story: 'This dress holds such special memories from one of fashion\'s biggest nights. The theme was perfect for this Versace masterpiece.',
      occasion: 'Met Gala 2024',
      startingBid: 25000,
      currentBid: 127500,
      buyNowPrice: 200000,
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      totalBids: 247,
      watchers: 8934,
      authenticated: true,
      charity: 'Fashion Revolution',
      charityPercentage: 30,
      featured: true,
      exclusive: true,
      liveAuction: true,
      estimatedValue: 180000,
      bidHistory: [
        {
          id: 'b1',
          bidder: { username: 'fashion_collector', verified: true, reputation: 98 },
          amount: 127500,
          timestamp: new Date(Date.now() - 5 * 60 * 1000)
        },
        {
          id: 'b2',
          bidder: { username: 'style_maven', verified: false, reputation: 87 },
          amount: 125000,
          timestamp: new Date(Date.now() - 15 * 60 * 1000)
        },
        {
          id: 'b3',
          bidder: { username: 'luxury_hunter', verified: true, reputation: 95 },
          amount: 120000,
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          autobid: true
        },
        {
          id: 'b4',
          bidder: { username: 'met_gala_fan', verified: false, reputation: 76 },
          amount: 115000,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        {
          id: 'b5',
          bidder: { username: 'zendaya_stan', verified: true, reputation: 82 },
          amount: 110000,
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
        }
      ]
    },
    {
      id: '2',
      celebrity: celebrities[1],
      title: 'Fenty x Puma Creeper Prototype',
      description: 'One of the original prototypes from my Fenty x Puma collaboration. This pair never made it to production but represents the creative process.',
      category: 'shoes',
      brand: 'Fenty x Puma',
      condition: 'new',
      images: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop'
      ],
      story: 'These represent countless hours of design iterations. Each prototype tells the story of creative evolution.',
      occasion: 'Design Process',
      startingBid: 2500,
      currentBid: 18750,
      endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      totalBids: 89,
      watchers: 2341,
      authenticated: true,
      featured: true,
      exclusive: false,
      liveAuction: false,
      estimatedValue: 25000,
      bidHistory: [
        {
          id: 'b6',
          bidder: { username: 'sneaker_head', verified: true, reputation: 91 },
          amount: 18750,
          timestamp: new Date(Date.now() - 30 * 60 * 1000)
        },
        {
          id: 'b7',
          bidder: { username: 'puma_lover', verified: false, reputation: 84 },
          amount: 17500,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        {
          id: 'b8',
          bidder: { username: 'riri_fan', verified: true, reputation: 89 },
          amount: 15000,
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000)
        }
      ]
    },
    {
      id: '3',
      celebrity: celebrities[2],
      title: 'Chrome Hearts Vintage Leather Jacket',
      description: 'My personal Chrome Hearts leather jacket, worn during multiple fashion weeks. Features custom embellishments and has been my go-to piece for years.',
      category: 'clothing',
      brand: 'Chrome Hearts',
      condition: 'good',
      images: [
        'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400&h=600&fit=crop',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop'
      ],
      story: 'This jacket has been with me through so many iconic moments. It\'s literally part of my signature style.',
      occasion: 'Multiple Fashion Weeks',
      startingBid: 3500,
      currentBid: 12400,
      endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      totalBids: 67,
      watchers: 1876,
      authenticated: true,
      featured: false,
      exclusive: true,
      liveAuction: false,
      estimatedValue: 15000,
      bidHistory: [
        {
          id: 'b9',
          bidder: { username: 'chrome_collector', verified: true, reputation: 92 },
          amount: 12400,
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000)
        },
        {
          id: 'b10',
          bidder: { username: 'bella_stan', verified: false, reputation: 78 },
          amount: 11000,
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000)
        },
        {
          id: 'b11',
          bidder: { username: 'leather_lover', verified: true, reputation: 85 },
          amount: 9500,
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
          autobid: true
        }
      ]
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: {[key: string]: string} = {};
      auctionItems.forEach(item => {
        const now = new Date().getTime();
        const end = item.endTime.getTime();
        const distance = end - now;

        if (distance > 0) {
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);

          newTimeLeft[item.id] = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else {
          newTimeLeft[item.id] = 'Ended';
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleBid = (item: AuctionItem) => {
    setSelectedItem(item);
    setBidAmount((item.currentBid + 250).toString());
    setShowBidModal(true);
  };

  const toggleBidHistory = (itemId: string) => {
    setShowBidHistory(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const submitBid = () => {
    if (selectedItem && bidAmount) {
      toast({
        title: "Bid Placed Successfully!",
        description: `Your bid of $${parseInt(bidAmount).toLocaleString()} has been placed.`,
      });
      setShowBidModal(false);
      setBidAmount('');
      setSelectedItem(null);
    }
  };

  const AuctionCard = ({ item }: { item: AuctionItem }) => (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white dark:bg-gray-900 relative">
      {item.featured && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600"></div>
      )}
      
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
            <div className="text-white text-center p-4">
              <h3 className="font-bold text-lg">{item.brand}</h3>
              <p className="text-sm opacity-90">{item.category}</p>
            </div>
          </div>
          
          {/* Status Badges */}
          <div className="absolute top-3 left-3 space-y-2">
            {item.liveAuction && (
              <Badge className="bg-red-600 text-white animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                LIVE
              </Badge>
            )}
            {item.exclusive && (
              <Badge className="bg-purple-600 text-white">
                <Crown className="h-3 w-3 mr-1" />
                Exclusive
              </Badge>
            )}
            {item.authenticated && (
              <Badge className="bg-green-600 text-white">
                <Shield className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>

          {/* Celebrity Badge */}
          <div className="absolute top-3 right-3">
            <div className="bg-black/80 backdrop-blur-sm rounded-full p-2 flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {item.celebrity.name.charAt(0)}
                </span>
              </div>
              {item.celebrity.verified && (
                <CheckCircle className="h-4 w-4 text-blue-500 fill-current" />
              )}
            </div>
          </div>

          {/* Time Left Overlay */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-black/90 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-red-400" />
                  <span className="text-sm font-medium">
                    {timeLeft[item.id] || 'Loading...'}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-xs opacity-75">Current Bid</div>
                  <div className="text-lg font-bold text-green-400">
                    ${item.currentBid.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
            <span className="text-white font-bold">
              {item.celebrity.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-gray-900 dark:text-white">
                {item.celebrity.name}
              </h4>
              {item.celebrity.verified && (
                <CheckCircle className="h-4 w-4 text-blue-500 fill-current" />
              )}
              <Badge className={`text-xs ${
                item.celebrity.tier === 'icon' ? 'bg-gold-100 text-gold-800' :
                item.celebrity.tier === 'A-list' ? 'bg-purple-100 text-purple-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {item.celebrity.tier}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {item.celebrity.followers.toLocaleString()} followers
            </p>
          </div>
        </div>

        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">
          {item.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className="text-xs">
            {item.brand}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {item.condition}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {item.category}
          </Badge>
        </div>

        {item.charity && (
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Heart className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800 dark:text-green-300">
                Supporting {item.charity}
              </span>
            </div>
            <p className="text-xs text-green-700 dark:text-green-400">
              {item.charityPercentage}% of proceeds donated
            </p>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Current Bid</span>
              <div className="text-2xl font-bold text-green-600">
                ${item.currentBid.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm text-gray-600 dark:text-gray-400">Est. Value</span>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                ${item.estimatedValue.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Gavel className="h-4 w-4" />
              {item.totalBids} bids
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {item.watchers} watching
            </span>
          </div>

          <div className="flex gap-2 mb-4">
            <Button 
              onClick={() => handleBid(item)}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Gavel className="h-4 w-4 mr-2" />
              Place Bid
            </Button>
            {item.buyNowPrice && (
              <Button 
                variant="outline"
                className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                <Zap className="h-4 w-4 mr-2" />
                Buy ${item.buyNowPrice.toLocaleString()}
              </Button>
            )}
          </div>

          {/* Bid History Toggle */}
          <Button
            variant="ghost"
            onClick={() => toggleBidHistory(item.id)}
            className="w-full text-sm text-gray-600 hover:text-gray-900"
          >
            <Users className="h-4 w-4 mr-2" />
            {showBidHistory[item.id] ? 'Hide' : 'Show'} Bid History ({item.bidHistory.length} bids)
            <ChevronRight className={`h-4 w-4 ml-2 transition-transform ${showBidHistory[item.id] ? 'rotate-90' : ''}`} />
          </Button>

          {/* Bid History */}
          {showBidHistory[item.id] && (
            <div className="mt-4 space-y-3 bg-gray-50 dark:bg-gray-800 rounded-lg p-4 max-h-64 overflow-y-auto">
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-3">Recent Bids</h4>
              {item.bidHistory.map((bid, index) => (
                <div key={bid.id} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {bid.bidder.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-gray-900 dark:text-white">
                          {bid.bidder.username}
                        </span>
                        {bid.bidder.verified && (
                          <CheckCircle className="h-3 w-3 text-blue-500 fill-current" />
                        )}
                        {bid.autobid && (
                          <Badge className="bg-purple-100 text-purple-800 text-xs">Auto</Badge>
                        )}
                        {index === 0 && (
                          <Badge className="bg-green-100 text-green-800 text-xs">Winning</Badge>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">
                        Rep: {bid.bidder.reputation}% • {formatTimeAgo(bid.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">
                      ${bid.amount.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-black text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center gap-3 mb-4">
              <Crown className="h-8 w-8 text-yellow-400" />
              <h1 className="text-4xl font-bold">Celebrity Auctions</h1>
              <Gavel className="h-8 w-8 text-yellow-400" />
            </div>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Bid on exclusive fashion pieces from your favorite celebrities and influencers
            </p>
          </div>

          {/* Live Auction Banner */}
          <div className="bg-white/20 border border-white rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  <span className="font-bold text-white">LIVE AUCTION</span>
                </div>
                <span>Zendaya's Met Gala Collection - Ending Soon!</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm">Current: $127,500</span>
                <Button size="sm" className="bg-white text-black hover:bg-gray-100">
                  Join Live
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold">47</div>
              <div className="text-sm opacity-80">Active Auctions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">156</div>
              <div className="text-sm opacity-80">A-List Celebrities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">$2.4M</div>
              <div className="text-sm opacity-80">Total Raised</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">89k</div>
              <div className="text-sm opacity-80">Active Bidders</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-6">
              {[
                { tab: 'live', label: 'Live Auctions', icon: Timer },
                { tab: 'featured', label: 'Featured', icon: Crown },
                { tab: 'ending', label: 'Ending Soon', icon: AlertCircle },
                { tab: 'charity', label: 'For Charity', icon: Heart },
                { tab: 'all', label: 'All Auctions', icon: Gavel }
              ].map(({ tab, label, icon: Icon }) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? 'default' : 'ghost'}
                  onClick={() => setActiveTab(tab)}
                  className={activeTab === tab ? 'bg-black text-white' : ''}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search celebrity auctions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                  <SelectItem value="shoes">Shoes</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                  <SelectItem value="bags">Bags</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Auction Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {auctionItems
            .filter((item) => {
              // Filter by active tab
              switch (activeTab) {
                case 'live':
                  return item.liveAuction;
                case 'featured':
                  return item.featured;
                case 'ending':
                  const timeUntilEnd = item.endTime.getTime() - Date.now();
                  return timeUntilEnd < 24 * 60 * 60 * 1000; // Less than 24 hours
                case 'charity':
                  return !!item.charity;
                case 'all':
                default:
                  return true;
              }
            })
            .filter((item) => {
              // Filter by category
              if (selectedCategory === 'all') return true;
              return item.category === selectedCategory;
            })
            .filter((item) => {
              // Filter by search term
              if (!searchTerm) return true;
              return (
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.celebrity.name.toLowerCase().includes(searchTerm.toLowerCase())
              );
            })
            .map((item) => (
            <AuctionCard key={item.id} item={item} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="px-8">
            Load More Auctions
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Bid Modal */}
      {showBidModal && selectedItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Place Your Bid
              </h2>
              <Button variant="ghost" size="sm" onClick={() => setShowBidModal(false)}>
                ×
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedItem.images[0]} 
                  alt={selectedItem.title}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    by {selectedItem.celebrity.name}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Current Bid</span>
                  <span className="font-semibold text-lg">
                    ${selectedItem.currentBid.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Minimum Bid</span>
                  <span className="font-semibold text-green-600">
                    ${(selectedItem.currentBid + 250).toLocaleString()}
                  </span>
                </div>
              </div>

              <div>
                <Label htmlFor="bid-amount">Your Bid Amount</Label>
                <div className="relative mt-1">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="bid-amount"
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="pl-10"
                    placeholder="Enter bid amount"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowBidModal(false)}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={submitBid}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <Gavel className="h-4 w-4 mr-2" />
                  Place Bid
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}