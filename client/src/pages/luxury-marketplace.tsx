import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, Search, ShoppingBag, ExternalLink, TrendingUp, Star, Globe, 
  Bell, Package, RefreshCw, Filter, Grid3X3, List, ChevronRight,
  Clock, Shield, Zap, Eye, Tag, Percent, ArrowUpRight, Activity,
  Sparkles, Diamond, Crown, Gem
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  images: string[];
  description: string;
  retailers: Array<{
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    availability: string;
    link: string;
  }>;
  lowestPrice: number;
  highestPrice: number;
  priceDropPercentage?: number;
  trending: boolean;
  rating: number;
  reviewCount: number;
}

export default function LuxuryMarketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("trending");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Fetch products
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/shop/products', { tab: activeTab, search: searchQuery }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (activeTab === 'sale') params.append('onSale', 'true');
      if (activeTab === 'trending') params.append('trending', 'true');
      
      const response = await fetch(`/api/shop/products?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Add to wishlist
  const addToWishlist = useMutation({
    mutationFn: async (productId: string) => {
      await apiRequest("POST", "/api/shop/wishlist", { productId });
    },
    onSuccess: (_, productId) => {
      setWishlist(prev => new Set(prev).add(productId));
      toast({
        title: "Added to Wishlist",
        description: "Item saved to your wishlist",
      });
    }
  });

  const categories = [
    { id: "women", name: "Women", count: 125420 },
    { id: "men", name: "Men", count: 98350 },
    { id: "bags", name: "Bags", count: 45200 },
    { id: "shoes", name: "Shoes", count: 67890 },
    { id: "jewelry", name: "Jewelry", count: 23450 },
    { id: "watches", name: "Watches", count: 12340 }
  ];

  const trendingBrands = [
    { name: "Bottega Veneta", change: "+15%" },
    { name: "Loewe", change: "+12%" },
    { name: "Saint Laurent", change: "+10%" },
    { name: "Prada", change: "+8%" },
    { name: "Celine", change: "+7%" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-x-hidden">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full filter blur-3xl animate-pulse delay-300" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full filter blur-3xl animate-spin-slow" />
        </div>
        
        <div className="relative container mx-auto px-4 py-24">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <Diamond className="w-8 h-8 text-yellow-400" />
              <span className="text-sm font-medium tracking-[0.3em] text-yellow-400 uppercase">Exclusive Access</span>
              <Diamond className="w-8 h-8 text-yellow-400" />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-thin mb-6 tracking-tight leading-tight">
              The Ultimate
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 font-normal">
                Luxury Fashion
              </span>
              Destination
            </h1>
            
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Discover <span className="text-yellow-400 font-medium">12,000+ designer brands</span> and 
              <span className="text-yellow-400 font-medium"> 500+ premium retailers</span> in one sophisticated marketplace
            </p>
            
            {/* Search Bar */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-50 blur-xl" />
              <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1">
                <Search className="absolute left-6 text-gray-300 w-5 h-5" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search designers, products, or trends..."
                  className="pl-14 pr-4 py-5 text-lg bg-transparent border-0 text-white placeholder:text-gray-400 focus:ring-0 w-full"
                />
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 py-5 mr-1">
                  <Sparkles className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="relative bg-white shadow-lg border-b border-gray-100"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50 via-pink-50 to-purple-50 opacity-30" />
        <div className="relative container mx-auto px-4 py-8">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-12">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">2.5M+</p>
                <p className="text-sm text-gray-600 font-medium mt-1">Luxury Products</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">12K+</p>
                <p className="text-sm text-gray-600 font-medium mt-1">Designer Brands</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">500+</p>
                <p className="text-sm text-gray-600 font-medium mt-1">Premium Retailers</p>
              </motion.div>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 border-purple-200">
                <Activity className="w-4 h-4 mr-2" />
                Live Price Tracking
              </Badge>
              <Badge className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-900 border-purple-200">
                <Globe className="w-4 h-4 mr-2" />
                190 Countries
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="lg:col-span-1"
          >
            {/* Categories */}
            <Card className="mb-6 border-0 shadow-xl bg-gradient-to-br from-white to-gray-50 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full filter blur-3xl opacity-30" />
              <CardContent className="p-6 relative">
                <h3 className="font-bold text-lg mb-6 flex items-center">
                  <Gem className="w-5 h-5 mr-2 text-purple-600" />
                  Shop by Category
                </h3>
                <div className="space-y-1">
                  {categories.map((cat, idx) => (
                    <motion.button
                      key={cat.id}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.9 + idx * 0.05 }}
                      whileHover={{ x: 5 }}
                      className="w-full text-left p-3 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-lg flex items-center justify-between group transition-all duration-300"
                    >
                      <span className="text-sm font-medium group-hover:text-purple-700">{cat.name}</span>
                      <span className="text-xs text-gray-500 group-hover:text-purple-600 font-medium">
                        {cat.count.toLocaleString()}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trending Brands */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50 overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full filter blur-3xl opacity-30" />
              <CardContent className="p-6 relative">
                <h3 className="font-bold text-lg mb-6 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
                  Trending Now
                </h3>
                <div className="space-y-3">
                  {trendingBrands.map((brand, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.2 + idx * 0.05 }}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gradient-to-r hover:from-orange-50 hover:to-yellow-50 transition-all duration-300"
                    >
                      <span className="text-sm font-medium">{brand.name}</span>
                      <Badge className="text-xs bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                        {brand.change}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content Area */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="lg:col-span-3"
          >
            {/* Tabs and Controls */}
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
                <TabsList className="bg-gradient-to-r from-gray-50 to-gray-100 p-1 rounded-full shadow-lg">
                  <TabsTrigger 
                    value="trending" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white rounded-full px-6 py-2.5 transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Trending Now
                  </TabsTrigger>
                  <TabsTrigger 
                    value="new"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white rounded-full px-6 py-2.5 transition-all duration-300"
                  >
                    <Star className="w-4 h-4 mr-2" />
                    New Arrivals
                  </TabsTrigger>
                  <TabsTrigger 
                    value="sale"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white rounded-full px-6 py-2.5 transition-all duration-300"
                  >
                    <Percent className="w-4 h-4 mr-2" />
                    On Sale
                  </TabsTrigger>
                  <TabsTrigger 
                    value="exclusive"
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white rounded-full px-6 py-2.5 transition-all duration-300"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Exclusive
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              
              <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-full px-4 py-2 transition-all duration-300",
                    viewMode === "grid" && "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded-full px-4 py-2 transition-all duration-300",
                    viewMode === "list" && "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  )}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Featured Section */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white rounded-2xl p-10 mb-10 overflow-hidden"
            >
              <div className="absolute inset-0">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse delay-700" />
              </div>
              <div className="relative flex items-center justify-between flex-wrap gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-6 h-6 text-yellow-300" />
                    <Badge className="bg-yellow-300/20 text-yellow-300 border-yellow-300/30">
                      Limited Time
                    </Badge>
                  </div>
                  <h2 className="text-3xl font-bold mb-2">Flash Sale: Up to 70% Off</h2>
                  <p className="text-purple-100 text-lg">Exclusive deals on luxury brands • Ends in 24 hours</p>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-xl">
                    Shop Now
                    <ArrowUpRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="relative">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
                  <div className="absolute inset-0 animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500 opacity-75" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-purple-600 animate-pulse" />
                  </div>
                </div>
              </div>
            ) : (
              <div className={cn(
                viewMode === "grid" 
                  ? "grid grid-cols-2 md:grid-cols-3 gap-6" 
                  : "space-y-4"
              )}>
                {products.map(product => {
                  const isWishlisted = wishlist.has(product.id);
                  const lowestRetailer = product.retailers?.[0];
                  const hasRetailers = product.retailers && product.retailers.length > 0;
                  
                  return viewMode === "grid" ? (
                    // Grid View
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: Math.min(0.1 * products.indexOf(product), 0.5) }}
                      whileHover={{ y: -8, transition: { duration: 0.3 } }}
                      className="relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                        <img 
                          src={product.images[0] || `https://via.placeholder.com/400x600`} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        
                        {/* Gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {product.trending && (
                            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg px-3 py-1">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {product.priceDropPercentage && (
                            <Badge className="bg-gradient-to-r from-red-500 to-rose-600 text-white border-0 shadow-lg">
                              <Percent className="w-3 h-3 mr-1" />
                              {product.priceDropPercentage}% OFF
                            </Badge>
                          )}
                        </div>
                        
                        {/* Action buttons */}
                        <div className="absolute top-3 right-3 flex flex-col gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              addToWishlist.mutate(product.id);
                            }}
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
                          >
                            <Heart className={cn(
                              "w-5 h-5 transition-colors",
                              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
                            )} />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Eye className="w-5 h-5 text-gray-700" />
                          </motion.button>
                        </div>
                        
                        {/* Quick Shop */}
                        {hasRetailers && (
                          <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileHover={{ opacity: 1, y: 0 }}
                            className="absolute bottom-4 left-4 right-4"
                          >
                            <Button 
                              className="w-full bg-white/95 backdrop-blur-sm text-black hover:bg-white shadow-xl rounded-full py-3"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (lowestRetailer?.link) {
                                  window.open(lowestRetailer.link, '_blank');
                                }
                              }}
                            >
                              Quick Shop
                              <ShoppingBag className="w-4 h-4 ml-2" />
                            </Button>
                          </motion.div>
                        )}
                      </div>
                      
                      <div className="p-5">
                        <p className="font-bold text-base mb-1 text-gray-900">{product.brand}</p>
                        <p className="text-sm text-gray-600 line-clamp-1 mb-3">{product.name}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                              ${product.lowestPrice || '1,299'}
                            </p>
                            {lowestRetailer?.originalPrice && (
                              <p className="text-sm text-gray-500 line-through">
                                ${lowestRetailer.originalPrice}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-1 rounded-full">
                            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                            <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                          </div>
                        </div>
                        {product.retailers && product.retailers.length > 1 && (
                          <p className="text-xs text-gray-500 mt-2 flex items-center">
                            <Activity className="w-3 h-3 mr-1 text-green-500" />
                            Available at {product.retailers.length} retailers
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    // List View
                    <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <CardContent className="p-0">
                        <div className="flex">
                          <div className="w-48 h-48 bg-gray-50 flex-shrink-0">
                            <img 
                              src={product.images[0] || `https://via.placeholder.com/200x200`} 
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="font-semibold text-lg mb-1">{product.brand}</h3>
                                <p className="text-gray-600">{product.name}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => addToWishlist.mutate(product.id)}
                              >
                                <Heart className={cn(
                                  "w-4 h-4",
                                  isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                                )} />
                              </Button>
                            </div>
                            
                            <div className="flex items-center gap-4 mb-4">
                              <div>
                                <p className="text-2xl font-semibold">${product.lowestPrice || 'Price on request'}</p>
                                {lowestRetailer?.originalPrice && (
                                  <p className="text-sm text-gray-500 line-through">
                                    ${lowestRetailer.originalPrice}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm">{product.rating} ({product.reviewCount})</span>
                              </div>
                              {product.trending && (
                                <Badge>Trending</Badge>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <Button 
                                onClick={() => setSelectedProduct(product)}
                                variant="outline"
                              >
                                View Details
                              </Button>
                              {hasRetailers && (
                                <Button
                                  onClick={() => {
                                    if (lowestRetailer?.link) {
                                      window.open(lowestRetailer.link, '_blank');
                                    }
                                  }}
                                >
                                  Shop Now
                                  <ExternalLink className="w-4 h-4 ml-2" />
                                </Button>
                              )}
                              <span className="text-sm text-gray-500 ml-auto">
                                Available at {product.retailers?.length || 0} stores
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-gray-50 border-0 shadow-2xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-10 p-2"
              >
                {/* Product Images */}
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    <img 
                      src={selectedProduct.images[0]} 
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {selectedProduct.trending && (
                        <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-lg">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Thumbnail Gallery */}
                  {selectedProduct.images.length > 1 && (
                    <div className="flex gap-2 mt-4">
                      {selectedProduct.images.slice(0, 4).map((img, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 cursor-pointer"
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Product Details */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                      {selectedProduct.brand}
                    </h2>
                    <p className="text-xl text-gray-700">{selectedProduct.name}</p>
                    
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-1 rounded-full">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-sm font-medium">{selectedProduct.rating}</span>
                      </div>
                      <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200">
                        <Activity className="w-3 h-3 mr-1" />
                        {selectedProduct.retailers?.length || 0} Retailers
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Price Comparison */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <Tag className="w-5 h-5 mr-2 text-purple-600" />
                      Compare Prices
                    </h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {selectedProduct.retailers?.map((retailer, idx) => (
                        <motion.div
                          key={retailer.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-800">{retailer.name}</p>
                                  <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    ${retailer.price}
                                  </p>
                                  {retailer.originalPrice && (
                                    <p className="text-sm text-gray-500 line-through">
                                      ${retailer.originalPrice}
                                    </p>
                                  )}
                                </div>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                  <Button
                                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full px-6"
                                    onClick={() => window.open(retailer.link, '_blank')}
                                  >
                                    Shop Now
                                    <ExternalLink className="w-4 h-4 ml-2" />
                                  </Button>
                                </motion.div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                      <Button 
                        className="w-full py-6 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full shadow-xl"
                        onClick={() => {
                          if (selectedProduct.retailers?.[0]?.link) {
                            window.open(selectedProduct.retailers[0].link, '_blank');
                          }
                        }}
                      >
                        <ShoppingBag className="w-5 h-5 mr-2" />
                        Buy Now
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button 
                        variant="outline"
                        className="px-6 py-6 rounded-full border-2 border-purple-200 hover:bg-purple-50"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToWishlist.mutate(selectedProduct.id);
                          setSelectedProduct(null);
                        }}
                      >
                        <Heart className="w-5 h-5" />
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </div>
  );
}