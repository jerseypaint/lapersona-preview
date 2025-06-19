import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, TrendingUp, Eye, Heart, ShoppingCart, Filter,
  Search, Camera, Zap, Star, Tag, Globe, Clock, Users
} from "lucide-react";

interface TrendingProduct {
  id: number;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  trendScore: number;
  socialMentions: number;
  priceChange: number;
  availability: string;
}

export function EnhancedProductDiscovery() {
  const [activeTab, setActiveTab] = useState("trending");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: trendingProducts } = useQuery({
    queryKey: ['/api/trending-products'],
    select: (data) => data as TrendingProduct[]
  });

  const { data: socialTrends } = useQuery({
    queryKey: ['/api/social-trends'],
    select: (data) => data as Array<{
      keyword: string;
      mentions: number;
      growth: number;
      platform: string;
    }>
  });

  const { data: priceAlerts } = useQuery({
    queryKey: ['/api/price-drops'],
    select: (data) => data as Array<{
      productId: number;
      productName: string;
      originalPrice: number;
      currentPrice: number;
      discount: number;
      imageUrl: string;
    }>
  });

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-light tracking-wide flex items-center justify-center">
          <Sparkles className="h-8 w-8 mr-3" />
          Enhanced Product Discovery
        </h1>
        <p className="text-gray-600">AI-powered insights and real-time fashion intelligence</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Trending Items</p>
                <p className="text-2xl font-semibold">{trendingProducts?.length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Tag className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Price Drops</p>
                <p className="text-2xl font-semibold">{priceAlerts?.length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Social Mentions</p>
                <p className="text-2xl font-semibold">
                  {socialTrends?.reduce((sum, trend) => sum + trend.mentions, 0) || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Zap className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Live Updates</p>
                <p className="text-2xl font-semibold">Real-time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trending">Trending Now</TabsTrigger>
          <TabsTrigger value="social">Social Buzz</TabsTrigger>
          <TabsTrigger value="deals">Price Drops</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        {/* Trending Products */}
        <TabsContent value="trending" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium">Trending Products</h3>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Updated 5 min ago</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trendingProducts?.slice(0, 6).map((product) => (
                  <div key={product.id} className="bg-white border border-black/10 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-red-100 text-red-800 border-red-200">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {product.trendScore}% trend
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4">
                      <h4 className="font-medium text-sm mb-1 line-clamp-2">{product.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold">${product.price}</span>
                        {product.priceChange !== 0 && (
                          <span className={`text-sm ${product.priceChange > 0 ? 'text-red-600' : 'text-green-600'}`}>
                            {product.priceChange > 0 ? '+' : ''}{product.priceChange}%
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="text-xs text-gray-600">{product.socialMentions} mentions</span>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={product.availability === 'in_stock' ? 'text-green-700 border-green-200' : 'text-red-700 border-red-200'}
                        >
                          {product.availability.replace('_', ' ')}
                        </Badge>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" className="flex-1 bg-black text-white hover:bg-gray-800">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Buy Now
                        </Button>
                        <Button size="sm" variant="outline">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Buzz */}
        <TabsContent value="social" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-6">Social Media Trends</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {socialTrends?.map((trend, index) => (
                  <div key={index} className="border border-black/10 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">#{trend.keyword}</h4>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {trend.platform}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-600">Mentions</p>
                        <p className="font-semibold">{trend.mentions.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Growth</p>
                        <p className={`font-semibold ${trend.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {trend.growth > 0 ? '+' : ''}{trend.growth}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Price Drops */}
        <TabsContent value="deals" className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-6">Limited Time Price Drops</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {priceAlerts?.map((alert, index) => (
                  <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <img
                        src={alert.imageUrl}
                        alt={alert.productName}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2">{alert.productName}</h4>
                        
                        <div className="space-y-1 mt-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-green-700">${alert.currentPrice}</span>
                            <span className="text-sm text-gray-500 line-through">${alert.originalPrice}</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            {alert.discount}% OFF
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full mt-3 bg-green-600 text-white hover:bg-green-700">
                      Shop Deal
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Insights */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white border border-black/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Style Predictions
                </h3>
                
                <div className="space-y-4">
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-medium text-sm">Minimalist Aesthetic</h4>
                    <p className="text-sm text-gray-600">Predicted to rise 35% in the next month</p>
                  </div>
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-sm">Sustainable Fashion</h4>
                    <p className="text-sm text-gray-600">Growing 28% among Gen Z consumers</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-medium text-sm">Vintage Revival</h4>
                    <p className="text-sm text-gray-600">80s and 90s styles gaining momentum</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border border-black/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4 flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Market Intelligence
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Luxury Market Growth</span>
                    <span className="font-semibold text-green-600">+12.3%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Streetwear Demand</span>
                    <span className="font-semibold text-blue-600">+8.7%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sustainable Options</span>
                    <span className="font-semibold text-purple-600">+25.1%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Designer Collaborations</span>
                    <span className="font-semibold text-orange-600">+15.9%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}