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
  Sparkles, Diamond, Crown, Gem, Camera, Palette, Wand2, Users,
  PlayCircle, Bookmark, Share2, Shuffle, FlaskConical, Lightbulb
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
  const [sortBy, setSortBy] = useState("popularity");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [visualSearchModal, setVisualSearchModal] = useState(false);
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

  const luxuryBrands = [
    "Hermès", "Chanel", "Louis Vuitton", "Gucci", "Prada", "Dior", "Cartier", 
    "Tiffany & Co.", "Burberry", "Saint Laurent", "Bottega Veneta", "Versace",
    "Balenciaga", "Celine", "Loewe", "Valentino", "Tom Ford", "Givenchy"
  ];

  const sortOptions = [
    { value: "popularity", label: "Most Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "newest", label: "Newest First" },
    { value: "rating", label: "Highest Rated" },
    { value: "discount", label: "Best Deals" }
  ];

  const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];
  const colorOptions = ["Black", "White", "Brown", "Navy", "Beige", "Gray", "Red"];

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
              LAPERSONA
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
            
            {/* Enhanced Search Bar */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-5 h-5 text-black/40 group-focus-within:text-black transition-colors" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by brand, item, or style..."
                  className="w-full pl-14 pr-32 py-5 bg-white border border-black/10 text-black placeholder:text-black/40 focus:outline-none focus:border-black transition-all duration-300 font-light text-lg"
                  style={{ borderRadius: '0' }}
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  FILTERS
                </button>
              </div>
              
              {/* Quick Filter Tags */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="flex items-center justify-center gap-3 mt-6 flex-wrap"
              >
                {["New Arrivals", "Sale Items", "Designer", "Trending", "Under $500"].map((tag, idx) => (
                  <motion.button
                    key={tag}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + idx * 0.1, duration: 0.3 }}
                    className="px-4 py-2 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all duration-300 text-sm font-light"
                  >
                    {tag}
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Advanced Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-50 border-b border-black/5 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sort By */}
                <div>
                  <label className="text-xs font-medium text-black mb-3 block uppercase tracking-widest">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="border-black/20 focus:border-black bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Category */}
                <div>
                  <label className="text-xs font-medium text-black mb-3 block uppercase tracking-widest">Category</label>
                  <Select value={selectedCategory || ""} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="border-black/20 focus:border-black bg-white">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Categories</SelectItem>
                      {categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name} ({cat.count.toLocaleString()})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Brand */}
                <div>
                  <label className="text-xs font-medium text-black mb-3 block uppercase tracking-widest">Brand</label>
                  <Select>
                    <SelectTrigger className="border-black/20 focus:border-black bg-white">
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      {luxuryBrands.map(brand => (
                        <SelectItem key={brand} value={brand.toLowerCase()}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-xs font-medium text-black mb-3 block uppercase tracking-widest">Price Range</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Input 
                        placeholder="Min" 
                        className="border-black/20 focus:border-black text-sm bg-white" 
                        value={priceRange[0] || ""}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      />
                      <span className="text-black/40">—</span>
                      <Input 
                        placeholder="Max" 
                        className="border-black/20 focus:border-black text-sm bg-white"
                        value={priceRange[1] || ""}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Filter Actions */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/10">
                <p className="text-sm text-black/60">
                  {products.length} products found
                </p>
                <div className="flex items-center gap-3">
                  <button 
                    className="text-sm text-black/60 hover:text-black transition-colors"
                    onClick={() => {
                      setSortBy("popularity");
                      setSelectedCategory(null);
                      setSelectedBrands([]);
                      setPriceRange([0, 5000]);
                    }}
                  >
                    Clear All
                  </button>
                  <button 
                    className="px-6 py-2 bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors"
                    onClick={() => setShowFilters(false)}
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fashion Intelligence Bar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="bg-gradient-to-r from-black to-gray-800 text-white py-3"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Wand2 className="w-4 h-4" />
                <span className="font-light">AI Style Advisor Active</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span className="font-light">Live Trend Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4" />
                <span className="font-light">Visual Search Ready</span>
              </div>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/70">
              <span>MILAN FW LIVE</span>
              <span>•</span>
              <span>1.2M PRODUCTS ANALYZED</span>
              <span>•</span>
              <span>REAL-TIME PRICING</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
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
              <div className="border border-black/10 p-16 bg-white relative overflow-hidden">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-8 left-8 w-32 h-px bg-black transform rotate-45" />
                  <div className="absolute bottom-8 right-8 w-32 h-px bg-black transform -rotate-45" />
                </div>
                
                <div className="relative text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.8, duration: 0.5 }}
                  >
                    <h2 className="text-3xl font-extralight text-black mb-6 tracking-[0.1em]">
                      EDITORIAL SELECTION
                    </h2>
                    <div className="w-24 h-px bg-black mx-auto mb-8" />
                    <p className="text-sm text-black/60 font-light max-w-lg mx-auto leading-relaxed mb-8">
                      Curated by our fashion editors: exceptional pieces that represent the pinnacle of contemporary design and craftsmanship
                    </p>
                    
                    {/* Featured brands showcase */}
                    <div className="flex items-center justify-center gap-8 text-xs text-black/40 uppercase tracking-widest">
                      <span>THE ROW</span>
                      <span>•</span>
                      <span>TOTÊME</span>
                      <span>•</span>
                      <span>LEMAIRE</span>
                      <span>•</span>
                      <span>KHAITE</span>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Style Intelligence Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.6 }}
              className="mb-16 bg-gradient-to-br from-gray-50 to-white border border-gray-100 p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-extralight text-black mb-2 tracking-wide">STYLE INTELLIGENCE</h3>
                  <p className="text-sm text-black/60">Meet Sophia - your AI-powered styling assistant</p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    className="px-4 py-2 border border-black/20 text-sm flex items-center gap-2"
                    onClick={() => setVisualSearchModal(true)}
                  >
                    <Camera className="w-4 h-4" />
                    Visual Search
                  </button>
                  <button className="px-4 py-2 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all text-sm flex items-center gap-2">
                    <Shuffle className="w-4 h-4" />
                    Style Quiz
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Trending Now */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.2, duration: 0.4 }}
                  className="bg-white p-6 border border-black/5 hover:border-black/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm font-medium text-black">Trending Now</span>
                  </div>
                  <p className="text-xs text-black/60 mb-3">Chunky knits are dominating this season</p>
                  <div className="text-xs text-black/40">+127% searches</div>
                </motion.div>

                {/* Color Forecast */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.3, duration: 0.4 }}
                  className="bg-white p-6 border border-black/5 hover:border-black/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center">
                      <Palette className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="text-sm font-medium text-black">Color Forecast</span>
                  </div>
                  <div className="flex gap-2 mb-3">
                    <div className="w-4 h-4 rounded-full bg-orange-400"></div>
                    <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                  </div>
                  <div className="text-xs text-black/40">Spring 2025 Palette</div>
                </motion.div>

                {/* Runway Alerts */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.4, duration: 0.4 }}
                  className="bg-white p-6 border border-black/5 hover:border-black/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
                      <PlayCircle className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-black">Runway Live</span>
                  </div>
                  <p className="text-xs text-black/60 mb-3">Paris Fashion Week highlights</p>
                  <div className="text-xs text-black/40">3 shows today</div>
                </motion.div>

                {/* Style DNA */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.5, duration: 0.4 }}
                  className="bg-white p-6 border border-black/5 hover:border-black/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-100 to-teal-100 rounded-full flex items-center justify-center">
                      <FlaskConical className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-sm font-medium text-black">Style DNA</span>
                  </div>
                  <p className="text-xs text-black/60 mb-3">Your personalized style profile</p>
                  <div className="text-xs text-black/40">92% accuracy</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Performance Stats */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6, duration: 0.6 }}
              className="mb-12 grid grid-cols-4 gap-8 text-center"
            >
              <div className="space-y-2">
                <p className="text-sm text-black/40 uppercase tracking-widest">Average Savings</p>
                <p className="text-2xl font-light text-black">23%</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-black/40 uppercase tracking-widest">Price Updates</p>
                <p className="text-2xl font-light text-black">Hourly</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-black/40 uppercase tracking-widest">Global Shipping</p>
                <p className="text-2xl font-light text-black">190+ Countries</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-black/40 uppercase tracking-widest">AI Recommendations</p>
                <p className="text-2xl font-light text-black">Real-time</p>
              </div>
            </motion.div>

            {/* AI Fashion Tools - Compact Tabbed Interface */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.4, duration: 0.6 }}
              className="mb-16 bg-white border border-black/10"
            >
              <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-extralight mb-2 tracking-wide text-black">AI FASHION SUITE</h2>
                  <p className="text-black/60 text-sm">Discover, style, and analyze with Sophia - your AI fashion expert</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Discovery Engine Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.6, duration: 0.4 }}
                    className="border border-black/10 p-6 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-light text-black">DISCOVERY ENGINE</h3>
                    </div>
                    
                    <p className="text-xs text-black/60 mb-4">AI-powered trend radar and style intelligence</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Trending Now</span>
                        <span className="text-black">Oversized Blazers +127%</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Style Match</span>
                        <span className="text-black">94% Confidence</span>
                      </div>
                    </div>
                    
                    <button className="w-full py-2 bg-black text-white hover:bg-black/80 transition-colors text-xs font-medium">
                      ASK SOPHIA
                    </button>
                  </motion.div>

                  {/* Smart Outfit Builder Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.7, duration: 0.4 }}
                    className="border border-black/10 p-6 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-light text-black">OUTFIT BUILDER</h3>
                    </div>
                    
                    <p className="text-xs text-black/60 mb-4">Create complete looks with AI styling recommendations</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Current Outfit</span>
                        <span className="text-black">$2,847 Value</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Style Score</span>
                        <span className="text-black">8.9/10</span>
                      </div>
                    </div>
                    
                    <button className="w-full py-2 bg-black text-white hover:bg-black/80 transition-colors text-xs font-medium">
                      STYLE WITH SOPHIA
                    </button>
                  </motion.div>

                  {/* Fashion Analytics Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.8, duration: 0.4 }}
                    className="border border-black/10 p-6 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <Activity className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-light text-black">ANALYTICS</h3>
                    </div>
                    
                    <p className="text-xs text-black/60 mb-4">Real-time market intelligence and fashion insights</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Fashion IQ</span>
                        <span className="text-black">156 Points</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-black/50">Investment ROI</span>
                        <span className="text-black">+127%</span>
                      </div>
                    </div>
                    
                    <button className="w-full py-2 bg-black text-white hover:bg-black/80 transition-colors text-xs font-medium">
                      VIEW INSIGHTS
                    </button>
                  </motion.div>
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
                        
                        {/* Fashion Intelligence Overlay */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        
                        {/* AI Style Match Score */}
                        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <div className="bg-white/95 backdrop-blur-sm px-2 py-1 text-xs font-medium flex items-center gap-1">
                            <Wand2 className="w-3 h-3 text-black" />
                            <span className="text-black">94% match</span>
                          </div>
                        </div>

                        {/* Dynamic badges */}
                        <div className="absolute top-4 right-4 space-y-2">
                          {product.trending && (
                            <div className="bg-black text-white px-2 py-1 text-xs font-medium">
                              TRENDING
                            </div>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToWishlist.mutate(product.id);
                            }}
                            className="p-2 bg-white/95 hover:bg-white transition-colors opacity-0 group-hover:opacity-100 hover:scale-110 transform duration-200 shadow-lg block"
                          >
                            <Heart className={cn(
                              "w-4 h-4",
                              isWishlisted ? "fill-black text-black" : "text-black/60"
                            )} />
                          </button>
                        </div>

                        {/* Runway Inspiration & Quick Actions */}
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between">
                          <button className="bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-medium text-black hover:bg-white transition-colors flex items-center gap-1">
                            <PlayCircle className="w-3 h-3" />
                            Runway
                          </button>
                          <div className="flex gap-2">
                            <button className="p-2 bg-white/95 backdrop-blur-sm hover:bg-white transition-colors shadow-lg hover:scale-110 transform duration-200">
                              <Share2 className="w-3 h-3 text-black" />
                            </button>
                            <button 
                              className="p-2 bg-black text-white hover:bg-black/80 transition-colors shadow-lg hover:scale-110 transform duration-200"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(product);
                              }}
                            >
                              <Eye className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="space-y-4">
                          <div>
                            <p className="text-xs text-black/50 uppercase tracking-[0.2em] font-medium mb-1">
                              {product.brand}
                            </p>
                            <h3 className="text-sm text-black font-light leading-snug mb-2">
                              {product.name}
                            </h3>
                            <p className="text-xs text-black/40 leading-relaxed line-clamp-2">
                              {product.description || "Premium quality craftsmanship with attention to detail"}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between pt-2 border-t border-black/5">
                            <div className="space-y-1">
                              <div className="flex items-baseline gap-2">
                                <p className="text-lg font-light text-black tabular-nums">
                                  ${product.lowestPrice || '1,299'}
                                </p>
                                {lowestRetailer?.originalPrice && lowestRetailer.originalPrice > (product.lowestPrice || 0) && (
                                  <p className="text-xs text-black/40 line-through tabular-nums">
                                    ${lowestRetailer.originalPrice}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-3 text-xs text-black/40">
                                {product.retailers && product.retailers.length > 1 && (
                                  <span>{product.retailers.length} stores</span>
                                )}
                                {product.reviewCount && (
                                  <>
                                    <span>•</span>
                                    <span>{product.reviewCount} reviews</span>
                                  </>
                                )}
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className="flex items-center gap-1 mb-1">
                                <Star className="w-3 h-3 fill-black/30 text-black/30" />
                                <span className="text-xs text-black/60 tabular-nums">{product.rating}</span>
                              </div>
                              {product.priceDropPercentage && (
                                <div className="text-xs text-green-600 font-medium">
                                  -{product.priceDropPercentage}%
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Style Intelligence Features */}
                          <div className="space-y-3 pt-3 border-t border-black/5">
                            {/* AI Style Insights */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                                <span className="text-xs text-black/60">Style match for you</span>
                              </div>
                              <div className="text-xs font-medium text-black">92%</div>
                            </div>

                            {/* Available colors/sizes preview */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                {["#000", "#8B4513", "#4A4A4A", "#E5E5E5"].map((color, idx) => (
                                  <div 
                                    key={idx}
                                    className="w-4 h-4 rounded-full border border-black/20 hover:scale-110 transition-transform cursor-pointer"
                                    style={{ backgroundColor: color }}
                                  />
                                ))}
                                <span className="text-xs text-black/40 ml-1">+3</span>
                              </div>
                              <div className="text-xs text-black/40 flex items-center gap-1">
                                <span>XS-XL</span>
                                <span>•</span>
                                <span className="text-green-600">In Stock</span>
                              </div>
                            </div>

                            {/* Outfit Suggestions */}
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                              <Lightbulb className="w-3 h-3 text-black" />
                              <span className="text-xs text-black/60">3 outfit ideas</span>
                              <button className="text-xs text-black hover:text-black/70 transition-colors ml-auto">
                                View →
                              </button>
                            </div>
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
                    <p className="text-xs text-black/40 uppercase tracking-[0.2em] font-medium mb-2">
                      {selectedProduct.brand}
                    </p>
                    <h2 className="text-3xl font-extralight text-black mb-4 leading-tight tracking-wide">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-sm text-black/60 leading-relaxed mb-6 max-w-md">
                      {selectedProduct.description || "Meticulously crafted with premium materials and exceptional attention to detail. A timeless piece that embodies sophisticated elegance."}
                    </p>
                    
                    <div className="flex items-center gap-8 text-sm text-black/60">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 fill-black/30 text-black/30" />
                        <span className="tabular-nums font-medium">{selectedProduct.rating}</span>
                        <span className="text-black/40">({selectedProduct.reviewCount || 127} reviews)</span>
                      </div>
                      <div className="w-px h-5 bg-black/10" />
                      <span className="flex items-center gap-1">
                        <Globe className="w-3 h-3" />
                        {selectedProduct.retailers?.length || 0} global retailers
                      </span>
                      <div className="w-px h-5 bg-black/10" />
                      <span className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        Free shipping
                      </span>
                    </div>
                  </div>

                  {/* Product Features */}
                  <div className="border border-black/10 p-6 bg-gray-50/50">
                    <h3 className="text-xs font-medium text-black mb-4 uppercase tracking-widest">Product Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-black/50 block">Material</span>
                        <span className="text-black font-light">Premium Cotton</span>
                      </div>
                      <div>
                        <span className="text-black/50 block">Origin</span>
                        <span className="text-black font-light">Made in Italy</span>
                      </div>
                      <div>
                        <span className="text-black/50 block">Care</span>
                        <span className="text-black font-light">Dry Clean Only</span>
                      </div>
                      <div>
                        <span className="text-black/50 block">Fit</span>
                        <span className="text-black font-light">True to Size</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price Comparison */}
                  <div>
                    <h3 className="text-sm font-medium text-black mb-6 uppercase tracking-widest">
                      Price Comparison
                    </h3>
                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {selectedProduct.retailers?.map((retailer, idx) => (
                        <motion.div
                          key={retailer.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="group border border-black/5 hover:border-black/20 transition-all duration-300 overflow-hidden"
                        >
                          <div className="flex items-center justify-between p-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <p className="text-sm font-light text-black">{retailer.name}</p>
                                {idx === 0 && (
                                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 font-medium">
                                    BEST PRICE
                                  </span>
                                )}
                                {retailer.availability === "In Stock" && (
                                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                )}
                              </div>
                              <div className="flex items-baseline gap-3">
                                <p className="text-xl font-light text-black tabular-nums">
                                  ${retailer.price}
                                </p>
                                {retailer.originalPrice && retailer.originalPrice > retailer.price && (
                                  <>
                                    <p className="text-sm text-black/40 line-through tabular-nums">
                                      ${retailer.originalPrice}
                                    </p>
                                    <span className="text-xs text-green-600 font-medium">
                                      Save ${(retailer.originalPrice - retailer.price).toFixed(0)}
                                    </span>
                                  </>
                                )}
                              </div>
                              <p className="text-xs text-black/50 mt-1">{retailer.availability}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-black text-white text-xs font-medium hover:bg-black/80 transition-colors flex items-center gap-2"
                                onClick={() => window.open(retailer.link, '_blank')}
                              >
                                SHOP NOW
                                <ExternalLink className="w-3 h-3" />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Price Alert */}
                    <div className="mt-6 p-4 border border-black/10 bg-gray-50/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-black mb-1">Price Alert</p>
                          <p className="text-xs text-black/60">Get notified when the price drops</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all text-sm">
                          <Bell className="w-4 h-4" />
                          SET ALERT
                        </button>
                      </div>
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

      {/* Visual Search Modal */}
      {visualSearchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Camera className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Visual Search Intelligence</h2>
                  <p className="text-gray-600">AI-powered fashion discovery through images and visual analysis</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setVisualSearchModal(false)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="image-upload" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="image-upload" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Image Upload
                  </TabsTrigger>
                  <TabsTrigger value="ai-analysis" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    AI Analysis
                  </TabsTrigger>
                  <TabsTrigger value="similar-products" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Similar Products
                  </TabsTrigger>
                  <TabsTrigger value="style-extraction" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Style Extraction
                  </TabsTrigger>
                  <TabsTrigger value="trend-matching" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Trend Matching
                  </TabsTrigger>
                  <TabsTrigger value="search-history" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Search History
                  </TabsTrigger>
                </TabsList>

                {/* Image Upload Tab */}
                <TabsContent value="image-upload" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <div className="text-center space-y-4">
                          <div className="w-24 h-24 mx-auto bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center">
                            <Camera className="w-8 h-8 text-blue-500" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-black mb-2">Upload Image</h3>
                            <p className="text-sm text-gray-600 mb-4">
                              Drag & drop an image or click to browse. Supports JPG, PNG, WEBP up to 10MB.
                            </p>
                          </div>
                          <div className="space-y-3">
                            <Button className="w-full bg-blue-600 text-white">
                              <Camera className="w-4 h-4 mr-2" />
                              Choose Image
                            </Button>
                            <Button variant="outline" className="w-full border-blue-500 text-blue-600">
                              <Wand2 className="w-4 h-4 mr-2" />
                              Take Photo
                            </Button>
                          </div>
                          
                          <div className="pt-4 border-t border-gray-200">
                            <h4 className="font-medium text-black mb-2">Quick Search Options</h4>
                            <div className="grid grid-cols-2 gap-2">
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                                <Search className="w-3 h-3 mr-1" />
                                URL Search
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                                <Globe className="w-3 h-3 mr-1" />
                                Social Media
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                                <PlayCircle className="w-3 h-3 mr-1" />
                                Video Frame
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                                <Bookmark className="w-3 h-3 mr-1" />
                                Saved Images
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Search Examples</h3>
                        <div className="space-y-4">
                          {[
                            {
                              title: 'Celebrity Street Style',
                              description: 'Upload paparazzi photos to find exact matches',
                              example: 'Zendaya spotted in NYC wearing oversized blazer',
                              accuracy: '94%'
                            },
                            {
                              title: 'Runway Look Recreation',
                              description: 'Match high-fashion looks with affordable alternatives',
                              example: 'Paris Fashion Week 2024 - Chanel coat',
                              accuracy: '89%'
                            },
                            {
                              title: 'Social Media Inspiration',
                              description: 'Find items from Instagram, Pinterest, TikTok',
                              example: 'Influencer OOTD from Instagram story',
                              accuracy: '87%'
                            },
                            {
                              title: 'Product Identification',
                              description: 'Identify specific brands and models',
                              example: 'Designer handbag from movie scene',
                              accuracy: '96%'
                            }
                          ].map((example, index) => (
                            <div key={index} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-medium text-black text-sm">{example.title}</h4>
                                <Badge className="bg-green-100 text-green-800 text-xs">{example.accuracy}</Badge>
                              </div>
                              <p className="text-xs text-gray-600 mb-1">{example.description}</p>
                              <p className="text-xs text-blue-600 italic">{example.example}</p>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                          <h4 className="font-medium text-yellow-800 mb-2">Pro Tips</h4>
                          <ul className="text-xs text-yellow-700 space-y-1">
                            <li>• Use high-resolution images for best results</li>
                            <li>• Crop to focus on specific items</li>
                            <li>• Good lighting improves accuracy</li>
                            <li>• Multiple angles help with identification</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* AI Analysis Tab */}
                <TabsContent value="ai-analysis" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
                          AI Fashion Recognition
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Computer Vision Analysis</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Garment Type:</span>
                                    <span className="text-purple-800 font-medium">Detected</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Brand Recognition:</span>
                                    <span className="text-purple-800 font-medium">85% Accuracy</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Color Analysis:</span>
                                    <span className="text-purple-800 font-medium">RGB + Hex</span>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Pattern Match:</span>
                                    <span className="text-purple-800 font-medium">Neural Net</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Style Category:</span>
                                    <span className="text-purple-800 font-medium">Auto-Tagged</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-700">Fabric Analysis:</span>
                                    <span className="text-purple-800 font-medium">Texture AI</span>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="pt-3 border-t border-purple-300">
                                <h5 className="font-medium text-purple-800 mb-2">Detection Capabilities</h5>
                                <div className="flex flex-wrap gap-2">
                                  {['Clothing Items', 'Accessories', 'Shoes', 'Bags', 'Jewelry', 'Sunglasses'].map((capability, index) => (
                                    <Badge key={index} className="bg-purple-100 text-purple-800 text-xs">{capability}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Processing Pipeline</h4>
                            <div className="space-y-2 text-sm">
                              {[
                                { step: '1. Image Preprocessing', status: 'Complete', time: '0.2s' },
                                { step: '2. Object Detection', status: 'Complete', time: '0.8s' },
                                { step: '3. Feature Extraction', status: 'Complete', time: '1.2s' },
                                { step: '4. Brand Matching', status: 'Processing', time: '2.1s' },
                                { step: '5. Style Classification', status: 'Queued', time: '--' },
                                { step: '6. Product Matching', status: 'Queued', time: '--' }
                              ].map((stage, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-blue-700">{stage.step}</span>
                                  <div className="flex items-center space-x-2">
                                    <Badge className={`text-xs ${
                                      stage.status === 'Complete' ? 'bg-green-100 text-green-800' :
                                      stage.status === 'Processing' ? 'bg-orange-100 text-orange-800' :
                                      'bg-gray-100 text-gray-600'
                                    }`}>
                                      {stage.status}
                                    </Badge>
                                    <span className="text-blue-600 font-mono text-xs">{stage.time}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Activity className="w-5 h-5 mr-2 text-orange-500" />
                          Analysis Results
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Detected Items</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  item: 'Oversized Blazer',
                                  confidence: '96%',
                                  brand: 'Likely: Saint Laurent',
                                  color: 'Charcoal Gray',
                                  category: 'Outerwear'
                                },
                                {
                                  item: 'Ankle Boots',
                                  confidence: '89%',
                                  brand: 'Possibly: Bottega Veneta',
                                  color: 'Black Leather',
                                  category: 'Footwear'
                                },
                                {
                                  item: 'Structured Handbag',
                                  confidence: '92%',
                                  brand: 'Similar to: The Row',
                                  color: 'Cognac Brown',
                                  category: 'Accessories'
                                }
                              ].map((detection, index) => (
                                <div key={index} className="p-3 bg-white border border-orange-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-orange-800">{detection.item}</h5>
                                    <Badge className="bg-green-100 text-green-800 text-xs">{detection.confidence}</Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                      <span className="text-orange-700">Brand: </span>
                                      <span className="text-orange-800">{detection.brand}</span>
                                    </div>
                                    <div>
                                      <span className="text-orange-700">Category: </span>
                                      <span className="text-orange-800">{detection.category}</span>
                                    </div>
                                  </div>
                                  <div className="mt-1 text-xs">
                                    <span className="text-orange-700">Color: </span>
                                    <span className="text-orange-800">{detection.color}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Style Attributes</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-green-700">Overall Style:</span>
                                <span className="text-green-800 font-medium">Business Casual</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Formality Level:</span>
                                <span className="text-green-800 font-medium">Semi-formal</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Season:</span>
                                <span className="text-green-800 font-medium">Fall/Winter</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Price Range:</span>
                                <span className="text-green-800 font-medium">$500-2000</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                            <h4 className="font-medium text-gray-800 mb-2">AI Confidence Metrics</h4>
                            <div className="space-y-2">
                              {[
                                { metric: 'Object Detection', score: 94 },
                                { metric: 'Brand Recognition', score: 78 },
                                { metric: 'Style Classification', score: 91 },
                                { metric: 'Color Accuracy', score: 97 }
                              ].map((metric, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <span className="text-gray-700 text-sm">{metric.metric}</span>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                      <div 
                                        className="bg-blue-600 h-2 rounded-full" 
                                        style={{ width: `${metric.score}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-gray-800 font-medium text-sm">{metric.score}%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Similar Products Tab */}
                <TabsContent value="similar-products" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Search className="w-5 h-5 mr-2 text-teal-500" />
                          Exact Matches
                        </h3>
                        
                        <div className="space-y-4">
                          {[
                            {
                              product: 'Saint Laurent Oversized Blazer',
                              similarity: '98%',
                              price: '$2,890',
                              retailer: 'Net-A-Porter',
                              availability: 'In Stock',
                              image: '🧥'
                            },
                            {
                              product: 'The Row Structured Blazer',
                              similarity: '94%',
                              price: '$3,200',
                              retailer: 'Bergdorf Goodman',
                              availability: 'Limited Stock',
                              image: '👔'
                            },
                            {
                              product: 'Bottega Veneta Leather Blazer',
                              similarity: '91%',
                              price: '$4,150',
                              retailer: 'SSENSE',
                              availability: 'Pre-order',
                              image: '🔥'
                            }
                          ].map((match, index) => (
                            <div key={index} className="p-4 border border-teal-200 rounded bg-teal-50">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className="text-2xl">{match.image}</div>
                                  <div>
                                    <h4 className="font-medium text-teal-800">{match.product}</h4>
                                    <p className="text-sm text-teal-600">{match.retailer}</p>
                                  </div>
                                </div>
                                <Badge className="bg-green-100 text-green-800">{match.similarity}</Badge>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-teal-700">Price:</span>
                                  <span className="text-teal-800 font-bold">{match.price}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-teal-700">Status:</span>
                                  <span className={`font-medium ${
                                    match.availability === 'In Stock' ? 'text-green-600' :
                                    match.availability === 'Limited Stock' ? 'text-orange-600' :
                                    'text-blue-600'
                                  }`}>{match.availability}</span>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 mt-3">
                                <Button size="sm" className="flex-1 bg-teal-600 text-white text-xs">
                                  <Eye className="w-3 h-3 mr-1" />
                                  View Details
                                </Button>
                                <Button size="sm" variant="outline" className="border-teal-500 text-teal-600 text-xs">
                                  <Heart className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Alternative Options</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Similar Style - Lower Price</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  brand: 'Zara',
                                  item: 'Structured Blazer',
                                  price: '$89',
                                  similarity: '78%',
                                  savings: '$2,801'
                                },
                                {
                                  brand: 'Mango',
                                  item: 'Oversized Suit Jacket',
                                  price: '$129',
                                  similarity: '82%',
                                  savings: '$2,761'
                                },
                                {
                                  brand: 'COS',
                                  item: 'Tailored Blazer',
                                  price: '$199',
                                  similarity: '85%',
                                  savings: '$2,691'
                                }
                              ].map((alt, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <div>
                                      <p className="font-medium text-blue-800">{alt.brand} {alt.item}</p>
                                      <p className="text-sm text-blue-600">{alt.price}</p>
                                    </div>
                                    <div className="text-right">
                                      <Badge className="bg-orange-100 text-orange-800 text-xs mb-1">{alt.similarity}</Badge>
                                      <p className="text-xs text-green-600 font-bold">Save {alt.savings}</p>
                                    </div>
                                  </div>
                                  <Button size="sm" className="w-full bg-blue-600 text-white text-xs">
                                    <ShoppingBag className="w-3 h-3 mr-1" />
                                    Shop Alternative
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Complete The Look</h4>
                            <div className="space-y-2">
                              {[
                                { item: 'Matching Trousers', price: '$890', match: '95%' },
                                { item: 'Ankle Boots', price: '$1,200', match: '89%' },
                                { item: 'Structured Bag', price: '$2,100', match: '92%' }
                              ].map((complement, index) => (
                                <div key={index} className="flex items-center justify-between text-sm">
                                  <span className="text-purple-700">{complement.item}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-purple-800 font-medium">{complement.price}</span>
                                    <Badge className="bg-purple-100 text-purple-800 text-xs">{complement.match}</Badge>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <Button size="sm" className="w-full mt-2 bg-purple-600 text-white text-xs">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Build Complete Outfit
                            </Button>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-2">Style Variations</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {['More Casual', 'More Formal', 'Different Color', 'Vintage Style', 'Minimalist', 'Statement'].map((variation, index) => (
                                <Button key={index} size="sm" variant="outline" className="border-yellow-500 text-yellow-600 text-xs">
                                  {variation}
                                </Button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Style Extraction Tab */}
                <TabsContent value="style-extraction" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Palette className="w-5 h-5 mr-2 text-pink-500" />
                          Color & Pattern Analysis
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-3">Color Palette Extraction</h4>
                            <div className="space-y-3">
                              <div>
                                <p className="text-sm text-pink-700 mb-2">Dominant Colors</p>
                                <div className="flex space-x-2">
                                  {[
                                    { color: '#2C2C2C', name: 'Charcoal', percentage: '45%' },
                                    { color: '#8B7355', name: 'Taupe', percentage: '25%' },
                                    { color: '#1A1A1A', name: 'Black', percentage: '20%' },
                                    { color: '#F5F5DC', name: 'Cream', percentage: '10%' }
                                  ].map((colorData, index) => (
                                    <div key={index} className="text-center">
                                      <div 
                                        className="w-12 h-12 rounded-lg border-2 border-white shadow-sm mb-1"
                                        style={{ backgroundColor: colorData.color }}
                                      ></div>
                                      <p className="text-xs text-pink-700 font-medium">{colorData.name}</p>
                                      <p className="text-xs text-pink-600">{colorData.percentage}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="space-y-1">
                                  <p className="text-pink-700">Color Temperature:</p>
                                  <p className="text-pink-800 font-medium">Cool Neutral</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-pink-700">Saturation Level:</p>
                                  <p className="text-pink-800 font-medium">Low (Muted)</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-pink-700">Color Harmony:</p>
                                  <p className="text-pink-800 font-medium">Monochromatic</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-pink-700">Contrast Ratio:</p>
                                  <p className="text-pink-800 font-medium">High (7.2:1)</p>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-pink-300">
                                <p className="text-sm text-pink-700 mb-2">Pattern Analysis</p>
                                <div className="flex flex-wrap gap-2">
                                  {['Solid Colors', 'Subtle Texture', 'No Prints', 'Clean Lines'].map((pattern, index) => (
                                    <Badge key={index} className="bg-pink-100 text-pink-800 text-xs">{pattern}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-2">Fabric & Texture Detection</h4>
                            <div className="space-y-2 text-sm">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <p className="text-indigo-700">Primary Fabric:</p>
                                  <p className="text-indigo-800 font-medium">Wool Blend</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-indigo-700">Texture Type:</p>
                                  <p className="text-indigo-800 font-medium">Smooth/Matte</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-indigo-700">Weight:</p>
                                  <p className="text-indigo-800 font-medium">Medium-Heavy</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-indigo-700">Finish:</p>
                                  <p className="text-indigo-800 font-medium">Non-Reflective</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <FlaskConical className="w-5 h-5 mr-2 text-green-500" />
                          Design Elements
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Silhouette Analysis</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Fit Type:</span>
                                    <span className="text-green-800 font-medium">Oversized</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Shoulder Style:</span>
                                    <span className="text-green-800 font-medium">Structured</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Length:</span>
                                    <span className="text-green-800 font-medium">Hip Length</span>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Lapel Type:</span>
                                    <span className="text-green-800 font-medium">Notched</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Closure:</span>
                                    <span className="text-green-800 font-medium">Single-Breasted</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-green-700">Sleeve Style:</span>
                                    <span className="text-green-800 font-medium">Long, Tailored</span>
                                  </div>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-green-300">
                                <p className="text-sm text-green-700 mb-2">Design Details</p>
                                <div className="flex flex-wrap gap-2">
                                  {['Peaked Lapels', 'Side Vents', 'Functional Buttons', 'Interior Lining'].map((detail, index) => (
                                    <Badge key={index} className="bg-green-100 text-green-800 text-xs">{detail}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Construction Analysis</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-orange-700">Quality Level:</span>
                                <span className="text-orange-800 font-medium">Luxury/High-End</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Construction:</span>
                                <span className="text-orange-800 font-medium">Tailored</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Stitching:</span>
                                <span className="text-orange-800 font-medium">Precision Seams</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Hardware:</span>
                                <span className="text-orange-800 font-medium">Gunmetal Buttons</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Style Attributes</h4>
                            <div className="space-y-2">
                              <div className="grid grid-cols-2 gap-2">
                                {['Minimalist', 'Professional', 'Contemporary', 'Sophisticated', 'Versatile', 'Statement'].map((attribute, index) => (
                                  <div key={index} className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                                    <span className="text-blue-700 text-sm">{attribute}</span>
                                    <div className="flex items-center space-x-1">
                                      {[...Array(5)].map((_, i) => (
                                        <div 
                                          key={i} 
                                          className={`w-2 h-2 rounded-full ${
                                            i < (index % 3 + 3) ? 'bg-blue-600' : 'bg-blue-200'
                                          }`}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                            <h4 className="font-medium text-gray-800 mb-2">Styling Recommendations</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• Pair with slim-fit trousers for balanced proportions</li>
                              <li>• Add statement jewelry for evening wear</li>
                              <li>• Layer over fitted tops to maintain structure</li>
                              <li>• Perfect for business casual and formal events</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Trend Matching Tab */}
                <TabsContent value="trend-matching" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <TrendingUp className="w-5 h-5 mr-2 text-red-500" />
                          Current Trend Analysis
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-red-50 border border-red-200 rounded">
                            <h4 className="font-medium text-red-800 mb-3">Trending Elements in Your Image</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  trend: 'Oversized Blazers',
                                  popularity: '94%',
                                  growth: '+47%',
                                  seasonality: 'Peak Season',
                                  celebrities: ['Zendaya', 'Hailey Bieber']
                                },
                                {
                                  trend: 'Neutral Color Palette',
                                  popularity: '89%',
                                  growth: '+23%',
                                  seasonality: 'Year-round',
                                  celebrities: ['The Olsen Twins', 'Gwyneth Paltrow']
                                },
                                {
                                  trend: 'Structured Tailoring',
                                  popularity: '76%',
                                  growth: '+18%',
                                  seasonality: 'Fall/Winter',
                                  celebrities: ['Victoria Beckham', 'Blake Lively']
                                }
                              ].map((trendData, index) => (
                                <div key={index} className="p-3 bg-white border border-red-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-red-800">{trendData.trend}</h5>
                                    <div className="flex items-center space-x-2">
                                      <Badge className="bg-green-100 text-green-800 text-xs">{trendData.growth}</Badge>
                                      <Badge className="bg-red-100 text-red-800 text-xs">{trendData.popularity}</Badge>
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                                    <div>
                                      <span className="text-red-700">Season: </span>
                                      <span className="text-red-800 font-medium">{trendData.seasonality}</span>
                                    </div>
                                    <div>
                                      <span className="text-red-700">Seen on: </span>
                                      <span className="text-red-800 font-medium">{trendData.celebrities.join(', ')}</span>
                                    </div>
                                  </div>
                                  <Button size="sm" className="w-full bg-red-600 text-white text-xs">
                                    <Search className="w-3 h-3 mr-1" />
                                    Shop This Trend
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Trend Timeline</h4>
                            <div className="space-y-2">
                              {[
                                { period: 'This Week', status: 'Rising', change: '+12%' },
                                { period: 'This Month', status: 'Hot', change: '+34%' },
                                { period: 'This Season', status: 'Peak', change: '+67%' },
                                { period: 'Next Season', status: 'Predicted', change: '+25%' }
                              ].map((timeline, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-purple-700 text-sm">{timeline.period}</span>
                                    <Badge className={`text-xs ${
                                      timeline.status === 'Rising' ? 'bg-orange-100 text-orange-800' :
                                      timeline.status === 'Hot' ? 'bg-red-100 text-red-800' :
                                      timeline.status === 'Peak' ? 'bg-green-100 text-green-800' :
                                      'bg-blue-100 text-blue-800'
                                    }`}>
                                      {timeline.status}
                                    </Badge>
                                  </div>
                                  <span className="text-purple-800 font-medium text-sm">{timeline.change}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Trend Forecasting</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Upcoming Trends</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  trend: 'Power Dressing 2.0',
                                  confidence: '87%',
                                  timeline: 'Spring 2025',
                                  description: 'Modern take on structured business wear'
                                },
                                {
                                  trend: 'Sustainable Luxury',
                                  confidence: '92%',
                                  timeline: 'Ongoing',
                                  description: 'Eco-conscious high-end fashion'
                                },
                                {
                                  trend: 'Gender-Neutral Tailoring',
                                  confidence: '78%',
                                  timeline: 'Fall 2025',
                                  description: 'Unisex professional clothing'
                                }
                              ].map((forecast, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-blue-800">{forecast.trend}</h5>
                                    <Badge className="bg-blue-100 text-blue-800 text-xs">{forecast.confidence}</Badge>
                                  </div>
                                  <p className="text-xs text-blue-700 mb-1">{forecast.description}</p>
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-blue-600">Timeline: {forecast.timeline}</span>
                                    <Button size="sm" variant="outline" className="border-blue-500 text-blue-600 text-xs">
                                      Learn More
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-2">Market Intelligence</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Search Volume:</span>
                                <span className="text-yellow-800 font-medium">2.3M/month</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Price Trend:</span>
                                <span className="text-yellow-800 font-medium">Stable (+2%)</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Availability:</span>
                                <span className="text-yellow-800 font-medium">High Stock</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Best Time to Buy:</span>
                                <span className="text-yellow-800 font-medium">End of Season</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Style Investment Score</h4>
                            <div className="space-y-2">
                              {[
                                { category: 'Longevity', score: 95, description: 'Timeless design' },
                                { category: 'Versatility', score: 88, description: 'Multi-occasion wear' },
                                { category: 'Quality', score: 92, description: 'Premium construction' },
                                { category: 'Trend Relevance', score: 79, description: 'Currently popular' }
                              ].map((metric, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <div>
                                    <span className="text-green-700 text-sm font-medium">{metric.category}</span>
                                    <p className="text-xs text-green-600">{metric.description}</p>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-green-200 rounded-full h-2">
                                      <div 
                                        className="bg-green-600 h-2 rounded-full" 
                                        style={{ width: `${metric.score}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-green-800 font-bold text-sm">{metric.score}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-3 pt-3 border-t border-green-300">
                              <div className="flex items-center justify-between">
                                <span className="text-green-800 font-bold">Overall Investment Score</span>
                                <span className="text-2xl font-bold text-green-800">8.9/10</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Search History Tab */}
                <TabsContent value="search-history" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Clock className="w-5 h-5 mr-2 text-gray-500" />
                          Recent Visual Searches
                        </h3>
                        
                        <div className="space-y-4">
                          {[
                            {
                              timestamp: '2 hours ago',
                              type: 'Celebrity Look',
                              description: 'Zendaya red carpet outfit - Venice Film Festival',
                              results: 12,
                              saved: true
                            },
                            {
                              timestamp: '1 day ago',
                              type: 'Street Style',
                              description: 'Oversized trench coat from Instagram',
                              results: 8,
                              saved: false
                            },
                            {
                              timestamp: '3 days ago',
                              type: 'Runway Look',
                              description: 'Chanel Fall 2024 tweed jacket',
                              results: 15,
                              saved: true
                            },
                            {
                              timestamp: '1 week ago',
                              type: 'Product ID',
                              description: 'Designer handbag from movie scene',
                              results: 6,
                              saved: true
                            }
                          ].map((search, index) => (
                            <div key={index} className="p-4 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <Badge className={`text-xs ${
                                    search.type === 'Celebrity Look' ? 'bg-red-100 text-red-800' :
                                    search.type === 'Street Style' ? 'bg-blue-100 text-blue-800' :
                                    search.type === 'Runway Look' ? 'bg-purple-100 text-purple-800' :
                                    'bg-green-100 text-green-800'
                                  }`}>
                                    {search.type}
                                  </Badge>
                                  <span className="text-xs text-gray-500">{search.timestamp}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  {search.saved && (
                                    <Bookmark className="w-4 h-4 text-blue-600 fill-current" />
                                  )}
                                  <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                    <Eye className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                              <p className="text-sm text-black mb-2">{search.description}</p>
                              <div className="flex items-center justify-between text-xs text-gray-600">
                                <span>{search.results} results found</span>
                                <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                  <RefreshCw className="w-3 h-3 mr-1" />
                                  Search Again
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Search Analytics</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-gray-50 border border-gray-200 rounded">
                            <h4 className="font-medium text-gray-800 mb-3">Your Search Patterns</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-white border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-gray-800">47</p>
                                  <p className="text-xs text-gray-600">Total Searches</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-gray-800">89%</p>
                                  <p className="text-xs text-gray-600">Success Rate</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-gray-800">12</p>
                                  <p className="text-xs text-gray-600">Saved Searches</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-gray-800">$3.2K</p>
                                  <p className="text-xs text-gray-600">Avg. Found Price</p>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-gray-300">
                                <h5 className="font-medium text-gray-800 mb-2">Most Searched Categories</h5>
                                <div className="space-y-1">
                                  {[
                                    { category: 'Outerwear', count: 15, percentage: 32 },
                                    { category: 'Accessories', count: 12, percentage: 26 },
                                    { category: 'Dresses', count: 9, percentage: 19 },
                                    { category: 'Shoes', count: 7, percentage: 15 },
                                    { category: 'Other', count: 4, percentage: 8 }
                                  ].map((cat, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                      <span className="text-sm text-gray-700">{cat.category}</span>
                                      <div className="flex items-center space-x-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                          <div 
                                            className="bg-gray-600 h-2 rounded-full" 
                                            style={{ width: `${cat.percentage}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-sm text-gray-800 font-medium">{cat.count}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Saved Collections</h4>
                            <div className="space-y-2">
                              {[
                                { name: 'Celebrity Red Carpet', items: 8, updated: '2 days ago' },
                                { name: 'Street Style Inspiration', items: 15, updated: '1 week ago' },
                                { name: 'Luxury Investment Pieces', items: 6, updated: '3 days ago' }
                              ].map((collection, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                                  <div>
                                    <p className="text-sm font-medium text-blue-800">{collection.name}</p>
                                    <p className="text-xs text-blue-600">{collection.items} items • Updated {collection.updated}</p>
                                  </div>
                                  <Button size="sm" variant="outline" className="border-blue-500 text-blue-600 text-xs">
                                    <Eye className="w-3 h-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                            <Button size="sm" className="w-full mt-2 bg-blue-600 text-white text-xs">
                              <Bookmark className="w-3 h-3 mr-1" />
                              Create New Collection
                            </Button>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Search Preferences</h4>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-green-600" defaultChecked />
                                <span className="text-sm text-green-700">Save successful searches automatically</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-green-600" defaultChecked />
                                <span className="text-sm text-green-700">Include similar items in results</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-green-600" />
                                <span className="text-sm text-green-700">Send weekly search summary</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-green-600" />
                                <span className="text-sm text-green-700">Share search data for trend analysis</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}