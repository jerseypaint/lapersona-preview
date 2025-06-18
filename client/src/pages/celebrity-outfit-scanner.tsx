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
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-gray-500/10 to-white/5"></div>
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gray-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-bounce"></div>
      </div>
      
      {/* Elegant Grid Overlay */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={scanningEffect ? { opacity: [0.1, 0.3, 0.1] } : {}}
        transition={{ duration: 2 }}
      >
        <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
          {Array(400).fill(0).map((_, i) => (
            <div key={i} className="border-white/10 border-[0.5px]"></div>
          ))}
        </div>
      </motion.div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Premium Header */}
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
              <Scan className="w-12 h-12 text-white" />
            </motion.div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent font-mono tracking-wider">
              CELEBRITY SCANNER
            </h1>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="ml-4"
            >
              <Sparkles className="w-12 h-12 text-gray-300" />
            </motion.div>
          </div>
          <motion.p 
            className="text-gray-300 text-xl font-light tracking-wide font-sans"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            ADVANCED AI-POWERED FASHION INTELLIGENCE SYSTEM
          </motion.p>
          <div className="flex items-center justify-center mt-4 space-x-4">
            <Badge className="bg-gradient-to-r from-white/10 to-gray-300/20 text-white border-white/30 px-6 py-3 text-sm font-semibold tracking-wide backdrop-blur-lg">
              <Cpu className="w-4 h-4 mr-2" />
              NEURAL NETWORK
            </Badge>
            <Badge className="bg-gradient-to-r from-gray-600/20 to-white/10 text-gray-200 border-gray-400/30 px-6 py-3 text-sm font-semibold tracking-wide backdrop-blur-lg">
              <Zap className="w-4 h-4 mr-2" />
              QUANTUM PROCESSING
            </Badge>
          </div>
        </motion.div>

        {/* Elite Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Card className="mb-8 bg-gradient-to-r from-black/60 via-gray-900/80 to-black/60 border-white/20 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-white font-mono tracking-wider">
                <motion.div
                  animate={{ rotate: [0, 10, 0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Wand2 className="h-6 w-6 text-gray-300" />
                </motion.div>
                QUANTUM SEARCH MATRIX
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Stars className="h-5 w-5 text-white" />
                </motion.div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/10 to-gray-400/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <Input
                    placeholder="Neural search protocol..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="relative bg-black/40 border-white/30 text-white placeholder:text-gray-400 focus:border-white focus:ring-white/30 font-mono"
                  />
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-500/20 to-white/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                  <Select value={selectedCelebrity} onValueChange={setSelectedCelebrity}>
                    <SelectTrigger className="relative bg-black/40 border-white/30 text-gray-200 focus:border-white font-mono">
                      <SelectValue placeholder="Target Celebrity" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/95 border-white/20 backdrop-blur-lg">
                      <SelectItem value="all" className="text-white focus:bg-white/10 font-mono">All Celebrities</SelectItem>
                      <SelectItem value="rihanna" className="text-white focus:bg-white/10 font-mono">Rihanna</SelectItem>
                      <SelectItem value="kimkardashian" className="text-white focus:bg-white/10 font-mono">Kim Kardashian</SelectItem>
                      <SelectItem value="selenagomez" className="text-white focus:bg-white/10 font-mono">Selena Gomez</SelectItem>
                      <SelectItem value="zendaya" className="text-white focus:bg-white/10 font-mono">Zendaya</SelectItem>
                      <SelectItem value="beyonce" className="text-white focus:bg-white/10 font-mono">Beyoncé</SelectItem>
                      <SelectItem value="cristiano" className="text-white focus:bg-white/10 font-mono">Cristiano Ronaldo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-gray-500/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger className="relative bg-black/40 border-white/30 text-gray-200 focus:border-white font-mono">
                      <SelectValue placeholder="Designer Matrix" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/95 border-white/20 backdrop-blur-lg">
                      <SelectItem value="all" className="text-white focus:bg-white/10 font-mono">All Brands</SelectItem>
                      <SelectItem value="hermes" className="text-white focus:bg-white/10 font-mono">Hermès</SelectItem>
                      <SelectItem value="chanel" className="text-white focus:bg-white/10 font-mono">Chanel</SelectItem>
                      <SelectItem value="gucci" className="text-white focus:bg-white/10 font-mono">Gucci</SelectItem>
                      <SelectItem value="louis-vuitton" className="text-white focus:bg-white/10 font-mono">Louis Vuitton</SelectItem>
                      <SelectItem value="bottega-veneta" className="text-white focus:bg-white/10 font-mono">Bottega Veneta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-400/20 to-white/20 rounded-lg blur-sm"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                  />
                  <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                    <SelectTrigger className="relative bg-black/40 border-white/30 text-gray-200 focus:border-white font-mono">
                      <SelectValue placeholder="Social Network" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/95 border-white/20 backdrop-blur-lg">
                      <SelectItem value="all" className="text-white focus:bg-white/10 font-mono">All Platforms</SelectItem>
                      <SelectItem value="instagram" className="text-white focus:bg-white/10 font-mono">Instagram</SelectItem>
                      <SelectItem value="tiktok" className="text-white focus:bg-white/10 font-mono">TikTok</SelectItem>
                      <SelectItem value="twitter" className="text-white focus:bg-white/10 font-mono">Twitter</SelectItem>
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
            <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-black/70 via-gray-900/80 to-black/70 border-white/20 backdrop-blur-lg">
              <TabsTrigger value="outfits" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-white/10 data-[state=active]:to-gray-300/20 data-[state=active]:text-white font-mono tracking-wide">
                <Eye className="w-4 h-4 mr-2" />
                NEURAL SCAN RESULTS
              </TabsTrigger>
              <TabsTrigger value="trending" className="text-gray-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-500/20 data-[state=active]:to-white/10 data-[state=active]:text-white font-mono tracking-wide">
                <TrendingUp className="w-4 h-4 mr-2" />
                VIRAL MATRIX
              </TabsTrigger>
            </TabsList>

            <TabsContent value="outfits" className="space-y-6">
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="bg-gradient-to-br from-black/40 to-gray-900/60 border-white/20 backdrop-blur-lg">
                        <div className="h-64 bg-gradient-to-br from-white/10 to-gray-500/20 rounded-t-lg animate-pulse"></div>
                        <CardContent className="p-6">
                          <div className="h-4 bg-gradient-to-r from-white/20 to-gray-400/30 rounded mb-3 animate-pulse"></div>
                          <div className="h-3 bg-gradient-to-r from-gray-400/20 to-white/20 rounded animate-pulse"></div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {outfits?.map((outfit: IdentifiedOutfit, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onHoverStart={() => setHoveredItem(index)}
                      onHoverEnd={() => setHoveredItem(null)}
                      className="group"
                    >
                      <Card className="bg-gradient-to-br from-black/60 via-gray-900/70 to-black/60 border-white/20 backdrop-blur-lg hover:border-white/40 transition-all duration-300 overflow-hidden">
                        <div className="relative overflow-hidden">
                          <motion.img
                            src={`https://picsum.photos/400/300?random=${index}`}
                            alt={`${outfit.celebrityName} outfit`}
                            className="w-full h-64 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute top-4 left-4 flex gap-2">
                            <Badge className="bg-gradient-to-r from-white/80 to-gray-200/80 text-black font-bold tracking-wide backdrop-blur-lg">
                              {outfit.platform.toUpperCase()}
                            </Badge>
                            <Badge className="bg-gradient-to-r from-black/80 to-gray-800/80 text-white border-white/30 font-mono tracking-wide backdrop-blur-lg">
                              ${outfit.totalValue.toLocaleString()}
                            </Badge>
                          </div>
                        </div>
                        
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar className="h-12 w-12 border-2 border-white/30">
                              <AvatarImage src={`https://picsum.photos/100/100?random=${outfit.celebrityId}`} />
                              <AvatarFallback className="bg-gradient-to-br from-white/20 to-gray-400/30 text-white font-bold">
                                {outfit.celebrityName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-bold text-white font-sans tracking-wide">{outfit.celebrityName}</h3>
                              <p className="text-sm text-gray-300 font-mono">{formatDate(outfit.timestamp)}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 mb-4 text-sm text-gray-300">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.likes)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.comments)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Share className="h-4 w-4" />
                              <span className="font-mono">{formatNumber(outfit.engagement.shares)}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <Button className="w-full bg-gradient-to-r from-white to-gray-300 hover:from-gray-200 hover:to-white text-black font-bold tracking-wide transition-all duration-300">
                              <Eye className="h-4 w-4 mr-2" />
                              ANALYZE OUTFIT
                            </Button>
                            <div className="grid grid-cols-2 gap-2">
                              {outfit.items[0]?.purchaseLinks.slice(0, 2).map((link, linkIndex) => (
                                <Button key={linkIndex} size="sm" variant="outline" className="bg-black/40 border-white/30 text-white hover:bg-white/10 font-mono text-xs tracking-wide">
                                  <ShoppingBag className="h-3 w-3 mr-1" />
                                  {link.retailer}
                                </Button>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="trending" className="space-y-6">
              {trending && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <Card className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-black/60 via-gray-900/70 to-black/60 border-white/20 backdrop-blur-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white font-mono tracking-wider">
                        <TrendingUp className="h-5 w-5" />
                        VIRAL CELEBRITY ITEMS
                      </CardTitle>
                      <CardDescription className="text-gray-300 font-sans">
                        Most popular items worn by celebrities with 100K+ followers
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {trending.trending?.slice(0, 10).map((item: any, index: number) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center justify-between p-4 bg-gradient-to-r from-white/5 to-gray-400/10 rounded-lg border border-white/10 backdrop-blur-lg"
                          >
                            <div className="flex-1">
                              <h4 className="font-semibold text-white font-sans">{item.item.brand}</h4>
                              <p className="text-sm text-gray-300 font-mono">{item.item.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="outline" className="bg-white/10 border-white/30 text-white font-mono text-xs">
                                  {item.item.type}
                                </Badge>
                                <span className="text-xs text-gray-400 font-mono">
                                  Worn by {item.wornBy.length} celebrities
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-white font-mono">#{index + 1}</div>
                              <div className="text-sm text-gray-400 font-mono">
                                {formatNumber(item.popularity)} engagement
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}