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
import { useToast } from '@/hooks/use-toast';
import { 
  Play, 
  Pause, 
  ShoppingBag, 
  Heart, 
  MessageCircle, 
  Share, 
  Eye,
  DollarSign,
  Zap,
  Star,
  Timer,
  TrendingUp,
  Gift,
  Lock,
  Unlock,
  Camera,
  Video,
  Palette,
  Sparkles
} from 'lucide-react';

interface StoryContent {
  id: number;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  content: {
    type: 'image' | 'video';
    url: string;
    duration?: number;
  };
  products: ShoppableProduct[];
  monetization: {
    basePrice: number;
    premiumUnlock: number;
    tipJar: number;
    brandSponsorship: number;
  };
  engagement: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    purchases: number;
  };
  insights: {
    revenueGenerated: number;
    conversionRate: number;
    avgWatchTime: number;
    completionRate: number;
  };
  isLive: boolean;
  expiresAt: string;
  tags: string[];
}

interface ShoppableProduct {
  id: number;
  name: string;
  price: number;
  brand: string;
  image: string;
  position: { x: number; y: number };
  affiliateCommission: number;
  stockLevel: number;
  urgencyTimer?: number;
}

interface CreatorMonetization {
  creatorId: string;
  earnings: {
    today: number;
    thisWeek: number;
    thisMonth: number;
    total: number;
  };
  metrics: {
    avgRevenuePerStory: number;
    topPerformingContent: string;
    audienceSpending: number;
    brandPartnerships: number;
  };
  tiers: {
    premium: { price: number; subscribers: number };
    vip: { price: number; subscribers: number };
    exclusive: { price: number; subscribers: number };
  };
}

