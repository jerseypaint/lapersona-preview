import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogHeader } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, Search, ShoppingBag, ExternalLink, TrendingUp, Star, Globe, 
  Bell, Package, RefreshCw, Filter, Grid3X3, List, ChevronRight,
  Clock, Shield, Zap, Eye, Tag, Percent, ArrowUpRight, ArrowLeft, Activity,
  Sparkles, Diamond, Crown, Gem, Camera, Palette, Wand2, Users,
  PlayCircle, Bookmark, Share2, Shuffle, FlaskConical, Lightbulb,
  MessageCircle, Brain, Shirt, Target, Layers, Gift, Sliders,
  SortAsc, MoreHorizontal, Calendar, DollarSign, Ruler, BadgeCheck
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// PERSONA product images - using public folder paths
const personaBlackVarsity = "/persona-black-varsity.jpg";
const personaDenimJacket = "/persona-denim-jacket.jpg";
const personaDenimJeans = "/persona-denim-jeans.jpg";
const personaHat = "/persona-hat.jpg";
const personaLogoVarsity = "/persona-logo-varsity.jpg";
const personaPremiumHoodie = "/persona-premium-hoodie.jpg";
const personaPremiumTee = "/persona-premium-tee.jpg";
const personaSunglasses = "/persona-sunglasses.jpg";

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

