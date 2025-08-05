import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, Trash2, ExternalLink, Search, Filter, Share2, 
  TrendingUp, Calendar, Star, ShoppingBag, Users, 
  BarChart3, Eye, Clock, Target, Gift, Settings,
  Download, Bookmark, Tag, ArrowUpDown, Grid, List,
  PieChart, Activity, Zap, Crown, Sparkles, Bell
} from "lucide-react";
import Header from "@/components/header";
import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useState, useMemo } from "react";

export default function Wishlist() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  // State management
  const [activeTab, setActiveTab] = useState("wishlist");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterBrand, setFilterBrand] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriceRange, setFilterPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [showShareModal, setShowShareModal] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const { data: wishlist, isLoading } = useQuery({
    queryKey: ["/api/wishlist"],
    enabled: isAuthenticated,
  });

  // Mock wishlist data for now since backend isn't fully implemented
  const mockWishlist = [
    {
      id: 1,
      name: "Hermès Birkin 35",
      brand: "Hermès",
      price: 12000,
      originalPrice: 15000,
      imageUrl: "https://via.placeholder.com/300x300",
      category: "Bags",
      inStock: true,
      priceDropAlert: true,
      addedDate: "2024-01-15"
    },
    {
      id: 2,
      name: "Chanel Classic Flap Bag",
      brand: "Chanel",
      price: 8500,
      originalPrice: 8500,
      imageUrl: "https://via.placeholder.com/300x300",
      category: "Bags",
      inStock: false,
      priceDropAlert: false,
      addedDate: "2024-02-20"
    },
    {
      id: 3,
      name: "Louboutin So Kate Pumps",
      brand: "Christian Louboutin",
      price: 795,
      originalPrice: 895,
      imageUrl: "https://via.placeholder.com/300x300",
      category: "Shoes",
      inStock: true,
      priceDropAlert: true,
      addedDate: "2024-03-10"
    }
  ];

  // Use mock data when wishlist is empty or undefined
  const displayWishlist = wishlist && Array.isArray(wishlist) && wishlist.length > 0 ? wishlist : mockWishlist;

  // Mock analytics data
  const analyticsData = {
    totalValue: 4580,
    averagePrice: 286,
    priceDrops: 8,
    newArrivals: 3,
    mostWantedBrand: "Hermès",
    categoryDistribution: {
      "Bags": 35,
      "Shoes": 25,
      "Clothing": 30,
      "Accessories": 10
    },
    priceHistory: [
      { month: "Jan", total: 3200 },
      { month: "Feb", total: 3800 },
      { month: "Mar", total: 4100 },
      { month: "Apr", total: 4580 }
    ]
  };

  const removeFromWishlistMutation = useMutation({
    mutationFn: async (productId: number) => {
      await apiRequest("DELETE", `/api/wishlist/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      setSelectedItems(prev => prev.filter(id => !prev.includes(1)));
      toast({
        title: "Removed from wishlist",
        description: "Item has been removed from your wishlist.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to remove item from wishlist.",
        variant: "destructive",
      });
    },
  });

  // Filter and sort wishlist
  const filteredWishlist = useMemo(() => {
    if (!displayWishlist) return [];
    
    let filtered = [...displayWishlist];
    
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (filterBrand !== "all") {
      filtered = filtered.filter(item => item.brand.name === filterBrand);
    }
    
    if (filterCategory !== "all") {
      filtered = filtered.filter(item => item.category?.name === filterCategory);
    }
    
    if (filterPriceRange !== "all") {
      const [min, max] = filterPriceRange.split("-").map(Number);
      filtered = filtered.filter(item => {
        const price = parseFloat(item.minPrice);
        return price >= min && (max ? price <= max : true);
      });
    }
    
    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low": return parseFloat(a.minPrice) - parseFloat(b.minPrice);
        case "price-high": return parseFloat(b.minPrice) - parseFloat(a.minPrice);
        case "brand": return a.brand.name.localeCompare(b.brand.name);
        default: return 0; // newest
      }
    });
    
    return filtered;
  }, [wishlist, searchQuery, sortBy, filterBrand, filterCategory, filterPriceRange]);

  const handleBulkRemove = () => {
    selectedItems.forEach(id => removeFromWishlistMutation.mutate(id));
    setSelectedItems([]);
  };

  const handleShareWishlist = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ title: "Link copied!", description: "Wishlist link copied to clipboard" });
    setShowShareModal(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Heart className="h-12 w-12 text-pink-500" />
                <div className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                  {wishlist?.length || 0}
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">
                  My Wishlist
                </h1>
                <p className="text-gray-400">
                  Total value: ${analyticsData.totalValue.toLocaleString()} • {wishlist?.length || 0} items
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </DialogTrigger>
              </Dialog>
              
              <Button variant="outline" className="border-pink-500 text-pink-400 hover:bg-pink-500/10">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              
              <Button 
                variant="outline" 
                className="border-blue-500 text-blue-400 hover:bg-blue-500/10"
                onClick={() => setShowNotificationSettings(true)}
              >
                <Bell className="h-4 w-4 mr-2" />
                Alerts
              </Button>
            </div>
          </div>

          {/* Analytics Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Value</p>
                    <p className="text-2xl font-bold text-white">${analyticsData.totalValue.toLocaleString()}</p>
                  </div>
                  <Target className="h-8 w-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Price Drops</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.priceDrops}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-pink-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Avg Price</p>
                    <p className="text-2xl font-bold text-white">${analyticsData.averagePrice}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">New Arrivals</p>
                    <p className="text-2xl font-bold text-white">{analyticsData.newArrivals}</p>
                  </div>
                  <Sparkles className="h-8 w-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 bg-gray-900/50 border border-gray-800">
              <TabsTrigger value="wishlist" className="data-[state=active]:bg-purple-600">
                <Heart className="h-4 w-4 mr-2" />
                Wishlist
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="price-tracker" className="data-[state=active]:bg-purple-600">
                <TrendingUp className="h-4 w-4 mr-2" />
                Price Tracker
              </TabsTrigger>
              <TabsTrigger value="collections" className="data-[state=active]:bg-purple-600">
                <Bookmark className="h-4 w-4 mr-2" />
                Collections
              </TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-purple-600">
                <Users className="h-4 w-4 mr-2" />
                Social
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-purple-600">
                <Activity className="h-4 w-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            {/* Main Wishlist Tab */}
            <TabsContent value="wishlist" className="space-y-6">
              {/* Advanced Controls */}
              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-black border-gray-700 text-white"
                      />
                    </div>
                    
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-black border-gray-700 text-white">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-gray-700">
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="brand">Brand A-Z</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterBrand} onValueChange={setFilterBrand}>
                      <SelectTrigger className="bg-black border-gray-700 text-white">
                        <SelectValue placeholder="All Brands" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-gray-700">
                        <SelectItem value="all">All Brands</SelectItem>
                        <SelectItem value="Hermès">Hermès</SelectItem>
                        <SelectItem value="Chanel">Chanel</SelectItem>
                        <SelectItem value="Gucci">Gucci</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="bg-black border-gray-700 text-white">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-gray-700">
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Bags">Bags</SelectItem>
                        <SelectItem value="Shoes">Shoes</SelectItem>
                        <SelectItem value="Clothing">Clothing</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterPriceRange} onValueChange={setFilterPriceRange}>
                      <SelectTrigger className="bg-black border-gray-700 text-white">
                        <SelectValue placeholder="All Prices" />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-gray-700">
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="0-100">Under $100</SelectItem>
                        <SelectItem value="100-500">$100 - $500</SelectItem>
                        <SelectItem value="500-1000">$500 - $1000</SelectItem>
                        <SelectItem value="1000">$1000+</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                        className="border-gray-700 text-gray-400"
                      >
                        {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
                      </Button>
                      
                      {selectedItems.length > 0 && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={handleBulkRemove}
                        >
                          Remove ({selectedItems.length})
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Wishlist Content */}
              {!wishlist || wishlist.length === 0 ? (
                <Card className="bg-gray-900/30 border-gray-800 text-center py-16">
                  <CardContent>
                    <div className="relative mb-6">
                      <Heart className="h-24 w-24 mx-auto text-gray-600" />
                      <Sparkles className="h-8 w-8 absolute top-2 right-1/2 transform translate-x-8 text-purple-400 animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white">Your Wishlist is Empty</h3>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto">
                      Discover amazing luxury fashion items and save them to your wishlist for easy tracking and price monitoring.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <Link href="/products">
                        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                          <Crown className="h-4 w-4 mr-2" />
                          Explore Luxury Items
                        </Button>
                      </Link>
                      <Link href="/celebrity-outfit-scanner">
                        <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10">
                          <Eye className="h-4 w-4 mr-2" />
                          Celebrity Inspiration
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
                  {filteredWishlist.map((product: any) => (
                    <Card key={product.id} className="group bg-gray-900/50 border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10">
                      <CardContent className="p-6">
                        <div className="relative">
                          {/* Selection Checkbox */}
                          <div className="absolute top-2 left-2 z-10">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(product.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedItems(prev => [...prev, product.id]);
                                } else {
                                  setSelectedItems(prev => prev.filter(id => id !== product.id));
                                }
                              }}
                              className="w-4 h-4 text-purple-600 bg-gray-800 border-gray-600 rounded focus:ring-purple-500"
                            />
                          </div>
                          
                          {/* Product Image */}
                          <div className="aspect-square bg-gray-800 rounded-lg mb-4 overflow-hidden relative">
                            {product.images && product.images[0] ? (
                              <img 
                                src={product.images[0]} 
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center">
                                  <Crown className="h-8 w-8 text-gray-500" />
                                </div>
                              </div>
                            )}
                            
                            {/* Overlay Badges */}
                            <div className="absolute top-2 right-2 space-y-1">
                              {product.retailers.some((r: any) => r.isOnSale) && (
                                <Badge className="bg-red-500 text-white">
                                  <Zap className="h-3 w-3 mr-1" />
                                  Sale
                                </Badge>
                              )}
                              {Math.random() > 0.7 && (
                                <Badge className="bg-green-500 text-white">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Price Drop
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          {/* Product Details */}
                          <div className="space-y-3">
                            <div>
                              <h3 className="font-bold text-lg leading-tight mb-1 text-white group-hover:text-purple-400 transition-colors">
                                {product.name}
                              </h3>
                              <p className="text-sm text-gray-400 flex items-center">
                                <Crown className="h-3 w-3 mr-1" />
                                {product.brand.name}
                              </p>
                            </div>

                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-xl font-bold text-white">${product.minPrice}</span>
                                {product.maxPrice !== product.minPrice && (
                                  <span className="text-gray-500 ml-2">- ${product.maxPrice}</span>
                                )}
                              </div>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-400">4.8</span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2">
                              <Link href={`/products/${product.slug}`} className="flex-1">
                                <Button 
                                  variant="outline" 
                                  className="w-full border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-colors" 
                                  size="sm"
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                              </Link>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => removeFromWishlistMutation.mutate(product.id)}
                                disabled={removeFromWishlistMutation.isPending}
                                className="px-3 border-red-500 text-red-400 hover:bg-red-500 hover:text-white"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                className="px-3 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                              >
                                <ShoppingBag className="h-4 w-4" />
                              </Button>
                            </div>

                            {/* Additional Info */}
                            <div className="text-xs text-gray-500 space-y-1">
                              <div className="flex items-center justify-between">
                                <span>Available at {product.retailers.length} retailer{product.retailers.length !== 1 ? 's' : ''}</span>
                                <span className="flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  Added 2d ago
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <PieChart className="h-5 w-5 mr-2 text-purple-400" />
                      Category Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(analyticsData.categoryDistribution).map(([category, percentage]) => (
                        <div key={category} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">{category}</span>
                            <span className="text-white">{percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-900/50 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                      Value Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.priceHistory.map((item, index) => (
                        <div key={item.month} className="flex items-center justify-between">
                          <span className="text-gray-400">{item.month}</span>
                          <span className="text-white font-bold">${item.total.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Additional tabs with placeholder content */}
            <TabsContent value="price-tracker" className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                    Price Tracking Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">Monitor price changes and get notified when items go on sale.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-400" />
                      <p className="font-bold text-white">8 Price Drops</p>
                      <p className="text-sm text-gray-400">This week</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Bell className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                      <p className="font-bold text-white">12 Alerts Set</p>
                      <p className="text-sm text-gray-400">Active monitoring</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800 rounded-lg">
                      <Target className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                      <p className="font-bold text-white">$1,250 Saved</p>
                      <p className="text-sm text-gray-400">Total savings</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="collections" className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Bookmark className="h-5 w-5 mr-2 text-pink-400" />
                    Curated Collections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-6">Organize your wishlist into themed collections.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {["Summer Essentials", "Evening Wear", "Work Wardrobe", "Weekend Casual"].map((collection) => (
                      <Card key={collection} className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors">
                        <CardContent className="p-4">
                          <div className="aspect-video bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg mb-3 flex items-center justify-center">
                            <Bookmark className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="font-bold text-white mb-1">{collection}</h3>
                          <p className="text-sm text-gray-400">5 items</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="h-5 w-5 mr-2 text-blue-400" />
                    Social Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-6">Share your wishlist and discover what others are loving.</p>
                  <div className="space-y-4">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share My Wishlist
                    </Button>
                    <Button variant="outline" className="w-full border-gray-700 text-gray-400">
                      <Users className="h-4 w-4 mr-2" />
                      Browse Friends' Wishlists
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-green-400" />
                    Personal Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-bold text-white mb-3">Style Profile</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Most Loved Brand</span>
                          <span className="text-white font-semibold">{analyticsData.mostWantedBrand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Favorite Category</span>
                          <span className="text-white font-semibold">Bags</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Style Score</span>
                          <span className="text-white font-semibold">95/100</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-3">Shopping Patterns</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Peak Season</span>
                          <span className="text-white font-semibold">Spring</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Best Deals Found</span>
                          <span className="text-white font-semibold">15</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Wishlist Growth</span>
                          <span className="text-white font-semibold">+25% this month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Share Modal */}
          <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
            <DialogContent className="bg-gray-900 border-gray-800 text-white">
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <Share2 className="h-5 w-5 mr-2 text-purple-400" />
                  Share Your Wishlist
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-400">Wishlist URL</Label>
                  <div className="flex mt-2">
                    <Input 
                      value={window.location.href} 
                      readOnly 
                      className="bg-black border-gray-700 text-white"
                    />
                    <Button onClick={handleShareWishlist} className="ml-2">
                      Copy
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="border-blue-500 text-blue-400">
                    Share on Twitter
                  </Button>
                  <Button variant="outline" className="border-pink-500 text-pink-400">
                    Share on Instagram
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}