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
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-white text-black overflow-hidden border-b border-black/5"
      >
        {/* Minimal geometric accent */}
        <div className="absolute top-20 right-20 w-1 h-32 bg-black transform rotate-12 opacity-10" />
        <div className="absolute bottom-20 left-20 w-24 h-1 bg-black opacity-10" />
        
        <div className="relative container mx-auto px-4 py-20">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-6xl md:text-8xl font-extralight mb-8 tracking-widest leading-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              CURATED
            </motion.div>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="h-px bg-black mx-auto mb-8"
            />
            
            <p className="text-lg text-black/70 mb-12 max-w-xl mx-auto font-light leading-relaxed">
              Premium fashion from independent retailers worldwide
            </p>
            
            {/* Search Bar */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="relative max-w-lg mx-auto"
            >
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black/40 group-focus-within:text-black transition-colors" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-14 pr-6 py-4 bg-white border border-black/10 text-black placeholder:text-black/40 focus:outline-none focus:border-black transition-all duration-300 font-light text-lg"
                  style={{ borderRadius: '0' }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="bg-white border-b border-black/5"
      >
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-light text-black tracking-wide">2.5M+</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Products</p>
            </motion.div>
            <div className="w-px h-8 bg-black/10" />
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-light text-black tracking-wide">12K+</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Brands</p>
            </motion.div>
            <div className="w-px h-8 bg-black/10" />
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-light text-black tracking-wide">500+</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Retailers</p>
            </motion.div>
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
            <div className="mb-8">
              <h3 className="text-sm font-medium text-black mb-6 uppercase tracking-widest">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat, idx) => (
                  <motion.button
                    key={cat.id}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.3 + idx * 0.05 }}
                    whileHover={{ x: 8 }}
                    className="w-full text-left py-3 border-b border-black/5 hover:border-black/20 flex items-center justify-between group transition-all duration-300"
                  >
                    <span className="text-sm font-light group-hover:font-normal text-black transition-all">
                      {cat.name}
                    </span>
                    <span className="text-xs text-black/40 font-light tabular-nums">
                      {cat.count.toLocaleString()}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Trending Brands */}
            <div>
              <h3 className="text-sm font-medium text-black mb-6 uppercase tracking-widest">Trending</h3>
              <div className="space-y-4">
                {trendingBrands.map((brand, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1.8 + idx * 0.05 }}
                    className="flex items-center justify-between py-2 border-b border-black/5 hover:border-black/20 transition-all duration-300"
                  >
                    <span className="text-sm font-light text-black">{brand.name}</span>
                    <span className="text-xs text-black font-medium tabular-nums">
                      {brand.change}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="lg:col-span-3"
          >
            {/* Tabs and Controls */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex items-center justify-between mb-12"
            >
              <div className="flex items-center gap-1">
                {[
                  { id: "trending", label: "Trending" },
                  { id: "new", label: "New" },
                  { id: "sale", label: "Sale" },
                ].map(tab => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ y: -1 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-6 py-2 text-sm font-light transition-all duration-300 border-b-2",
                      activeTab === tab.id
                        ? "border-black text-black"
                        : "border-transparent text-black/40 hover:text-black/70"
                    )}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "grid" ? "text-black" : "text-black/30 hover:text-black/60"
                  )}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2 transition-colors",
                    viewMode === "list" ? "text-black" : "text-black/30 hover:text-black/60"
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Featured Section */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mb-16"
            >
              <div className="border border-black/10 p-12 bg-white">
                <div className="text-center">
                  <h2 className="text-2xl font-light text-black mb-4 tracking-wide">Featured Collection</h2>
                  <div className="w-16 h-px bg-black mx-auto mb-6" />
                  <p className="text-sm text-black/60 font-light max-w-md mx-auto leading-relaxed">
                    Hand-selected pieces from independent designers and emerging brands
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-2 border-black/20 border-t-black animate-spin" />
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
                    // Grid View - Minimalistic Design
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: Math.min(0.05 * products.indexOf(product), 0.3) }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="bg-white border border-black/5 hover:border-black/20 transition-all duration-300 cursor-pointer group"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                        <img 
                          src={product.images[0] || `https://via.placeholder.com/400x600?text=${product.name}`} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        
                        {/* Minimal badges */}
                        <div className="absolute top-4 left-4">
                          {product.trending && (
                            <div className="px-2 py-1 bg-black text-white text-xs font-medium">
                              NEW
                            </div>
                          )}
                        </div>
                        
                        {/* Heart button */}
                        <div className="absolute top-4 right-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToWishlist.mutate(product.id);
                            }}
                            className="p-2 bg-white/90 hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Heart className={cn(
                              "w-4 h-4",
                              isWishlisted ? "fill-black text-black" : "text-black/60"
                            )} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="mb-3">
                          <p className="text-xs text-black/60 uppercase tracking-widest font-medium">
                            {product.brand}
                          </p>
                          <p className="text-sm text-black font-light leading-tight">
                            {product.name}
                          </p>
                        </div>
                        
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-lg font-light text-black tabular-nums">
                              ${product.lowestPrice || '1,299'}
                            </p>
                            {product.retailers && product.retailers.length > 1 && (
                              <p className="text-xs text-black/40 font-light">
                                {product.retailers.length} retailers
                              </p>
                            )}
                          </div>
                          
                          <div className="text-xs text-black/60 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-black/20 text-black/40" />
                            <span className="tabular-nums">{product.rating}</span>
                          </div>
                        </div>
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
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-black/10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-16 p-8"
              >
                {/* Product Images */}
                <div>
                  <div className="aspect-[4/5] bg-gray-50 mb-4">
                    <img 
                      src={selectedProduct.images[0]} 
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Thumbnail Gallery */}
                  {selectedProduct.images.length > 1 && (
                    <div className="flex gap-2">
                      {selectedProduct.images.slice(0, 4).map((img, idx) => (
                        <div
                          key={idx}
                          className="w-16 h-16 bg-gray-50 border border-black/5 cursor-pointer"
                        >
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Product Details */}
                <div className="space-y-8">
                  <div>
                    <p className="text-xs text-black/40 uppercase tracking-widest font-medium mb-2">
                      {selectedProduct.brand}
                    </p>
                    <h2 className="text-2xl font-light text-black mb-6 leading-tight">
                      {selectedProduct.name}
                    </h2>
                    
                    <div className="flex items-center gap-6 text-sm text-black/60">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-black/20 text-black/40" />
                        <span className="tabular-nums">{selectedProduct.rating}</span>
                      </div>
                      <div className="w-px h-4 bg-black/10" />
                      <span>{selectedProduct.retailers?.length || 0} retailers</span>
                    </div>
                  </div>
                  
                  {/* Price Comparison */}
                  <div>
                    <h3 className="text-sm font-medium text-black mb-6 uppercase tracking-widest">
                      Available At
                    </h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {selectedProduct.retailers?.map((retailer, idx) => (
                        <motion.div
                          key={retailer.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border border-black/5 p-4 hover:border-black/20 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-light text-black">{retailer.name}</p>
                              <p className="text-lg font-light text-black tabular-nums">
                                ${retailer.price}
                              </p>
                              {retailer.originalPrice && (
                                <p className="text-xs text-black/40 line-through tabular-nums">
                                  ${retailer.originalPrice}
                                </p>
                              )}
                            </div>
                            <button
                              className="px-4 py-2 bg-black text-white text-xs font-medium hover:bg-black/80 transition-colors"
                              onClick={() => window.open(retailer.link, '_blank')}
                            >
                              VISIT
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      className="flex-1 py-4 bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors"
                      onClick={() => {
                        if (selectedProduct.retailers?.[0]?.link) {
                          window.open(selectedProduct.retailers[0].link, '_blank');
                        }
                      }}
                    >
                      SHOP NOW
                    </button>
                    <button
                      className="px-4 py-4 border border-black/20 hover:border-black transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToWishlist.mutate(selectedProduct.id);
                        setSelectedProduct(null);
                      }}
                    >
                      <Heart className="w-4 h-4 text-black" />
                    </button>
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