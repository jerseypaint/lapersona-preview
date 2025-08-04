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
                  <p className="text-sm text-black/60">AI-powered fashion discovery tailored to your taste</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-all text-sm flex items-center gap-2">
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

            {/* Fashion Week Live Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8, duration: 0.6 }}
              className="mb-16 bg-white text-black border border-black/10 relative overflow-hidden"
            >
              <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-black/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-black/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-32 bg-black/10" />
              </div>
              
              <div className="relative container mx-auto px-4 py-16">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-black rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-black uppercase tracking-widest">LIVE NOW</span>
                    </div>
                    <h2 className="text-4xl font-extralight mb-4 tracking-wide text-black">FASHION WEEK LIVE</h2>
                    <p className="text-black/70 max-w-md">Experience runway shows in real-time and shop the looks instantly</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="px-6 py-3 bg-black text-white hover:bg-black/80 transition-colors font-medium flex items-center gap-2">
                      <PlayCircle className="w-4 h-4" />
                      WATCH LIVE
                    </button>
                    <button className="px-6 py-3 border border-black/20 hover:border-black hover:bg-black/5 transition-all font-medium flex items-center gap-2 text-black">
                      <Bookmark className="w-4 h-4" />
                      SAVE SHOW
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { designer: "VALENTINO", location: "Paris", time: "2:30 PM", status: "LIVE", viewers: "12.3K" },
                    { designer: "BOTTEGA VENETA", location: "Milan", time: "4:00 PM", status: "STARTING SOON", viewers: "8.7K" },
                    { designer: "THE ROW", location: "New York", time: "6:15 PM", status: "UPCOMING", viewers: "15.2K" }
                  ].map((show, idx) => (
                    <motion.div
                      key={show.designer}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 3 + idx * 0.1 }}
                      className="bg-black/5 backdrop-blur-sm border border-black/10 p-6 hover:bg-black/10 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={cn(
                          "px-2 py-1 text-xs font-medium border",
                          show.status === "LIVE" ? "bg-black text-white border-black" :
                          show.status === "STARTING SOON" ? "bg-white text-black border-black" :
                          "bg-black/10 text-black border-black/20"
                        )}>
                          {show.status}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-black/60">
                          <Users className="w-3 h-3" />
                          {show.viewers}
                        </div>
                      </div>
                      <h3 className="text-xl font-light mb-2 group-hover:text-black/90 transition-colors text-black">{show.designer}</h3>
                      <p className="text-black/60 text-sm mb-3">{show.location} • {show.time}</p>
                      <div className="flex items-center gap-2 text-xs text-black/40">
                        <Clock className="w-3 h-3" />
                        <span>45 min show</span>
                        <span>•</span>
                        <span>Shop instantly</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Virtual Styling Suite */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.2, duration: 0.6 }}
              className="mb-16 bg-gray-50 border border-black/10 relative overflow-hidden"
            >
              <div className="container mx-auto px-4 py-16">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <h2 className="text-3xl font-extralight mb-4 tracking-wide text-black">VIRTUAL STYLING SUITE</h2>
                    <p className="text-black/70 max-w-md">AI-powered personal styling with virtual try-on and 3D visualization</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="px-6 py-3 bg-black text-white hover:bg-black/80 transition-colors font-medium flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      SCAN OUTFIT
                    </button>
                    <button className="px-6 py-3 border border-black/20 hover:border-black hover:bg-black/5 transition-all font-medium flex items-center gap-2 text-black">
                      <Wand2 className="w-4 h-4" />
                      STYLE ME
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { icon: Camera, title: "3D Virtual Try-On", desc: "See how items fit in real-time", status: "Beta" },
                    { icon: Palette, title: "Color Harmony", desc: "AI color matching for your skin tone", status: "New" },
                    { icon: Users, title: "Celebrity Looks", desc: "Shop exact celebrity outfits", status: "Live" },
                    { icon: Zap, title: "Instant Styling", desc: "Complete outfits in 30 seconds", status: "Pro" }
                  ].map((feature, idx) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 3.4 + idx * 0.1 }}
                      className="bg-white p-6 border border-black/5 hover:border-black/20 transition-all cursor-pointer group hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 bg-black/5 group-hover:bg-black group-hover:text-white transition-all rounded-full flex items-center justify-center">
                          <feature.icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs bg-black/10 text-black px-2 py-1 font-medium">
                          {feature.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-medium text-black mb-2">{feature.title}</h3>
                      <p className="text-xs text-black/60 leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>

                {/* AI Styling Preview */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 3.8, duration: 0.6 }}
                  className="mt-12 bg-white border border-black/10 p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-light text-black mb-2">YOUR STYLE DNA</h3>
                      <p className="text-sm text-black/60">Personalized fashion profile based on your preferences</p>
                    </div>
                    <button className="text-sm text-black hover:text-black/70 transition-colors">View Full Profile →</button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    {[
                      { label: "Minimalist", value: "92%" },
                      { label: "Classic", value: "78%" },
                      { label: "Modern", value: "85%" },
                      { label: "Luxury", value: "96%" },
                      { label: "Timeless", value: "89%" },
                      { label: "Refined", value: "94%" }
                    ].map((trait, idx) => (
                      <div key={trait.label} className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 bg-black/5 rounded-full flex items-center justify-center border-2 border-black/10">
                          <span className="text-xs font-medium text-black">{trait.value}</span>
                        </div>
                        <span className="text-xs text-black/60">{trait.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Fashion Discovery Engine */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.4, duration: 0.6 }}
              className="mb-16"
            >
              <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-extralight mb-4 tracking-wide text-black">DISCOVERY ENGINE</h2>
                  <p className="text-black/70 max-w-2xl mx-auto">Advanced AI algorithms curate personalized fashion discoveries based on global trends, your style preferences, and exclusive insider access</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Trend Radar */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3.6, duration: 0.5 }}
                    className="bg-white border border-black/10 p-8 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-light text-black">TREND RADAR</h3>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { trend: "Oversized Blazers", growth: "+127%", region: "Milan" },
                        { trend: "Pleated Midi Skirts", growth: "+89%", region: "Paris" },
                        { trend: "Statement Collars", growth: "+156%", region: "NYC" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-black/5 last:border-0">
                          <div>
                            <p className="text-sm font-medium text-black">{item.trend}</p>
                            <p className="text-xs text-black/40">{item.region}</p>
                          </div>
                          <span className="text-xs font-medium text-black">{item.growth}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Style Intelligence */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.7, duration: 0.5 }}
                    className="bg-white border border-black/10 p-8 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <Zap className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-light text-black">STYLE INTEL</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-black/5 border border-black/10">
                        <p className="text-xs text-black/60 mb-2">TODAY'S RECOMMENDATION</p>
                        <p className="text-sm font-medium text-black mb-2">The Row Margaux Bag</p>
                        <p className="text-xs text-black/50">Perfect match for your minimalist aesthetic</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-black/60">Style Confidence</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1 bg-black/10 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-black rounded-full"></div>
                          </div>
                          <span className="text-xs font-medium text-black">94%</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Exclusive Access */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3.8, duration: 0.5 }}
                    className="bg-black text-white p-8 hover:bg-black/90 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                        <Crown className="w-4 h-4 text-black" />
                      </div>
                      <h3 className="text-lg font-light text-white">VIP ACCESS</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-white mb-1">Pre-Release Collection</p>
                        <p className="text-xs text-white/70">Bottega Veneta Spring 2025</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-white mb-1">Private Sale</p>
                        <p className="text-xs text-white/70">40% off selected Saint Laurent</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-white mb-1">Styling Session</p>
                        <p className="text-xs text-white/70">1-on-1 with fashion editor</p>
                      </div>
                      
                      <button className="w-full mt-4 py-2 border border-white/20 hover:bg-white hover:text-black transition-all text-sm font-medium">
                        UNLOCK ACCESS
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Smart Outfit Builder */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.0, duration: 0.6 }}
              className="mb-16 bg-white border border-black/10 relative overflow-hidden"
            >
              <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-extralight mb-4 tracking-wide text-black">SMART OUTFIT BUILDER</h2>
                  <p className="text-black/70 max-w-2xl mx-auto">Create complete looks with AI-powered styling recommendations and real-time fashion intelligence</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  {/* Outfit Canvas */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 4.2, duration: 0.5 }}
                    className="lg:col-span-2"
                  >
                    <div className="bg-gray-50/50 p-8 border border-black/5 min-h-96">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-light text-black">YOUR OUTFIT</h3>
                        <div className="flex items-center gap-2">
                          <button className="px-3 py-1 text-xs bg-black text-white hover:bg-black/80 transition-colors">
                            SAVE LOOK
                          </button>
                          <button className="px-3 py-1 text-xs border border-black/20 hover:border-black transition-colors text-black">
                            SHARE
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-6 mb-8">
                        {/* Outfit Slots */}
                        {[
                          { slot: "Top", placeholder: "Select a top", item: "Acne Studios Blazer" },
                          { slot: "Bottom", placeholder: "Choose bottoms", item: null },
                          { slot: "Shoes", placeholder: "Pick footwear", item: "Bottega Veneta Loafers" }
                        ].map((slot, idx) => (
                          <div key={slot.slot} className="text-center">
                            <div className="aspect-square bg-white border-2 border-dashed border-black/20 hover:border-black/40 transition-colors flex items-center justify-center mb-3 cursor-pointer group">
                              {slot.item ? (
                                <div className="text-xs text-center p-2">
                                  <div className="w-16 h-16 bg-black/5 rounded-full mx-auto mb-2 flex items-center justify-center">
                                    <Package className="w-6 h-6 text-black/40" />
                                  </div>
                                  <p className="text-black font-medium text-xs">{slot.item}</p>
                                </div>
                              ) : (
                                <div className="text-center">
                                  <div className="w-8 h-8 bg-black/10 rounded-full mx-auto mb-2 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                                    <span className="text-lg text-black/40">+</span>
                                  </div>
                                  <p className="text-xs text-black/40">{slot.placeholder}</p>
                                </div>
                              )}
                            </div>
                            <p className="text-xs font-medium text-black/60 uppercase tracking-wide">{slot.slot}</p>
                          </div>
                        ))}
                      </div>

                      {/* Outfit Analytics */}
                      <div className="border-t border-black/10 pt-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-lg font-light text-black mb-1">$2,847</div>
                            <div className="text-xs text-black/50">Total Value</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-light text-black mb-1">94%</div>
                            <div className="text-xs text-black/50">Style Match</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-light text-black mb-1">8.9</div>
                            <div className="text-xs text-black/50">Trend Score</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-light text-black mb-1">12</div>
                            <div className="text-xs text-black/50">Occasions</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* AI Recommendations */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 4.4, duration: 0.5 }}
                    className="space-y-6"
                  >
                    <div className="bg-black text-white p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-4 h-4" />
                        <h4 className="text-sm font-medium">AI SUGGESTIONS</h4>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { item: "Wide-leg Trousers", brand: "The Row", confidence: "96%", reason: "Perfect proportions" },
                          { item: "Statement Earrings", brand: "Bottega Veneta", confidence: "89%", reason: "Elevated minimalism" },
                          { item: "Structured Bag", brand: "Celine", confidence: "94%", reason: "Clean lines match" }
                        ].map((suggestion, idx) => (
                          <div key={idx} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                            <div className="flex-1">
                              <p className="text-xs font-medium text-white mb-1">{suggestion.item}</p>
                              <p className="text-xs text-white/60">{suggestion.brand}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-white/80 mb-1">{suggestion.confidence}</p>
                              <button className="text-xs text-white/60 hover:text-white transition-colors">
                                Add →
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 border border-black/10 p-6">
                      <h4 className="text-sm font-medium text-black mb-4">STYLE INSIGHTS</h4>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/60">Versatility</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-black/10 rounded-full overflow-hidden">
                              <div className="w-10/12 h-full bg-black rounded-full"></div>
                            </div>
                            <span className="text-black font-medium">9.2</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/60">Investment Value</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-black/10 rounded-full overflow-hidden">
                              <div className="w-11/12 h-full bg-black rounded-full"></div>
                            </div>
                            <span className="text-black font-medium">9.8</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-black/60">Seasonal Relevance</span>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-1 bg-black/10 rounded-full overflow-hidden">
                              <div className="w-9/12 h-full bg-black rounded-full"></div>
                            </div>
                            <span className="text-black font-medium">8.7</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-black/10 p-6">
                      <h4 className="text-sm font-medium text-black mb-4">SIMILAR LOOKS</h4>
                      
                      <div className="grid grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map((look) => (
                          <div key={look} className="aspect-square bg-gray-50 border border-black/5 hover:border-black/20 transition-colors cursor-pointer group">
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="text-center">
                                <Eye className="w-4 h-4 text-black/40 group-hover:text-black/60 transition-colors mx-auto mb-1" />
                                <p className="text-xs text-black/40 group-hover:text-black/60 transition-colors">Look {look}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Fashion Analytics Dashboard */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.2, duration: 0.6 }}
              className="mb-16"
            >
              <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-extralight mb-4 tracking-wide text-black">FASHION ANALYTICS</h2>
                  <p className="text-black/70 max-w-2xl mx-auto">Real-time market intelligence and personalized fashion insights powered by advanced data analytics</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  {/* Key Metrics */}
                  {[
                    { label: "Style Score", value: "94.2", change: "+2.3%", icon: Diamond },
                    { label: "Trend Index", value: "8.7", change: "+0.9", icon: TrendingUp },
                    { label: "Investment ROI", value: "127%", change: "+15%", icon: ArrowUpRight },
                    { label: "Fashion IQ", value: "156", change: "+8 pts", icon: Activity }
                  ].map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 4.4 + idx * 0.1 }}
                      className="bg-white border border-black/10 p-6 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-8 h-8 bg-black/5 rounded-full flex items-center justify-center">
                          <metric.icon className="w-4 h-4 text-black/60" />
                        </div>
                        <span className="text-xs text-green-600 font-medium">{metric.change}</span>
                      </div>
                      <div className="text-2xl font-extralight text-black mb-1">{metric.value}</div>
                      <div className="text-xs text-black/50 uppercase tracking-wide">{metric.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Advanced Analytics Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Wardrobe Analysis */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 4.6, duration: 0.5 }}
                    className="bg-white border border-black/10 p-8"
                  >
                    <h3 className="text-lg font-light text-black mb-6">WARDROBE COMPOSITION</h3>
                    
                    <div className="space-y-4">
                      {[
                        { category: "Statement Pieces", percentage: 23, items: 14 },
                        { category: "Wardrobe Essentials", percentage: 45, items: 28 },
                        { category: "Seasonal Items", percentage: 18, items: 11 },
                        { category: "Investment Pieces", percentage: 14, items: 9 }
                      ].map((item, idx) => (
                        <div key={item.category} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-black/70">{item.category}</span>
                            <span className="text-black font-medium">{item.percentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${item.percentage}%` }}
                              transition={{ delay: 4.8 + idx * 0.1, duration: 0.8 }}
                              className="h-full bg-black rounded-full"
                            />
                          </div>
                          <div className="text-xs text-black/40">{item.items} items</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Price Intelligence */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4.7, duration: 0.5 }}
                    className="bg-white border border-black/10 p-8"
                  >
                    <h3 className="text-lg font-light text-black mb-6">PRICE INTELLIGENCE</h3>
                    
                    <div className="space-y-6">
                      <div className="text-center p-4 bg-green-50 border border-green-200">
                        <div className="text-2xl font-light text-green-800 mb-1">$1,247</div>
                        <div className="text-xs text-green-600 uppercase tracking-wide">Potential Savings</div>
                      </div>
                      
                      <div className="space-y-3">
                        {[
                          { item: "Bottega Veneta Jodie", original: "$2,890", sale: "$2,023", savings: "30%" },
                          { item: "Saint Laurent Kate Bag", original: "$1,990", sale: "$1,592", savings: "20%" },
                          { item: "Acne Studios Blazer", original: "$850", sale: "$595", savings: "30%" }
                        ].map((deal, idx) => (
                          <div key={idx} className="p-3 bg-gray-50 border border-black/5">
                            <p className="text-xs font-medium text-black mb-1">{deal.item}</p>
                            <div className="flex items-center justify-between">
                              <div className="text-xs text-black/60">
                                <span className="line-through">{deal.original}</span>
                                <span className="ml-2 text-black font-medium">{deal.sale}</span>
                              </div>
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 font-medium">
                                -{deal.savings}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Fashion Forecast */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 4.8, duration: 0.5 }}
                    className="bg-black text-white p-8"
                  >
                    <h3 className="text-lg font-light text-white mb-6">FASHION FORECAST</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-medium text-white mb-2">NEXT SEASON TRENDS</p>
                        <div className="space-y-2">
                          {[
                            { trend: "Oversized Silhouettes", confidence: "94%" },
                            { trend: "Earth Tones", confidence: "87%" },
                            { trend: "Textured Fabrics", confidence: "91%" }
                          ].map((trend, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs">
                              <span className="text-white/80">{trend.trend}</span>
                              <span className="text-white font-medium">{trend.confidence}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium text-white mb-2">INVESTMENT OPPORTUNITIES</p>
                        <div className="space-y-2">
                          {[
                            "Vintage Hermès Scarves",
                            "Limited Edition Sneakers",
                            "Sustainable Luxury Bags"
                          ].map((investment, idx) => (
                            <div key={idx} className="text-xs text-white/70 py-1 border-b border-white/10 last:border-0">
                              {investment}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <button className="w-full py-2 border border-white/20 hover:bg-white hover:text-black transition-all text-sm font-medium">
                        VIEW FULL FORECAST
                      </button>
                    </div>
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
    </div>
  );
}