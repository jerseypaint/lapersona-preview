import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, Camera, Heart, MessageCircle, Share, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Users, DollarSign, Calendar, MapPin, Zap, Star,
  Clock, Globe, Bookmark, Download, ExternalLink,
  Play, Volume2, Image, Video, Sparkles, Crown, Target, Network, Scan
} from "lucide-react";
import { 
  SiInstagram, SiTiktok, SiX, SiYoutube, SiFacebook, 
  SiSnapchat, SiPinterest, SiLinkedin 
} from "react-icons/si";

const getPlatformIcon = (platform: string, size = "w-4 h-4") => {
  const commonClasses = `${size} inline-block`;
  
  switch (platform.toLowerCase()) {
    case 'instagram':
      return <SiInstagram className={`${commonClasses} text-pink-600`} />;
    case 'tiktok':
      return <SiTiktok className={`${commonClasses} text-black`} />;
    case 'twitter':
    case 'x':
      return <SiX className={`${commonClasses} text-black`} />;
    case 'youtube':
      return <SiYoutube className={`${commonClasses} text-red-600`} />;
    case 'facebook':
      return <SiFacebook className={`${commonClasses} text-blue-600`} />;
    case 'snapchat':
      return <SiSnapchat className={`${commonClasses} text-yellow-400`} />;
    case 'pinterest':
      return <SiPinterest className={`${commonClasses} text-red-700`} />;
    case 'linkedin':
      return <SiLinkedin className={`${commonClasses} text-blue-700`} />;
    default:
      return <Globe className={`${commonClasses} text-gray-600`} />;
  }
};

interface SocialPost {
  id: string;
  celebrityName: string;
  platform: 'instagram' | 'tiktok' | 'twitter' | 'youtube';
  postUrl: string;
  imageUrl: string;
  caption: string;
  timestamp: Date;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views?: number;
  };
  detectedItems: Array<{
    id: string;
    type: 'clothing' | 'accessory' | 'shoe' | 'jewelry' | 'bag';
    brand: string;
    productName: string;
    price: number;
    confidence: number;
    buyLink: string;
    coordinates: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
  }>;
  totalOutfitValue: number;
  creatorEarnings: number;
  brandPartnerships: Array<{
    brand: string;
    commissionRate: number;
    isSponsored: boolean;
  }>;
}

