import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, MessageCircle, Share, Search, ShoppingBag, Eye, TrendingUp } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface OutfitItem {
  type: string;
  brand: string;
  description: string;
  confidence: number;
  purchaseLinks: Array<{
    retailer: string;
    url: string;
    price: string;
    availability: string;
  }>;
  coordinates?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

interface IdentifiedOutfit {
  celebrityId: string;
  celebrityName: string;
  postUrl: string;
  platform: string;
  imageUrl: string;
  timestamp: string;
  totalValue: number;
  items: OutfitItem[];
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export default function CelebrityOutfitScanner() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCelebrity, setSelectedCelebrity] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const { data: outfits, isLoading } = useQuery({
    queryKey: ['/api/celebrity-outfits/scan', searchQuery, selectedCelebrity, selectedBrand, selectedPlatform],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery && searchQuery !== 'all') params.append('celebrity', searchQuery);
      if (selectedCelebrity && selectedCelebrity !== 'all') params.append('celebrity', selectedCelebrity);
      if (selectedBrand && selectedBrand !== 'all') params.append('brand', selectedBrand);
      if (selectedPlatform && selectedPlatform !== 'all') params.append('platform', selectedPlatform);
      
      const response = await fetch(`/api/celebrity-outfits/search?${params}`);
      return response.json();
    }
  });

  const { data: trending } = useQuery({
    queryKey: ['/api/celebrity-outfits/trending'],
    queryFn: async () => {
      const response = await fetch('/api/celebrity-outfits/trending');
      return response.json();
    }
  });

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-purple-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Celebrity Outfit Scanner
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover what celebrities, athletes, and influencers are wearing across social media platforms. 
            Get direct purchase links and style inspiration from the world's most followed personalities.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Celebrity Outfits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Input
                placeholder="Search by celebrity name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="col-span-1 md:col-span-1"
              />
              <Select value={selectedCelebrity} onValueChange={setSelectedCelebrity}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Celebrity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Celebrities</SelectItem>
                  <SelectItem value="rihanna">Rihanna</SelectItem>
                  <SelectItem value="kimkardashian">Kim Kardashian</SelectItem>
                  <SelectItem value="selenagomez">Selena Gomez</SelectItem>
                  <SelectItem value="zendaya">Zendaya</SelectItem>
                  <SelectItem value="beyonce">Beyoncé</SelectItem>
                  <SelectItem value="cristiano">Cristiano Ronaldo</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  <SelectItem value="hermes">Hermès</SelectItem>
                  <SelectItem value="chanel">Chanel</SelectItem>
                  <SelectItem value="gucci">Gucci</SelectItem>
                  <SelectItem value="louis-vuitton">Louis Vuitton</SelectItem>
                  <SelectItem value="bottega-veneta">Bottega Veneta</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                <SelectTrigger>
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="twitter">Twitter</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="outfits" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="outfits">Celebrity Outfits</TabsTrigger>
            <TabsTrigger value="trending">Trending Items</TabsTrigger>
          </TabsList>

          <TabsContent value="outfits" className="space-y-6">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-t-lg"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
                    <div className="relative group">
                      <img
                        src={outfit.imageUrl}
                        alt={`${outfit.celebrityName} outfit`}
                        className="w-full h-64 object-cover"
                      />
                      
                      {/* Outfit item overlays */}
                      {outfit.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className={`absolute border-2 border-white bg-white/20 backdrop-blur-sm rounded-lg cursor-pointer transition-all duration-200 ${
                            hoveredItem === itemIndex ? 'border-purple-500 bg-purple-500/30' : ''
                          }`}
                          style={item.coordinates ? {
                            left: `${(item.coordinates.x / 400) * 100}%`,
                            top: `${(item.coordinates.y / 600) * 100}%`,
                            width: `${(item.coordinates.width / 400) * 100}%`,
                            height: `${(item.coordinates.height / 600) * 100}%`,
                          } : undefined}
                          onMouseEnter={() => setHoveredItem(itemIndex)}
                          onMouseLeave={() => setHoveredItem(null)}
                        >
                          <div className="absolute -top-8 left-0 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {item.brand} - {item.description}
                          </div>
                        </div>
                      ))}
                      
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          {outfit.platform}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge variant="outline" className="bg-white/90 text-black">
                          ${outfit.totalValue.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`https://ui-avatars.com/api/?name=${outfit.celebrityName}&background=random`} />
                          <AvatarFallback>{outfit.celebrityName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-sm">{outfit.celebrityName}</h3>
                          <p className="text-xs text-gray-500">{formatDate(outfit.timestamp)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          {formatNumber(outfit.engagement.likes)}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          {formatNumber(outfit.engagement.comments)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Share className="h-4 w-4" />
                          {formatNumber(outfit.engagement.shares)}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {outfit.items.slice(0, 2).map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center justify-between text-sm">
                            <div>
                              <span className="font-medium">{item.brand}</span>
                              <p className="text-gray-600 dark:text-gray-400 text-xs truncate">
                                {item.description}
                              </p>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {Math.round(item.confidence * 100)}% match
                            </Badge>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 space-y-2">
                        <Button variant="outline" size="sm" className="w-full">
                          <Eye className="h-4 w-4 mr-2" />
                          View Full Outfit
                        </Button>
                        <div className="grid grid-cols-2 gap-2">
                          {outfit.items[0]?.purchaseLinks.slice(0, 2).map((link, linkIndex) => (
                            <Button key={linkIndex} size="sm" variant="secondary" className="text-xs">
                              <ShoppingBag className="h-3 w-3 mr-1" />
                              {link.retailer}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            {trending && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="md:col-span-2 lg:col-span-3">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Trending Celebrity Items
                    </CardTitle>
                    <CardDescription>
                      Most popular items worn by celebrities with 100K+ followers
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {trending.trending?.slice(0, 10).map((item: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-semibold">{item.item.brand}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{item.item.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline">{item.item.type}</Badge>
                              <span className="text-xs text-gray-500">
                                Worn by {item.wornBy.length} celebrities
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold">#{index + 1}</div>
                            <div className="text-sm text-gray-500">
                              {formatNumber(item.popularity)} engagement
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}