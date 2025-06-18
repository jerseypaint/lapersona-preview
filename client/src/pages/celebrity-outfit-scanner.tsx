import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, MessageCircle, Share, Search, ShoppingBag, Eye, TrendingUp, Sparkles, Zap, Scan, Cpu, Stars, Wand2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [scanningEffect, setScanningEffect] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanningEffect(true);
      setTimeout(() => setScanningEffect(false), 2000);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Futuristic Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-2xl animate-bounce"></div>
      </div>
      
      {/* Scanning Grid Overlay */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={scanningEffect ? { opacity: [0.1, 0.3, 0.1] } : {}}
        transition={{ duration: 2 }}
      >
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {Array(400).fill(0).map((_, i) => (
            <div key={i} className="border-cyan-400/20 border-[0.5px]"></div>
          ))}
        </div>
      </motion.div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Futuristic Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="mr-4"
            >
              <Scan className="w-12 h-12 text-cyan-400" />
            </motion.div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              CELEBRITY SCANNER
            </h1>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="ml-4"
            >
              <Sparkles className="w-12 h-12 text-pink-400" />
            </motion.div>
          </div>
          <motion.p 
            className="text-cyan-300 text-xl font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            AI-POWERED REAL-TIME CELEBRITY FASHION INTELLIGENCE SYSTEM
          </motion.p>
          <div className="flex items-center justify-center mt-4 space-x-4">
            <Badge className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-cyan-400/30 px-4 py-2">
              <Cpu className="w-4 h-4 mr-2" />
              NEURAL NETWORK
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-400/30 px-4 py-2">
              <Zap className="w-4 h-4 mr-2" />
              QUANTUM PROCESSING
            </Badge>
          </div>
        </motion.div>

        {/* Futuristic Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Card className="mb-8 bg-gradient-to-r from-gray-900/80 via-purple-900/50 to-gray-900/80 border-cyan-400/30 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-cyan-300">
                <motion.div
                  animate={{ rotate: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Wand2 className="h-6 w-6 text-purple-400" />
                </motion.div>
                QUANTUM SEARCH MATRIX
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Stars className="h-5 w-5 text-cyan-400" />
                </motion.div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <Input
                    placeholder="Neural search protocol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="relative bg-black/60 border-cyan-400/50 text-cyan-300 placeholder:text-cyan-400/60 focus:border-purple-400 focus:ring-purple-400/50"
                  />
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                  <Select value={selectedCelebrity} onValueChange={setSelectedCelebrity}>
                    <SelectTrigger className="relative bg-black/60 border-purple-400/50 text-purple-300 focus:border-cyan-400">
                      <SelectValue placeholder="Target Celebrity" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900/95 border-purple-400/30 backdrop-blur-lg">
                      <SelectItem value="all" className="text-cyan-300 focus:bg-purple-500/20">All Celebrities</SelectItem>
                      <SelectItem value="rihanna" className="text-cyan-300 focus:bg-purple-500/20">Rihanna</SelectItem>
                      <SelectItem value="kimkardashian" className="text-cyan-300 focus:bg-purple-500/20">Kim Kardashian</SelectItem>
                      <SelectItem value="selenagomez" className="text-cyan-300 focus:bg-purple-500/20">Selena Gomez</SelectItem>
                      <SelectItem value="zendaya" className="text-cyan-300 focus:bg-purple-500/20">Zendaya</SelectItem>
                      <SelectItem value="beyonce" className="text-cyan-300 focus:bg-purple-500/20">Beyoncé</SelectItem>
                      <SelectItem value="cristiano" className="text-cyan-300 focus:bg-purple-500/20">Cristiano Ronaldo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger className="relative bg-black/60 border-pink-400/50 text-pink-300 focus:border-cyan-400">
                      <SelectValue placeholder="Designer Matrix" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900/95 border-pink-400/30 backdrop-blur-lg">
                      <SelectItem value="all" className="text-cyan-300 focus:bg-pink-500/20">All Brands</SelectItem>
                      <SelectItem value="hermes" className="text-cyan-300 focus:bg-pink-500/20">Hermès</SelectItem>
                      <SelectItem value="chanel" className="text-cyan-300 focus:bg-pink-500/20">Chanel</SelectItem>
                      <SelectItem value="gucci" className="text-cyan-300 focus:bg-pink-500/20">Gucci</SelectItem>
                      <SelectItem value="louis-vuitton" className="text-cyan-300 focus:bg-pink-500/20">Louis Vuitton</SelectItem>
                      <SelectItem value="bottega-veneta" className="text-cyan-300 focus:bg-pink-500/20">Bottega Veneta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                  />
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger className="relative bg-black/60 border-cyan-400/50 text-cyan-300 focus:border-purple-400">
                      <SelectValue placeholder="Social Network" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900/95 border-cyan-400/30 backdrop-blur-lg">
                      <SelectItem value="all" className="text-cyan-300 focus:bg-cyan-500/20">All Platforms</SelectItem>
                      <SelectItem value="instagram" className="text-cyan-300 focus:bg-cyan-500/20">Instagram</SelectItem>
                      <SelectItem value="tiktok" className="text-cyan-300 focus:bg-cyan-500/20">TikTok</SelectItem>
                      <SelectItem value="twitter" className="text-cyan-300 focus:bg-cyan-500/20">Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Tabs defaultValue="outfits" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-gray-900/90 via-purple-900/60 to-gray-900/90 border-purple-400/30 backdrop-blur-lg">
              <TabsTrigger value="outfits" className="text-cyan-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-cyan-100">
                <Eye className="w-4 h-4 mr-2" />
                NEURAL SCAN RESULTS
              </TabsTrigger>
              <TabsTrigger value="trending" className="text-purple-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/20 data-[state=active]:to-pink-500/20 data-[state=active]:text-purple-100">
                <TrendingUp className="w-4 h-4 mr-2" />
                VIRAL MATRIX
              </TabsTrigger>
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