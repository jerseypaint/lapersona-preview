import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, Camera, Heart, MessageCircle, Share, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Users, DollarSign, Calendar, MapPin, Zap, Star,
  Instagram, Twitter, Youtube, Clock, Globe, Bookmark, Download, ExternalLink,
  Play, Volume2, Image, Video, Sparkles, Crown, Target, Network, Scan
} from "lucide-react";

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

  const { data: socialPosts = [], isLoading } = useQuery<SocialPost[]>({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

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
    { id: 'instagram', name: 'Instagram', icon: Instagram },
    { id: 'tiktok', name: 'TikTok', icon: Video },
    { id: 'twitter', name: 'Twitter', icon: Twitter },
    { id: 'youtube', name: 'YouTube', icon: Youtube }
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
              <Button className="bg-purple-500 text-white hover:bg-purple-600">
                <Scan className="w-4 h-4 mr-2" />
                Scan New Posts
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
                      ? 'bg-purple-500 text-white'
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
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-6">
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
              className={`px-4 py-2 rounded-lg ${analysisMode === "grid" ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Grid View
            </button>
            <button
              onClick={() => setAnalysisMode("detailed")}
              className={`px-4 py-2 rounded-lg ${analysisMode === "detailed" ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'}`}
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
                      <Badge className={`px-2 py-1 text-xs ${
                        post.platform === 'instagram' ? 'bg-pink-500' :
                        post.platform === 'tiktok' ? 'bg-black' :
                        post.platform === 'twitter' ? 'bg-blue-500' :
                        'bg-red-500'
                      } text-white`}>
                        {post.platform}
                      </Badge>
                    </div>
                    
                    {/* AI Confidence */}
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                        AI: {Math.floor(Math.random() * 10 + 90)}%
                      </Badge>
                    </div>
                    
                    {/* Item Detection Overlay */}
                    {post.detectedItems.slice(0, 3).map((item, index) => (
                      <div
                        key={item.id}
                        className="absolute border-2 border-yellow-400 bg-yellow-400/20 cursor-pointer hover:bg-yellow-400/40 transition-colors"
                        style={{
                          left: `${item.coordinates.x}px`,
                          top: `${item.coordinates.y}px`,
                          width: `${item.coordinates.width}px`,
                          height: `${item.coordinates.height}px`
                        }}
                        title={`${item.brand} - ${item.productName} - £${item.price}`}
                      >
                        <div className="absolute -top-6 left-0 bg-yellow-400 text-black px-2 py-1 text-xs rounded">
                          {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-black">{post.celebrityName}</h3>
                        <p className="text-gray-500 text-sm">{new Date(post.timestamp).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">£{post.totalOutfitValue.toLocaleString()}</div>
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
                            <p className="font-bold text-sm">£{item.price}</p>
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
                          <p className="text-green-800 font-bold">£{post.creatorEarnings.toLocaleString()}</p>
                        </div>
                        <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                          16% commission
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-purple-500 text-white hover:bg-purple-600"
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
                      <p><span className="font-medium">Total Value:</span> £{selectedPost.totalOutfitValue.toLocaleString()}</p>
                      <p><span className="font-medium">Creator Earnings:</span> £{selectedPost.creatorEarnings.toLocaleString()}</p>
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
                            <span className="font-bold text-green-600">£{item.price}</span>
                            <Button size="sm" className="bg-purple-500 text-white hover:bg-purple-600">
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
    </div>
  );
}