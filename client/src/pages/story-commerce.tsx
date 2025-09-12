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
  Sparkles,
  ChevronRight,
  Award,
  Target,
  Gem,
  Crown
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
  const [isPhotoStoryModalOpen, setIsPhotoStoryModalOpen] = useState(false);
  const [photoStoryStep, setPhotoStoryStep] = useState(1);
  const [isVideoStoryModalOpen, setIsVideoStoryModalOpen] = useState(false);
  const [videoStoryStep, setVideoStoryStep] = useState(1);
  const [isBeautyTutorialModalOpen, setIsBeautyTutorialModalOpen] = useState(false);
  const [beautyTutorialStep, setBeautyTutorialStep] = useState(1);
  const [isFashionHaulModalOpen, setIsFashionHaulModalOpen] = useState(false);
  const [fashionHaulStep, setFashionHaulStep] = useState(1);
  const { toast } = useToast();

  // Mock data - replace with actual API calls
  const stories: StoryContent[] = [
    {
      id: 1,
      creatorId: 'beauty_guru_sarah',
      creatorName: 'Sarah Beauty',
      creatorAvatar: '/api/fashion-media/image/creator-avatar',
      content: {
        type: 'video',
        url: '/api/fashion-media/video/beauty-tutorial',
        duration: 30
      },
      products: [
        {
          id: 1,
          name: 'Luxury Foundation',
          price: 89,
          brand: 'Charlotte Tilbury',
          image: '/api/fashion-media/image/product',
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
          image: '/api/fashion-media/image/product',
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
                            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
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
                  <Button 
                    className="h-32 bg-gradient-to-r from-rose-600 to-pink-500 text-white hover:from-rose-700 hover:to-pink-600 font-bold shadow-xl animate-pulse border-4 border-yellow-400 flex flex-col items-center justify-center gap-2"
                    onClick={() => {
                      console.log("📸 PHOTO STORY DETAILS: Opening comprehensive photo story intelligence system...");
                      setIsPhotoStoryModalOpen(true);
                      setPhotoStoryStep(1);
                      toast({
                        title: "📸 Photo Story Intelligence Hub Activated!",
                        description: "Accessing comprehensive photo story creation and monetization intelligence dashboard.",
                      });
                    }}
                  >
                    <Camera size={32} />
                    <span>📸 Photo Story Details</span>
                  </Button>
                  <Button 
                    className="h-32 bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 font-bold shadow-2xl animate-pulse border-4 border-yellow-400 flex flex-col items-center justify-center gap-2"
                    onClick={() => {
                      console.log("🎬 VIDEO STORY DETAILS: Opening comprehensive video story intelligence system...");
                      setIsVideoStoryModalOpen(true);
                      setVideoStoryStep(1);
                      toast({
                        title: "🎬 Video Story Intelligence Hub Activated!",
                        description: "Accessing comprehensive video story creation and streaming intelligence dashboard.",
                      });
                    }}
                  >
                    <Video size={32} />
                    <span>🎬 Video Story Details</span>
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-black dark:text-white">Story Type</Label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col gap-1 bg-gradient-to-r from-pink-100 to-rose-100 hover:from-pink-200 hover:to-rose-200 border-2 border-pink-400 shadow-lg animate-pulse"
                        onClick={() => {
                          console.log("💄 BEAUTY TUTORIAL DETAILS: Opening comprehensive beauty tutorial intelligence system...");
                          setIsBeautyTutorialModalOpen(true);
                          setBeautyTutorialStep(1);
                          toast({
                            title: "💄 Beauty Tutorial Intelligence Hub Activated!",
                            description: "Accessing comprehensive beauty tutorial creation and education intelligence dashboard.",
                          });
                        }}
                      >
                        <Palette size={20} className="text-pink-600" />
                        <span className="text-sm font-bold text-pink-800">💄 Beauty Tutorial Details</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col gap-1 bg-gradient-to-r from-purple-100 to-indigo-100 hover:from-purple-200 hover:to-indigo-200 border-2 border-purple-400 shadow-lg animate-pulse"
                        onClick={() => {
                          console.log("✨ FASHION HAUL DETAILS: Opening comprehensive fashion haul intelligence system...");
                          setIsFashionHaulModalOpen(true);
                          setFashionHaulStep(1);
                          toast({
                            title: "✨ Fashion Haul Intelligence Hub Activated!",
                            description: "Accessing comprehensive fashion haul creation and styling intelligence dashboard.",
                          });
                        }}
                      >
                        <Sparkles size={20} className="text-purple-600" />
                        <span className="text-sm font-bold text-purple-800">✨ Fashion Haul Details</span>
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

      {/* Photo Story Details Modal */}
      <Dialog open={isPhotoStoryModalOpen} onOpenChange={setIsPhotoStoryModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Camera className="h-6 w-6 mr-2 text-rose-600" />
              Photo Story Intelligence Hub - Step {photoStoryStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= photoStoryStep ? 'bg-gradient-to-r from-rose-600 to-pink-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < photoStoryStep ? 'bg-gradient-to-r from-rose-600 to-pink-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {photoStoryStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">📸 Advanced Photo Story Creation</h3>
                  <p className="text-gray-600 mb-6">Comprehensive photo story intelligence with advanced creation tools, monetization optimization, and audience engagement analytics</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                    <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                      <Camera className="h-5 w-5 mr-2" />
                      Visual Creation Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-rose-700">Photo Enhancement:</span>
                        <span className="font-bold text-rose-900">AI-Powered</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Filter Collection:</span>
                        <span className="font-bold text-rose-900">347 Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Product Tagging:</span>
                        <span className="font-bold text-rose-900">Smart Detection</span>
                      </div>
                      <div className="w-full bg-rose-200 rounded-full h-2">
                        <div className="bg-rose-600 h-2 rounded-full w-[94%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                    <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                      <Sparkles className="h-5 w-5 mr-2" />
                      Engagement Analytics
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-pink-700">Engagement Rate:</span>
                        <span className="font-bold text-pink-900">8.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Conversion Score:</span>
                        <span className="font-bold text-pink-900">94.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Audience Reach:</span>
                        <span className="font-bold text-pink-900">147K</span>
                      </div>
                      <div className="w-full bg-pink-200 rounded-full h-2">
                        <div className="bg-pink-600 h-2 rounded-full w-[87%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-rose-400" />
                    Photo Story Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-rose-400">347</div>
                      <div className="text-sm text-gray-300">Premium Filters</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-pink-400">147K</div>
                      <div className="text-sm text-gray-300">Audience Reach</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">94.2%</div>
                      <div className="text-sm text-gray-300">Conversion Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">AI</div>
                      <div className="text-sm text-gray-300">Enhancement</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {photoStoryStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💰 Monetization Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced monetization strategies with revenue optimization, brand partnerships, and audience conversion analytics</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Revenue Streams
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-green-700">Product Sales:</span>
                        <span className="font-medium">$2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Brand Partnerships:</span>
                        <span className="font-medium">$1,250</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Premium Content:</span>
                        <span className="font-medium">$892</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Conversion Analytics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Click-Through Rate:</span>
                        <span className="font-medium">12.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Purchase Rate:</span>
                        <span className="font-medium">7.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Revenue Per View:</span>
                        <span className="font-medium">$0.84</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <Crown className="h-4 w-4 mr-2" />
                      Premium Features
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-700">VIP Subscribers:</span>
                        <span className="font-medium">2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Exclusive Access:</span>
                        <span className="font-medium">Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Monthly Revenue:</span>
                        <span className="font-medium">$12,450</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Revenue Optimization Strategies
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">High-Converting Products</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Luxury Skincare Set:</span>
                          <span className="font-medium text-green-600">14.2% conversion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Designer Sunglasses:</span>
                          <span className="font-medium text-blue-600">11.8% conversion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Premium Makeup Kit:</span>
                          <span className="font-medium text-purple-600">9.4% conversion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fashion Accessories:</span>
                          <span className="font-medium text-rose-600">7.9% conversion</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Optimization Opportunities</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Peak Posting Time:</span>
                          <span className="font-medium">7-9 PM EST</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Best Performing Tags:</span>
                          <span className="font-medium">#luxury #beauty</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Audience Demographics:</span>
                          <span className="font-medium">25-34F Premium</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Engagement Window:</span>
                          <span className="font-medium">4-6 hours</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {photoStoryStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎯 Advanced Creation Tools</h3>
                  <p className="text-gray-600 mb-6">Professional photo story creation with AI enhancement, brand collaboration tools, and advanced editing capabilities</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                    <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                      <Palette className="h-5 w-5 mr-2" />
                      AI Enhancement Suite
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Smart Filters</div>
                          <div className="text-sm text-indigo-600">347 Available</div>
                        </div>
                        <div className="text-sm text-indigo-700">AI-powered filter recommendations based on content</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Enhancement Level</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[96%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Auto-Enhancement</div>
                          <div className="text-sm text-indigo-600">Premium</div>
                        </div>
                        <div className="text-sm text-indigo-700">Automatic lighting, color, and composition optimization</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Processing Speed</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[100%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-indigo-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-indigo-800">Product Detection</div>
                          <div className="text-sm text-indigo-600">AI-Powered</div>
                        </div>
                        <div className="text-sm text-indigo-700">Automatic product identification and tagging</div>
                        <div className="mt-2">
                          <div className="text-xs text-indigo-600 mb-1">Accuracy Rate</div>
                          <div className="w-full bg-indigo-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[94%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                      <Gift className="h-5 w-5 mr-2" />
                      Brand Collaboration
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Active Partnerships</div>
                        <div className="text-2xl font-bold text-amber-800">12</div>
                        <div className="text-xs text-amber-600">Premium brand collaborations</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Campaign Revenue</div>
                        <div className="text-2xl font-bold text-amber-800">$8,470</div>
                        <div className="text-xs text-amber-600">Monthly partnership earnings</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Brand Rating</div>
                        <div className="text-2xl font-bold text-amber-800">4.9★</div>
                        <div className="text-xs text-amber-600">Partner satisfaction score</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-rose-400" />
                    Creation Tool Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Basic Creation</div>
                      <div className="text-2xl font-bold text-gray-400">Standard</div>
                      <div className="text-xs text-gray-500">Basic filters, manual tagging</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Pro Creation</div>
                      <div className="text-2xl font-bold text-blue-400">Enhanced</div>
                      <div className="text-xs text-blue-300">Advanced tools, AI assistance</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-rose-400">
                      <div className="text-sm text-rose-300 mb-2">AI-Powered Creation</div>
                      <div className="text-2xl font-bold text-rose-400">Ultimate</div>
                      <div className="text-xs text-rose-300">Full AI suite, brand partnerships</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {photoStoryStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Story Portfolio</h3>
                  <p className="text-gray-600 mb-6">Comprehensive photo story intelligence with portfolio analytics, audience insights, and complete monetization management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Portfolio Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Total Story Revenue</div>
                        <div className="text-2xl font-bold text-cyan-600">$47,290</div>
                        <div className="text-sm text-cyan-700">Lifetime photo story earnings</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Engagement Growth</div>
                        <div className="text-lg font-bold text-cyan-600">287%</div>
                        <div className="text-sm text-cyan-700">Audience engagement increase</div>
                      </div>
                      <div className="p-4 bg-white border border-cyan-200 rounded-lg">
                        <div className="font-medium text-cyan-800 mb-2">Creator Score</div>
                        <div className="text-lg font-bold text-cyan-600">Elite</div>
                        <div className="text-sm text-cyan-700">Top-tier creator classification</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg">
                    <h4 className="font-bold text-emerald-800 text-lg mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Creator Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-emerald-600 mb-1">Creator Tier Level</div>
                        <div className="text-2xl font-bold text-emerald-800">Elite</div>
                        <div className="text-xs text-emerald-600">Maximum creation privileges</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-emerald-600 mb-1">Published Stories</div>
                        <div className="text-2xl font-bold text-emerald-800">247</div>
                        <div className="text-xs text-emerald-600">Total photo stories created</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-emerald-600 mb-1">Success Rate</div>
                        <div className="text-2xl font-bold text-emerald-800">94.7%</div>
                        <div className="text-xs text-emerald-600">Content performance accuracy</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-rose-200 rounded-lg">
                  <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                    <Camera className="h-5 w-5 mr-2" />
                    Available Creation Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-rose-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-rose-800 mb-2">Luxury Lifestyle Package</h5>
                          <div className="text-sm text-rose-700">PREMIUM • 347 filters</div>
                          <div className="text-xs text-rose-600">AI enhancement suite included</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-rose-800 mb-2">Fashion Elite Collection</h5>
                          <div className="text-sm text-rose-700">EXCLUSIVE • Brand partnerships</div>
                          <div className="text-xs text-rose-600">Professional collaboration tools</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-rose-800 mb-2">Creator Pro Studio</h5>
                          <div className="text-sm text-rose-700">ULTIMATE • Full AI suite</div>
                          <div className="text-xs text-rose-600">Complete monetization system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Camera className="h-5 w-5 mr-2 text-rose-400" />
                    Photo Story Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-rose-300 mb-3">Creator Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Creator Tier:</span>
                          <span className="text-rose-400 font-medium">Elite Level</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">AI Enhancement:</span>
                          <span className="text-pink-400 font-medium">347 filters</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Revenue Growth:</span>
                          <span className="text-green-400 font-medium">287%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Success Rate:</span>
                          <span className="text-blue-400 font-medium">94.7%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-rose-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Photo Enhancement</div>
                          <div className="text-sm text-gray-400">AI-powered visual optimization suite</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Brand Partnership Access</div>
                          <div className="text-sm text-gray-400">Premium collaboration opportunities</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Monetization Analytics</div>
                          <div className="text-sm text-gray-400">Complete revenue optimization system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {photoStoryStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setPhotoStoryStep(photoStoryStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {photoStoryStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access elite photo story creation?</div>
                    <div className="text-lg font-bold text-black">
                      347 AI filters • Elite tier • 94.7% success rate
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-rose-600 to-pink-500 text-white hover:from-rose-700 hover:to-pink-600"
                  onClick={() => {
                    if (photoStoryStep < 4) {
                      setPhotoStoryStep(photoStoryStep + 1);
                    } else {
                      // Complete photo story creation activation
                      toast({
                        title: "📸 Photo Story Intelligence Activated!",
                        description: "Elite photo story creation activated with AI enhancement, brand partnerships, and monetization analytics.",
                      });
                      setIsPhotoStoryModalOpen(false);
                      setPhotoStoryStep(1);
                    }
                  }}
                >
                  {photoStoryStep === 4 ? (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      Activate Elite Creation
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Story Details Modal */}
      <Dialog open={isVideoStoryModalOpen} onOpenChange={setIsVideoStoryModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Video className="h-6 w-6 mr-2 text-blue-600" />
              Video Story Intelligence Hub - Step {videoStoryStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= videoStoryStep ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < videoStoryStep ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {videoStoryStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎬 Advanced Video Story Creation</h3>
                  <p className="text-gray-600 mb-6">Comprehensive video story intelligence with advanced production tools, streaming optimization, and audience engagement analytics</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                    <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                      <Video className="h-5 w-5 mr-2" />
                      Video Production Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Video Enhancement:</span>
                        <span className="font-bold text-blue-900">AI-Powered 4K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Effect Library:</span>
                        <span className="font-bold text-blue-900">892 Premium</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Auto-Editing:</span>
                        <span className="font-bold text-blue-900">Smart Cuts</span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full w-[97%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 border border-cyan-200 rounded-lg">
                    <h4 className="font-bold text-cyan-800 text-lg mb-4 flex items-center">
                      <Play className="h-5 w-5 mr-2" />
                      Streaming Analytics
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-cyan-700">Watch Time:</span>
                        <span className="font-bold text-cyan-900">12.4 min avg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-cyan-700">Completion Rate:</span>
                        <span className="font-bold text-cyan-900">89.3%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-cyan-700">Audience Reach:</span>
                        <span className="font-bold text-cyan-900">284K</span>
                      </div>
                      <div className="w-full bg-cyan-200 rounded-full h-2">
                        <div className="bg-cyan-600 h-2 rounded-full w-[89%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-blue-400" />
                    Video Story Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-400">892</div>
                      <div className="text-sm text-gray-300">Premium Effects</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-cyan-400">284K</div>
                      <div className="text-sm text-gray-300">Audience Reach</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">89.3%</div>
                      <div className="text-sm text-gray-300">Completion Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">4K</div>
                      <div className="text-sm text-gray-300">AI Enhancement</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoStoryStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">📊 Streaming Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced streaming analytics with real-time performance monitoring, audience insights, and content optimization strategies</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                    <h4 className="font-semibold text-teal-800 mb-3 flex items-center">
                      <Eye className="h-4 w-4 mr-2" />
                      Viewership Metrics
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-teal-700">Total Views:</span>
                        <span className="font-medium">847K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-teal-700">Unique Viewers:</span>
                        <span className="font-medium">284K</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-teal-700">Return Rate:</span>
                        <span className="font-medium">67.2%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                      <Timer className="h-4 w-4 mr-2" />
                      Engagement Timing
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Peak Hours:</span>
                        <span className="font-medium">8-10 PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Optimal Length:</span>
                        <span className="font-medium">12-15 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Drop-off Point:</span>
                        <span className="font-medium">3:45 avg</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-violet-50 border border-violet-200 rounded-lg">
                    <h4 className="font-semibold text-violet-800 mb-3 flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Performance Trends
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-violet-700">Growth Rate:</span>
                        <span className="font-medium">+347%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-violet-700">Viral Potential:</span>
                        <span className="font-medium">Ultra High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-violet-700">Trending Score:</span>
                        <span className="font-medium">9.4/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Content Optimization Insights
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">High-Performing Content Types</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Tutorial/How-to:</span>
                          <span className="font-medium text-green-600">89.3% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Behind-the-Scenes:</span>
                          <span className="font-medium text-blue-600">76.8% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Product Reviews:</span>
                          <span className="font-medium text-purple-600">71.4% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Live Q&A Sessions:</span>
                          <span className="font-medium text-orange-600">68.2% completion</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Optimization Recommendations</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Ideal Video Length:</span>
                          <span className="font-medium">12-15 minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Best Upload Time:</span>
                          <span className="font-medium">6-8 PM EST</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Thumbnail Style:</span>
                          <span className="font-medium">High-contrast + Text</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Audio Quality:</span>
                          <span className="font-medium">Studio-grade preferred</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoStoryStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎥 Professional Production Tools</h3>
                  <p className="text-gray-600 mb-6">Advanced video production suite with AI editing, live streaming capabilities, and professional broadcasting tools</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-lg">
                    <h4 className="font-bold text-slate-800 text-lg mb-4 flex items-center">
                      <Video className="h-5 w-5 mr-2" />
                      AI Production Suite
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">Auto-Editing</div>
                          <div className="text-sm text-slate-600">AI-Powered</div>
                        </div>
                        <div className="text-sm text-slate-700">Intelligent scene detection and automatic cuts</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Processing Speed</div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className="bg-slate-600 h-2 rounded-full w-[98%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">4K Enhancement</div>
                          <div className="text-sm text-slate-600">Ultra HD</div>
                        </div>
                        <div className="text-sm text-slate-700">Real-time 4K upscaling and quality optimization</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Quality Score</div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className="bg-slate-600 h-2 rounded-full w-[100%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-slate-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-slate-800">Smart Transitions</div>
                          <div className="text-sm text-slate-600">892 Effects</div>
                        </div>
                        <div className="text-sm text-slate-700">AI-generated transitions and visual effects</div>
                        <div className="mt-2">
                          <div className="text-xs text-slate-600 mb-1">Effect Library</div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className="bg-slate-600 h-2 rounded-full w-[97%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg">
                    <h4 className="font-bold text-red-800 text-lg mb-4 flex items-center">
                      <Play className="h-5 w-5 mr-2" />
                      Live Streaming Studio
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">Live Viewers</div>
                        <div className="text-2xl font-bold text-red-800">47,290</div>
                        <div className="text-xs text-red-600">Current concurrent viewers</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">Stream Quality</div>
                        <div className="text-2xl font-bold text-red-800">4K60</div>
                        <div className="text-xs text-red-600">Ultra HD at 60fps</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-red-600 mb-1">Engagement Rate</div>
                        <div className="text-2xl font-bold text-red-800">94.7%</div>
                        <div className="text-xs text-red-600">Live interaction percentage</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-blue-400" />
                    Production Tool Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Basic Production</div>
                      <div className="text-2xl font-bold text-gray-400">Standard</div>
                      <div className="text-xs text-gray-500">Manual editing, basic effects</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Pro Production</div>
                      <div className="text-2xl font-bold text-purple-400">Enhanced</div>
                      <div className="text-xs text-purple-300">AI assistance, HD streaming</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-blue-400">
                      <div className="text-sm text-blue-300 mb-2">Studio Production</div>
                      <div className="text-2xl font-bold text-blue-400">Ultimate</div>
                      <div className="text-xs text-blue-300">Full AI suite, 4K streaming</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoStoryStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Video Portfolio</h3>
                  <p className="text-gray-600 mb-6">Comprehensive video story intelligence with performance analytics, monetization insights, and complete streaming management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-sky-50 to-sky-100 border border-sky-200 rounded-lg">
                    <h4 className="font-bold text-sky-800 text-lg mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Performance Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Total Video Revenue</div>
                        <div className="text-2xl font-bold text-sky-600">$89,470</div>
                        <div className="text-sm text-sky-700">Lifetime video story earnings</div>
                      </div>
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Watch Time Growth</div>
                        <div className="text-lg font-bold text-sky-600">347%</div>
                        <div className="text-sm text-sky-700">Audience engagement increase</div>
                      </div>
                      <div className="p-4 bg-white border border-sky-200 rounded-lg">
                        <div className="font-medium text-sky-800 mb-2">Creator Ranking</div>
                        <div className="text-lg font-bold text-sky-600">Top 1%</div>
                        <div className="text-sm text-sky-700">Platform-wide ranking</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-lime-50 to-lime-100 border border-lime-200 rounded-lg">
                    <h4 className="font-bold text-lime-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Creator Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Creator Status</div>
                        <div className="text-2xl font-bold text-lime-800">Elite Pro</div>
                        <div className="text-xs text-lime-600">Maximum video privileges</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Published Videos</div>
                        <div className="text-2xl font-bold text-lime-800">847</div>
                        <div className="text-xs text-lime-600">Total video stories created</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-lime-600 mb-1">Success Rate</div>
                        <div className="text-2xl font-bold text-lime-800">96.4%</div>
                        <div className="text-xs text-lime-600">Video performance accuracy</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-blue-200 rounded-lg">
                  <h4 className="font-bold text-blue-800 text-lg mb-4 flex items-center">
                    <Video className="h-5 w-5 mr-2" />
                    Available Production Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-blue-800 mb-2">Pro Video Suite</h5>
                          <div className="text-sm text-blue-700">PREMIUM • 892 effects</div>
                          <div className="text-xs text-blue-600">AI editing suite included</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-blue-800 mb-2">Live Streaming Studio</h5>
                          <div className="text-sm text-blue-700">EXCLUSIVE • 4K streaming</div>
                          <div className="text-xs text-blue-600">Professional broadcasting tools</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-blue-800 mb-2">Creator Studio Ultimate</h5>
                          <div className="text-sm text-blue-700">ULTIMATE • Full AI suite</div>
                          <div className="text-xs text-blue-600">Complete video production system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Video className="h-5 w-5 mr-2 text-blue-400" />
                    Video Story Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-blue-300 mb-3">Creator Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Creator Status:</span>
                          <span className="text-blue-400 font-medium">Elite Pro</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">AI Enhancement:</span>
                          <span className="text-cyan-400 font-medium">4K Studio</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Revenue Growth:</span>
                          <span className="text-green-400 font-medium">347%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Success Rate:</span>
                          <span className="text-purple-400 font-medium">96.4%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-blue-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Video Production</div>
                          <div className="text-sm text-gray-400">AI-powered 4K editing and streaming</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Live Streaming Studio</div>
                          <div className="text-sm text-gray-400">Professional broadcasting capabilities</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Performance Analytics</div>
                          <div className="text-sm text-gray-400">Complete engagement optimization system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {videoStoryStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setVideoStoryStep(videoStoryStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {videoStoryStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access elite video story production?</div>
                    <div className="text-lg font-bold text-black">
                      4K AI studio • Elite Pro tier • 96.4% success rate
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600"
                  onClick={() => {
                    if (videoStoryStep < 4) {
                      setVideoStoryStep(videoStoryStep + 1);
                    } else {
                      // Complete video story production activation
                      toast({
                        title: "🎬 Video Story Intelligence Activated!",
                        description: "Elite video production activated with 4K AI enhancement, live streaming studio, and performance analytics.",
                      });
                      setIsVideoStoryModalOpen(false);
                      setVideoStoryStep(1);
                    }
                  }}
                >
                  {videoStoryStep === 4 ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Activate Studio Production
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Beauty Tutorial Details Modal */}
      <Dialog open={isBeautyTutorialModalOpen} onOpenChange={setIsBeautyTutorialModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Palette className="h-6 w-6 mr-2 text-pink-600" />
              Beauty Tutorial Intelligence Hub - Step {beautyTutorialStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= beautyTutorialStep ? 'bg-gradient-to-r from-pink-600 to-rose-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < beautyTutorialStep ? 'bg-gradient-to-r from-pink-600 to-rose-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {beautyTutorialStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">💄 Advanced Beauty Tutorial Creation</h3>
                  <p className="text-gray-600 mb-6">Comprehensive beauty tutorial intelligence with advanced creation tools, product integration, and educational content optimization</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-lg">
                    <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                      <Palette className="h-5 w-5 mr-2" />
                      Beauty Creation Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-pink-700">Makeup Techniques:</span>
                        <span className="font-bold text-pink-900">247 Advanced</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Product Database:</span>
                        <span className="font-bold text-pink-900">15K+ Items</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-pink-700">Tutorial Templates:</span>
                        <span className="font-bold text-pink-900">AI-Generated</span>
                      </div>
                      <div className="w-full bg-pink-200 rounded-full h-2">
                        <div className="bg-pink-600 h-2 rounded-full w-[96%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                    <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Educational Impact
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-rose-700">Student Engagement:</span>
                        <span className="font-bold text-rose-900">94.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Skill Improvement:</span>
                        <span className="font-bold text-rose-900">387% Avg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-700">Completion Rate:</span>
                        <span className="font-bold text-rose-900">89.2%</span>
                      </div>
                      <div className="w-full bg-rose-200 rounded-full h-2">
                        <div className="bg-rose-600 h-2 rounded-full w-[89%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-pink-400" />
                    Beauty Tutorial Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-pink-400">247</div>
                      <div className="text-sm text-gray-300">Advanced Techniques</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-rose-400">15K+</div>
                      <div className="text-sm text-gray-300">Product Database</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">94.8%</div>
                      <div className="text-sm text-gray-300">Engagement Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">AI</div>
                      <div className="text-sm text-gray-300">Tutorial Generation</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {beautyTutorialStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">📚 Educational Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced beauty education system with skill progression tracking, personalized learning paths, and expert certification programs</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <h4 className="font-semibold text-amber-800 mb-3 flex items-center">
                      <Award className="h-4 w-4 mr-2" />
                      Skill Progression
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-amber-700">Beginner Level:</span>
                        <span className="font-medium">12,847 students</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Intermediate:</span>
                        <span className="font-medium">8,290 students</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-700">Advanced:</span>
                        <span className="font-medium">3,470 students</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Learning Outcomes
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Technique Mastery:</span>
                        <span className="font-medium">89.4%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Product Knowledge:</span>
                        <span className="font-medium">94.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Application Skills:</span>
                        <span className="font-medium">87.2%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h4 className="font-semibold text-indigo-800 mb-3 flex items-center">
                      <Gem className="h-4 w-4 mr-2" />
                      Certification Program
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Certified Artists:</span>
                        <span className="font-medium">2,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Master Level:</span>
                        <span className="font-medium">347</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Expert Status:</span>
                        <span className="font-medium">47</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Personalized Learning Paths
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Popular Learning Tracks</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Everyday Makeup Mastery:</span>
                          <span className="font-medium text-green-600">94.2% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Advanced Color Theory:</span>
                          <span className="font-medium text-blue-600">87.8% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Contouring & Highlighting:</span>
                          <span className="font-medium text-purple-600">82.4% completion</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Special Effects Makeup:</span>
                          <span className="font-medium text-orange-600">76.9% completion</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Learning Optimization</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Optimal Session Length:</span>
                          <span className="font-medium">15-20 minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Best Learning Time:</span>
                          <span className="font-medium">Morning sessions</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Practice Frequency:</span>
                          <span className="font-medium">3x per week</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Retention Rate:</span>
                          <span className="font-medium">94.7%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {beautyTutorialStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🛍️ Product Integration Hub</h3>
                  <p className="text-gray-600 mb-6">Advanced product integration system with AR try-on technology, affiliate partnerships, and personalized product recommendations</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                    <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                      <Eye className="h-5 w-5 mr-2" />
                      AR Try-On Technology
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-purple-800">Virtual Makeup</div>
                          <div className="text-sm text-purple-600">Real-Time AR</div>
                        </div>
                        <div className="text-sm text-purple-700">Live makeup application with 95% accuracy</div>
                        <div className="mt-2">
                          <div className="text-xs text-purple-600 mb-1">Accuracy Rate</div>
                          <div className="w-full bg-purple-200 rounded-full h-2">
                            <div className="bg-purple-600 h-2 rounded-full w-[95%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-purple-800">Color Matching</div>
                          <div className="text-sm text-purple-600">AI-Powered</div>
                        </div>
                        <div className="text-sm text-purple-700">Perfect shade matching for all skin tones</div>
                        <div className="mt-2">
                          <div className="text-xs text-purple-600 mb-1">Match Precision</div>
                          <div className="w-full bg-purple-200 rounded-full h-2">
                            <div className="bg-purple-600 h-2 rounded-full w-[98%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-purple-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-purple-800">Product Detection</div>
                          <div className="text-sm text-purple-600">15K+ Database</div>
                        </div>
                        <div className="text-sm text-purple-700">Instant product identification and recommendations</div>
                        <div className="mt-2">
                          <div className="text-xs text-purple-600 mb-1">Recognition Speed</div>
                          <div className="w-full bg-purple-200 rounded-full h-2">
                            <div className="bg-purple-600 h-2 rounded-full w-[97%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                    <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Smart Shopping Integration
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Partner Brands</div>
                        <div className="text-2xl font-bold text-teal-800">247</div>
                        <div className="text-xs text-teal-600">Premium beauty partnerships</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Product Catalog</div>
                        <div className="text-2xl font-bold text-teal-800">15K+</div>
                        <div className="text-xs text-teal-600">Integrated beauty products</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Conversion Rate</div>
                        <div className="text-2xl font-bold text-teal-800">18.7%</div>
                        <div className="text-xs text-teal-600">Tutorial to purchase rate</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-pink-400" />
                    Integration Technology Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Basic Integration</div>
                      <div className="text-2xl font-bold text-gray-400">Standard</div>
                      <div className="text-xs text-gray-500">Static product links</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Smart Integration</div>
                      <div className="text-2xl font-bold text-blue-400">Enhanced</div>
                      <div className="text-xs text-blue-300">AR try-on, recommendations</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-pink-400">
                      <div className="text-sm text-pink-300 mb-2">AI-Powered Integration</div>
                      <div className="text-2xl font-bold text-pink-400">Ultimate</div>
                      <div className="text-xs text-pink-300">Full AR suite, 15K+ products</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {beautyTutorialStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Beauty Education Platform</h3>
                  <p className="text-gray-600 mb-6">Comprehensive beauty tutorial intelligence with expert certification, community features, and complete educational portfolio management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Platform Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-amber-200 rounded-lg">
                        <div className="font-medium text-amber-800 mb-2">Total Students Taught</div>
                        <div className="text-2xl font-bold text-amber-600">24,607</div>
                        <div className="text-sm text-amber-700">Comprehensive beauty education reach</div>
                      </div>
                      <div className="p-4 bg-white border border-amber-200 rounded-lg">
                        <div className="font-medium text-amber-800 mb-2">Skill Improvement</div>
                        <div className="text-lg font-bold text-amber-600">387%</div>
                        <div className="text-sm text-amber-700">Average student skill increase</div>
                      </div>
                      <div className="p-4 bg-white border border-amber-200 rounded-lg">
                        <div className="font-medium text-amber-800 mb-2">Expert Status</div>
                        <div className="text-lg font-bold text-amber-600">Master</div>
                        <div className="text-sm text-amber-700">Highest beauty educator tier</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Educator Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Educator Certification</div>
                        <div className="text-2xl font-bold text-violet-800">Master</div>
                        <div className="text-xs text-violet-600">Top-tier beauty educator status</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Tutorial Portfolio</div>
                        <div className="text-2xl font-bold text-violet-800">1,247</div>
                        <div className="text-xs text-violet-600">Published beauty tutorials</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-violet-600 mb-1">Success Rate</div>
                        <div className="text-2xl font-bold text-violet-800">96.8%</div>
                        <div className="text-xs text-violet-600">Student learning success rate</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-pink-200 rounded-lg">
                  <h4 className="font-bold text-pink-800 text-lg mb-4 flex items-center">
                    <Palette className="h-5 w-5 mr-2" />
                    Available Education Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-pink-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Beauty Basics Masterclass</h5>
                          <div className="text-sm text-pink-700">PREMIUM • 247 techniques</div>
                          <div className="text-xs text-pink-600">Complete beginner to intermediate</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Advanced Artistry Program</h5>
                          <div className="text-sm text-pink-700">EXCLUSIVE • AR integration</div>
                          <div className="text-xs text-pink-600">Professional certification track</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-pink-800 mb-2">Master Educator Suite</h5>
                          <div className="text-sm text-pink-700">ULTIMATE • Full platform</div>
                          <div className="text-xs text-pink-600">Complete beauty education system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Palette className="h-5 w-5 mr-2 text-pink-400" />
                    Beauty Tutorial Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-pink-300 mb-3">Educator Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Educator Status:</span>
                          <span className="text-pink-400 font-medium">Master Level</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">AR Integration:</span>
                          <span className="text-rose-400 font-medium">15K+ Products</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Student Impact:</span>
                          <span className="text-green-400 font-medium">387% Growth</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Success Rate:</span>
                          <span className="text-blue-400 font-medium">96.8%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-pink-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Beauty Education</div>
                          <div className="text-sm text-gray-400">247 techniques with AR try-on technology</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Smart Product Integration</div>
                          <div className="text-sm text-gray-400">15K+ beauty products with instant matching</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Personalized Learning Paths</div>
                          <div className="text-sm text-gray-400">Complete skill progression tracking system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {beautyTutorialStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setBeautyTutorialStep(beautyTutorialStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {beautyTutorialStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access master beauty education platform?</div>
                    <div className="text-lg font-bold text-black">
                      247 techniques • AR integration • 96.8% success rate
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-pink-600 to-rose-500 text-white hover:from-pink-700 hover:to-rose-600"
                  onClick={() => {
                    if (beautyTutorialStep < 4) {
                      setBeautyTutorialStep(beautyTutorialStep + 1);
                    } else {
                      // Complete beauty tutorial education activation
                      toast({
                        title: "💄 Beauty Tutorial Intelligence Activated!",
                        description: "Master beauty education activated with AR integration, 15K+ products, and personalized learning paths.",
                      });
                      setIsBeautyTutorialModalOpen(false);
                      setBeautyTutorialStep(1);
                    }
                  }}
                >
                  {beautyTutorialStep === 4 ? (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      Activate Master Education
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Fashion Haul Details Modal */}
      <Dialog open={isFashionHaulModalOpen} onOpenChange={setIsFashionHaulModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center">
              <Sparkles className="h-6 w-6 mr-2 text-purple-600" />
              Fashion Haul Intelligence Hub - Step {fashionHaulStep} of 4
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Step Indicator */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-4">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= fashionHaulStep ? 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`w-12 h-1 ${
                        step < fashionHaulStep ? 'bg-gradient-to-r from-purple-600 to-indigo-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            {fashionHaulStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">✨ Advanced Fashion Haul Creation</h3>
                  <p className="text-gray-600 mb-6">Comprehensive fashion haul intelligence with advanced styling tools, trend analysis, and shopping optimization features</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg">
                    <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                      <Sparkles className="h-5 w-5 mr-2" />
                      Fashion Styling Suite
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-purple-700">Outfit Combinations:</span>
                        <span className="font-bold text-purple-900">2,847 Ideas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Trend Analysis:</span>
                        <span className="font-bold text-purple-900">AI-Powered</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-700">Style Matching:</span>
                        <span className="font-bold text-purple-900">Smart Algorithm</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full w-[93%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg">
                    <h4 className="font-bold text-indigo-800 text-lg mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Trend Intelligence
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Trending Pieces:</span>
                        <span className="font-bold text-indigo-900">847 Items</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Style Forecast:</span>
                        <span className="font-bold text-indigo-900">97.2% Accuracy</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-indigo-700">Audience Appeal:</span>
                        <span className="font-bold text-indigo-900">289K Reach</span>
                      </div>
                      <div className="w-full bg-indigo-200 rounded-full h-2">
                        <div className="bg-indigo-600 h-2 rounded-full w-[97%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-purple-400" />
                    Fashion Haul Impact Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-purple-400">2,847</div>
                      <div className="text-sm text-gray-300">Outfit Ideas</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-indigo-400">289K</div>
                      <div className="text-sm text-gray-300">Audience Reach</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">97.2%</div>
                      <div className="text-sm text-gray-300">Trend Accuracy</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">AI</div>
                      <div className="text-sm text-gray-300">Style Analysis</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {fashionHaulStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🛍️ Shopping Intelligence</h3>
                  <p className="text-gray-600 mb-6">Advanced shopping optimization with price tracking, brand partnerships, and audience-driven product recommendations</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <h4 className="font-semibold text-emerald-800 mb-3 flex items-center">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Smart Shopping
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Price Optimization:</span>
                        <span className="font-medium">47% Savings</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Brand Deals:</span>
                        <span className="font-medium">184 Active</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-700">Exclusive Access:</span>
                        <span className="font-medium">Premium</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Revenue Tracking
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-orange-700">Haul Revenue:</span>
                        <span className="font-medium">$12,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-orange-700">Affiliate Earnings:</span>
                        <span className="font-medium">$4,290</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-orange-700">Brand Partnerships:</span>
                        <span className="font-medium">$8,450</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                    <h4 className="font-semibold text-sky-800 mb-3 flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      Audience Insights
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-sky-700">Purchase Intent:</span>
                        <span className="font-medium">84.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sky-700">Style Preference:</span>
                        <span className="font-medium">Trendy/Casual</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sky-700">Budget Range:</span>
                        <span className="font-medium">$50-200</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                    <Heart className="h-5 w-5 mr-2" />
                    Shopping Optimization Strategies
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">High-Performing Categories</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Seasonal Trends:</span>
                          <span className="font-medium text-green-600">92.4% interest</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Designer Dupes:</span>
                          <span className="font-medium text-blue-600">87.3% interest</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sustainable Fashion:</span>
                          <span className="font-medium text-purple-600">81.9% interest</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Vintage Finds:</span>
                          <span className="font-medium text-orange-600">76.2% interest</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-700 mb-3">Shopping Optimization</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Best Haul Time:</span>
                          <span className="font-medium">Weekend mornings</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Optimal Price Point:</span>
                          <span className="font-medium">$75-125 per item</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Trending Hashtags:</span>
                          <span className="font-medium">#fashionhaul #ootd</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Purchase Window:</span>
                          <span className="font-medium">24-48 hours</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {fashionHaulStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🎨 Style Intelligence Hub</h3>
                  <p className="text-gray-600 mb-6">Advanced styling platform with virtual try-on, color coordination, and personalized fashion recommendations</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200 rounded-lg">
                    <h4 className="font-bold text-rose-800 text-lg mb-4 flex items-center">
                      <Eye className="h-5 w-5 mr-2" />
                      Virtual Styling Studio
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Virtual Try-On</div>
                          <div className="text-sm text-rose-600">AR-Powered</div>
                        </div>
                        <div className="text-sm text-rose-700">Real-time outfit visualization and styling</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Accuracy Rate</div>
                          <div className="w-full bg-rose-200 rounded-full h-2">
                            <div className="bg-rose-600 h-2 rounded-full w-[94%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Color Analysis</div>
                          <div className="text-sm text-rose-600">AI-Enhanced</div>
                        </div>
                        <div className="text-sm text-rose-700">Personalized color palette and coordination</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Match Quality</div>
                          <div className="w-full bg-rose-200 rounded-full h-2">
                            <div className="bg-rose-600 h-2 rounded-full w-[97%]"></div>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-rose-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-rose-800">Style Recommendations</div>
                          <div className="text-sm text-rose-600">2,847 Options</div>
                        </div>
                        <div className="text-sm text-rose-700">Personalized styling suggestions and trends</div>
                        <div className="mt-2">
                          <div className="text-xs text-rose-600 mb-1">Preference Match</div>
                          <div className="w-full bg-rose-200 rounded-full h-2">
                            <div className="bg-rose-600 h-2 rounded-full w-[93%]"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-lg">
                    <h4 className="font-bold text-amber-800 text-lg mb-4 flex items-center">
                      <Star className="h-5 w-5 mr-2" />
                      Fashion Analytics
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Style Score</div>
                        <div className="text-2xl font-bold text-amber-800">9.4/10</div>
                        <div className="text-xs text-amber-600">Overall fashion intelligence</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Trend Influence</div>
                        <div className="text-2xl font-bold text-amber-800">Elite</div>
                        <div className="text-xs text-amber-600">Fashion trendsetter status</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-amber-600 mb-1">Audience Engagement</div>
                        <div className="text-2xl font-bold text-amber-800">92.7%</div>
                        <div className="text-xs text-amber-600">Haul engagement rate</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                    Style Intelligence Comparison
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Basic Styling</div>
                      <div className="text-2xl font-bold text-gray-400">Standard</div>
                      <div className="text-xs text-gray-500">Manual outfit selection</div>
                    </div>
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <div className="text-sm text-gray-300 mb-2">Smart Styling</div>
                      <div className="text-2xl font-bold text-blue-400">Enhanced</div>
                      <div className="text-xs text-blue-300">AI recommendations, color matching</div>
                    </div>
                    <div className="p-4 bg-gray-700 rounded-lg border-2 border-purple-400">
                      <div className="text-sm text-purple-300 mb-2">Fashion Intelligence</div>
                      <div className="text-2xl font-bold text-purple-400">Ultimate</div>
                      <div className="text-xs text-purple-300">AR try-on, 2,847 styles</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {fashionHaulStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-black mb-4">🏆 Complete Fashion Platform</h3>
                  <p className="text-gray-600 mb-6">Comprehensive fashion haul intelligence with community features, brand collaborations, and complete style portfolio management</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-r from-violet-50 to-violet-100 border border-violet-200 rounded-lg">
                    <h4 className="font-bold text-violet-800 text-lg mb-4 flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Fashion Portfolio
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Total Haul Revenue</div>
                        <div className="text-2xl font-bold text-violet-600">$127,390</div>
                        <div className="text-sm text-violet-700">Lifetime fashion haul earnings</div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Style Influence</div>
                        <div className="text-lg font-bold text-violet-600">Elite Status</div>
                        <div className="text-sm text-violet-700">Top-tier fashion influencer</div>
                      </div>
                      <div className="p-4 bg-white border border-violet-200 rounded-lg">
                        <div className="font-medium text-violet-800 mb-2">Trend Accuracy</div>
                        <div className="text-lg font-bold text-violet-600">97.2%</div>
                        <div className="text-sm text-violet-700">Fashion prediction success rate</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 border border-teal-200 rounded-lg">
                    <h4 className="font-bold text-teal-800 text-lg mb-4 flex items-center">
                      <Award className="h-5 w-5 mr-2" />
                      Fashion Intelligence
                    </h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Fashion Authority</div>
                        <div className="text-2xl font-bold text-teal-800">Elite</div>
                        <div className="text-xs text-teal-600">Maximum fashion privileges</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Haul Portfolio</div>
                        <div className="text-2xl font-bold text-teal-800">847</div>
                        <div className="text-xs text-teal-600">Published fashion hauls</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg">
                        <div className="text-sm text-teal-600 mb-1">Audience Growth</div>
                        <div className="text-2xl font-bold text-teal-800">457%</div>
                        <div className="text-xs text-teal-600">Fashion audience expansion</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white border-2 border-purple-200 rounded-lg">
                  <h4 className="font-bold text-purple-800 text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Available Fashion Packages
                  </h4>
                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Style Explorer Package</h5>
                          <div className="text-sm text-purple-700">PREMIUM • 2,847 outfits</div>
                          <div className="text-xs text-purple-600">AI styling suite included</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Fashion Authority Collection</h5>
                          <div className="text-sm text-purple-700">EXCLUSIVE • Brand partnerships</div>
                          <div className="text-xs text-purple-600">Elite trendsetter access</div>
                        </div>
                        <div>
                          <h5 className="font-bold text-purple-800 mb-2">Complete Fashion Studio</h5>
                          <div className="text-sm text-purple-700">ULTIMATE • Full platform</div>
                          <div className="text-xs text-purple-600">Complete fashion intelligence system</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-black text-white rounded-lg">
                  <h4 className="font-bold text-lg mb-4 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-purple-400" />
                    Fashion Haul Intelligence Summary
                  </h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Fashion Benefits</h5>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-300">Fashion Status:</span>
                          <span className="text-purple-400 font-medium">Elite Authority</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Style Intelligence:</span>
                          <span className="text-indigo-400 font-medium">2,847 Outfits</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Revenue Growth:</span>
                          <span className="text-green-400 font-medium">457%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-300">Trend Accuracy:</span>
                          <span className="text-blue-400 font-medium">97.2%</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-medium text-purple-300 mb-3">Intelligence Features</h5>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Advanced Fashion Styling</div>
                          <div className="text-sm text-gray-400">AR try-on with 2,847 outfit combinations</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Smart Shopping Intelligence</div>
                          <div className="text-sm text-gray-400">Price optimization and brand partnerships</div>
                        </div>
                        <div className="p-3 bg-gray-800 rounded-lg">
                          <div className="font-medium text-white">Trend Forecasting System</div>
                          <div className="text-sm text-gray-400">97.2% accurate fashion predictions</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-between border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2">
                {fashionHaulStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={() => setFashionHaulStep(fashionHaulStep - 1)}
                    className="border-gray-300"
                  >
                    <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                    Previous
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-4">
                {fashionHaulStep === 4 && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Ready to access elite fashion haul platform?</div>
                    <div className="text-lg font-bold text-black">
                      2,847 outfits • Elite authority • 97.2% trend accuracy
                    </div>
                  </div>
                )}
                
                <Button 
                  className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white hover:from-purple-700 hover:to-indigo-600"
                  onClick={() => {
                    if (fashionHaulStep < 4) {
                      setFashionHaulStep(fashionHaulStep + 1);
                    } else {
                      // Complete fashion haul platform activation
                      toast({
                        title: "✨ Fashion Haul Intelligence Activated!",
                        description: "Elite fashion platform activated with AR styling, trend forecasting, and complete shopping intelligence.",
                      });
                      setIsFashionHaulModalOpen(false);
                      setFashionHaulStep(1);
                    }
                  }}
                >
                  {fashionHaulStep === 4 ? (
                    <>
                      <Crown className="h-4 w-4 mr-2" />
                      Activate Elite Fashion
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}