export default function StoryCommerce() {
  const [activeStory, setActiveStory] = useState<StoryContent | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedCreator, setSelectedCreator] = useState('');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const { toast } = useToast();

  // Mock data - replace with actual API calls
  const stories: StoryContent[] = [
    {
      id: 1,
      creatorId: 'beauty_guru_sarah',
      creatorName: 'Sarah Beauty',
      creatorAvatar: '/api/placeholder/avatar1.jpg',
      content: {
        type: 'video',
        url: '/api/placeholder/beauty-tutorial.mp4',
        duration: 30
      },
      products: [
        {
          id: 1,
          name: 'Luxury Foundation',
          price: 89,
          brand: 'Charlotte Tilbury',
          image: '/api/placeholder/foundation.jpg',
          position: { x: 70, y: 40 },
          affiliateCommission: 15,
          stockLevel: 12,
          urgencyTimer: 3600
        },
        {
          id: 2,
          name: 'Highlighter Palette',
          price: 52,
          brand: 'Fenty Beauty',
          image: '/api/placeholder/highlighter.jpg',
          position: { x: 30, y: 60 },
          affiliateCommission: 12,
          stockLevel: 5
        }
      ],
      monetization: {
        basePrice: 0,
        premiumUnlock: 2.99,
        tipJar: 0,
        brandSponsorship: 500
      },
      engagement: {
        views: 15420,
        likes: 2341,
        comments: 189,
        shares: 67,
        purchases: 234
      },
      insights: {
        revenueGenerated: 1247.50,
        conversionRate: 1.5,
        avgWatchTime: 24.3,
        completionRate: 81.2
      },
      isLive: false,
      expiresAt: '2024-01-25T23:59:59Z',
      tags: ['makeup', 'tutorial', 'luxury', 'skincare']
    }
  ];

  const creatorEarnings: CreatorMonetization = {
    creatorId: 'beauty_guru_sarah',
    earnings: {
      today: 342.75,
      thisWeek: 1825.50,
      thisMonth: 7943.25,
      total: 34567.89
    },
    metrics: {
      avgRevenuePerStory: 156.32,
      topPerformingContent: 'Luxury Skincare Routine',
      audienceSpending: 89.45,
      brandPartnerships: 12
    },
    tiers: {
      premium: { price: 4.99, subscribers: 2340 },
      vip: { price: 9.99, subscribers: 856 },
      exclusive: { price: 19.99, subscribers: 234 }
    }
  };

  const StoryViewer = ({ story }: { story: StoryContent }) => {
    const [progress, setProgress] = useState(0);
    const [showProducts, setShowProducts] = useState(false);

    useEffect(() => {
      if (isPlaying && story.content.duration) {
        const interval = setInterval(() => {
          setCurrentTime(prev => {
            const newTime = prev + 0.1;
            setProgress((newTime / story.content.duration!) * 100);
            return newTime >= story.content.duration! ? 0 : newTime;
          });
        }, 100);
        return () => clearInterval(interval);
      }
    }, [isPlaying, story.content.duration]);

    const handleProductClick = (product: ShoppableProduct) => {
      toast({
        title: "Added to Cart",
        description: `${product.name} - $${product.price}`,
      });
    };

    return (
      <div className="relative w-full max-w-md mx-auto bg-black rounded-2xl overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-2 left-2 right-2 z-20">
          <div className="h-1 bg-white/30 rounded-full">
            <div 
              className="h-full bg-white rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Creator Header */}
        <div className="absolute top-6 left-4 right-4 z-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-white text-sm font-bold">SB</span>
              </div>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{story.creatorName}</p>
              <p className="text-white/70 text-xs">{story.isLive ? 'LIVE' : '2h ago'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500 text-white text-xs">
              ${story.insights.revenueGenerated.toFixed(0)}
            </Badge>
            {story.monetization.premiumUnlock > 0 && (
              <Lock className="text-white" size={16} />
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="relative aspect-[9/16] bg-gradient-to-br from-purple-900 to-pink-900">
          {/* Simulated content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <Camera size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg font-bold">Beauty Tutorial</p>
              <p className="text-sm opacity-70">Luxury Makeup Routine</p>
            </div>
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 flex items-center justify-center bg-black/20 text-white opacity-0 hover:opacity-100 transition-opacity"
          >
            {isPlaying ? <Pause size={48} /> : <Play size={48} />}
          </button>

          {/* Shoppable Product Dots */}
          {story.products.map((product) => (
            <button
              key={product.id}
              onClick={() => handleProductClick(product)}
              className="absolute w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg animate-pulse"
              style={{ 
                left: `${product.position.x}%`, 
                top: `${product.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <ShoppingBag size={12} className="text-black" />
            </button>
          ))}

          {/* Premium Content Overlay */}
          {story.monetization.premiumUnlock > 0 && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
              <div className="text-center text-white p-6">
                <Lock size={48} className="mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Premium Content</h3>
                <p className="text-sm opacity-70 mb-4">Unlock exclusive beauty tutorial</p>
                <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white">
                  Unlock for ${story.monetization.premiumUnlock}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-white">
                <Heart size={20} />
                <span className="text-sm">{story.engagement.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-white">
                <MessageCircle size={20} />
                <span className="text-sm">{story.engagement.comments}</span>
              </button>
              <button className="flex items-center gap-1 text-white">
                <Share size={20} />
                <span className="text-sm">{story.engagement.shares}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                <Gift size={16} className="mr-1" />
                Tip
              </Button>
              <Button 
                size="sm" 
                onClick={() => setShowProducts(!showProducts)}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                <ShoppingBag size={16} className="mr-1" />
                Shop
              </Button>
            </div>
          </div>

          {/* Product Carousel */}
          {showProducts && (
            <div className="bg-black/80 rounded-lg p-3">
              <div className="flex gap-3 overflow-x-auto">
                {story.products.map((product) => (
                  <div key={product.id} className="flex-shrink-0 w-24 text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-lg mb-2 mx-auto"></div>
                    <p className="text-white text-xs font-medium truncate">{product.name}</p>
                    <p className="text-green-400 text-xs">${product.price}</p>
                    {product.urgencyTimer && (
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Timer size={10} className="text-red-400" />
                        <span className="text-red-400 text-xs">1h left</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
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
                <p className="text-2xl font-bold text-black dark:text-white">
                  ${creatorEarnings.earnings.today}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Story Performance</p>
                <p className="text-2xl font-bold text-black dark:text-white">
                  ${creatorEarnings.metrics.avgRevenuePerStory}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Premium Subscribers</p>
                <p className="text-2xl font-bold text-black dark:text-white">
                  {creatorEarnings.tiers.premium.subscribers}
                </p>
              </div>
              <Star className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Brand Partnerships</p>
                <p className="text-2xl font-bold text-black dark:text-white">
                  {creatorEarnings.metrics.brandPartnerships}
                </p>
              </div>
              <Sparkles className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monetization Controls */}
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardHeader>
          <CardTitle className="text-black dark:text-white">Content Monetization Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label className="text-black dark:text-white">Premium Unlock Price</Label>
              <div className="mt-2">
                <Input
                  type="number"
                  placeholder="2.99"
                  className="border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                />
              </div>
            </div>
            <div>
              <Label className="text-black dark:text-white">Tip Jar Minimum</Label>
              <div className="mt-2">
                <Input
                  type="number"
                  placeholder="1.00"
                  className="border-gray-300 dark:border-gray-600 bg-white dark:bg-black text-black dark:text-white"
                />
              </div>
            </div>
            <div>
              <Label className="text-black dark:text-white">Affiliate Commission %</Label>
              <div className="mt-2">
                <Slider
                  defaultValue={[15]}
                  max={30}
                  min={5}
                  step={1}
                  className="w-full"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">15% commission rate</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-black dark:text-white">Enable Premium Content</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">Charge for exclusive access</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-black dark:text-white">Auto-Tag Products</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI detects products in content</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-black dark:text-white">Urgency Timers</Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add scarcity to product offers</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">Story Commerce</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Revolutionary story monetization platform for fashion and beauty creators
          </p>
        </div>

        <Tabs defaultValue="stories" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-900">
            <TabsTrigger value="stories" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Live Stories
            </TabsTrigger>
            <TabsTrigger value="create" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Create Content
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-black dark:text-white data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="stories" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-6">Featured Stories</h2>
                <div className="space-y-4">
                  {stories.map((story) => (
                    <Card key={story.id} className="border border-gray-200 dark:border-gray-800 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveStory(story)}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                              <span className="text-white font-bold">SB</span>
                            </div>
                            <div>
                              <p className="font-medium text-black dark:text-white">{story.creatorName}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{story.engagement.views} views</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-500">${story.insights.revenueGenerated}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{story.insights.conversionRate}% conversion</p>
                          </div>
                        </div>
                        <div className="mt-4">
                          <div className="flex gap-2 mb-2">
                            {story.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="border-gray-300 dark:border-gray-600">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {story.products.length} products • {story.engagement.purchases} sales
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                {activeStory ? (
                  <StoryViewer story={activeStory} />
                ) : (
                  <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl aspect-[9/16] flex items-center justify-center">
                    <div className="text-center text-gray-500 dark:text-gray-400">
                      <Video size={48} className="mx-auto mb-4" />
                      <p>Select a story to watch</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <Card className="border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <CardTitle className="text-black dark:text-white">Create New Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Button className="h-32 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white flex flex-col items-center justify-center gap-2">
                    <Camera size={32} />
                    <span>Photo Story</span>
                  </Button>
                  <Button className="h-32 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white flex flex-col items-center justify-center gap-2">
                    <Video size={32} />
                    <span>Video Story</span>
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-black dark:text-white">Story Type</Label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <Button variant="outline" className="h-20 flex flex-col gap-1">
                        <Palette size={20} />
                        <span className="text-sm">Beauty Tutorial</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex flex-col gap-1">
                        <Sparkles size={20} />
                        <span className="text-sm">Fashion Haul</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <CreatorDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}