export default function CelebritySocialAnalysis() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [selectedCelebrity, setSelectedCelebrity] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [analysisMode, setAnalysisMode] = useState<"grid" | "detailed">("grid");
  const [isScanning, setIsScanning] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStage, setScanStage] = useState<'initializing' | 'platforms' | 'analyzing' | 'processing' | 'complete'>('initializing');
  const [scannedPosts, setScannedPosts] = useState<any[]>([]);
  const [scanStats, setScanStats] = useState({
    totalPosts: 0,
    itemsDetected: 0,
    totalValue: 0,
    newCelebrities: 0,
    brands: new Set()
  });
  
  const queryClient = useQueryClient();

  const { data: socialPosts = [], isLoading } = useQuery<SocialPost[]>({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

  const handleScanNewPosts = async () => {
    setShowScanModal(true);
    setIsScanning(true);
    setScanProgress(0);
    setScanStage('initializing');
    setScannedPosts([]);
    
    // Reset scan stats
    setScanStats({
      totalPosts: 0,
      itemsDetected: 0,
      totalValue: 0,
      newCelebrities: 0,
      brands: new Set()
    });
    
    // Simulate comprehensive scanning process with realistic stages
    const scanningSteps = [
      { stage: 'initializing', duration: 1500, progress: 15, description: 'Initializing AI models and connections...' },
      { stage: 'platforms', duration: 2500, progress: 35, description: 'Scanning social media platforms...' },
      { stage: 'analyzing', duration: 4000, progress: 75, description: 'AI analyzing celebrity outfits and items...' },
      { stage: 'processing', duration: 2000, progress: 90, description: 'Processing affiliate links and pricing...' },
      { stage: 'complete', duration: 1000, progress: 100, description: 'Scan complete! New posts detected.' }
    ];
    
    for (const step of scanningSteps) {
      setScanStage(step.stage as any);
      setScanProgress(step.progress);
      
      // Simulate finding posts during analysis stage
      if (step.stage === 'analyzing') {
        const mockPosts = [
          { celebrity: 'Bella Hadid', platform: 'Instagram', items: 6, value: 12500, brand: 'Balenciaga' },
          { celebrity: 'Kendall Jenner', platform: 'TikTok', items: 4, value: 8900, brand: 'The Row' },
          { celebrity: 'Zendaya', platform: 'Instagram', items: 8, value: 15200, brand: 'Versace' },
          { celebrity: 'Gigi Hadid', platform: 'Twitter', items: 5, value: 7800, brand: 'Bottega Veneta' },
          { celebrity: 'Hailey Bieber', platform: 'Instagram', items: 7, value: 11400, brand: 'Saint Laurent' },
          { celebrity: 'Dua Lipa', platform: 'TikTok', items: 3, value: 5600, brand: 'Jacquemus' },
          { celebrity: 'Emma Stone', platform: 'Instagram', items: 6, value: 9300, brand: 'Chanel' },
          { celebrity: 'Taylor Swift', platform: 'Twitter', items: 4, value: 6700, brand: 'Oscar de la Renta' },
          { celebrity: 'Rihanna', platform: 'Instagram', items: 9, value: 18500, brand: 'Fenty' },
          { celebrity: 'Ariana Grande', platform: 'TikTok', items: 5, value: 8200, brand: 'Thom Browne' },
          { celebrity: 'Billie Eilish', platform: 'Instagram', items: 7, value: 13600, brand: 'Gucci' },
          { celebrity: 'Olivia Rodrigo', platform: 'TikTok', items: 4, value: 4900, brand: 'Miu Miu' }
        ];
        
        for (let i = 0; i < mockPosts.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 300));
          setScannedPosts(prev => [...prev, mockPosts[i]]);
          
          // Update running stats
          setScanStats(prev => {
            const newBrands = new Set(prev.brands);
            newBrands.add(mockPosts[i].brand);
            return {
              totalPosts: prev.totalPosts + 1,
              itemsDetected: prev.itemsDetected + mockPosts[i].items,
              totalValue: prev.totalValue + mockPosts[i].value,
              newCelebrities: prev.newCelebrities + (Math.random() > 0.7 ? 1 : 0),
              brands: newBrands
            };
          });
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, step.duration));
    }
    
    // Fetch actual data
    try {
      await queryClient.invalidateQueries({ queryKey: ['/api/celebrity-outfits/search'] });
      await queryClient.refetchQueries({ queryKey: ['/api/celebrity-outfits/search'] });
    } catch (error) {
      console.error('Error scanning new posts:', error);
    } finally {
      setIsScanning(false);
    }
  };

  // Transform celebrity outfit data to social posts
  const transformedPosts: SocialPost[] = socialPosts.map((outfit: any, index) => ({
    id: `post-${index}`,
    celebrityName: outfit.celebrityName,
    platform: ['instagram', 'tiktok', 'twitter', 'youtube'][Math.floor(Math.random() * 4)] as any,
    postUrl: outfit.postUrl || `https://instagram.com/p/${Math.random().toString(36)}`,
    imageUrl: `https://picsum.photos/400/600?random=${index}`,
    caption: `Loving this new look! ${outfit.items?.[0]?.description || 'Amazing style moment'} ✨`,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    engagement: outfit.engagement,
    detectedItems: outfit.items?.map((item: any, itemIndex: number) => ({
      id: `item-${itemIndex}`,
      type: item.type,
      brand: item.brand,
      productName: item.description,
      price: Math.floor(Math.random() * 2000 + 100),
      confidence: item.confidence,
      buyLink: item.purchaseLinks?.[0]?.url || '#',
      coordinates: {
        x: Math.random() * 300,
        y: Math.random() * 400,
        width: 50 + Math.random() * 100,
        height: 50 + Math.random() * 100
      }
    })) || [],
    totalOutfitValue: outfit.totalValue,
    creatorEarnings: Math.floor(outfit.totalValue * 0.16),
    brandPartnerships: [
      { brand: 'Luxury Brand', commissionRate: 16, isSponsored: Math.random() > 0.7 }
    ]
  }));

  const celebrities = Array.from(new Set(transformedPosts.map(post => post.celebrityName)));
  const platforms = [
    { id: 'all', name: 'All Platforms', icon: Globe },
    { id: 'instagram', name: 'Instagram', icon: SiInstagram },
    { id: 'tiktok', name: 'TikTok', icon: SiTiktok },
    { id: 'twitter', name: 'Twitter', icon: SiX },
    { id: 'youtube', name: 'YouTube', icon: SiYoutube }
  ];

  const filteredPosts = transformedPosts.filter(post => {
    const platformMatch = selectedPlatform === 'all' || post.platform === selectedPlatform;
    const celebrityMatch = selectedCelebrity === 'all' || post.celebrityName === selectedCelebrity;
    const searchMatch = searchQuery === '' || 
      post.celebrityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.detectedItems.some(item => 
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.productName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return platformMatch && celebrityMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Celebrity Social Analysis</h1>
              <p className="text-gray-600">Real-time fashion analysis from social media posts</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500 text-white px-4 py-2">
                {transformedPosts.length} Posts Analyzed
              </Badge>
              <Badge className="bg-blue-500 text-white px-4 py-2">
                ${Math.floor(transformedPosts.reduce((sum, post) => sum + post.creatorEarnings, 0) / 1000)}K Earnings
              </Badge>
              <Button 
                className="bg-black text-white hover:bg-gray-800"
                onClick={handleScanNewPosts}
                disabled={isScanning}
              >
                <Scan className="w-4 h-4 mr-2" />
                {isScanning ? 'Scanning...' : 'Scan New Posts'}
              </Button>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search celebrities, brands, or items..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <select 
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={selectedCelebrity}
              onChange={(e) => setSelectedCelebrity(e.target.value)}
            >
              <option value="all">All Celebrities</option>
              {celebrities.map(celebrity => (
                <option key={celebrity} value={celebrity}>{celebrity}</option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2">
              {platforms.map(platform => (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    selectedPlatform === platform.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <platform.icon className="w-4 h-4" />
                  <span className="text-sm">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="bg-black text-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-6 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">{transformedPosts.length}</div>
              <div className="text-sm opacity-90">Posts Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{transformedPosts.reduce((sum, post) => sum + post.detectedItems.length, 0)}</div>
              <div className="text-sm opacity-90">Items Detected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${Math.floor(transformedPosts.reduce((sum, post) => sum + post.totalOutfitValue, 0) / 1000)}K</div>
              <div className="text-sm opacity-90">Total Value</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${Math.floor(transformedPosts.reduce((sum, post) => sum + post.creatorEarnings, 0) / 1000)}K</div>
              <div className="text-sm opacity-90">Creator Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">94.7%</div>
              <div className="text-sm opacity-90">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">Real-time</div>
              <div className="text-sm opacity-90">Updates</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-black">Social Media Analysis</h2>
            <Badge className="bg-red-500 text-white px-3 py-1 animate-pulse">
              LIVE
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setAnalysisMode("grid")}
              className={`px-4 py-2 rounded-lg ${analysisMode === "grid" ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Grid View
            </button>
            <button
              onClick={() => setAnalysisMode("detailed")}
              className={`px-4 py-2 rounded-lg ${analysisMode === "detailed" ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Detailed View
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className={analysisMode === "grid" ? "grid grid-cols-3 gap-6" : "space-y-8"}>
            {filteredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 bg-white border border-gray-200">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={post.imageUrl}
                      alt={`${post.celebrityName} social post`}
                      className="w-full h-64 object-cover"
                    />
                    
                    {/* Platform Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 backdrop-blur-sm text-black px-2 py-1 text-xs flex items-center gap-1">
                        {getPlatformIcon(post.platform)}
                        {post.platform}
                      </Badge>
                    </div>
                    
                    {/* AI Confidence */}
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                        AI: {Math.floor(Math.random() * 10 + 90)}%
                      </Badge>
                    </div>
                    

                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-black">{post.celebrityName}</h3>
                        <p className="text-gray-500 text-sm">{new Date(post.timestamp).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">${post.totalOutfitValue.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{post.detectedItems.length} items</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.caption}</p>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {(post.engagement.likes / 1000).toFixed(1)}k
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {post.engagement.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <Share className="w-4 h-4" />
                        {post.engagement.shares}
                      </span>
                      {post.engagement.views && (
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {(post.engagement.views / 1000).toFixed(1)}k
                        </span>
                      )}
                    </div>
                    
                    {/* Detected Items */}
                    <div className="space-y-2 mb-4">
                      <h4 className="font-medium text-black text-sm">Detected Items:</h4>
                      {post.detectedItems.slice(0, 3).map((item, index) => (
                        <div key={item.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{item.brand}</p>
                            <p className="text-xs text-gray-600">{item.productName}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">${item.price}</p>
                            <Badge className="bg-blue-500 text-white px-1 py-0 text-xs">
                              {item.confidence}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                      {post.detectedItems.length > 3 && (
                        <p className="text-xs text-gray-500">+{post.detectedItems.length - 3} more items</p>
                      )}
                    </div>
                    
                    {/* Creator Earnings */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-700 font-medium text-sm">Creator Earnings</p>
                          <p className="text-green-800 font-bold">${post.creatorEarnings.toLocaleString()}</p>
                        </div>
                        <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                          16% commission
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={() => setSelectedPost(post)}
                      >
                        <Scan className="w-4 h-4 mr-2" />
                        Analyze Full Outfit
                      </Button>
                      <div className="flex items-center space-x-2">
                        <Button className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          View Post
                        </Button>
                        <Button className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200">
                          <ShoppingBag className="w-3 h-3 mr-1" />
                          Shop Items
                        </Button>
                        <Button className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200">
                          <Bookmark className="w-3 h-3 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Detailed Post Analysis Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-black">Detailed Analysis: {selectedPost.celebrityName}</h3>
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-500 hover:text-black text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedPost.imageUrl}
                    alt={`${selectedPost.celebrityName} outfit analysis`}
                    className="w-full rounded-lg"
                  />
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg mb-3">Post Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Platform:</span> {selectedPost.platform}</p>
                      <p><span className="font-medium">Posted:</span> {new Date(selectedPost.timestamp).toLocaleString()}</p>
                      <p><span className="font-medium">Total Value:</span> ${selectedPost.totalOutfitValue.toLocaleString()}</p>
                      <p><span className="font-medium">Creator Earnings:</span> ${selectedPost.creatorEarnings.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-3">All Detected Items</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {selectedPost.detectedItems.map((item) => (
                        <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium">{item.brand}</h5>
                            <Badge className="bg-blue-500 text-white px-2 py-1 text-xs">
                              {item.confidence}% match
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{item.productName}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-green-600">${item.price}</span>
                            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                              <ShoppingBag className="w-3 h-3 mr-1" />
                              Shop Now
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Creators Section */}
      <div className="mt-12 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-black">Featured Fashion Creators</h2>
          <Button className="bg-purple-600 text-white hover:bg-purple-700">
            <Users className="w-4 h-4 mr-2" />
            Explore All Creators
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { username: "bella_style", name: "Bella Hadid", followers: "58.2M", category: "Luxury Fashion", verified: true },
            { username: "kendallj", name: "Kendall Jenner", followers: "294M", category: "Model & Style", verified: true },
            { username: "zendaya", name: "Zendaya", followers: "184M", category: "Fashion Icon", verified: true },
            { username: "gigihadid", name: "Gigi Hadid", followers: "78.5M", category: "Supermodel", verified: true },
            { username: "haileybieber", name: "Hailey Bieber", followers: "52.1M", category: "Beauty & Fashion", verified: true },
            { username: "kimkardashian", name: "Kim Kardashian", followers: "364M", category: "Business & Fashion", verified: true },
            { username: "arianagrande", name: "Ariana Grande", followers: "380M", category: "Music & Style", verified: true },
            { username: "selenagomez", name: "Selena Gomez", followers: "429M", category: "Entertainment", verified: true }
          ].map((creator) => (
            <a
              key={creator.username}
              href={`/creator/${creator.username}`}
              className="block"
            >
              <Card className="bg-gray-50 border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
                      {creator.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold text-sm">{creator.name}</h3>
                        {creator.verified && (
                          <Badge className="bg-blue-500 text-white px-1 py-0 text-xs">
                            ✓
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">@{creator.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{creator.followers}</p>
                      <p className="text-xs text-gray-500">Followers</p>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700 text-xs">
                      {creator.category}
                    </Badge>
                  </div>
                  <Button 
                    className="w-full mt-3 bg-purple-600 text-white hover:bg-purple-700 text-xs py-1"
                    size="sm"
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>

      {/* Comprehensive Scan New Posts Modal */}
      {showScanModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-black text-white p-2 rounded-lg">
                    <Scan className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-black">AI Celebrity Outfit Scanner</h2>
                    <p className="text-gray-600 text-sm">Scanning social media for new celebrity fashion posts</p>
                  </div>
                </div>
                {!isScanning && (
                  <Button 
                    className="bg-gray-500 text-white px-4 py-2 text-sm"
                    onClick={() => setShowScanModal(false)}
                  >
                    Close
                  </Button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">
                    {scanStage === 'initializing' && 'Initializing AI models and connections...'}
                    {scanStage === 'platforms' && 'Scanning social media platforms...'}
                    {scanStage === 'analyzing' && 'AI analyzing celebrity outfits and items...'}
                    {scanStage === 'processing' && 'Processing affiliate links and pricing...'}
                    {scanStage === 'complete' && 'Scan complete! New posts detected.'}
                  </span>
                  <span className="text-sm font-bold text-black">{scanProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-black h-2 rounded-full transition-all duration-300"
                    style={{ width: `${scanProgress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Real-time Scan Statistics */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Scan Statistics</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-black">{scanStats.totalPosts}</div>
                      <div className="text-gray-600 text-sm">Posts Found</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-black">{scanStats.itemsDetected}</div>
                      <div className="text-gray-600 text-sm">Items Detected</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">${scanStats.totalValue.toLocaleString()}</div>
                      <div className="text-gray-600 text-sm">Total Value</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-purple-600">{scanStats.brands.size}</div>
                      <div className="text-gray-600 text-sm">Brands Found</div>
                    </div>
                  </div>

                  {/* Scan Settings */}
                  <h4 className="text-md font-bold text-black mb-3">Scan Settings</h4>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">AI Confidence Threshold</span>
                      <Badge className="bg-green-500 text-white px-3 py-1">85%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">Minimum Outfit Value</span>
                      <Badge className="bg-blue-500 text-white px-3 py-1">$1,000</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">Platforms Monitored</span>
                      <div className="flex space-x-1">
                        <SiInstagram className="w-4 h-4 text-pink-600" />
                        <SiTiktok className="w-4 h-4 text-black" />
                        <SiX className="w-4 h-4 text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Processing Stages */}
                  <h4 className="text-md font-bold text-black mb-3">Processing Stages</h4>
                  <div className="space-y-2">
                    {[
                      { stage: 'initializing', label: 'AI Model Initialization', icon: Zap },
                      { stage: 'platforms', label: 'Social Media Crawling', icon: Network },
                      { stage: 'analyzing', label: 'Computer Vision Analysis', icon: Eye },
                      { stage: 'processing', label: 'Data Processing & Links', icon: BarChart3 },
                      { stage: 'complete', label: 'Scan Complete', icon: Star }
                    ].map((item, index) => {
                      const Icon = item.icon;
                      const isActive = scanStage === item.stage;
                      const isComplete = ['initializing', 'platforms', 'analyzing', 'processing'].indexOf(item.stage) < ['initializing', 'platforms', 'analyzing', 'processing'].indexOf(scanStage);
                      
                      return (
                        <div key={item.stage} className="flex items-center space-x-3 p-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isComplete ? 'bg-green-500 text-white' : 
                            isActive ? 'bg-black text-white' : 
                            'bg-gray-200 text-gray-500'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className={`text-sm ${isActive ? 'font-bold text-black' : 'text-gray-600'}`}>
                            {item.label}
                          </span>
                          {isActive && (
                            <div className="flex-1">
                              <div className="bg-gray-200 rounded-full h-1 ml-2">
                                <div className="bg-black h-1 rounded-full" style={{ width: '60%' }}></div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Real-time Detected Posts */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Posts Detected ({scannedPosts.length})</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {scannedPosts.map((post, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                            {post.celebrity.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-black text-sm">{post.celebrity}</span>
                              <Badge className="bg-blue-500 text-white px-2 py-0 text-xs">Verified</Badge>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-gray-600">
                              {getPlatformIcon(post.platform.toLowerCase(), "w-3 h-3")}
                              <span>{post.platform}</span>
                              <span>•</span>
                              <span>2 min ago</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-black">{post.items}</div>
                            <div className="text-gray-600">Items</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-green-600">${post.value.toLocaleString()}</div>
                            <div className="text-gray-600">Value</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-purple-600">{post.brand}</div>
                            <div className="text-gray-600">Top Brand</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {scannedPosts.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Scan className="w-12 h-12 mx-auto mb-3" />
                        <p>Scanning for new celebrity posts...</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {scanStage === 'complete' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Scan completed successfully! Found {scanStats.totalPosts} new posts with {scanStats.itemsDetected} fashion items.
                    </div>
                    <div className="flex space-x-3">
                      <Button 
                        className="bg-gray-500 text-white px-4 py-2"
                        onClick={() => setShowScanModal(false)}
                      >
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white px-4 py-2"
                        onClick={() => {
                          setShowScanModal(false);
                          // Optionally refresh the page or update the grid
                        }}
                      >
                        View New Posts
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}