// PERSONA Product Collection
const personaProducts: Product[] = [
  {
    id: "persona-1",
    name: "BLACK VARSITY",
    brand: "PERSONA",
    category: "Jackets",
    images: [personaBlackVarsity],
    description: "Black varsity jacket with white stripes and PERSONA branding. Premium construction with attention to detail.",
    retailers: [
      {
        id: "persona-store-1",
        name: "PERSONA STORE",
        price: 450,
        originalPrice: 450,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 450,
    highestPrice: 450,
    trending: true,
    rating: 4.9,
    reviewCount: 127
  },
  {
    id: "persona-2",
    name: "DENIM JEANS",
    brand: "PERSONA",
    category: "Jeans",
    images: [personaDenimJeans],
    description: "Classic blue denim jeans with PERSONA signature fit. Premium denim construction.",
    retailers: [
      {
        id: "persona-store-2",
        name: "PERSONA STORE",
        price: 280,
        originalPrice: 280,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 280,
    highestPrice: 280,
    trending: false,
    rating: 4.8,
    reviewCount: 89
  },
  {
    id: "persona-3",
    name: "PREMIUM HOODIE",
    brand: "PERSONA",
    category: "Hoodies",
    images: [personaPremiumHoodie],
    description: "Olive/khaki oversized hoodie with PERSONA branding. Ultimate comfort meets style.",
    retailers: [
      {
        id: "persona-store-3",
        name: "PERSONA STORE",
        price: 320,
        originalPrice: 320,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 320,
    highestPrice: 320,
    trending: true,
    rating: 4.9,
    reviewCount: 156
  },
  {
    id: "persona-4",
    name: "LOGO VARSITY JACKET",
    brand: "PERSONA",
    category: "Jackets",
    images: [personaLogoVarsity],
    description: "Cream varsity jacket with artistic PERSONA graphics on back. Limited edition piece.",
    retailers: [
      {
        id: "persona-store-4",
        name: "PERSONA STORE",
        price: 520,
        originalPrice: 520,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 520,
    highestPrice: 520,
    trending: true,
    rating: 5.0,
    reviewCount: 73
  },
  {
    id: "persona-5",
    name: "PREMIUM TEE",
    brand: "PERSONA",
    category: "T-Shirts",
    images: [personaPremiumTee],
    description: "Cream oversized t-shirt with PERSONA label. Premium cotton construction.",
    retailers: [
      {
        id: "persona-store-5",
        name: "PERSONA STORE",
        price: 180,
        originalPrice: 180,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 180,
    highestPrice: 180,
    trending: false,
    rating: 4.7,
    reviewCount: 201
  },
  {
    id: "persona-6",
    name: "DENIM JACKET",
    brand: "PERSONA",
    category: "Jackets",
    images: [personaDenimJacket],
    description: "Classic blue denim jacket with PERSONA details. Timeless style meets modern design.",
    retailers: [
      {
        id: "persona-store-6",
        name: "PERSONA STORE",
        price: 380,
        originalPrice: 380,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 380,
    highestPrice: 380,
    trending: false,
    rating: 4.8,
    reviewCount: 94
  },
  {
    id: "persona-7",
    name: "HAT",
    brand: "PERSONA",
    category: "Accessories",
    images: [personaHat],
    description: "Black and white baseball cap with PERSONA branding. Adjustable fit.",
    retailers: [
      {
        id: "persona-store-7",
        name: "PERSONA STORE",
        price: 120,
        originalPrice: 120,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 120,
    highestPrice: 120,
    trending: true,
    rating: 4.9,
    reviewCount: 312
  },
  {
    id: "persona-8",
    name: "SUNGLASSES",
    brand: "PERSONA",
    category: "Accessories",
    images: [personaSunglasses],
    description: "Premium sunglasses with PERSONA signature design. UV protection with luxury aesthetics.",
    retailers: [
      {
        id: "persona-store-8",
        name: "PERSONA STORE",
        price: 280,
        originalPrice: 280,
        availability: "In Stock",
        link: "#"
      }
    ],
    lowestPrice: 280,
    highestPrice: 280,
    trending: true,
    rating: 4.9,
    reviewCount: 187
  }
];

export default function LuxuryMarketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  // IMPORTANT: selectedProduct must start as null to show the product grid
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState("popularity");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  
  // CRITICAL: Ensure selectedProduct is absolutely null on mount
  useEffect(() => {
    // Force clear any selected product on component mount
    setSelectedProduct(null);
  }, []);
  
  // Additional safeguard - clear selectedProduct if it's somehow set
  useEffect(() => {
    if (selectedProduct && selectedProduct.id === 'persona-7') {
      // PERSONA HAT auto-selection prevented
      setSelectedProduct(null);
    }
  }, [selectedProduct]);
  
  // Fetch real products from API
  const { data: apiProductsData, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['/api/luxury-marketplace/search', searchQuery, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('q', searchQuery || 'luxury fashion');
      params.append('limit', '60');
      
      const response = await fetch(`/api/luxury-marketplace/search?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      return data;
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
  
  // Transform API products to match our Product interface
  const apiProducts: Product[] = apiProductsData?.products?.map((p: any) => ({
    id: p.id || `product-${Math.random()}`,
    name: p.name || p.title || 'Luxury Item',
    brand: p.brand || p.merchant || 'Designer Brand',
    category: p.category || 'Fashion',
    images: Array.isArray(p.images) ? p.images : (p.image ? [p.image] : ['https://via.placeholder.com/400']),
    description: p.description || 'Premium luxury item from our curated collection',
    retailers: p.retailers || [{
      id: 'retailer-1',
      name: p.merchant || 'Luxury Store',
      price: p.price || 999,
      originalPrice: p.originalPrice || p.price || 999,
      availability: p.inStock !== false ? 'In Stock' : 'Out of Stock',
      link: p.link || '#'
    }],
    lowestPrice: p.price || 999,
    highestPrice: p.originalPrice || p.price || 999,
    priceDropPercentage: p.discount,
    trending: p.trending || false,
    rating: p.rating || 4.5,
    reviewCount: p.reviewCount || 0
  })) || [];
  
  // Combine PERSONA products with API products (PERSONA first for prominence)
  const allProducts = [...personaProducts, ...apiProducts];
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [visualSearchModal, setVisualSearchModal] = useState(false);
  const [styleQuizModal, setStyleQuizModal] = useState(false);
  const [askSophiaModal, setAskSophiaModal] = useState(false);
  const [filtersModal, setFiltersModal] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [showDashboardModal, setShowDashboardModal] = useState(false);
  const [reservedItems, setReservedItems] = useState<Set<string>>(new Set());
  const [followedBrands, setFollowedBrands] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  // Reservation mutations
  const createReservation = useMutation({
    mutationFn: async (data: { itemId: string; itemName: string; deposit: number; brand: string }) => {
      const response = await apiRequest('POST', '/api/reservations', data);
      return response.json();
    },
    onSuccess: (data, variables) => {
      setReservedItems(prev => new Set(Array.from(prev).concat(variables.itemId)));
      queryClient.invalidateQueries({ queryKey: ['/api/reservations'] });
      
      // Show detailed success notification
      toast({
        title: "🎉 Reservation Secured!",
        description: (
          <div className="space-y-2">
            <div className="font-semibold">{variables.itemName} - ${variables.deposit} deposit charged</div>
            <div className="text-sm space-y-1">
              <div>✓ Guaranteed allocation secured</div>
              <div>✓ 48-hour early access confirmed</div>
              <div>✓ Priority shipping included</div>
              <div>✓ Email notifications activated</div>
            </div>
            <div className="text-xs text-gray-600 mt-2">
              Confirmation details sent to your email
            </div>
          </div>
        ),
      });

      // Trigger confetti or celebration effect
      setTimeout(() => {
        toast({
          title: "🔔 What's Next?",
          description: `We'll email you 48 hours before ${variables.itemName} releases. You'll have exclusive early access to complete your purchase.`,
        });
      }, 3000);
    },
    onError: (error) => {
      toast({
        title: "Reservation Failed",
        description: "Unable to process reservation. Please try again.",
        variant: "destructive"
      });
    }
  });

  const followBrand = useMutation({
    mutationFn: async (data: { brandName: string; preference?: string }) => {
      const response = await apiRequest('POST', '/api/brands/follow', data);
      return response.json();
    },
    onSuccess: (data, variables) => {
      setFollowedBrands(prev => new Set(Array.from(prev).concat(variables.brandName)));
      
      // Show detailed success notification with brand-specific benefits
      toast({
        title: `🎉 Now Following ${variables.brandName}!`,
        description: (
          <div className="space-y-2">
            <div className="font-semibold">Welcome to exclusive {variables.brandName} access</div>
            <div className="text-sm space-y-1">
              <div>🔔 Instant notifications for new releases</div>
              <div>⚡ 24-hour early access to all drops</div>
              <div>💎 Exclusive member-only pieces</div>
              <div>📧 Weekly style inspiration emails</div>
              <div>🎁 Birthday month special offers</div>
            </div>
            <div className="text-xs text-gray-600 mt-2">
              Notification preferences saved to your profile
            </div>
          </div>
        ),
      });

      // Follow-up notification with brand insights and upcoming events
      setTimeout(() => {
        const brandInsights = {
          "THE ROW": {
            info: "Known for minimalist luxury - next drop expected in 3 weeks",
            upcoming: "Spring 2025 Preview Event: March 10th",
            discount: "New followers get 10% off first purchase",
            followers: "Join 47K+ VIP members"
          },
          "TOTÊME": {
            info: "Scandinavian elegance - 15% off for new followers this month",
            upcoming: "Stockholm Fashion Week Exclusive: February 28th", 
            discount: "Welcome offer: Free shipping + returns",
            followers: "Join 32K+ fashion insiders"
          },
          "KHAITE": {
            info: "Modern American luxury - VIP preview event invitation coming soon",
            upcoming: "NYC Flagship Opening: April 15th",
            discount: "Early access to sample sale",
            followers: "Join 28K+ luxury enthusiasts"
          }
        };
        
        const brand = brandInsights[variables.brandName as keyof typeof brandInsights];
        if (brand) {
          toast({
            title: `🎯 ${variables.brandName} VIP Perks Activated`,
            description: (
              <div className="space-y-2">
                <div className="text-sm font-medium">{brand.info}</div>
                <div className="space-y-1 text-xs">
                  <div>📅 {brand.upcoming}</div>
                  <div>🎁 {brand.discount}</div>
                  <div>👥 {brand.followers}</div>
                </div>
                <div className="text-xs text-gray-600 pt-1">
                  Check your email for exclusive welcome offer
                </div>
              </div>
            ),
          });
        }
      }, 2500);

      // Third notification with personalized recommendations
      setTimeout(() => {
        toast({
          title: `✨ Personalized ${variables.brandName} Picks`,
          description: `Based on your style profile, we've curated 5 pieces from ${variables.brandName} just for you. Check your recommendations tab!`,
        });
      }, 5000);
    },
    onError: (error) => {
      toast({
        title: "Following Failed",
        description: "Unable to follow brand. Please check your connection and try again.",
        variant: "destructive"
      });
    }
  });


  // Use combined products (PERSONA + API)
  const products = allProducts.filter((product) => {
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
      );
    }
    // Filter by tab
    if (activeTab === 'trending') {
      return product.trending;
    } else if (activeTab === 'jackets') {
      return product.category.toLowerCase() === 'jackets';
    } else if (activeTab === 'accessories') {
      return product.category.toLowerCase() === 'accessories';
    } else if (activeTab === 'hoodies') {
      return product.category.toLowerCase() === 'hoodies';
    } else if (activeTab === 'tshirts') {
      return product.category.toLowerCase() === 't-shirts' || product.category.toLowerCase() === 'tshirts';
    }
    // Filter by selected category
    if (selectedCategory && selectedCategory !== 'all') {
      if (product.category.toLowerCase() !== selectedCategory.toLowerCase()) return false;
    }
    // Filter by selected brands
    if (selectedBrands.length > 0) {
      if (!selectedBrands.includes(product.brand)) return false;
    }
    // Filter by price range
    if (priceRange[1] < 5000) {
      if (product.lowestPrice < priceRange[0] || product.lowestPrice > priceRange[1]) return false;
    }
    return true;
  });
  
  const isLoading = isLoadingProducts;
  
  // Debug: Ensure we're not accidentally selecting a product
  const isProductSelected = selectedProduct !== null && selectedProduct !== undefined;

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
    { id: "jackets", name: "Jackets", count: 3 },
    { id: "hoodies", name: "Hoodies", count: 1 },
    { id: "tshirts", name: "T-Shirts", count: 1 },
    { id: "jeans", name: "Jeans", count: 1 },
    { id: "accessories", name: "Accessories", count: 2 },
    { id: "all", name: "All Items", count: 8 }
  ];

  const trendingBrands = [
    { name: "PERSONA", change: "+25%" },
    { name: "PERSONA Limited", change: "+18%" },
    { name: "PERSONA Essential", change: "+15%" },
    { name: "PERSONA Collection", change: "+12%" },
    { name: "PERSONA Exclusive", change: "+10%" }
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
              PERSONA
            </motion.div>
            
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="h-px bg-black mx-auto mb-8"
            />
            
            <p className="text-lg text-black/70 mb-12 max-w-xl mx-auto font-light leading-relaxed">
              Exclusive PERSONA Collection - Premium Streetwear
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
                  onClick={() => setFiltersModal(true)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-black text-white text-sm font-medium flex items-center gap-2"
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
              <span>EXCLUSIVE DROPS</span>
              <span>•</span>
              <span>8 PREMIUM ITEMS</span>
              <span>•</span>
              <span>LIMITED AVAILABILITY</span>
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
              <p className="text-3xl font-light text-black tracking-wide">8</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Exclusive Items</p>
            </motion.div>
            <div className="w-px h-8 bg-black/10" />
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-light text-black tracking-wide">1</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Premium Brand</p>
            </motion.div>
            <div className="w-px h-8 bg-black/10" />
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="text-center"
            >
              <p className="text-3xl font-light text-black tracking-wide">100%</p>
              <p className="text-xs text-black/60 uppercase tracking-widest mt-2">Authentic</p>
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
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowReservationModal(true)}
                  className="px-4 py-2 bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Reserve Now
                </button>
                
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
              </div>
            </motion.div>

            {/* Enhanced Editorial Selection */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mb-20"
            >
              <div className="bg-black text-white relative overflow-hidden">
                {/* Geometric background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full">
                    <div className="grid grid-cols-12 h-full">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="border-r border-white/20 h-full" />
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-12 right-12 w-64 h-px bg-white transform rotate-45" />
                  <div className="absolute bottom-12 left-12 w-64 h-px bg-white transform -rotate-45" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/20 rotate-45" />
                </div>
                
                <div className="relative px-8 py-12 md:px-16 md:py-16">
                  <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.8, duration: 0.5 }}
                    >
                      <h2 className="text-3xl font-extralight mb-4 tracking-[0.15em]">
                        EDITORIAL SELECTION
                      </h2>
                      
                      <p className="text-white/80 font-light max-w-lg mx-auto leading-relaxed mb-8">
                        Curated by our fashion editors: exceptional pieces that represent contemporary luxury
                      </p>
                      
                      {/* Featured brands showcase */}
                      <div className="flex items-center justify-center gap-6 text-sm text-white/60 uppercase tracking-widest mb-8">
                        <span>PERSONA</span>
                        <span>•</span>
                        <span>PYER MOSS</span>
                        <span>•</span>
                        <span>THE ROW</span>
                        <span>•</span>
                        <span>TOTÊME</span>
                      </div>

                      {/* Call to Action */}
                      <div className="flex items-center justify-center gap-4">
                        <button className="bg-white text-black px-6 py-2 text-sm font-medium tracking-wider transition-all duration-300">
                          EXPLORE COLLECTION
                        </button>
                        <button className="border border-white text-white px-6 py-2 text-sm font-medium tracking-wider transition-all duration-300">
                          VIEW EDITORIAL
                        </button>
                      </div>
                    </motion.div>
                  </div>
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
                  <button 
                    className="px-4 py-2 border border-black/20 text-sm flex items-center gap-2"
                    onClick={() => setStyleQuizModal(true)}
                  >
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
                    
                    <button 
                      className="w-full py-2 bg-black text-white text-xs font-medium"
                      onClick={() => setAskSophiaModal(true)}
                    >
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

            {/* Products Grid - Always show when not loading */}
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-8 h-8 border-2 border-black/20 border-t-black animate-spin" />
              </div>
            ) : products.length > 0 ? (
              <div 
                data-testid="products-grid"
                className={cn(
                viewMode === "grid" 
                  ? "grid grid-cols-2 md:grid-cols-3 gap-6" 
                  : "space-y-4"
              )}>
                {products.map((product, index) => {
                  const isWishlisted = wishlist.has(product.id);
                  const lowestRetailer = product.retailers?.[0];
                  const hasRetailers = product.retailers && product.retailers.length > 0;
                  
                  const imageUrl = product.images[0];
                  
                  return viewMode === "grid" ? (
                    // Grid View - Minimalistic Design
                    <motion.div 
                      key={product.id}
                      data-testid={`product-card-${product.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: Math.min(0.05 * index, 0.3) }}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="bg-white border border-black/5 hover:border-black/20 transition-all duration-300 cursor-pointer group"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // Only set selected product on user click
                        if (product && product.id) {
                          setSelectedProduct(product);
                        }
                      }}
                    >
                      <div className="relative aspect-[3/4] bg-white overflow-hidden">
                        {/* Display PERSONA product image */}
                        <img 
                          src={imageUrl} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        
                        {/* Fashion Intelligence Overlay */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        
                        {/* Clean Product Badge */}
                        <div className="absolute top-4 left-4">
                          <div className="bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-medium">
                            <span className="text-black uppercase tracking-wider">PERSONA</span>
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
                            <h3 
                              data-testid={`product-name-${product.id}`}
                              className="text-sm text-black font-medium leading-snug mb-2">
                              {product.name}
                            </h3>
                            <p className="text-xs text-black/40 leading-relaxed line-clamp-2">
                              {product.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between pt-2 border-t border-black/5">
                            <div className="space-y-1">
                              <div className="flex items-baseline gap-2">
                                <p 
                                  data-testid={`product-price-${product.id}`}
                                  className="text-lg font-light text-black tabular-nums">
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
                          
                          {/* Add to Cart Button */}
                          <div className="pt-3 border-t border-black/5">
                            <button 
                              data-testid={`add-to-cart-${product.id}`}
                              onClick={async (e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                try {
                                  const response = await fetch('/api/cart/add', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                      productId: product.id,
                                      quantity: 1,
                                      product: {
                                        id: product.id,
                                        name: product.name,
                                        brand: product.brand,
                                        price: product.lowestPrice,
                                        image: product.images[0],
                                        category: product.category
                                      }
                                    })
                                  });
                                  const cart = await response.json();
                                  toast({
                                    title: "Added to Cart",
                                    description: `${product.name} has been added to your cart`,
                                  });
                                  // Update cart count if needed
                                  queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
                                } catch (error) {
                                  toast({
                                    title: "Error",
                                    description: "Failed to add item to cart",
                                    variant: "destructive"
                                  });
                                }
                              }}
                              className="w-full py-3 bg-black text-white hover:bg-black/80 transition-colors text-xs font-medium uppercase tracking-wider">
                              Add to Cart - ${product.lowestPrice}
                            </button>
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
                              src={imageUrl} 
                              alt={product.name}
                              className="w-full h-full object-cover transition-all duration-300"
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
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No products found</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Product Detail Modal - Only render when product is explicitly selected */}
      {isProductSelected && selectedProduct && (
        <Dialog 
          open={true} 
          onOpenChange={(open) => {
            if (!open) {
              setSelectedProduct(null);
            }
          }}>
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
                      className="w-full h-full object-cover transition-all duration-300"
                    />
                  </div>
                  
                  {/* Thumbnail showing same image */}
                  <div className="flex gap-2">
                    <div className="w-16 h-16 bg-gray-50 border border-black/20 cursor-pointer">
                      <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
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
                      className="flex-1 py-4 bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors flex items-center justify-center gap-2"
                      onClick={async () => {
                        try {
                          const response = await fetch('/api/cart/add', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              productId: selectedProduct.id,
                              quantity: 1,
                              product: {
                                id: selectedProduct.id,
                                name: selectedProduct.name,
                                brand: selectedProduct.brand,
                                price: selectedProduct.lowestPrice,
                                image: selectedProduct.images[0],
                                category: selectedProduct.category
                              }
                            })
                          });
                          const cart = await response.json();
                          toast({
                            title: "Added to Cart",
                            description: `${selectedProduct.name} has been added to your cart`,
                          });
                          queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
                          setSelectedProduct(null);
                        } catch (error) {
                          toast({
                            title: "Error",
                            description: "Failed to add item to cart",
                            variant: "destructive"
                          });
                        }
                      }}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      ADD TO CART
                    </button>
                    <button
                      className="px-4 py-4 border border-black/20 hover:border-black transition-colors"
                      onClick={() => {
                        if (selectedProduct.retailers?.[0]?.link) {
                          window.open(selectedProduct.retailers[0].link, '_blank');
                        }
                      }}
                    >
                      <ExternalLink className="w-4 h-4 text-black" />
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

      {/* Style Quiz Modal */}
      {styleQuizModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Shuffle className="w-6 h-6 text-purple-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Style Quiz Intelligence</h2>
                  <p className="text-gray-600">Discover your unique style DNA with AI-powered personalized analysis</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setStyleQuizModal(false)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="personality-analysis" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black p-1 m-4">
                  <TabsTrigger value="personality-analysis" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Style DNA
                  </TabsTrigger>
                  <TabsTrigger value="preference-mapping" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Preferences
                  </TabsTrigger>
                  <TabsTrigger value="lifestyle-assessment" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Lifestyle
                  </TabsTrigger>
                  <TabsTrigger value="color-analysis" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Color Profile
                  </TabsTrigger>
                  <TabsTrigger value="body-confidence" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Body Confidence
                  </TabsTrigger>
                  <TabsTrigger value="results-recommendations" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Results
                  </TabsTrigger>
                </TabsList>

                {/* Style DNA Tab */}
                <TabsContent value="personality-analysis" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <FlaskConical className="w-5 h-5 mr-2 text-black" />
                          Style Personality Assessment
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Core Style Archetype</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  archetype: 'Classic Minimalist',
                                  description: 'Clean lines, neutral colors, timeless pieces',
                                  percentage: 35,
                                  traits: ['Sophisticated', 'Understated', 'Quality-focused']
                                },
                                {
                                  archetype: 'Creative Bohemian',
                                  description: 'Artistic flair, mixed patterns, unique textures',
                                  percentage: 25,
                                  traits: ['Expressive', 'Free-spirited', 'Artistic']
                                },
                                {
                                  archetype: 'Modern Trendsetter',
                                  description: 'Fashion-forward, bold choices, statement pieces',
                                  percentage: 20,
                                  traits: ['Confident', 'Experimental', 'Trend-aware']
                                },
                                {
                                  archetype: 'Refined Elegance',
                                  description: 'Polished looks, luxury fabrics, feminine details',
                                  percentage: 20,
                                  traits: ['Graceful', 'Polished', 'Traditional']
                                }
                              ].map((style, index) => (
                                <div key={index} className="p-3 bg-gray-50 border-2 border-gray-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-black">{style.archetype}</h5>
                                    <span className="text-black font-bold">{style.percentage}%</span>
                                  </div>
                                  <p className="text-xs text-gray-700 mb-2">{style.description}</p>
                                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${style.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="flex flex-wrap gap-1">
                                    {style.traits.map((trait, i) => (
                                      <Badge key={i} className="bg-white border border-black text-black text-xs">{trait}</Badge>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Quiz Progress</h4>
                            <div className="space-y-2">
                              {[
                                { section: 'Style Preferences', completed: true, score: '8/8' },
                                { section: 'Lifestyle Questions', completed: true, score: '6/6' },
                                { section: 'Color Preferences', completed: false, score: '3/7' },
                                { section: 'Body Shape Analysis', completed: false, score: '0/5' }
                              ].map((section, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-300 rounded">
                                  <span className="text-black text-sm">{section.section}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-black font-medium text-sm">{section.score}</span>
                                    <div className={`w-2 h-2 rounded-full ${
                                      section.completed ? 'bg-black' : 'bg-gray-300'
                                    }`} />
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
                          <Users className="w-5 h-5 mr-2 text-black" />
                          Celebrity Style Matches
                        </h3>
                        
                        <div className="space-y-4">
                          {[
                            {
                              celebrity: 'Zendaya',
                              match: '94%',
                              style: 'Bold & Experimental',
                              description: 'Fearless fashion choices with artistic flair',
                              image: '👑',
                              signature: 'Statement pieces, color blocking, avant-garde'
                            },
                            {
                              celebrity: 'Hailey Bieber',
                              match: '89%',
                              style: 'Effortless Chic',
                              description: 'Minimalist approach with modern edge',
                              image: '✨',
                              signature: 'Neutral tones, sleek silhouettes, casual luxury'
                            },
                            {
                              celebrity: 'Blake Lively',
                              match: '76%',
                              style: 'Classic Elegance',
                              description: 'Timeless sophistication with feminine touches',
                              image: '🌹',
                              signature: 'Tailored pieces, rich fabrics, vintage inspired'
                            }
                          ].map((match, index) => (
                            <div key={index} className="p-4 border-2 border-black rounded bg-white">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className="text-2xl">{match.image}</div>
                                  <div>
                                    <h4 className="font-medium text-black">{match.celebrity}</h4>
                                    <p className="text-sm text-gray-600">{match.style}</p>
                                  </div>
                                </div>
                                <Badge className="bg-white border border-black text-black">{match.match} Match</Badge>
                              </div>
                              <p className="text-xs text-gray-700 mb-2">{match.description}</p>
                              <p className="text-xs text-gray-600 italic">{match.signature}</p>
                              
                              <div className="flex space-x-2 mt-3">
                                <Button size="sm" className="flex-1 bg-black text-white text-xs">
                                  <Eye className="w-3 h-3 mr-1" />
                                  View Style Guide
                                </Button>
                                <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                  <ShoppingBag className="w-3 h-3 mr-1" />
                                  Shop Look
                                </Button>
                              </div>
                            </div>
                          ))}

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Style Evolution Insights</h4>
                            <ul className="text-sm text-gray-700 space-y-1">
                              <li>• Your style has become 23% more minimalist over time</li>
                              <li>• Strong preference for neutral color palettes</li>
                              <li>• Investment in quality over quantity approach</li>
                              <li>• Emerging interest in sustainable fashion</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Preferences Tab */}
                <TabsContent value="preference-mapping" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Heart className="w-5 h-5 mr-2 text-black" />
                          Fashion Preferences Quiz
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Current Question</h4>
                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                                <h5 className="font-medium text-black mb-3">
                                  What's your ideal weekend outfit?
                                </h5>
                                <div className="space-y-2">
                                  {[
                                    'Oversized sweater and tailored trousers',
                                    'Flowing maxi dress with statement accessories',
                                    'Structured blazer with designer jeans',
                                    'Casual jumpsuit with sneakers',
                                    'Vintage band tee and leather jacket'
                                  ].map((option, index) => (
                                    <label key={index} className="flex items-center space-x-3 p-2 bg-white border border-gray-200 rounded cursor-pointer">
                                      <input type="radio" name="weekend-outfit" className="text-black" />
                                      <span className="text-sm text-black">{option}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="border-black text-black text-sm">
                                  <ArrowUpRight className="w-4 h-4 mr-1" />
                                  Previous
                                </Button>
                                <Button className="bg-black text-white text-sm">
                                  Next Question
                                  <ArrowUpRight className="w-4 h-4 ml-1" />
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Quiz Categories</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { category: 'Silhouettes', completed: true },
                                { category: 'Textures', completed: true },
                                { category: 'Patterns', completed: false },
                                { category: 'Occasions', completed: false },
                                { category: 'Accessories', completed: false },
                                { category: 'Seasonal', completed: false }
                              ].map((cat, index) => (
                                <div key={index} className={`p-2 border-2 rounded text-center text-xs ${
                                  cat.completed 
                                    ? 'bg-black text-white border-black' 
                                    : 'bg-white text-black border-gray-300'
                                }`}>
                                  <div className="flex items-center justify-center space-x-1">
                                    <span>{cat.category}</span>
                                    {cat.completed && <span>✓</span>}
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
                        <h3 className="text-lg font-semibold text-black mb-4">Preference Insights</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Style Tendencies</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  preference: 'Comfort Level',
                                  current: 'High Priority',
                                  percentage: 85,
                                  insight: 'You prefer pieces that feel as good as they look'
                                },
                                {
                                  preference: 'Color Boldness',
                                  current: 'Moderate',
                                  percentage: 45,
                                  insight: 'Neutral base with occasional color pops'
                                },
                                {
                                  preference: 'Pattern Mixing',
                                  current: 'Conservative',
                                  percentage: 25,
                                  insight: 'Prefer solid colors and simple patterns'
                                },
                                {
                                  preference: 'Trend Following',
                                  current: 'Selective',
                                  percentage: 60,
                                  insight: 'Adopt trends that align with personal style'
                                }
                              ].map((pref, index) => (
                                <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-black">{pref.preference}</h5>
                                    <span className="text-black font-bold">{pref.current}</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                                    <div 
                                      className="bg-black h-2 rounded-full" 
                                      style={{ width: `${pref.percentage}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-xs text-gray-700">{pref.insight}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Shopping Behavior</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-700">Budget Focus:</span>
                                <span className="text-black font-medium">Quality Investment</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Purchase Frequency:</span>
                                <span className="text-black font-medium">Curated Selection</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Brand Loyalty:</span>
                                <span className="text-black font-medium">Moderate</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Sustainability:</span>
                                <span className="text-black font-medium">Important Factor</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Personalized Recommendations</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center space-x-2">
                                <Sparkles className="w-3 h-3 text-black" />
                                <span className="text-gray-700">Focus on timeless, versatile pieces</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Sparkles className="w-3 h-3 text-black" />
                                <span className="text-gray-700">Build capsule wardrobe with neutral base</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Sparkles className="w-3 h-3 text-black" />
                                <span className="text-gray-700">Add texture through fabric choices</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Sparkles className="w-3 h-3 text-black" />
                                <span className="text-gray-700">Invest in quality accessories</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Lifestyle Tab */}
                <TabsContent value="lifestyle-assessment" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Activity className="w-5 h-5 mr-2 text-black" />
                          Lifestyle Analysis
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Daily Activities</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  activity: 'Professional Work',
                                  time: '8 hours/day',
                                  style: 'Business Professional',
                                  needs: ['Structured pieces', 'Quality fabrics', 'Wrinkle-resistant']
                                },
                                {
                                  activity: 'Social Events',
                                  time: '2-3 evenings/week',
                                  style: 'Smart Casual',
                                  needs: ['Versatile pieces', 'Day-to-night', 'Comfortable heels']
                                },
                                {
                                  activity: 'Weekend Leisure',
                                  time: '2 days/week',
                                  style: 'Relaxed Chic',
                                  needs: ['Comfortable fits', 'Easy care', 'Athleisure options']
                                },
                                {
                                  activity: 'Travel',
                                  time: '1-2 times/month',
                                  style: 'Travel Smart',
                                  needs: ['Packable items', 'Mix & match', 'Multi-climate']
                                }
                              ].map((lifestyle, index) => (
                                <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-black">{lifestyle.activity}</h5>
                                    <div className="text-right">
                                      <p className="text-black font-bold text-sm">{lifestyle.time}</p>
                                      <p className="text-gray-600 text-xs">{lifestyle.style}</p>
                                    </div>
                                  </div>
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {lifestyle.needs.map((need, i) => (
                                      <Badge key={i} className="bg-white border border-black text-black text-xs">{need}</Badge>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-2">Climate & Location</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-700">Primary Location:</span>
                                <span className="text-black font-medium">Urban Metropolitan</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Climate:</span>
                                <span className="text-black font-medium">Four Seasons</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Transportation:</span>
                                <span className="text-black font-medium">Walking + Public Transit</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-700">Storage Space:</span>
                                <span className="text-black font-medium">Moderate</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Wardrobe Optimization</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-white border-2 border-black rounded">
                            <h4 className="font-medium text-black mb-3">Wardrobe Analysis</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-black">89</p>
                                  <p className="text-xs text-gray-600">Total Pieces</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-black">67%</p>
                                  <p className="text-xs text-gray-600">Utilization Rate</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-black">23</p>
                                  <p className="text-xs text-gray-600">Outfit Combos</p>
                                </div>
                                <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded">
                                  <p className="text-2xl font-bold text-black">12</p>
                                  <p className="text-xs text-gray-600">Gap Items</p>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-gray-300">
                                <h5 className="font-medium text-black mb-2">Category Breakdown</h5>
                                <div className="space-y-1">
                                  {[
                                    { category: 'Tops', count: 24, utilization: 78 },
                                    { category: 'Bottoms', count: 18, utilization: 85 },
                                    { category: 'Outerwear', count: 12, utilization: 45 },
                                    { category: 'Dresses', count: 15, utilization: 60 },
                                    { category: 'Shoes', count: 20, utilization: 40 }
                                  ].map((cat, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                      <span className="text-sm text-gray-700">{cat.category} ({cat.count})</span>
                                      <div className="flex items-center space-x-2">
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                          <div 
                                            className="bg-black h-2 rounded-full" 
                                            style={{ width: `${cat.utilization}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-sm text-black font-medium">{cat.utilization}%</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-2">Optimization Recommendations</h4>
                            <div className="space-y-2">
                              {[
                                {
                                  type: 'Add',
                                  item: 'Structured blazer in navy',
                                  reason: 'Increase professional outfit options',
                                  priority: 'High'
                                },
                                {
                                  type: 'Replace',
                                  item: '3 rarely-worn graphic tees',
                                  reason: 'Low utilization, style evolution',
                                  priority: 'Medium'
                                },
                                {
                                  type: 'Add',
                                  item: 'Versatile midi dress',
                                  reason: 'Bridge casual-formal occasions',
                                  priority: 'High'
                                }
                              ].map((rec, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                                  <div>
                                    <div className="flex items-center space-x-2">
                                      <Badge className={`text-xs ${
                                        rec.type === 'Add' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                      }`}>
                                        {rec.type}
                                      </Badge>
                                      <span className="text-sm font-medium text-yellow-800">{rec.item}</span>
                                    </div>
                                    <p className="text-xs text-yellow-700">{rec.reason}</p>
                                  </div>
                                  <Badge className={`text-xs ${
                                    rec.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                                  }`}>
                                    {rec.priority}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                            <Button size="sm" className="w-full mt-2 bg-yellow-600 text-white text-xs">
                              <ShoppingBag className="w-3 h-3 mr-1" />
                              Shop Recommended Items
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Color Profile Tab */}
                <TabsContent value="color-analysis" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Palette className="w-5 h-5 mr-2 text-pink-500" />
                          Personal Color Analysis
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-3">Color Season Analysis</h4>
                            <div className="space-y-3">
                              <div className="text-center p-4 bg-white border-2 border-pink-300 rounded">
                                <h5 className="text-xl font-bold text-pink-800 mb-2">Deep Autumn</h5>
                                <p className="text-sm text-pink-700 mb-3">Warm undertones with rich, deep coloring</p>
                                <div className="flex justify-center space-x-2 mb-3">
                                  {['#8B4513', '#654321', '#2F4F2F', '#800000', '#DAA520'].map((color, index) => (
                                    <div 
                                      key={index}
                                      className="w-8 h-8 rounded-full border-2 border-pink-400"
                                      style={{ backgroundColor: color }}
                                    />
                                  ))}
                                </div>
                                <Badge className="bg-pink-100 text-pink-800">94% Confidence</Badge>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-white border border-pink-300 rounded">
                                  <h6 className="font-medium text-pink-800 mb-2">Best Colors</h6>
                                  <div className="grid grid-cols-3 gap-1">
                                    {['#8B4513', '#654321', '#2F4F2F', '#800000', '#B8860B', '#556B2F'].map((color, index) => (
                                      <div 
                                        key={index}
                                        className="w-6 h-6 rounded border border-pink-300"
                                        style={{ backgroundColor: color }}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <div className="p-3 bg-white border border-pink-300 rounded">
                                  <h6 className="font-medium text-pink-800 mb-2">Avoid Colors</h6>
                                  <div className="grid grid-cols-3 gap-1">
                                    {['#FFB6C1', '#87CEEB', '#DDA0DD', '#F0E68C', '#98FB98', '#F5DEB3'].map((color, index) => (
                                      <div 
                                        key={index}
                                        className="w-6 h-6 rounded border border-pink-300 opacity-50"
                                        style={{ backgroundColor: color }}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Undertone Analysis</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-orange-700">Skin Undertone:</span>
                                <span className="text-orange-800 font-medium">Warm Golden</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Hair Color Base:</span>
                                <span className="text-orange-800 font-medium">Rich Brown</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Eye Color:</span>
                                <span className="text-orange-800 font-medium">Deep Brown</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-700">Contrast Level:</span>
                                <span className="text-orange-800 font-medium">Medium-High</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Color Psychology & Impact</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Color Psychology Profile</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  color: 'Deep Forest Green',
                                  hex: '#2F4F2F',
                                  psychology: 'Confidence & Stability',
                                  occasion: 'Professional meetings, leadership roles',
                                  effect: 'Projects authority and trustworthiness'
                                },
                                {
                                  color: 'Rich Burgundy',
                                  hex: '#800000',
                                  psychology: 'Sophistication & Power',
                                  occasion: 'Evening events, important presentations',
                                  effect: 'Creates memorable, refined impression'
                                },
                                {
                                  color: 'Warm Camel',
                                  hex: '#C19A6B',
                                  psychology: 'Approachability & Warmth',
                                  occasion: 'Casual meetings, creative environments',
                                  effect: 'Encourages open communication'
                                }
                              ].map((colorData, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <div 
                                      className="w-6 h-6 rounded-full border border-blue-400"
                                      style={{ backgroundColor: colorData.hex }}
                                    />
                                    <div>
                                      <h5 className="font-medium text-blue-800">{colorData.color}</h5>
                                      <p className="text-blue-600 text-xs">{colorData.psychology}</p>
                                    </div>
                                  </div>
                                  <p className="text-xs text-blue-700 mb-1"><strong>Best for:</strong> {colorData.occasion}</p>
                                  <p className="text-xs text-blue-600 italic">{colorData.effect}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Seasonal Color Recommendations</h4>
                            <div className="space-y-2">
                              {[
                                { season: 'Spring', colors: ['Forest Green', 'Rust Orange', 'Golden Brown'] },
                                { season: 'Summer', colors: ['Navy Blue', 'Cream White', 'Soft Camel'] },
                                { season: 'Fall', colors: ['Deep Burgundy', 'Rich Cognac', 'Olive Green'] },
                                { season: 'Winter', colors: ['Charcoal Gray', 'Deep Plum', 'Warm Black'] }
                              ].map((season, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <span className="text-green-700 font-medium text-sm">{season.season}</span>
                                  <div className="flex items-center space-x-1">
                                    {season.colors.map((color, i) => (
                                      <span key={i} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                        {color}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Color Combination Guide</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-purple-700">Monochromatic:</span>
                                <span className="text-purple-800 font-medium">Different shades of same color</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Complementary:</span>
                                <span className="text-purple-800 font-medium">Opposite colors on wheel</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Analogous:</span>
                                <span className="text-purple-800 font-medium">Adjacent colors</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Your Best:</span>
                                <span className="text-purple-800 font-medium">Warm earth tones</span>
                              </div>
                            </div>
                            
                            <Button size="sm" className="w-full mt-2 bg-purple-600 text-white text-xs">
                              <Palette className="w-3 h-3 mr-1" />
                              Generate Color Palette
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Body Confidence Tab */}
                <TabsContent value="body-confidence" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Crown className="w-5 h-5 mr-2 text-gold-500" />
                          Body Confidence & Fit
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Silhouette Analysis</h4>
                            <div className="space-y-3">
                              <div className="text-center p-3 bg-white border border-yellow-300 rounded">
                                <h5 className="font-medium text-yellow-800 mb-2">Your Body Type</h5>
                                <div className="space-y-2">
                                  <div className="w-16 h-20 mx-auto bg-yellow-100 border-2 border-yellow-400 rounded-lg flex items-center justify-center">
                                    <span className="text-yellow-800 font-bold">H</span>
                                  </div>
                                  <p className="text-sm text-yellow-700">Rectangle/Athletic</p>
                                  <p className="text-xs text-yellow-600">Balanced proportions with minimal waist definition</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="p-2 bg-white border border-yellow-300 rounded">
                                  <h6 className="font-medium text-yellow-800 text-xs mb-1">Measurements</h6>
                                  <div className="space-y-1 text-xs">
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Bust:</span>
                                      <span className="text-yellow-800">36"</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Waist:</span>
                                      <span className="text-yellow-800">32"</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Hips:</span>
                                      <span className="text-yellow-800">37"</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="p-2 bg-white border border-yellow-300 rounded">
                                  <h6 className="font-medium text-yellow-800 text-xs mb-1">Proportions</h6>
                                  <div className="space-y-1 text-xs">
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Shoulders:</span>
                                      <span className="text-yellow-800">Balanced</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Waist:</span>
                                      <span className="text-yellow-800">Straight</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-yellow-700">Torso:</span>
                                      <span className="text-yellow-800">Long</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Flattering Silhouettes</h4>
                            <div className="space-y-2">
                              {[
                                { style: 'A-line dresses', effect: 'Creates waist definition' },
                                { style: 'Belted coats', effect: 'Adds curves and structure' },
                                { style: 'High-waisted bottoms', effect: 'Elongates legs' },
                                { style: 'Wrap tops', effect: 'Creates feminine silhouette' }
                              ].map((style, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <span className="text-green-700 font-medium text-sm">{style.style}</span>
                                  <span className="text-green-600 text-xs">{style.effect}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Styling Strategies</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Enhancement Techniques</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  technique: 'Create Curves',
                                  methods: ['Belted pieces', 'Peplum tops', 'Layered accessories'],
                                  goal: 'Add definition to straight silhouette'
                                },
                                {
                                  technique: 'Elongate Figure',
                                  methods: ['Vertical lines', 'High-low hemlines', 'Pointed-toe shoes'],
                                  goal: 'Create length and flow'
                                },
                                {
                                  technique: 'Add Visual Interest',
                                  methods: ['Textured fabrics', 'Strategic patterns', 'Statement jewelry'],
                                  goal: 'Create focal points and dimension'
                                }
                              ].map((strategy, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <h5 className="font-medium text-blue-800 mb-1">{strategy.technique}</h5>
                                  <p className="text-xs text-blue-700 mb-2">{strategy.goal}</p>
                                  <div className="flex flex-wrap gap-1">
                                    {strategy.methods.map((method, i) => (
                                      <Badge key={i} className="bg-blue-100 text-blue-800 text-xs">{method}</Badge>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-red-50 border border-red-200 rounded">
                            <h4 className="font-medium text-red-800 mb-2">Fit Guidelines</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-red-700">Tops:</span>
                                <span className="text-red-800 font-medium">Fitted through torso</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-red-700">Bottoms:</span>
                                <span className="text-red-800 font-medium">High or mid-rise</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-red-700">Dresses:</span>
                                <span className="text-red-800 font-medium">Defined waistline</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-red-700">Jackets:</span>
                                <span className="text-red-800 font-medium">Tailored, not boxy</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Confidence Boosters</h4>
                            <ul className="text-sm text-purple-700 space-y-1">
                              <li>• Focus on fit over size - tailoring makes everything better</li>
                              <li>• Use accessories to define your waist</li>
                              <li>• Choose fabrics that feel good against your skin</li>
                              <li>• Remember: confidence is your best accessory</li>
                            </ul>
                            
                            <Button size="sm" className="w-full mt-3 bg-purple-600 text-white text-xs">
                              <Heart className="w-3 h-3 mr-1" />
                              Book Personal Styling Session
                            </Button>
                          </div>

                          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                            <h4 className="font-medium text-gray-800 mb-2">Size & Fit Tools</h4>
                            <div className="grid grid-cols-2 gap-2">
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                                <Search className="w-3 h-3 mr-1" />
                                Size Calculator
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                                <Camera className="w-3 h-3 mr-1" />
                                Virtual Try-On
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                                <Activity className="w-3 h-3 mr-1" />
                                Fit Predictor
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 text-xs">
                                <Users className="w-3 h-3 mr-1" />
                                Style Community
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Results Tab */}
                <TabsContent value="results-recommendations" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Star className="w-5 h-5 mr-2 text-gold-500" />
                          Your Style Profile Results
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3 text-center">Complete Style Analysis</h4>
                            <div className="text-center mb-4">
                              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mb-3">
                                <span className="text-2xl font-bold text-white">A+</span>
                              </div>
                              <h5 className="text-lg font-bold text-purple-800">Style IQ: 156</h5>
                              <p className="text-sm text-purple-600">Sophisticated & Confident</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                <p className="text-lg font-bold text-purple-800">94%</p>
                                <p className="text-xs text-purple-600">Style Consistency</p>
                              </div>
                              <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                <p className="text-lg font-bold text-purple-800">89%</p>
                                <p className="text-xs text-purple-600">Trend Awareness</p>
                              </div>
                              <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                <p className="text-lg font-bold text-purple-800">76%</p>
                                <p className="text-xs text-purple-600">Color Confidence</p>
                              </div>
                              <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                <p className="text-lg font-bold text-purple-800">92%</p>
                                <p className="text-xs text-purple-600">Fit Knowledge</p>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <h6 className="font-medium text-purple-800 text-sm">Key Strengths</h6>
                              <div className="flex flex-wrap gap-1">
                                {['Quality Investment', 'Classic Taste', 'Color Harmony', 'Fit Awareness'].map((strength, index) => (
                                  <Badge key={index} className="bg-green-100 text-green-800 text-xs">{strength}</Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Growth Opportunities</h4>
                            <div className="space-y-2">
                              {[
                                { area: 'Pattern Mixing', current: 25, target: 50, improvement: 'Experiment with subtle patterns' },
                                { area: 'Trend Integration', current: 60, target: 80, improvement: 'Selective trend adoption' },
                                { area: 'Accessory Styling', current: 45, target: 70, improvement: 'Statement jewelry & bags' }
                              ].map((growth, index) => (
                                <div key={index} className="p-2 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-blue-700 text-sm font-medium">{growth.area}</span>
                                    <span className="text-blue-800 text-xs">{growth.current}% → {growth.target}%</span>
                                  </div>
                                  <div className="w-full bg-blue-200 rounded-full h-1 mb-1">
                                    <div 
                                      className="bg-blue-600 h-1 rounded-full" 
                                      style={{ width: `${growth.current}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-xs text-blue-600">{growth.improvement}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Personalized Recommendations</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Shopping Recommendations</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  item: 'Structured Blazer in Navy',
                                  priority: 'High',
                                  price: '$280-450',
                                  reason: 'Enhances professional wardrobe, perfect for your body type',
                                  brands: ['Theory', 'Equipment', 'COS']
                                },
                                {
                                  item: 'Midi Dress with Belt',
                                  priority: 'High',
                                  price: '$150-300',
                                  reason: 'Creates waist definition, versatile day-to-night',
                                  brands: ['& Other Stories', 'Zara', 'Mango']
                                },
                                {
                                  item: 'Statement Gold Jewelry',
                                  priority: 'Medium',
                                  price: '$80-200',
                                  reason: 'Complements warm undertones, adds visual interest',
                                  brands: ['Monica Vinader', 'Mejuri', 'Gorjana']
                                }
                              ].map((rec, index) => (
                                <div key={index} className="p-3 bg-white border border-green-300 rounded">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <h5 className="font-medium text-green-800">{rec.item}</h5>
                                      <p className="text-green-600 text-xs">{rec.price}</p>
                                    </div>
                                    <Badge className={`text-xs ${
                                      rec.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                      {rec.priority}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-green-700 mb-2">{rec.reason}</p>
                                  <div className="flex flex-wrap gap-1 mb-2">
                                    {rec.brands.map((brand, i) => (
                                      <span key={i} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                        {brand}
                                      </span>
                                    ))}
                                  </div>
                                  <Button size="sm" className="w-full bg-green-600 text-white text-xs">
                                    <Search className="w-3 h-3 mr-1" />
                                    Find Similar Items
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Style Challenges</h4>
                            <div className="space-y-2">
                              {[
                                { challenge: 'Mix two patterns', difficulty: 'Beginner', reward: '10 Style Points' },
                                { challenge: 'Wear a bold color', difficulty: 'Intermediate', reward: '15 Style Points' },
                                { challenge: 'Create 3 outfits from 5 pieces', difficulty: 'Advanced', reward: '25 Style Points' }
                              ].map((challenge, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <div>
                                    <p className="text-orange-800 font-medium text-sm">{challenge.challenge}</p>
                                    <p className="text-orange-600 text-xs">{challenge.difficulty} • {challenge.reward}</p>
                                  </div>
                                  <Button size="sm" variant="outline" className="border-orange-500 text-orange-600 text-xs">
                                    Accept
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Next Steps</h4>
                            <div className="space-y-2">
                              <Button size="sm" className="w-full bg-purple-600 text-white text-xs">
                                <ShoppingBag className="w-3 h-3 mr-1" />
                                Shop Personalized Recommendations
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-purple-500 text-purple-600 text-xs">
                                <Users className="w-3 h-3 mr-1" />
                                Book Styling Session
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-purple-500 text-purple-600 text-xs">
                                <Share2 className="w-3 h-3 mr-1" />
                                Share Style Profile
                              </Button>
                            </div>
                          </div>

                          <div className="p-3 bg-gray-50 border border-gray-200 rounded text-center">
                            <p className="text-sm text-gray-700 mb-2">
                              Your style profile will be updated based on your shopping behavior and feedback.
                            </p>
                            <Button size="sm" variant="outline" className="border-gray-400 text-gray-600 text-xs">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              Retake Quiz in 3 Months
                            </Button>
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

      {/* Ask Sophia AI Style Consultant Modal */}
      {askSophiaModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Brain className="w-6 h-6 text-purple-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Ask Sophia - AI Style Consultant</h2>
                  <p className="text-gray-600">Your personal AI fashion advisor for intelligent style guidance and trend insights</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setAskSophiaModal(false)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="style-advice" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="style-advice" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Style Advice
                  </TabsTrigger>
                  <TabsTrigger value="trend-analysis" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Trend Analysis
                  </TabsTrigger>
                  <TabsTrigger value="outfit-builder" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Outfit Builder
                  </TabsTrigger>
                  <TabsTrigger value="wardrobe-audit" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Wardrobe Audit
                  </TabsTrigger>
                  <TabsTrigger value="shopping-assistant" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Shopping Assistant
                  </TabsTrigger>
                  <TabsTrigger value="style-coaching" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Style Coaching
                  </TabsTrigger>
                </TabsList>

                {/* Style Advice Tab */}
                <TabsContent value="style-advice" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <MessageCircle className="w-5 h-5 mr-2 text-blue-500" />
                          Ask Sophia Anything
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Chat with Your AI Stylist</h4>
                            <div className="space-y-3">
                              <div className="max-h-64 overflow-y-auto space-y-3">
                                {/* Sample conversation */}
                                <div className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-start space-x-2">
                                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                      <span className="text-white text-xs font-bold">S</span>
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm text-blue-800">Hi! I'm Sophia, your AI style consultant. How can I help you elevate your fashion game today?</p>
                                      <p className="text-xs text-blue-600 mt-1">Just now</p>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                                  <div className="flex items-start space-x-2">
                                    <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                                      <span className="text-white text-xs font-bold">Y</span>
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm text-gray-800">I have a job interview next week. What should I wear to make a great impression?</p>
                                      <p className="text-xs text-gray-600 mt-1">2 minutes ago</p>
                                    </div>
                                  </div>
                                </div>

                                <div className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-start space-x-2">
                                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                      <span className="text-white text-xs font-bold">S</span>
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm text-blue-800">Great question! For a job interview, I'd recommend a well-tailored blazer in navy or charcoal, paired with tailored trousers or a midi skirt. Complete the look with classic pumps and minimal jewelry. What industry is the interview for?</p>
                                      <p className="text-xs text-blue-600 mt-1">1 minute ago</p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex space-x-2">
                                <input 
                                  type="text" 
                                  placeholder="Ask Sophia for style advice..."
                                  className="flex-1 px-3 py-2 border border-blue-300 rounded text-sm"
                                />
                                <Button size="sm" className="bg-blue-600 text-white">
                                  <ArrowUpRight className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Quick Style Tips</h4>
                            <div className="space-y-2">
                              {[
                                'Invest in quality basics: white button-down, black trousers, navy blazer',
                                'Mix textures to add visual interest without patterns',
                                'Always ensure proper fit - tailoring makes everything look expensive',
                                'Build around one statement piece per outfit',
                                'Choose shoes that match your outfit\'s formality level'
                              ].map((tip, index) => (
                                <div key={index} className="flex items-start space-x-2">
                                  <Lightbulb className="w-3 h-3 text-green-600 mt-1 flex-shrink-0" />
                                  <span className="text-sm text-green-700">{tip}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Personalized Recommendations</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Style Profile Analysis</h4>
                            <div className="space-y-3">
                              <div className="text-center p-3 bg-white border border-purple-300 rounded">
                                <div className="w-16 h-16 mx-auto bg-purple-500 rounded-full flex items-center justify-center mb-2">
                                  <Crown className="w-8 h-8 text-white" />
                                </div>
                                <h5 className="font-medium text-purple-800 mb-1">Sophisticated Minimalist</h5>
                                <p className="text-xs text-purple-600">Your signature style combines clean lines with luxury details</p>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                  <p className="text-lg font-bold text-purple-800">94%</p>
                                  <p className="text-xs text-purple-600">Style Confidence</p>
                                </div>
                                <div className="text-center p-2 bg-white border border-purple-300 rounded">
                                  <p className="text-lg font-bold text-purple-800">156</p>
                                  <p className="text-xs text-purple-600">Fashion IQ Score</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Today's Recommendations</h4>
                            <div className="space-y-2">
                              {[
                                {
                                  occasion: 'Work Meeting',
                                  suggestion: 'Navy blazer + white silk blouse + tailored trousers',
                                  confidence: '96%'
                                },
                                {
                                  occasion: 'Dinner Date',
                                  suggestion: 'Black midi dress + statement earrings + nude heels',
                                  confidence: '91%'
                                },
                                {
                                  occasion: 'Weekend Casual',
                                  suggestion: 'Cashmere sweater + high-waist jeans + white sneakers',
                                  confidence: '88%'
                                }
                              ].map((rec, index) => (
                                <div key={index} className="p-2 bg-white border border-orange-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-orange-800">{rec.occasion}</span>
                                    <Badge className="bg-orange-100 text-orange-800 text-xs">{rec.confidence}</Badge>
                                  </div>
                                  <p className="text-xs text-orange-700">{rec.suggestion}</p>
                                  <Button size="sm" className="w-full mt-2 bg-orange-600 text-white text-xs">
                                    <Eye className="w-3 h-3 mr-1" />
                                    Visualize Outfit
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Trend Analysis Tab */}
                <TabsContent value="trend-analysis" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                          Current Fashion Trends
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Trending Now</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  trend: 'Oversized Blazers',
                                  growth: '+127%',
                                  description: 'Power dressing with relaxed sophistication',
                                  relevance: 'High',
                                  timeframe: 'Next 3 months'
                                },
                                {
                                  trend: 'Neutral Palettes',
                                  growth: '+89%',
                                  description: 'Beige, cream, and soft brown tones dominating',
                                  relevance: 'Very High',
                                  timeframe: 'Next 6 months'
                                },
                                {
                                  trend: 'Statement Sleeves',
                                  growth: '+72%',
                                  description: 'Dramatic sleeves adding architectural interest',
                                  relevance: 'Medium',
                                  timeframe: 'Next 2 months'
                                },
                                {
                                  trend: 'Sustainable Luxury',
                                  growth: '+156%',
                                  description: 'Eco-conscious high-end fashion choices',
                                  relevance: 'Very High',
                                  timeframe: 'Long-term'
                                }
                              ].map((trend, index) => (
                                <div key={index} className="p-3 bg-white border border-green-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-green-800">{trend.trend}</h5>
                                    <div className="flex items-center space-x-2">
                                      <Badge className="bg-green-100 text-green-800 text-xs">{trend.growth}</Badge>
                                      <Badge className={`text-xs ${
                                        trend.relevance === 'Very High' ? 'bg-red-100 text-red-800' :
                                        trend.relevance === 'High' ? 'bg-orange-100 text-orange-800' :
                                        'bg-blue-100 text-blue-800'
                                      }`}>
                                        {trend.relevance}
                                      </Badge>
                                    </div>
                                  </div>
                                  <p className="text-xs text-green-700 mb-2">{trend.description}</p>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-green-600">{trend.timeframe}</span>
                                    <Button size="sm" variant="outline" className="border-green-500 text-green-600 text-xs">
                                      <ShoppingBag className="w-3 h-3 mr-1" />
                                      Shop Trend
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Trend Predictions</h4>
                            <div className="space-y-2">
                              {[
                                { prediction: 'Y2K Revival will peak in Spring 2024', confidence: '87%' },
                                { prediction: 'Minimalist jewelry will replace statement pieces', confidence: '72%' },
                                { prediction: 'Workwear casual will dominate office fashion', confidence: '91%' },
                                { prediction: 'Bold shoulder silhouettes will emerge', confidence: '68%' }
                              ].map((pred, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                                  <span className="text-sm text-blue-700">{pred.prediction}</span>
                                  <Badge className="bg-blue-100 text-blue-800 text-xs">{pred.confidence}</Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Personal Trend Adaptation</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Trends for Your Style</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  trend: 'Structured Minimalism',
                                  fit: '98%',
                                  how: 'Perfect match for your clean aesthetic',
                                  action: 'Invest in architectural blazers with clean lines'
                                },
                                {
                                  trend: 'Monochromatic Dressing',
                                  fit: '94%',
                                  how: 'Aligns with your preference for simplicity',
                                  action: 'Build tonal outfits in neutrals and navy'
                                },
                                {
                                  trend: 'Sustainable Luxury',
                                  fit: '89%',
                                  how: 'Matches your quality-over-quantity approach',
                                  action: 'Choose timeless pieces from eco-conscious brands'
                                }
                              ].map((adaptation, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-purple-800">{adaptation.trend}</h5>
                                    <Badge className="bg-purple-100 text-purple-800">{adaptation.fit} Fit</Badge>
                                  </div>
                                  <p className="text-xs text-purple-700 mb-2">{adaptation.how}</p>
                                  <p className="text-xs text-purple-600 italic">{adaptation.action}</p>
                                  <Button size="sm" className="w-full mt-2 bg-purple-600 text-white text-xs">
                                    <Target className="w-3 h-3 mr-1" />
                                    Get Specific Items
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-2">Market Intelligence</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Average Price Trends:</span>
                                <span className="text-yellow-800 font-medium">↑ 12% (Luxury)</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Best Time to Buy:</span>
                                <span className="text-yellow-800 font-medium">End of Season Sales</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Investment Pieces:</span>
                                <span className="text-yellow-800 font-medium">Blazers, Coats, Bags</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-yellow-700">Trend Cycles:</span>
                                <span className="text-yellow-800 font-medium">18-24 months</span>
                              </div>
                            </div>

                            <Button size="sm" className="w-full mt-3 bg-yellow-600 text-white text-xs">
                              <Activity className="w-3 h-3 mr-1" />
                              View Market Report
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Outfit Builder Tab */}
                <TabsContent value="outfit-builder" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Layers className="w-5 h-5 mr-2 text-indigo-500" />
                          Smart Outfit Builder
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">Build Your Look</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-3 gap-3">
                                {[
                                  { category: 'Tops', selected: 'Navy Blazer', options: 12 },
                                  { category: 'Bottoms', selected: 'Tailored Trousers', options: 8 },
                                  { category: 'Shoes', selected: 'Black Pumps', options: 15 },
                                  { category: 'Accessories', selected: 'Pearl Earrings', options: 23 },
                                  { category: 'Outerwear', selected: 'Wool Coat', options: 7 },
                                  { category: 'Bags', selected: 'Leather Tote', options: 11 }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-white border border-indigo-300 rounded text-center">
                                    <h5 className="font-medium text-indigo-800 text-sm">{item.category}</h5>
                                    <p className="text-xs text-indigo-600 mt-1">{item.selected}</p>
                                    <p className="text-xs text-indigo-500">{item.options} options</p>
                                    <Button size="sm" variant="outline" className="w-full mt-2 border-indigo-500 text-indigo-600 text-xs">
                                      Change
                                    </Button>
                                  </div>
                                ))}
                              </div>

                              <div className="p-3 bg-white border-2 border-indigo-400 rounded">
                                <h5 className="font-medium text-indigo-800 mb-2">Current Outfit</h5>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-indigo-700">Style Score:</span>
                                  <Badge className="bg-green-100 text-green-800">9.2/10</Badge>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-indigo-700">Total Value:</span>
                                  <span className="text-indigo-800 font-medium">$2,847</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-indigo-700">Occasion:</span>
                                  <span className="text-indigo-800 font-medium">Business Professional</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">AI Suggestions</h4>
                            <div className="space-y-2">
                              {[
                                'Add a statement watch to elevate the professional look',
                                'Consider switching to pointed-toe shoes for elongation',
                                'A silk scarf could add sophisticated color contrast',
                                'Switch to a structured handbag for better proportions'
                              ].map((suggestion, index) => (
                                <div key={index} className="flex items-start space-x-2">
                                  <Sparkles className="w-3 h-3 text-green-600 mt-1 flex-shrink-0" />
                                  <span className="text-sm text-green-700">{suggestion}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Outfit Variations</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Alternative Looks</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  occasion: 'Casual Friday',
                                  items: ['Cashmere Sweater', 'Dark Jeans', 'White Sneakers'],
                                  score: '8.7/10',
                                  vibe: 'Relaxed Professional'
                                },
                                {
                                  occasion: 'Client Dinner',
                                  items: ['Silk Blouse', 'Pencil Skirt', 'Heeled Boots'],
                                  score: '9.1/10',
                                  vibe: 'Sophisticated Elegance'
                                },
                                {
                                  occasion: 'Weekend Event',
                                  items: ['Midi Dress', 'Denim Jacket', 'Block Heels'],
                                  score: '8.9/10',
                                  vibe: 'Effortless Chic'
                                }
                              ].map((variation, index) => (
                                <div key={index} className="p-3 bg-white border border-orange-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-orange-800">{variation.occasion}</h5>
                                    <Badge className="bg-orange-100 text-orange-800 text-xs">{variation.score}</Badge>
                                  </div>
                                  <div className="space-y-1 mb-2">
                                    {variation.items.map((item, i) => (
                                      <span key={i} className="inline-block text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded mr-1">
                                        {item}
                                      </span>
                                    ))}
                                  </div>
                                  <p className="text-xs text-orange-600 italic mb-2">{variation.vibe}</p>
                                  <div className="grid grid-cols-2 gap-2">
                                    <Button size="sm" variant="outline" className="border-orange-500 text-orange-600 text-xs">
                                      <Eye className="w-3 h-3 mr-1" />
                                      Preview
                                    </Button>
                                    <Button size="sm" className="bg-orange-600 text-white text-xs">
                                      <Layers className="w-3 h-3 mr-1" />
                                      Build
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Styling Tips</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                <span className="text-purple-700">Layer textures for visual depth</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                <span className="text-purple-700">Follow the rule of three: max 3 focal points</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                <span className="text-purple-700">Balance proportions: fitted top + flowing bottom</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                <span className="text-purple-700">Choose one statement piece per outfit</span>
                              </div>
                            </div>

                            <Button size="sm" className="w-full mt-3 bg-purple-600 text-white text-xs">
                              <Shirt className="w-3 h-3 mr-1" />
                              Save Outfit
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Wardrobe Audit Tab */}
                <TabsContent value="wardrobe-audit" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Search className="w-5 h-5 mr-2 text-teal-500" />
                          Wardrobe Analysis
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-teal-50 border border-teal-200 rounded">
                            <h4 className="font-medium text-teal-800 mb-3">Current Wardrobe Stats</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-3 bg-white border border-teal-300 rounded">
                                  <p className="text-2xl font-bold text-teal-800">147</p>
                                  <p className="text-xs text-teal-600">Total Items</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-teal-300 rounded">
                                  <p className="text-2xl font-bold text-teal-800">73%</p>
                                  <p className="text-xs text-teal-600">Utilization Rate</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-teal-300 rounded">
                                  <p className="text-2xl font-bold text-teal-800">$12,847</p>
                                  <p className="text-xs text-teal-600">Total Value</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-teal-300 rounded">
                                  <p className="text-2xl font-bold text-teal-800">89</p>
                                  <p className="text-xs text-teal-600">Cost Per Wear</p>
                                </div>
                              </div>

                              <div className="pt-3 border-t border-teal-300">
                                <h5 className="font-medium text-teal-800 mb-2">Category Breakdown</h5>
                                <div className="space-y-2">
                                  {[
                                    { category: 'Tops', count: 34, usage: 82, value: 3200 },
                                    { category: 'Bottoms', count: 28, usage: 91, value: 2800 },
                                    { category: 'Dresses', count: 19, usage: 45, value: 2100 },
                                    { category: 'Outerwear', count: 15, usage: 67, value: 2400 },
                                    { category: 'Shoes', count: 31, usage: 38, value: 1800 },
                                    { category: 'Accessories', count: 20, usage: 56, value: 547 }
                                  ].map((cat, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 bg-white border border-teal-300 rounded">
                                      <div>
                                        <span className="text-sm font-medium text-teal-800">{cat.category}</span>
                                        <span className="text-xs text-teal-600 ml-2">({cat.count} items)</span>
                                      </div>
                                      <div className="text-right">
                                        <div className="text-sm text-teal-800">{cat.usage}% used</div>
                                        <div className="text-xs text-teal-600">${cat.value}</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-red-50 border border-red-200 rounded">
                            <h4 className="font-medium text-red-800 mb-2">Items to Consider</h4>
                            <div className="space-y-2">
                              {[
                                { item: '3 Graphic T-shirts', reason: 'Never worn in 12 months', action: 'Donate' },
                                { item: 'Sequin cocktail dress', reason: 'Worn once, doesn\'t fit lifestyle', action: 'Sell' },
                                { item: 'Fast fashion jeans (2 pairs)', reason: 'Poor quality, rarely worn', action: 'Replace' }
                              ].map((item, index) => (
                                <div key={index} className="p-2 bg-white border border-red-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-red-800">{item.item}</span>
                                    <Badge className="bg-red-100 text-red-800 text-xs">{item.action}</Badge>
                                  </div>
                                  <p className="text-xs text-red-700">{item.reason}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Optimization Recommendations</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Missing Essential Items</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  item: 'White Button-Down Shirt',
                                  priority: 'High',
                                  reason: 'Versatile staple missing from wardrobe',
                                  impact: 'Would create 12+ new outfit combinations'
                                },
                                {
                                  item: 'Black Ankle Boots',
                                  priority: 'High',
                                  reason: 'Gap in transitional footwear',
                                  impact: 'Perfect for fall/winter styling'
                                },
                                {
                                  item: 'Structured Crossbody Bag',
                                  priority: 'Medium',
                                  reason: 'Missing hands-free option',
                                  impact: 'Better for travel and casual outings'
                                }
                              ].map((rec, index) => (
                                <div key={index} className="p-3 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-blue-800">{rec.item}</h5>
                                    <Badge className={`text-xs ${
                                      rec.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                      {rec.priority}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-blue-700 mb-1">{rec.reason}</p>
                                  <p className="text-xs text-blue-600 italic mb-2">{rec.impact}</p>
                                  <Button size="sm" className="w-full bg-blue-600 text-white text-xs">
                                    <ShoppingBag className="w-3 h-3 mr-1" />
                                    Shop Options
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Wardrobe Efficiency Tips</h4>
                            <div className="space-y-2">
                              {[
                                'Create a capsule collection of 30-40 key pieces',
                                'Focus on versatile items that mix and match easily',
                                'Invest in quality basics over trendy pieces',
                                'Use the 80/20 rule: 80% classics, 20% trends',
                                'Regular audits every 6 months to stay organized'
                              ].map((tip, index) => (
                                <div key={index} className="flex items-start space-x-2">
                                  <Lightbulb className="w-3 h-3 text-green-600 mt-1 flex-shrink-0" />
                                  <span className="text-sm text-green-700">{tip}</span>
                                </div>
                              ))}
                            </div>
                            
                            <Button size="sm" className="w-full mt-3 bg-green-600 text-white text-xs">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              Schedule Next Audit
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Shopping Assistant Tab */}
                <TabsContent value="shopping-assistant" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <ShoppingBag className="w-5 h-5 mr-2 text-pink-500" />
                          Intelligent Shopping Assistant
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-3">Personalized Shopping List</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  item: 'Navy Wool Blazer',
                                  reason: 'Missing versatile outer layer',
                                  budget: '$300-500',
                                  urgency: 'High',
                                  matches: 15
                                },
                                {
                                  item: 'Silk Camisole',
                                  reason: 'Perfect for layering',
                                  budget: '$80-150',
                                  urgency: 'Medium',
                                  matches: 8
                                },
                                {
                                  item: 'Black Leather Loafers',
                                  reason: 'Comfortable professional option',
                                  budget: '$200-350',
                                  urgency: 'Medium',
                                  matches: 12
                                },
                                {
                                  item: 'Statement Pearl Necklace',
                                  reason: 'Elevate simple outfits',
                                  budget: '$150-300',
                                  urgency: 'Low',
                                  matches: 6
                                }
                              ].map((item, index) => (
                                <div key={index} className="p-3 bg-white border border-pink-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-pink-800">{item.item}</h5>
                                    <Badge className={`text-xs ${
                                      item.urgency === 'High' ? 'bg-red-100 text-red-800' :
                                      item.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-green-100 text-green-800'
                                    }`}>
                                      {item.urgency}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-pink-700 mb-1">{item.reason}</p>
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-pink-600">Budget: {item.budget}</span>
                                    <span className="text-xs text-pink-600">{item.matches} outfit matches</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2">
                                    <Button size="sm" variant="outline" className="border-pink-500 text-pink-600 text-xs">
                                      <Search className="w-3 h-3 mr-1" />
                                      Find Options
                                    </Button>
                                    <Button size="sm" className="bg-pink-600 text-white text-xs">
                                      <Heart className="w-3 h-3 mr-1" />
                                      Save
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-2">Smart Deal Alerts</h4>
                            <div className="space-y-2">
                              {[
                                { brand: 'Theory', item: 'Blazers', discount: '40% off', ends: '3 days' },
                                { brand: 'Equipment', item: 'Silk Blouses', discount: '30% off', ends: '1 week' },
                                { brand: 'Stuart Weitzman', item: 'Professional Shoes', discount: '25% off', ends: '5 days' }
                              ].map((deal, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <div>
                                    <span className="text-sm font-medium text-orange-800">{deal.brand}</span>
                                    <p className="text-xs text-orange-700">{deal.item} - {deal.discount}</p>
                                  </div>
                                  <div className="text-right">
                                    <Badge className="bg-red-100 text-red-800 text-xs">{deal.ends}</Badge>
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
                        <h3 className="text-lg font-semibold text-black mb-4">Shopping Intelligence</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">Price Optimization</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-3 bg-white border border-indigo-300 rounded">
                                  <p className="text-lg font-bold text-indigo-800">$247</p>
                                  <p className="text-xs text-indigo-600">Average Savings</p>
                                </div>
                                <div className="text-center p-3 bg-white border border-indigo-300 rounded">
                                  <p className="text-lg font-bold text-indigo-800">23%</p>
                                  <p className="text-xs text-indigo-600">Discount Rate</p>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <h5 className="font-medium text-indigo-800 text-sm">Best Times to Shop</h5>
                                {[
                                  { season: 'End of Season Sales', discount: 'Up to 70%', timing: 'Jan & July' },
                                  { season: 'Black Friday', discount: '30-50%', timing: 'November' },
                                  { season: 'Sample Sales', discount: '60-80%', timing: 'Year-round' }
                                ].map((timing, index) => (
                                  <div key={index} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                                    <div>
                                      <span className="text-sm text-indigo-800">{timing.season}</span>
                                      <p className="text-xs text-indigo-600">{timing.timing}</p>
                                    </div>
                                    <Badge className="bg-indigo-100 text-indigo-800 text-xs">{timing.discount}</Badge>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Investment Pieces</h4>
                            <div className="space-y-2">
                              {[
                                { item: 'Quality Wool Coat', roi: 'Wear 100+ times', value: 'High' },
                                { item: 'Leather Handbag', roi: 'Lasts 10+ years', value: 'High' },
                                { item: 'Cashmere Sweater', roi: 'Timeless appeal', value: 'Medium' },
                                { item: 'Classic Pumps', roi: 'Versatile styling', value: 'Medium' }
                              ].map((invest, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <div>
                                    <span className="text-sm font-medium text-green-800">{invest.item}</span>
                                    <p className="text-xs text-green-700">{invest.roi}</p>
                                  </div>
                                  <Badge className={`text-xs ${
                                    invest.value === 'High' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                  }`}>
                                    {invest.value} ROI
                                  </Badge>
                                </div>
                              ))}
                            </div>

                            <Button size="sm" className="w-full mt-3 bg-green-600 text-white text-xs">
                              <Target className="w-3 h-3 mr-1" />
                              Build Investment List
                            </Button>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Budget Allocation</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-purple-700">Quarterly Budget:</span>
                                <span className="text-purple-800 font-medium">$1,200</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Basics (60%):</span>
                                <span className="text-purple-800 font-medium">$720</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Trends (25%):</span>
                                <span className="text-purple-800 font-medium">$300</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-700">Investment (15%):</span>
                                <span className="text-purple-800 font-medium">$180</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Style Coaching Tab */}
                <TabsContent value="style-coaching" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Users className="w-5 h-5 mr-2 text-emerald-500" />
                          Personal Style Coaching
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded">
                            <h4 className="font-medium text-emerald-800 mb-3">Style Journey Progress</h4>
                            <div className="space-y-3">
                              <div className="text-center p-3 bg-white border border-emerald-300 rounded">
                                <div className="w-16 h-16 mx-auto bg-emerald-500 rounded-full flex items-center justify-center mb-2">
                                  <span className="text-white text-lg font-bold">7.8</span>
                                </div>
                                <h5 className="font-medium text-emerald-800 mb-1">Style Confidence Score</h5>
                                <p className="text-xs text-emerald-600">Up 23% this month</p>
                              </div>

                              <div className="space-y-2">
                                <h5 className="font-medium text-emerald-800 text-sm">Goals Achievement</h5>
                                {[
                                  { goal: 'Build Professional Wardrobe', progress: 78, target: 'Dec 2024' },
                                  { goal: 'Develop Color Confidence', progress: 45, target: 'Jan 2025' },
                                  { goal: 'Master Mix & Match', progress: 92, target: 'Completed' }
                                ].map((goal, index) => (
                                  <div key={index} className="p-2 bg-white border border-emerald-300 rounded">
                                    <div className="flex items-center justify-between mb-1">
                                      <span className="text-sm text-emerald-800">{goal.goal}</span>
                                      <span className="text-sm text-emerald-800 font-medium">{goal.progress}%</span>
                                    </div>
                                    <div className="w-full bg-emerald-200 rounded-full h-2 mb-1">
                                      <div 
                                        className="bg-emerald-600 h-2 rounded-full" 
                                        style={{ width: `${goal.progress}%` }}
                                      ></div>
                                    </div>
                                    <p className="text-xs text-emerald-600">{goal.target}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Weekly Challenges</h4>
                            <div className="space-y-2">
                              {[
                                { challenge: 'Try a new color combination', status: 'completed', points: 15 },
                                { challenge: 'Experiment with statement accessories', status: 'active', points: 20 },
                                { challenge: 'Create 3 outfits from 5 pieces', status: 'pending', points: 25 }
                              ].map((challenge, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                                  <div>
                                    <span className="text-sm text-blue-800">{challenge.challenge}</span>
                                    <Badge className={`ml-2 text-xs ${
                                      challenge.status === 'completed' ? 'bg-green-100 text-green-800' :
                                      challenge.status === 'active' ? 'bg-blue-100 text-blue-800' :
                                      'bg-gray-100 text-gray-800'
                                    }`}>
                                      {challenge.status}
                                    </Badge>
                                  </div>
                                  <span className="text-sm text-blue-800 font-medium">+{challenge.points} pts</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Expert Guidance</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">This Week's Focus</h4>
                            <div className="space-y-3">
                              <div className="p-3 bg-white border border-yellow-300 rounded">
                                <h5 className="font-medium text-yellow-800 mb-2">Mastering Proportions</h5>
                                <p className="text-sm text-yellow-700 mb-3">Learn how to balance your silhouette and create flattering shapes with strategic styling.</p>
                                
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2">
                                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                    <span className="text-sm text-yellow-700">Understanding your body proportions</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                    <span className="text-sm text-yellow-700">Creating visual balance with fit</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                    <span className="text-sm text-yellow-700">Using accessories for proportion</span>
                                  </div>
                                </div>

                                <Button size="sm" className="w-full mt-3 bg-yellow-600 text-white text-xs">
                                  <PlayCircle className="w-3 h-3 mr-1" />
                                  Start Lesson
                                </Button>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div className="text-center p-2 bg-white border border-yellow-300 rounded">
                                  <p className="text-lg font-bold text-yellow-800">4.8/5</p>
                                  <p className="text-xs text-yellow-600">Lesson Rating</p>
                                </div>
                                <div className="text-center p-2 bg-white border border-yellow-300 rounded">
                                  <p className="text-lg font-bold text-yellow-800">12 min</p>
                                  <p className="text-xs text-yellow-600">Duration</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Achievement Badges</h4>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { badge: 'Color Confident', icon: '🎨', earned: true },
                                { badge: 'Mix Master', icon: '🎯', earned: true },
                                { badge: 'Trend Setter', icon: '⭐', earned: false },
                                { badge: 'Style Guru', icon: '👑', earned: false },
                                { badge: 'Wardrobe Wizard', icon: '✨', earned: true },
                                { badge: 'Fashion Forward', icon: '🚀', earned: false }
                              ].map((badge, index) => (
                                <div key={index} className={`text-center p-2 rounded border ${
                                  badge.earned 
                                    ? 'bg-white border-purple-300' 
                                    : 'bg-gray-100 border-gray-300 opacity-50'
                                }`}>
                                  <div className="text-lg mb-1">{badge.icon}</div>
                                  <p className="text-xs text-purple-800">{badge.badge}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Coaching Sessions</h4>
                            <div className="space-y-2">
                              <Button size="sm" className="w-full bg-green-600 text-white text-xs">
                                <Users className="w-3 h-3 mr-1" />
                                Book 1-on-1 Session
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-green-500 text-green-600 text-xs">
                                <Gift className="w-3 h-3 mr-1" />
                                Join Group Workshop
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-green-500 text-green-600 text-xs">
                                <PlayCircle className="w-3 h-3 mr-1" />
                                Watch Style Masterclass
                              </Button>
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

      {/* Advanced Filters Modal */}
      {filtersModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Sliders className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Advanced Filters</h2>
                  <p className="text-gray-600">Refine your search with powerful filtering tools and intelligent recommendations</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setFiltersModal(false)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="basic-filters" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="basic-filters" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Basic Filters
                  </TabsTrigger>
                  <TabsTrigger value="advanced-search" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Advanced Search
                  </TabsTrigger>
                  <TabsTrigger value="brand-designer" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Brand & Designer
                  </TabsTrigger>
                  <TabsTrigger value="style-occasion" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Style & Occasion
                  </TabsTrigger>
                  <TabsTrigger value="price-availability" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Price & Availability
                  </TabsTrigger>
                  <TabsTrigger value="ai-recommendations" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    AI Recommendations
                  </TabsTrigger>
                </TabsList>

                {/* Basic Filters Tab */}
                <TabsContent value="basic-filters" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Filter className="w-5 h-5 mr-2 text-blue-500" />
                          Category & Type
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Main Categories</h4>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { category: 'Clothing', count: '847,592', selected: false },
                                { category: 'Shoes', count: '234,781', selected: true },
                                { category: 'Bags', count: '156,439', selected: false },
                                { category: 'Accessories', count: '389,257', selected: false },
                                { category: 'Jewelry', count: '67,892', selected: false },
                                { category: 'Watches', count: '23,456', selected: false }
                              ].map((cat, index) => (
                                <div key={index} className={`p-3 rounded border cursor-pointer ${
                                  cat.selected 
                                    ? 'bg-blue-100 border-blue-400 text-blue-800' 
                                    : 'bg-white border-blue-300 text-blue-700'
                                }`}>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{cat.category}</span>
                                    <span className="text-xs">{cat.count}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Subcategories</h4>
                            <div className="space-y-2">
                              {[
                                { sub: 'Sneakers', count: '89,432', active: true },
                                { sub: 'Heels & Pumps', count: '67,234', active: false },
                                { sub: 'Boots', count: '45,678', active: false },
                                { sub: 'Flats', count: '32,437', active: false }
                              ].map((sub, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input 
                                      type="checkbox" 
                                      defaultChecked={sub.active}
                                      className="w-4 h-4 text-green-600 border-green-300"
                                    />
                                    <span className="text-sm text-green-800">{sub.sub}</span>
                                  </div>
                                  <span className="text-xs text-green-600">{sub.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Size Range</h4>
                            <div className="grid grid-cols-4 gap-2">
                              {['XS', 'S', 'M', 'L', 'XL', 'XXL', '0-2', '4-6', '8-10', '12-14', '16+'].map((size, index) => (
                                <button key={index} className="p-2 text-xs border border-purple-300 rounded bg-white text-purple-800">
                                  {size}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Color & Material</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Color Palette</h4>
                            <div className="grid grid-cols-6 gap-3">
                              {[
                                { color: 'bg-black', name: 'Black', count: '234k' },
                                { color: 'bg-white border border-gray-300', name: 'White', count: '189k' },
                                { color: 'bg-blue-600', name: 'Blue', count: '145k' },
                                { color: 'bg-red-600', name: 'Red', count: '123k' },
                                { color: 'bg-green-600', name: 'Green', count: '98k' },
                                { color: 'bg-yellow-500', name: 'Yellow', count: '87k' },
                                { color: 'bg-purple-600', name: 'Purple', count: '76k' },
                                { color: 'bg-pink-500', name: 'Pink', count: '65k' },
                                { color: 'bg-gray-600', name: 'Gray', count: '156k' },
                                { color: 'bg-brown-600', name: 'Brown', count: '134k' },
                                { color: 'bg-orange-600', name: 'Orange', count: '54k' },
                                { color: 'bg-indigo-600', name: 'Navy', count: '167k' }
                              ].map((color, index) => (
                                <div key={index} className="text-center">
                                  <div className={`w-8 h-8 rounded-full ${color.color} mx-auto mb-1 cursor-pointer`}></div>
                                  <span className="text-xs text-orange-700">{color.name}</span>
                                  <div className="text-xs text-orange-600">{color.count}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Materials</h4>
                            <div className="space-y-2">
                              {[
                                { material: 'Leather', count: '123,456', premium: true },
                                { material: 'Cotton', count: '234,567', premium: false },
                                { material: 'Silk', count: '45,678', premium: true },
                                { material: 'Wool', count: '78,901', premium: true },
                                { material: 'Cashmere', count: '12,345', premium: true },
                                { material: 'Denim', count: '89,012', premium: false }
                              ].map((mat, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-yellow-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-yellow-600 border-yellow-300" />
                                    <span className="text-sm text-yellow-800">{mat.material}</span>
                                    {mat.premium && <Crown className="w-3 h-3 text-yellow-600" />}
                                  </div>
                                  <span className="text-xs text-yellow-600">{mat.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-teal-50 border border-teal-200 rounded">
                            <h4 className="font-medium text-teal-800 mb-2">Condition</h4>
                            <div className="space-y-2">
                              {[
                                { condition: 'New with Tags', selected: true },
                                { condition: 'New without Tags', selected: false },
                                { condition: 'Excellent', selected: false },
                                { condition: 'Very Good', selected: false },
                                { condition: 'Good', selected: false }
                              ].map((cond, index) => (
                                <label key={index} className="flex items-center space-x-2">
                                  <input 
                                    type="radio" 
                                    name="condition" 
                                    defaultChecked={cond.selected}
                                    className="w-4 h-4 text-teal-600"
                                  />
                                  <span className="text-sm text-teal-800">{cond.condition}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Advanced Search Tab */}
                <TabsContent value="advanced-search" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Search className="w-5 h-5 mr-2 text-green-500" />
                          Smart Search Options
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Search by Description</h4>
                            <div className="space-y-3">
                              <textarea 
                                placeholder="Describe what you're looking for... e.g., 'black leather jacket with silver zippers, oversized fit, vintage style'"
                                className="w-full p-3 border border-green-300 rounded text-sm"
                                rows={3}
                              />
                              
                              <div className="grid grid-cols-2 gap-3">
                                <button className="p-2 bg-white border border-green-300 rounded text-sm text-green-800">
                                  <Camera className="w-4 h-4 inline mr-1" />
                                  Search by Image
                                </button>
                                <button className="p-2 bg-white border border-green-300 rounded text-sm text-green-800">
                                  <Wand2 className="w-4 h-4 inline mr-1" />
                                  AI Assistant
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Similar Items</h4>
                            <div className="space-y-3">
                              <input 
                                type="text" 
                                placeholder="Enter product URL or item ID"
                                className="w-full p-2 border border-blue-300 rounded text-sm"
                              />
                              
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm text-blue-800">Find similar styles</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm text-blue-800">Same brand alternatives</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm text-blue-800">Price range variations</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-2">Trending Searches</h4>
                            <div className="space-y-1">
                              {[
                                'Oversized blazers women',
                                'Vintage band t-shirts',
                                'Chunky gold jewelry',
                                'Y2K platform shoes',
                                'Minimalist leather bags'
                              ].map((trend, index) => (
                                <button key={index} className="w-full text-left p-2 text-sm text-purple-700 bg-white border border-purple-300 rounded">
                                  <TrendingUp className="w-3 h-3 inline mr-2" />
                                  {trend}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Filters & Sorting</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">Sort Options</h4>
                            <div className="space-y-2">
                              {[
                                { sort: 'Relevance', active: true, icon: Target },
                                { sort: 'Price: Low to High', active: false, icon: SortAsc },
                                { sort: 'Price: High to Low', active: false, icon: SortAsc },
                                { sort: 'Newest First', active: false, icon: Calendar },
                                { sort: 'Best Selling', active: false, icon: TrendingUp },
                                { sort: 'Highest Rated', active: false, icon: Star }
                              ].map((option, index) => (
                                <label key={index} className="flex items-center justify-between p-2 bg-white border border-indigo-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input 
                                      type="radio" 
                                      name="sort" 
                                      defaultChecked={option.active}
                                      className="w-4 h-4 text-indigo-600"
                                    />
                                    <option.icon className="w-4 h-4 text-indigo-600" />
                                    <span className="text-sm text-indigo-800">{option.sort}</span>
                                  </div>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Display Options</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-orange-800">Items per page:</span>
                                <select className="p-1 border border-orange-300 rounded text-sm">
                                  <option>24</option>
                                  <option>48</option>
                                  <option>96</option>
                                  <option>All</option>
                                </select>
                              </div>
                              
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm text-orange-800">Show sale prices only</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" defaultChecked className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm text-orange-800">Include sold items</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm text-orange-800">Hide out of stock</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-2">Saved Searches</h4>
                            <div className="space-y-2">
                              {[
                                { name: 'Designer Sneakers Under $300', count: '156 new' },
                                { name: 'Vintage Chanel Bags', count: '23 new' },
                                { name: 'Minimalist Jewelry', count: '89 new' }
                              ].map((saved, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                                  <span className="text-sm text-pink-800">{saved.name}</span>
                                  <Badge className="bg-pink-100 text-pink-800 text-xs">{saved.count}</Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Brand & Designer Tab */}
                <TabsContent value="brand-designer" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Crown className="w-5 h-5 mr-2 text-purple-500" />
                          Luxury Brands
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Ultra Luxury</h4>
                            <div className="space-y-2">
                              {[
                                { brand: 'Hermès', items: '2,456', avg: '$3,200', tier: 'ultra' },
                                { brand: 'Chanel', items: '8,923', avg: '$2,800', tier: 'ultra' },
                                { brand: 'Louis Vuitton', items: '12,456', avg: '$2,100', tier: 'ultra' },
                                { brand: 'Dior', items: '6,789', avg: '$1,900', tier: 'ultra' },
                                { brand: 'Cartier', items: '1,234', avg: '$4,500', tier: 'ultra' }
                              ].map((brand, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center space-x-2">
                                      <input type="checkbox" className="w-4 h-4 text-purple-600" />
                                      <span className="font-medium text-purple-800">{brand.brand}</span>
                                      <Diamond className="w-3 h-3 text-purple-600" />
                                    </div>
                                    <Badge className="bg-purple-100 text-purple-800 text-xs">Ultra Luxury</Badge>
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-purple-600">
                                    <span>{brand.items} items</span>
                                    <span>Avg: {brand.avg}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-3">Contemporary Luxury</h4>
                            <div className="space-y-2">
                              {[
                                { brand: 'Gucci', items: '15,234', avg: '$1,200', selected: true },
                                { brand: 'Prada', items: '9,876', avg: '$1,100', selected: false },
                                { brand: 'Bottega Veneta', items: '5,432', avg: '$1,400', selected: false },
                                { brand: 'Saint Laurent', items: '11,234', avg: '$1,300', selected: true },
                                { brand: 'Balenciaga', items: '7,890', avg: '$900', selected: false }
                              ].map((brand, index) => (
                                <div key={index} className={`p-3 rounded border ${
                                  brand.selected 
                                    ? 'bg-blue-100 border-blue-400' 
                                    : 'bg-white border-blue-300'
                                }`}>
                                  <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center space-x-2">
                                      <input 
                                        type="checkbox" 
                                        defaultChecked={brand.selected}
                                        className="w-4 h-4 text-blue-600" 
                                      />
                                      <span className="font-medium text-blue-800">{brand.brand}</span>
                                    </div>
                                    <span className="text-xs text-blue-600">Avg: {brand.avg}</span>
                                  </div>
                                  <span className="text-xs text-blue-600">{brand.items} items available</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Designer Categories</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Emerging Designers</h4>
                            <div className="space-y-2">
                              {[
                                { designer: 'Jacquemus', specialty: 'French Minimalism', growth: '+89%' },
                                { designer: 'Ganni', specialty: 'Scandinavian Chic', growth: '+67%' },
                                { designer: 'Staud', specialty: 'California Cool', growth: '+123%' },
                                { designer: 'Nanushka', specialty: 'Vegan Luxury', growth: '+78%' }
                              ].map((designer, index) => (
                                <div key={index} className="p-3 bg-white border border-green-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center space-x-2">
                                      <input type="checkbox" className="w-4 h-4 text-green-600" />
                                      <span className="font-medium text-green-800">{designer.designer}</span>
                                    </div>
                                    <Badge className="bg-green-100 text-green-800 text-xs">{designer.growth}</Badge>
                                  </div>
                                  <p className="text-xs text-green-600">{designer.specialty}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Streetwear & Urban</h4>
                            <div className="space-y-2">
                              {[
                                { brand: 'Off-White', price: '$400-2000', hype: 'Very High' },
                                { brand: 'Supreme', price: '$150-1500', hype: 'Extreme' },
                                { brand: 'Stone Island', price: '$300-800', hype: 'High' },
                                { brand: 'A Bathing Ape', price: '$200-600', hype: 'High' }
                              ].map((brand, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-orange-600" />
                                    <span className="text-sm font-medium text-orange-800">{brand.brand}</span>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-xs text-orange-600">{brand.price}</div>
                                    <Badge className={`text-xs ${
                                      brand.hype === 'Extreme' ? 'bg-red-100 text-red-800' :
                                      brand.hype === 'Very High' ? 'bg-orange-100 text-orange-800' :
                                      'bg-yellow-100 text-yellow-800'
                                    }`}>
                                      {brand.hype}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-2">Brand Tiers</h4>
                            <div className="space-y-2">
                              {[
                                { tier: 'Ultra Luxury ($2000+)', count: '23 brands', icon: Diamond },
                                { tier: 'Contemporary ($500-2000)', count: '67 brands', icon: Crown },
                                { tier: 'Premium ($200-500)', count: '156 brands', icon: Star },
                                { tier: 'Accessible ($50-200)', count: '289 brands', icon: Tag }
                              ].map((tier, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-pink-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-pink-600" />
                                    <tier.icon className="w-4 h-4 text-pink-600" />
                                    <span className="text-sm text-pink-800">{tier.tier}</span>
                                  </div>
                                  <span className="text-xs text-pink-600">{tier.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Style & Occasion Tab */}
                <TabsContent value="style-occasion" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Shirt className="w-5 h-5 mr-2 text-indigo-500" />
                          Style Categories
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">Fashion Styles</h4>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { style: 'Minimalist', popularity: 'Very High', selected: true },
                                { style: 'Bohemian', popularity: 'High', selected: false },
                                { style: 'Streetwear', popularity: 'Very High', selected: false },
                                { style: 'Classic', popularity: 'High', selected: true },
                                { style: 'Gothic', popularity: 'Medium', selected: false },
                                { style: 'Vintage', popularity: 'High', selected: false },
                                { style: 'Preppy', popularity: 'Medium', selected: false },
                                { style: 'Romantic', popularity: 'Medium', selected: false }
                              ].map((style, index) => (
                                <div key={index} className={`p-3 rounded border cursor-pointer ${
                                  style.selected 
                                    ? 'bg-indigo-100 border-indigo-400 text-indigo-800' 
                                    : 'bg-white border-indigo-300 text-indigo-700'
                                }`}>
                                  <div className="flex items-center space-x-2 mb-1">
                                    <input 
                                      type="checkbox" 
                                      defaultChecked={style.selected}
                                      className="w-4 h-4 text-indigo-600" 
                                    />
                                    <span className="text-sm font-medium">{style.style}</span>
                                  </div>
                                  <div className="text-xs">{style.popularity}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-teal-50 border border-teal-200 rounded">
                            <h4 className="font-medium text-teal-800 mb-3">Aesthetic Vibes</h4>
                            <div className="space-y-2">
                              {[
                                { vibe: 'Dark Academia', trend: 'Rising', mood: '📚' },
                                { vibe: 'Cottagecore', trend: 'Stable', mood: '🌸' },
                                { vibe: 'Y2K Revival', trend: 'Hot', mood: '✨' },
                                { vibe: 'Clean Girl', trend: 'Rising', mood: '🤍' },
                                { vibe: 'Gorpcore', trend: 'Emerging', mood: '🏔️' }
                              ].map((vibe, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-teal-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-teal-600" />
                                    <span className="text-lg">{vibe.mood}</span>
                                    <span className="text-sm text-teal-800">{vibe.vibe}</span>
                                  </div>
                                  <Badge className={`text-xs ${
                                    vibe.trend === 'Hot' ? 'bg-red-100 text-red-800' :
                                    vibe.trend === 'Rising' ? 'bg-orange-100 text-orange-800' :
                                    vibe.trend === 'Emerging' ? 'bg-blue-100 text-blue-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {vibe.trend}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Occasions & Events</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Professional & Work</h4>
                            <div className="space-y-2">
                              {[
                                { occasion: 'Business Formal', formality: 'Very High', season: 'All Year' },
                                { occasion: 'Business Casual', formality: 'Medium', season: 'All Year' },
                                { occasion: 'Office Casual', formality: 'Low', season: 'All Year' },
                                { occasion: 'Work from Home', formality: 'Very Low', season: 'All Year' }
                              ].map((occ, index) => (
                                <div key={index} className="p-2 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center space-x-2">
                                      <input type="checkbox" className="w-4 h-4 text-purple-600" />
                                      <span className="text-sm font-medium text-purple-800">{occ.occasion}</span>
                                    </div>
                                    <span className="text-xs text-purple-600">{occ.season}</span>
                                  </div>
                                  <span className="text-xs text-purple-600">Formality: {occ.formality}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-pink-50 border border-pink-200 rounded">
                            <h4 className="font-medium text-pink-800 mb-3">Social & Events</h4>
                            <div className="space-y-2">
                              {[
                                { event: 'Date Night', popularity: 'Very High', season: 'All Year' },
                                { event: 'Wedding Guest', popularity: 'High', season: 'Spring/Summer' },
                                { event: 'Cocktail Party', popularity: 'High', season: 'Fall/Winter' },
                                { event: 'Casual Hangout', popularity: 'Very High', season: 'All Year' },
                                { event: 'Vacation/Travel', popularity: 'High', season: 'Summer' }
                              ].map((event, index) => (
                                <div key={index} className="p-2 bg-white border border-pink-300 rounded">
                                  <div className="flex items-center justify-between mb-1">
                                    <div className="flex items-center space-x-2">
                                      <input type="checkbox" className="w-4 h-4 text-pink-600" />
                                      <span className="text-sm font-medium text-pink-800">{event.event}</span>
                                    </div>
                                    <span className="text-xs text-pink-600">{event.season}</span>
                                  </div>
                                  <span className="text-xs text-pink-600">Popularity: {event.popularity}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-3">Seasonal Preferences</h4>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { season: 'Spring', temp: '60-75°F', vibe: 'Fresh & Light' },
                                { season: 'Summer', temp: '75-90°F', vibe: 'Breezy & Bright' },
                                { season: 'Fall', temp: '45-65°F', vibe: 'Cozy & Layered' },
                                { season: 'Winter', temp: '20-45°F', vibe: 'Warm & Textured' }
                              ].map((season, index) => (
                                <div key={index} className="p-3 bg-white border border-yellow-300 rounded text-center">
                                  <div className="flex items-center justify-center space-x-2 mb-1">
                                    <input type="checkbox" className="w-4 h-4 text-yellow-600" />
                                    <span className="text-sm font-medium text-yellow-800">{season.season}</span>
                                  </div>
                                  <div className="text-xs text-yellow-600 mb-1">{season.temp}</div>
                                  <div className="text-xs text-yellow-600 italic">{season.vibe}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Price & Availability Tab */}
                <TabsContent value="price-availability" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <DollarSign className="w-5 h-5 mr-2 text-green-500" />
                          Price & Budget
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-3">Price Ranges</h4>
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                {[
                                  { range: 'Under $50', count: '234,567', budget: 'Budget' },
                                  { range: '$50 - $100', count: '189,234', budget: 'Affordable' },
                                  { range: '$100 - $250', count: '156,789', budget: 'Mid-Range' },
                                  { range: '$250 - $500', count: '89,456', budget: 'Premium' },
                                  { range: '$500 - $1000', count: '45,123', budget: 'Luxury' },
                                  { range: '$1000+', count: '23,456', budget: 'Ultra Luxury' }
                                ].map((price, index) => (
                                  <div key={index} className="p-3 bg-white border border-green-300 rounded">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <input type="checkbox" className="w-4 h-4 text-green-600" />
                                      <span className="text-sm font-medium text-green-800">{price.range}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs text-green-600">{price.count} items</span>
                                      <Badge className="bg-green-100 text-green-800 text-xs">{price.budget}</Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="pt-3 border-t border-green-300">
                                <h5 className="text-sm font-medium text-green-800 mb-2">Custom Range</h5>
                                <div className="flex items-center space-x-2">
                                  <input 
                                    type="number" 
                                    placeholder="Min $"
                                    className="flex-1 p-2 border border-green-300 rounded text-sm"
                                  />
                                  <span className="text-green-600">to</span>
                                  <input 
                                    type="number" 
                                    placeholder="Max $"
                                    className="flex-1 p-2 border border-green-300 rounded text-sm"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Discounts & Sales</h4>
                            <div className="space-y-2">
                              {[
                                { discount: 'On Sale (Any %)', count: '45,678' },
                                { discount: '20% Off or More', count: '23,456' },
                                { discount: '50% Off or More', count: '12,345' },
                                { discount: 'Clearance Items', count: '8,901' }
                              ].map((sale, index) => (
                                <label key={index} className="flex items-center justify-between p-2 bg-white border border-blue-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                                    <span className="text-sm text-blue-800">{sale.discount}</span>
                                  </div>
                                  <span className="text-xs text-blue-600">{sale.count} items</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Availability & Shipping</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Stock Status</h4>
                            <div className="space-y-2">
                              {[
                                { status: 'In Stock', count: '1,234,567', color: 'green' },
                                { status: 'Low Stock (< 5 items)', count: '23,456', color: 'orange' },
                                { status: 'Pre-Order', count: '12,345', color: 'blue' },
                                { status: 'Sold Out', count: '89,012', color: 'gray' }
                              ].map((stock, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-purple-600" />
                                    <div className={`w-3 h-3 rounded-full bg-${stock.color}-500`}></div>
                                    <span className="text-sm text-purple-800">{stock.status}</span>
                                  </div>
                                  <span className="text-xs text-purple-600">{stock.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Shipping Options</h4>
                            <div className="space-y-2">
                              {[
                                { shipping: 'Free Shipping', threshold: 'Orders $50+', available: true },
                                { shipping: 'Same Day Delivery', location: 'Major Cities', available: false },
                                { shipping: 'Express Shipping', time: '1-2 Business Days', available: true },
                                { shipping: 'International Shipping', regions: '50+ Countries', available: false }
                              ].map((ship, index) => (
                                <label key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input 
                                      type="checkbox" 
                                      defaultChecked={ship.available}
                                      className="w-4 h-4 text-orange-600" 
                                    />
                                    <span className="text-sm text-orange-800">{ship.shipping}</span>
                                  </div>
                                  <span className="text-xs text-orange-600">
                                    {ship.threshold || ship.location || ship.time || ship.regions}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-teal-50 border border-teal-200 rounded">
                            <h4 className="font-medium text-teal-800 mb-3">Return Policy</h4>
                            <div className="space-y-2">
                              {[
                                { policy: '30-Day Returns', flexibility: 'Standard' },
                                { policy: '60-Day Returns', flexibility: 'Extended' },
                                { policy: '90-Day Returns', flexibility: 'Premium' },
                                { policy: 'No Returns', flexibility: 'Final Sale' }
                              ].map((return_policy, index) => (
                                <label key={index} className="flex items-center justify-between p-2 bg-white border border-teal-300 rounded">
                                  <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="w-4 h-4 text-teal-600" />
                                    <span className="text-sm text-teal-800">{return_policy.policy}</span>
                                  </div>
                                  <Badge className={`text-xs ${
                                    return_policy.flexibility === 'Premium' ? 'bg-green-100 text-green-800' :
                                    return_policy.flexibility === 'Extended' ? 'bg-blue-100 text-blue-800' :
                                    return_policy.flexibility === 'Standard' ? 'bg-gray-100 text-gray-800' :
                                    'bg-red-100 text-red-800'
                                  }`}>
                                    {return_policy.flexibility}
                                  </Badge>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h4 className="font-medium text-yellow-800 mb-2">Location Filters</h4>
                            <div className="space-y-2">
                              <select className="w-full p-2 border border-yellow-300 rounded text-sm">
                                <option>Ship to: United States</option>
                                <option>Ship to: Canada</option>
                                <option>Ship to: United Kingdom</option>
                                <option>Ship to: European Union</option>
                                <option>Ship to: Worldwide</option>
                              </select>
                              
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" className="w-4 h-4 text-yellow-600" />
                                <span className="text-sm text-yellow-800">Only show items available in my region</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* AI Recommendations Tab */}
                <TabsContent value="ai-recommendations" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4 flex items-center">
                          <Brain className="w-5 h-5 mr-2 text-indigo-500" />
                          Smart Recommendations
                        </h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded">
                            <h4 className="font-medium text-indigo-800 mb-3">AI-Powered Suggestions</h4>
                            <div className="space-y-3">
                              <div className="p-3 bg-white border border-indigo-300 rounded">
                                <h5 className="font-medium text-indigo-800 mb-2">Based on Your Style Profile</h5>
                                <div className="space-y-2">
                                  {[
                                    { suggestion: 'Minimalist blazers in neutral tones', confidence: '94%' },
                                    { suggestion: 'High-quality leather accessories', confidence: '89%' },
                                    { suggestion: 'Contemporary designer pieces', confidence: '92%' },
                                    { suggestion: 'Investment jewelry in gold tones', confidence: '87%' }
                                  ].map((rec, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                      <span className="text-sm text-indigo-700">{rec.suggestion}</span>
                                      <Badge className="bg-indigo-100 text-indigo-800 text-xs">{rec.confidence}</Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="p-3 bg-white border border-indigo-300 rounded">
                                <h5 className="font-medium text-indigo-800 mb-2">Trending for You</h5>
                                <div className="space-y-2">
                                  {[
                                    { trend: 'Oversized blazers', match: '96%', growth: '+127%' },
                                    { trend: 'Statement earrings', match: '82%', growth: '+89%' },
                                    { trend: 'Structured handbags', match: '91%', growth: '+67%' }
                                  ].map((trend, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 bg-indigo-50 rounded">
                                      <div>
                                        <span className="text-sm font-medium text-indigo-800">{trend.trend}</span>
                                        <div className="text-xs text-indigo-600">Match: {trend.match}</div>
                                      </div>
                                      <Badge className="bg-green-100 text-green-800 text-xs">{trend.growth}</Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h4 className="font-medium text-green-800 mb-2">Style DNA Analysis</h4>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                <span className="text-sm text-green-800">Color Preference</span>
                                <span className="text-sm text-green-600">Neutrals & Navy</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                <span className="text-sm text-green-800">Silhouette Style</span>
                                <span className="text-sm text-green-600">Structured & Clean</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                <span className="text-sm text-green-800">Pattern Preference</span>
                                <span className="text-sm text-green-600">Minimal & Solid</span>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-white border border-green-300 rounded">
                                <span className="text-sm text-green-800">Investment Level</span>
                                <span className="text-sm text-green-600">Quality Over Quantity</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Intelligent Filters</h3>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded">
                            <h4 className="font-medium text-purple-800 mb-3">Personalized Categories</h4>
                            <div className="space-y-3">
                              {[
                                {
                                  category: 'Perfect Work Wardrobe',
                                  description: 'Professional pieces that match your style',
                                  items: '234 items',
                                  confidence: '97%'
                                },
                                {
                                  category: 'Weekend Essentials',
                                  description: 'Casual luxury for off-duty moments',
                                  items: '156 items',
                                  confidence: '92%'
                                },
                                {
                                  category: 'Special Occasion Ready',
                                  description: 'Statement pieces for important events',
                                  items: '89 items',
                                  confidence: '89%'
                                },
                                {
                                  category: 'Investment Pieces',
                                  description: 'Timeless items worth the splurge',
                                  items: '67 items',
                                  confidence: '95%'
                                }
                              ].map((cat, index) => (
                                <div key={index} className="p-3 bg-white border border-purple-300 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <h5 className="font-medium text-purple-800">{cat.category}</h5>
                                    <Badge className="bg-purple-100 text-purple-800 text-xs">{cat.confidence}</Badge>
                                  </div>
                                  <p className="text-xs text-purple-700 mb-2">{cat.description}</p>
                                  <div className="flex items-center justify-between">
                                    <span className="text-xs text-purple-600">{cat.items}</span>
                                    <Button size="sm" className="bg-purple-600 text-white text-xs">
                                      <Eye className="w-3 h-3 mr-1" />
                                      View Items
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded">
                            <h4 className="font-medium text-orange-800 mb-3">Smart Predictions</h4>
                            <div className="space-y-2">
                              {[
                                { prediction: 'You\'ll love oversized blazers', likelihood: '94%' },
                                { prediction: 'These shoes will complete your style', likelihood: '87%' },
                                { prediction: 'This bag fits your lifestyle perfectly', likelihood: '92%' },
                                { prediction: 'Investment piece you\'ll wear often', likelihood: '89%' }
                              ].map((pred, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-white border border-orange-300 rounded">
                                  <span className="text-sm text-orange-800">{pred.prediction}</span>
                                  <Badge className="bg-orange-100 text-orange-800 text-xs">{pred.likelihood}</Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h4 className="font-medium text-blue-800 mb-2">Filter Presets</h4>
                            <div className="space-y-2">
                              {[
                                'Sophia\'s Top Picks for You',
                                'Items Similar to Your Purchases',
                                'Trending in Your Style Category',
                                'Complete the Look Suggestions',
                                'Investment Worthy Pieces'
                              ].map((preset, index) => (
                                <button key={index} className="w-full text-left p-2 bg-white border border-blue-300 rounded text-sm text-blue-800">
                                  <Sparkles className="w-3 h-3 inline mr-2" />
                                  {preset}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Filter Actions */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">1,234,567 items match your criteria</span>
                <Button variant="outline" size="sm" className="border-gray-400 text-gray-600">
                  <RefreshCw className="w-4 h-4 mr-1" />
                  Reset All
                </Button>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="sm" className="border-black text-black">
                  <Bookmark className="w-4 h-4 mr-1" />
                  Save Filter Set
                </Button>
                <Button 
                  size="sm" 
                  className="bg-black text-white"
                  onClick={() => setFiltersModal(false)}
                >
                  <Filter className="w-4 h-4 mr-1" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservation Modal */}
      <Dialog open={showReservationModal} onOpenChange={setShowReservationModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-black/10">
          <DialogTitle className="sr-only">Reserve Exclusive Items</DialogTitle>
          <DialogDescription className="sr-only">Secure your spot for luxury fashion releases</DialogDescription>
          <div className="space-y-8 p-6">
            {/* Header */}
            <div className="text-center p-6 bg-black text-white rounded-lg">
              <h2 className="text-3xl font-bold mb-2">Reserve Exclusive Items</h2>
              <p className="text-lg text-gray-300">
                Secure your spot for the season's most coveted luxury releases
              </p>
            </div>

            {/* Featured Pre-orders */}
            <div>
              <h3 className="text-xl font-bold text-black mb-6">Available for Reservation</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    id: "luxury-1",
                    brand: "THE ROW",
                    name: "Minimalist Cashmere Coat",
                    price: 4200,
                    deposit: 420,
                    releaseDate: "March 15, 2025",
                    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400",
                    reserved: 89,
                    total: 150
                  },
                  {
                    id: "luxury-2", 
                    brand: "TOTÊME",
                    name: "Signature Leather Jacket",
                    price: 2800,
                    deposit: 280,
                    releaseDate: "April 2, 2025",
                    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
                    reserved: 127,
                    total: 200
                  },
                  {
                    id: "luxury-3",
                    brand: "KHAITE",
                    name: "Essential Silk Dress",
                    price: 1850,
                    deposit: 185,
                    releaseDate: "March 28, 2025", 
                    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
                    reserved: 156,
                    total: 250
                  }
                ].map(item => (
                  <div key={item.id} className="border-2 border-black/10 rounded-lg overflow-hidden">
                    <div className="aspect-[3/4] bg-gray-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-xs text-black/60 uppercase tracking-widest font-medium">{item.brand}</p>
                        <h4 className="font-semibold text-black">{item.name}</h4>
                        <p className="text-lg font-light text-black">${item.price}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-black/60">Release</span>
                          <span className="text-black font-medium">{item.releaseDate}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-black h-2 rounded-full" 
                            style={{ width: `${(item.reserved / item.total) * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-black/60">
                          <span>{item.reserved} reserved</span>
                          <span>{item.total - item.reserved} remaining</span>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-black/10">
                        <Button 
                          className="w-full bg-black text-white hover:bg-gray-800"
                          onClick={() => {
                            // Show initial reservation process notification
                            toast({
                              title: "🚀 Processing Luxury Reservation",
                              description: `Securing your ${item.name} from ${item.brand} with $${item.deposit} deposit payment...`,
                            });

                            createReservation.mutate({
                              itemId: item.id,
                              itemName: item.name,
                              deposit: item.deposit,
                              brand: item.brand
                            }, {
                              onSuccess: () => {
                                // Detailed success notification sequence
                                setTimeout(() => {
                                  toast({
                                    title: "✅ Reservation Confirmed!",
                                    description: (
                                      <div className="space-y-2">
                                        <div className="font-semibold">Your VIP Early Access is Secured</div>
                                        <div className="text-sm space-y-1">
                                          <div>🎯 Item: {item.name}</div>
                                          <div>💎 Brand: {item.brand}</div>
                                          <div>💳 Deposit: $${item.deposit} charged</div>
                                          <div>📅 Release: {item.releaseDate}</div>
                                          <div>⚡ Early Access: 48hrs before public</div>
                                          <div>🔔 SMS/Email alerts activated</div>
                                        </div>
                                        <div className="text-xs text-gray-600 mt-2">
                                          Premium customer service and flexible cancellation included
                                        </div>
                                      </div>
                                    ),
                                  });
                                }, 800);

                                // VIP benefits notification
                                setTimeout(() => {
                                  toast({
                                    title: "🏆 VIP Benefits Activated",
                                    description: `Congratulations! You now have priority access to ${item.brand} collections, exclusive styling consultations, and guaranteed allocation regardless of demand.`,
                                  });
                                }, 2500);

                                // Action items notification
                                setTimeout(() => {
                                  toast({
                                    title: "📋 Next Steps Ready",
                                    description: `Calendar reminder set for ${item.releaseDate}. Track your reservation in 'My VIP Dashboard' - payment due only upon final purchase decision.`,
                                  });
                                }, 4000);
                              },
                              onError: (error) => {
                                toast({
                                  title: "❌ Reservation Error",
                                  description: `Unable to process ${item.name} reservation. Please check payment method or try again.`,
                                  variant: "destructive"
                                });
                              }
                            });
                          }}
                          disabled={reservedItems.has(item.id) || createReservation.isPending}
                        >
                          {createReservation.isPending ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white animate-spin rounded-full" />
                              Processing...
                            </div>
                          ) : reservedItems.has(item.id) ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full" />
                              </div>
                              ✓ Reserved - Early Access Secured
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <ShoppingBag className="w-4 h-4" />
                              <span className="text-sm">Reserve - $${item.deposit}</span>
                            </div>
                          )}
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full border-black text-black hover:bg-black hover:text-white"
                          onClick={() => {
                            // Show initial VIP activation notification
                            toast({
                              title: "🌟 Activating VIP Brand Access",
                              description: `Setting up your exclusive ${item.brand} VIP membership with premium benefits and early access privileges...`,
                            });

                            followBrand.mutate({ 
                              brandName: item.brand,
                              preference: 'all_releases' 
                            }, {
                              onSuccess: () => {
                                // Detailed VIP activation notification
                                setTimeout(() => {
                                  toast({
                                    title: "✅ VIP Membership Activated!",
                                    description: (
                                      <div className="space-y-2">
                                        <div className="font-semibold">{item.brand} VIP Benefits Unlocked</div>
                                        <div className="text-sm space-y-1">
                                          <div>🎯 Priority early access to all collections</div>
                                          <div>💎 Exclusive styling consultations available</div>
                                          <div>🔔 Instant alerts for new releases</div>
                                          <div>📱 Direct line to personal shopper</div>
                                          <div>💰 VIP-only pricing on select items</div>
                                          <div>🎁 Complimentary gift wrapping & expedited shipping</div>
                                        </div>
                                        <div className="text-xs text-gray-600 mt-2">
                                          Your VIP status includes lifetime benefits and exclusive event invitations
                                        </div>
                                      </div>
                                    ),
                                  });
                                }, 1000);

                                // Personalized brand insights
                                setTimeout(() => {
                                  const brandInsights = {
                                    'THE ROW': 'Known for minimalist luxury and timeless designs. New collections typically release seasonally.',
                                    'TOTÊME': 'Scandinavian elegance with modern silhouettes. Famous for elevated basics and outerwear.',
                                    'KHAITE': 'Contemporary luxury with vintage inspiration. Signature silk dresses and leather goods.'
                                  };
                                  
                                  toast({
                                    title: `📚 ${item.brand} Brand Insights`,
                                    description: brandInsights[item.brand as keyof typeof brandInsights] || `Premium luxury brand with exclusive collections and limited-edition releases. Your VIP access ensures first priority.`,
                                  });
                                }, 3000);

                                // Actionable next steps
                                setTimeout(() => {
                                  toast({
                                    title: "🎯 VIP Action Items",
                                    description: `Set your size preferences, enable push notifications, and schedule a complimentary styling consultation. Your ${item.brand} concierge is ready to assist.`,
                                  });
                                }, 5000);
                              },
                              onError: (error) => {
                                toast({
                                  title: "❌ VIP Activation Error",
                                  description: `Unable to activate ${item.brand} VIP membership. Please try again or contact support.`,
                                  variant: "destructive"
                                });
                              }
                            });
                          }}
                          disabled={followedBrands.has(item.brand) || followBrand.isPending}
                        >
                          {followBrand.isPending ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-black/30 border-t-black animate-spin rounded-full" />
                              <span className="text-xs">Activating VIP Access...</span>
                            </div>
                          ) : followedBrands.has(item.brand) ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                <Bell className="w-2 h-2 text-white" />
                              </div>
                              <span className="text-xs font-medium">✓ VIP Member - All Access</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <Heart className="w-4 h-4" />
                              <span className="text-sm">Follow {item.brand}</span>
                              <Badge className="bg-black text-white text-xs ml-1">VIP</Badge>
                            </div>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-black/10">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">Reservation Benefits</h3>
                <div className="space-y-3">
                  {[
                    "Guaranteed allocation regardless of demand",
                    "48-hour exclusive early access",
                    "Priority customer service support", 
                    "Flexible cancellation up to release"
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">✓</div>
                      <span className="text-sm text-black">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">How It Works</h3>
                <div className="space-y-3">
                  {[
                    { step: "1", text: "Reserve with small deposit" },
                    { step: "2", text: "Get notified 48hrs before release" },
                    { step: "3", text: "Shop exclusive early access" },
                    { step: "4", text: "Complete purchase or cancel" }
                  ].map(item => (
                    <div key={item.step} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">{item.step}</div>
                      <span className="text-sm text-black">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-6 border-t border-black/10">
              <Button 
                variant="outline" 
                className="flex-1 border-black text-black hover:bg-black hover:text-white"
                onClick={() => {
                  setShowReservationModal(false);
                  
                  // Show smart browsing guidance notification
                  toast({
                    title: "🔍 Smart Browsing Activated",
                    description: "Returning to luxury marketplace with personalized recommendations based on your reservation activity and brand preferences...",
                  });
                  
                  // Follow-up notification with browsing insights
                  setTimeout(() => {
                    toast({
                      title: `✨ Curated for You`,
                      description: (
                        <div className="space-y-2">
                          <div className="font-semibold">Personalized Shopping Experience</div>
                          <div className="text-sm space-y-1">
                            <div>🎯 {reservedItems.size > 0 ? `${reservedItems.size} reservations tracked for similar styles` : 'New arrivals from followed brands highlighted'}</div>
                            <div>💎 {followedBrands.size > 0 ? `${followedBrands.size} VIP brand collections prioritized` : 'Trending luxury items featured'}</div>
                            <div>⚡ Exclusive early access items shown first</div>
                            <div>📊 AI-powered style recommendations enabled</div>
                            <div>🏷️ Price alerts active for wishlist items</div>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">
                            Browse with enhanced filtering and personalized priority
                          </div>
                        </div>
                      ),
                    });
                  }, 1200);

                  // Third notification with browsing tips
                  setTimeout(() => {
                    const browsingTips = [
                      "Use 'Sort by Early Access' to see VIP-exclusive items first",
                      "Filter by followed brands for instant personalized results", 
                      "Check 'New Arrivals' for fresh luxury collections",
                      "Enable notifications for price drops on wishlisted items"
                    ];
                    
                    const randomTip = browsingTips[Math.floor(Math.random() * browsingTips.length)];
                    
                    toast({
                      title: "💡 Pro Browsing Tip",
                      description: randomTip + " Happy luxury shopping!",
                    });
                  }, 3000);
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Continue Browsing</span>
                  </div>
                  {(reservedItems.size > 0 || followedBrands.size > 0) && (
                    <Badge className="bg-blue-500 text-white text-xs">
                      SMART
                    </Badge>
                  )}
                </div>
              </Button>
              <Button 
                className="flex-1 bg-black text-white hover:bg-gray-800"
                onClick={() => setShowDashboardModal(true)}
              >
                <div className="flex items-center gap-2">
                  <Badge className="bg-white text-black text-xs font-bold">
                    {reservedItems.size}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>View My Reservations</span>
                  </div>
                  {reservedItems.size > 0 && (
                    <Badge className="bg-green-500 text-white text-xs animate-pulse">
                      ACTIVE VIP
                    </Badge>
                  )}
                </div>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* VIP Reservations Dashboard Modal */}
      <Dialog open={showDashboardModal} onOpenChange={setShowDashboardModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-6 h-6" />
                <span>VIP Reservations Dashboard</span>
              </div>
              <Badge className="bg-black text-white">ELITE TIER</Badge>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Portfolio Overview */}
            <div className="bg-black text-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Portfolio Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{reservedItems.size}</div>
                  <div className="text-sm text-gray-300">Active Reservations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{followedBrands.size}</div>
                  <div className="text-sm text-gray-300">VIP Memberships</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">${reservedItems.size > 0 ? Math.round((420 + 280 + 185) * reservedItems.size / 3) : 0}</div>
                  <div className="text-sm text-gray-300">Deposits Invested</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-gray-300">Days to Next Release</div>
                </div>
              </div>
            </div>

            {/* Active Reservations */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-black">Your Active Reservations</h3>
              {reservedItems.size > 0 ? (
                <div className="space-y-4">
                  {[
                    { brand: "THE ROW", item: "Minimalist Cashmere Coat", deposit: 420, release: "March 15th", status: "VIP Priority", color: "bg-black" },
                    { brand: "TOTÊME", item: "Signature Leather Jacket", deposit: 280, release: "April 2nd", status: "Early Access", color: "bg-gray-800" },
                    { brand: "KHAITE", item: "Essential Silk Dress", deposit: 185, release: "March 28th", status: "Guaranteed", color: "bg-gray-600" }
                  ].slice(0, reservedItems.size).map((reservation, idx) => (
                    <div key={idx} className="border border-black/20 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 ${reservation.color} rounded-lg flex items-center justify-center text-white font-bold`}>
                            {reservation.brand.split(' ').map(w => w[0]).join('')}
                          </div>
                          <div>
                            <h4 className="font-bold text-black">{reservation.brand}</h4>
                            <p className="text-sm text-gray-600">{reservation.item}</p>
                          </div>
                        </div>
                        <Badge className="bg-green-500 text-white">{reservation.status}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-black">Deposit:</span>
                          <br />
                          <span className="text-gray-600">${reservation.deposit}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-black">Release Date:</span>
                          <br />
                          <span className="text-gray-600">{reservation.release}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-black">Early Access:</span>
                          <br />
                          <span className="text-gray-600">48 hours before</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                          Manage Reservation
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                          Contact Concierge
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No active reservations</p>
                  <p className="text-sm">Reserve luxury items to see them here</p>
                </div>
              )}
            </div>

            {/* VIP Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">VIP Benefits Active</h3>
                <div className="space-y-3">
                  {[
                    { icon: "⚡", title: "48hr Early Access", desc: "Shop before public release" },
                    { icon: "📱", title: "Personal Concierge", desc: "Direct brand specialist access" },
                    { icon: "💎", title: "VIP-Only Pricing", desc: "Exclusive member discounts" },
                    { icon: "🚚", title: "Priority Shipping", desc: "Expedited delivery guaranteed" }
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm">
                        {benefit.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-black">{benefit.title}</div>
                        <div className="text-sm text-gray-600">{benefit.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-black">Upcoming Releases</h3>
                <div className="space-y-3">
                  {[
                    { brand: "THE ROW", date: "March 15th", days: "12 days" },
                    { brand: "TOTÊME", date: "March 28th", days: "25 days" },
                    { brand: "KHAITE", date: "April 2nd", days: "30 days" }
                  ].slice(0, Math.max(1, reservedItems.size)).map((release, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border border-black/20 rounded-lg">
                      <div>
                        <div className="font-semibold text-black">{release.brand}</div>
                        <div className="text-sm text-gray-600">{release.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-black">{release.days}</div>
                        <div className="text-xs text-gray-500">remaining</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-black/10">
              <Button 
                className="flex-1 bg-black text-white hover:bg-gray-800"
                onClick={() => {
                  // Initial concierge connection
                  toast({
                    title: "📱 VIP Concierge Connection Initiated",
                    description: "Connecting you with your dedicated luxury concierge specialist team. Priority access granted for all VIP reservation and brand management services...",
                  });
                  
                  // Concierge team details
                  setTimeout(() => {
                    toast({
                      title: "👔 Your Personal Concierge Team",
                      description: (
                        <div className="space-y-2">
                          <div className="font-semibold">Elite Luxury Specialists Available</div>
                          <div className="text-sm space-y-1">
                            <div>🏆 Sarah Chen - THE ROW & TOTÊME Expert (5+ years)</div>
                            <div>💎 Marcus Rivera - KHAITE & Premium Brands Specialist</div>
                            <div>⚡ Isabella Thompson - VIP Services & Early Access Coordinator</div>
                            <div>📱 Direct Line: Available 24/7 for VIP members</div>
                            <div>🎯 Average Response Time: Under 2 minutes</div>
                            <div>✨ Services: Styling, Reservations, Brand Liaison, Event Access</div>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">
                            Your VIP status grants unlimited access to all premium concierge services
                          </div>
                        </div>
                      ),
                    });
                  }, 1500);

                  // Concierge services available
                  setTimeout(() => {
                    toast({
                      title: "🎯 Available Concierge Services",
                      description: (
                        <div className="space-y-2">
                          <div className="font-semibold">Comprehensive VIP Support Services</div>
                          <div className="text-sm space-y-1">
                            <div>📅 Reservation Management - Modify, cancel, or upgrade any reservation</div>
                            <div>👗 Personal Styling - Expert recommendations based on your reserved pieces</div>
                            <div>🏷️ Price Monitoring - Real-time alerts for all your wishlisted items</div>
                            <div>🎪 Event Access - Exclusive fashion shows, brand events, trunk shows</div>
                            <div>🚚 Logistics Coordination - White-glove delivery and fitting services</div>
                            <div>💰 Payment Solutions - Flexible payment plans and VIP financing</div>
                            <div>🌟 Brand Liaison - Direct communication with brand representatives</div>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">
                            All services included with your Elite VIP membership at no additional cost
                          </div>
                        </div>
                      ),
                    });
                  }, 3500);

                  // Current portfolio consultation
                  setTimeout(() => {
                    const portfolioAdvice = [
                      `Your THE ROW reservation pairs perfectly with minimalist accessories - our team can source matching pieces from their private collection`,
                      `TOTÊME leather jacket releases March 13th - early styling consultation available to plan complete outfit coordination`,
                      `KHAITE silk dress requires specific undergarments for optimal fit - personal shopper can arrange premium intimate wear selection`,
                      `Your ${followedBrands.size} VIP brand memberships qualify for exclusive trunk show invitations - priority booking available`
                    ];
                    
                    const advice = portfolioAdvice[Math.floor(Math.random() * portfolioAdvice.length)];
                    
                    toast({
                      title: "💡 Personalized Portfolio Consultation",
                      description: (
                        <div className="space-y-2">
                          <div className="font-semibold">Expert Recommendation for Your Collection</div>
                          <div className="text-sm space-y-1">
                            <div className="border-l-2 border-black pl-2">
                              <div>{advice}</div>
                            </div>
                            <div>📞 Schedule 15-minute consultation: Available today</div>
                            <div>💼 Styling session: Complimentary with VIP status</div>
                            <div>🎁 Special offer: 20% off complementary pieces this week</div>
                          </div>
                          <div className="text-xs text-gray-600 mt-2">
                            Recommendation based on your active reservations and style profile
                          </div>
                        </div>
                      ),
                    });
                  }, 5500);

                  // Final concierge confirmation
                  setTimeout(() => {
                    toast({
                      title: "🌟 Concierge Team Ready",
                      description: `Your luxury concierge team is standing by. ${reservedItems.size} active reservations monitored, ${followedBrands.size} VIP relationships managed. Direct access granted via SMS, email, or phone. Elite service guaranteed.`,
                    });
                  }, 7500);
                }}
              >
                Contact Concierge
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 border-black text-black hover:bg-black hover:text-white"
                onClick={() => setShowDashboardModal(false)}
              >
                Close Dashboard
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}