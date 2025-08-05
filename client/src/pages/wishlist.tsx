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
  PieChart, Activity, Zap, Crown, Sparkles, Bell,
  Shield, Truck
} from "lucide-react";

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
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [exportFormat, setExportFormat] = useState("pdf");
  const [exportOptions, setExportOptions] = useState({
    includeImages: true,
    includePrices: true,
    includeNotes: false,
    includeAnalytics: true,
    groupByCategory: false,
    sortByPrice: false
  });
  const [showQuickBuyModal, setShowQuickBuyModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedRetailer, setSelectedRetailer] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [alertSettings, setAlertSettings] = useState({
    priceDrops: true,
    backInStock: true,
    newArrivals: false,
    priceIncrease: false,
    salesEvents: true,
    weeklyDigest: true,
    instantNotifications: false,
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: false
  });
  const [alertFrequency, setAlertFrequency] = useState("immediate");
  const [priceDropThreshold, setPriceDropThreshold] = useState("10");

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

  const handleExportWishlist = () => {
    const exportData = {
      title: "My Fashion Wishlist",
      exportDate: new Date().toLocaleDateString(),
      totalItems: filteredWishlist.length,
      totalValue: analyticsData.totalValue,
      format: exportFormat,
      options: exportOptions,
      items: filteredWishlist.map(item => ({
        name: item.name,
        brand: item.brand.name,
        category: item.category?.name || 'Uncategorized',
        price: `$${item.minPrice}`,
        maxPrice: item.maxPrice !== item.minPrice ? `$${item.maxPrice}` : null,
        images: exportOptions.includeImages ? item.images : [],
        description: item.description || '',
        retailers: item.retailers?.length || 0,
        inStock: item.retailers?.some((r: any) => r.inStock) || false,
        url: `/products/${item.slug}`
      })),
      analytics: exportOptions.includeAnalytics ? {
        categoryDistribution: analyticsData.categoryDistribution,
        averagePrice: analyticsData.averagePrice,
        priceDrops: analyticsData.priceDrops,
        newArrivals: analyticsData.newArrivals
      } : null
    };

    // Generate export based on format
    switch (exportFormat) {
      case 'pdf':
        generatePDF(exportData);
        break;
      case 'excel':
        generateExcel(exportData);
        break;
      case 'csv':
        generateCSV(exportData);
        break;
      case 'json':
        generateJSON(exportData);
        break;
      case 'lookbook':
        generateLookbook(exportData);
        break;
      default:
        generatePDF(exportData);
    }

    toast({ 
      title: "Export Generated!", 
      description: `Your wishlist has been exported as ${exportFormat.toUpperCase()}`
    });
    setShowExportModal(false);
  };

  const generatePDF = (data: any) => {
    // PDF generation simulation
    const content = `
      ${data.title}
      Export Date: ${data.exportDate}
      Total Items: ${data.totalItems}
      Total Value: $${data.totalValue.toLocaleString()}
      
      Items:
      ${data.items.map((item: any, index: number) => `
        ${index + 1}. ${item.name}
        Brand: ${item.brand}
        Category: ${item.category}
        Price: ${item.price}${item.maxPrice ? ` - ${item.maxPrice}` : ''}
        In Stock: ${item.inStock ? 'Yes' : 'No'}
        URL: ${window.location.origin}${item.url}
      `).join('\n')}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateExcel = (data: any) => {
    const csvContent = [
      ['Name', 'Brand', 'Category', 'Price', 'Max Price', 'In Stock', 'URL'],
      ...data.items.map((item: any) => [
        item.name,
        item.brand,
        item.category,
        item.price,
        item.maxPrice || '',
        item.inStock ? 'Yes' : 'No',
        `${window.location.origin}${item.url}`
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateCSV = (data: any) => {
    generateExcel(data); // Same implementation for now
  };

  const generateJSON = (data: any) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateLookbook = (data: any) => {
    // Generate HTML lookbook
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${data.title}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          .header { text-align: center; margin-bottom: 40px; }
          .item { margin-bottom: 30px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
          .item h3 { margin: 0; }
          .price { font-weight: bold; color: #333; }
          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${data.title}</h1>
          <p>Export Date: ${data.exportDate} | Total Items: ${data.totalItems} | Total Value: $${data.totalValue.toLocaleString()}</p>
        </div>
        <div class="grid">
          ${data.items.map((item: any) => `
            <div class="item">
              <h3>${item.name}</h3>
              <p><strong>Brand:</strong> ${item.brand}</p>
              <p><strong>Category:</strong> ${item.category}</p>
              <p class="price">${item.price}${item.maxPrice ? ` - ${item.maxPrice}` : ''}</p>
              <p><strong>In Stock:</strong> ${item.inStock ? 'Yes' : 'No'}</p>
            </div>
          `).join('')}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wishlist_lookbook_${new Date().toISOString().split('T')[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuickBuy = () => {
    if (!selectedProduct || !selectedRetailer) {
      toast({
        title: "Selection Required",
        description: "Please select a retailer to continue",
        variant: "destructive"
      });
      return;
    }

    // Simulate purchase process
    const purchaseData = {
      product: selectedProduct.name,
      brand: selectedProduct.brand.name,
      retailer: selectedRetailer.name,
      price: selectedRetailer.price,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      total: (parseFloat(selectedRetailer.price.replace('$', '')) * quantity).toFixed(2)
    };

    // Simulate processing time
    setTimeout(() => {
      toast({
        title: "Added to Cart!",
        description: `${selectedProduct.name} from ${selectedRetailer.name} added to your cart`
      });
      
      // Reset modal state
      setShowQuickBuyModal(false);
      setSelectedProduct(null);
      setSelectedRetailer(null);
      setSelectedSize("");
      setSelectedColor("");
      setQuantity(1);
    }, 1000);
  };

  const handleSaveAlertSettings = () => {
    // Simulate saving alert settings
    const alertData = {
      settings: alertSettings,
      frequency: alertFrequency,
      priceDropThreshold: `${priceDropThreshold}%`,
      timestamp: new Date().toISOString(),
      totalItems: filteredWishlist.length
    };

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Alert Settings Saved!",
        description: `Your notification preferences have been updated for ${filteredWishlist.length} items`
      });
      setShowNotificationSettings(false);
    }, 500);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white text-black">
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="rounded-full h-12 w-12 border-4 border-black border-t-transparent"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Heart className="h-12 w-12 text-black" />
                <div className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold border border-black">
                  {wishlist?.length || 0}
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-black mb-2">
                  My Wishlist
                </h1>
                <p className="text-gray-600">
                  Total value: ${analyticsData.totalValue.toLocaleString()} • {wishlist?.length || 0} items
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-black text-black bg-white">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </DialogTrigger>
              </Dialog>
              
              <Button 
                variant="outline" 
                className="border-black text-black bg-white"
                onClick={() => setShowExportModal(true)}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              
              <Button 
                variant="outline" 
                className="border-black text-black bg-white"
                onClick={() => setShowNotificationSettings(true)}
              >
                <Bell className="h-4 w-4 mr-2" />
                Alerts
              </Button>
            </div>
          </div>

          {/* Analytics Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-white border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Value</p>
                    <p className="text-2xl font-bold text-black">${analyticsData.totalValue.toLocaleString()}</p>
                  </div>
                  <Target className="h-8 w-8 text-black" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Price Drops</p>
                    <p className="text-2xl font-bold text-black">{analyticsData.priceDrops}</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-black" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Avg Price</p>
                    <p className="text-2xl font-bold text-black">${analyticsData.averagePrice}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-black" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">New Arrivals</p>
                    <p className="text-2xl font-bold text-black">{analyticsData.newArrivals}</p>
                  </div>
                  <Sparkles className="h-8 w-8 text-black" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 bg-white border border-black">
              <TabsTrigger value="wishlist" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Heart className="h-4 w-4 mr-2" />
                Wishlist
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="price-tracker" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <TrendingUp className="h-4 w-4 mr-2" />
                Price Tracker
              </TabsTrigger>
              <TabsTrigger value="collections" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Bookmark className="h-4 w-4 mr-2" />
                Collections
              </TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Users className="h-4 w-4 mr-2" />
                Social
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-black data-[state=active]:text-white">
                <Activity className="h-4 w-4 mr-2" />
                Insights
              </TabsTrigger>
            </TabsList>

            {/* Main Wishlist Tab */}
            <TabsContent value="wishlist" className="space-y-6">
              {/* Advanced Controls */}
              <Card className="bg-white border-black">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-600" />
                      <Input
                        placeholder="Search items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-white border-black text-black"
                      />
                    </div>
                    
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-white border-black text-black">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="brand">Brand A-Z</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterBrand} onValueChange={setFilterBrand}>
                      <SelectTrigger className="bg-white border-black text-black">
                        <SelectValue placeholder="All Brands" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
                        <SelectItem value="all">All Brands</SelectItem>
                        <SelectItem value="Hermès">Hermès</SelectItem>
                        <SelectItem value="Chanel">Chanel</SelectItem>
                        <SelectItem value="Gucci">Gucci</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="bg-white border-black text-black">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Bags">Bags</SelectItem>
                        <SelectItem value="Shoes">Shoes</SelectItem>
                        <SelectItem value="Clothing">Clothing</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select value={filterPriceRange} onValueChange={setFilterPriceRange}>
                      <SelectTrigger className="bg-white border-black text-black">
                        <SelectValue placeholder="All Prices" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-black">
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
                        className="border-black text-black"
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
                <Card className="bg-white border-black text-center py-16">
                  <CardContent>
                    <div className="relative mb-6">
                      <Heart className="h-24 w-24 mx-auto text-gray-400" />
                      <Sparkles className="h-8 w-8 absolute top-2 right-1/2 transform translate-x-8 text-black" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-black">Your Wishlist is Empty</h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      Discover amazing luxury fashion items and save them to your wishlist for easy tracking and price monitoring.
                    </p>
                    <div className="flex justify-center space-x-4">
                      <Link href="/products">
                        <Button className="bg-black text-white">
                          <Crown className="h-4 w-4 mr-2" />
                          Explore Luxury Items
                        </Button>
                      </Link>
                      <Link href="/celebrity-outfit-scanner">
                        <Button variant="outline" className="border-black text-black">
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
                    <Card key={product.id} className="group bg-white border-black">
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
                              className="w-4 h-4 text-black bg-white border-black rounded focus:ring-black"
                            />
                          </div>
                          
                          {/* Product Image */}
                          <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden relative">
                            {product.images && product.images[0] ? (
                              <img 
                                src={product.images[0]} 
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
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
                              <h3 className="font-bold text-lg leading-tight mb-1 text-black">
                                {product.name}
                              </h3>
                              <p className="text-sm text-gray-600 flex items-center">
                                <Crown className="h-3 w-3 mr-1" />
                                {product.brand.name}
                              </p>
                            </div>

                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-xl font-bold text-black">${product.minPrice}</span>
                                {product.maxPrice !== product.minPrice && (
                                  <span className="text-gray-500 ml-2">- ${product.maxPrice}</span>
                                )}
                              </div>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm text-gray-600">4.8</span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-2">
                              <Link href={`/products/${product.slug}`} className="flex-1">
                                <Button 
                                  variant="outline" 
                                  className="w-full border-black text-black bg-white" 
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
                                className="px-3 border-black text-black bg-white"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                className="px-3 border-black text-black bg-white"
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setShowQuickBuyModal(true);
                                }}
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
                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <PieChart className="h-5 w-5 mr-2 text-black" />
                      Category Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(analyticsData.categoryDistribution).map(([category, percentage]) => (
                        <div key={category} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">{category}</span>
                            <span className="text-black">{percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-black h-2 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white border-black">
                  <CardHeader>
                    <CardTitle className="text-black flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-black" />
                      Value Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analyticsData.priceHistory.map((item, index) => (
                        <div key={item.month} className="flex items-center justify-between">
                          <span className="text-gray-600">{item.month}</span>
                          <span className="text-black font-bold">${item.total.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Additional tabs with placeholder content */}
            <TabsContent value="price-tracker" className="space-y-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-black" />
                    Price Tracking Dashboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Monitor price changes and get notified when items go on sale.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-100 rounded-lg">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-bold text-black">8 Price Drops</p>
                      <p className="text-sm text-gray-600">This week</p>
                    </div>
                    <div className="text-center p-4 bg-gray-100 rounded-lg">
                      <Bell className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-bold text-black">12 Alerts Set</p>
                      <p className="text-sm text-gray-600">Active monitoring</p>
                    </div>
                    <div className="text-center p-4 bg-gray-100 rounded-lg">
                      <Target className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-bold text-black">$1,250 Saved</p>
                      <p className="text-sm text-gray-600">Total savings</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="collections" className="space-y-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Bookmark className="h-5 w-5 mr-2 text-black" />
                    Curated Collections
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">Organize your wishlist into themed collections.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {["Summer Essentials", "Evening Wear", "Work Wardrobe", "Weekend Casual"].map((collection) => (
                      <Card key={collection} className="bg-gray-100 border-black">
                        <CardContent className="p-4">
                          <div className="aspect-video bg-black rounded-lg mb-3 flex items-center justify-center">
                            <Bookmark className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="font-bold text-black mb-1">{collection}</h3>
                          <p className="text-sm text-gray-600">5 items</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Users className="h-5 w-5 mr-2 text-black" />
                    Social Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">Share your wishlist and discover what others are loving.</p>
                  <div className="space-y-4">
                    <Button className="w-full bg-black text-white">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share My Wishlist
                    </Button>
                    <Button variant="outline" className="w-full border-black text-black">
                      <Users className="h-4 w-4 mr-2" />
                      Browse Friends' Wishlists
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <Card className="bg-white border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-black" />
                    Personal Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-bold text-black mb-3">Style Profile</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Most Loved Brand</span>
                          <span className="text-black font-semibold">{analyticsData.mostWantedBrand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Favorite Category</span>
                          <span className="text-black font-semibold">Bags</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Style Score</span>
                          <span className="text-black font-semibold">95/100</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-black mb-3">Shopping Patterns</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Peak Season</span>
                          <span className="text-black font-semibold">Spring</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Best Deals Found</span>
                          <span className="text-black font-semibold">15</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Wishlist Growth</span>
                          <span className="text-black font-semibold">+25% this month</span>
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
            <DialogContent className="bg-white border-black text-black">
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <Share2 className="h-5 w-5 mr-2 text-black" />
                  Share Your Wishlist
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-600">Wishlist URL</Label>
                  <div className="flex mt-2">
                    <Input 
                      value={window.location.href} 
                      readOnly 
                      className="bg-white border-black text-black"
                    />
                    <Button onClick={handleShareWishlist} className="ml-2 bg-black text-white">
                      Copy
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="border-black text-black">
                    Share on Twitter
                  </Button>
                  <Button variant="outline" className="border-black text-black">
                    Share on Instagram
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Comprehensive Alerts/Notification Settings Modal */}
          <Dialog open={showNotificationSettings} onOpenChange={setShowNotificationSettings}>
            <DialogContent className="bg-white border-black max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center text-xl">
                  <Bell className="h-6 w-6 mr-3 text-black" />
                  Alert & Notification Settings
                </DialogTitle>
                <p className="text-gray-600 text-sm">
                  Customize how and when you receive notifications about your wishlist items
                </p>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Alert Statistics */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <div className="text-sm text-gray-600">Price Drops</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">7</div>
                    <div className="text-sm text-gray-600">Back in Stock</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">12</div>
                    <div className="text-sm text-gray-600">Active Alerts</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">24</div>
                    <div className="text-sm text-gray-600">Items Monitored</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Alert Types */}
                  <div>
                    <h3 className="text-lg font-bold text-black mb-4">Alert Types</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Price Drops</Label>
                          <p className="text-sm text-gray-600">Get notified when items go on sale</p>
                        </div>
                        <Switch 
                          checked={alertSettings.priceDrops}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, priceDrops: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Back in Stock</Label>
                          <p className="text-sm text-gray-600">Alert when sold-out items return</p>
                        </div>
                        <Switch 
                          checked={alertSettings.backInStock}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, backInStock: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">New Arrivals</Label>
                          <p className="text-sm text-gray-600">Discover new items from favorite brands</p>
                        </div>
                        <Switch 
                          checked={alertSettings.newArrivals}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, newArrivals: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Price Increases</Label>
                          <p className="text-sm text-gray-600">Know when prices go up</p>
                        </div>
                        <Switch 
                          checked={alertSettings.priceIncrease}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, priceIncrease: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Sales Events</Label>
                          <p className="text-sm text-gray-600">Special promotions and sales</p>
                        </div>
                        <Switch 
                          checked={alertSettings.salesEvents}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, salesEvents: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Weekly Digest</Label>
                          <p className="text-sm text-gray-600">Summary of all wishlist updates</p>
                        </div>
                        <Switch 
                          checked={alertSettings.weeklyDigest}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, weeklyDigest: checked }))
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* Notification Methods */}
                  <div>
                    <h3 className="text-lg font-bold text-black mb-4">Notification Methods</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Email Notifications</Label>
                          <p className="text-sm text-gray-600">Receive alerts via email</p>
                        </div>
                        <Switch 
                          checked={alertSettings.emailNotifications}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, emailNotifications: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Push Notifications</Label>
                          <p className="text-sm text-gray-600">Browser notifications</p>
                        </div>
                        <Switch 
                          checked={alertSettings.pushNotifications}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, pushNotifications: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">SMS Notifications</Label>
                          <p className="text-sm text-gray-600">Text message alerts</p>
                        </div>
                        <Switch 
                          checked={alertSettings.smsNotifications}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, smsNotifications: checked }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div>
                          <Label className="text-black font-medium">Instant Notifications</Label>
                          <p className="text-sm text-gray-600">Real-time alerts</p>
                        </div>
                        <Switch 
                          checked={alertSettings.instantNotifications}
                          onCheckedChange={(checked) => 
                            setAlertSettings(prev => ({ ...prev, instantNotifications: checked }))
                          }
                        />
                      </div>

                      {/* Alert Frequency */}
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <Label className="text-black font-medium mb-2 block">Alert Frequency</Label>
                        <Select value={alertFrequency} onValueChange={setAlertFrequency}>
                          <SelectTrigger className="border-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="immediate">Immediate</SelectItem>
                            <SelectItem value="hourly">Hourly Digest</SelectItem>
                            <SelectItem value="daily">Daily Summary</SelectItem>
                            <SelectItem value="weekly">Weekly Roundup</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Price Drop Threshold */}
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <Label className="text-black font-medium mb-2 block">Price Drop Threshold</Label>
                        <div className="flex items-center space-x-2">
                          <Input 
                            type="number" 
                            value={priceDropThreshold}
                            onChange={(e) => setPriceDropThreshold(e.target.value)}
                            className="border-black text-black"
                            min="1"
                            max="50"
                          />
                          <span className="text-black">% minimum drop</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Only alert for price drops above this percentage</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Alerts History */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Recent Alerts</h3>
                  <div className="space-y-3">
                    {[
                      { type: 'price_drop', item: 'Hermès Birkin 35', change: '15% price drop', time: '2 hours ago', icon: '📉', color: 'text-red-600' },
                      { type: 'back_in_stock', item: 'Chanel Classic Flap Bag', change: 'Back in stock at Nordstrom', time: '1 day ago', icon: '✅', color: 'text-green-600' },
                      { type: 'new_arrival', item: 'Louis Vuitton Spring Collection', change: 'New items added', time: '2 days ago', icon: '✨', color: 'text-blue-600' },
                      { type: 'sale_event', item: 'Saks Fifth Avenue', change: 'Private sale event starting', time: '3 days ago', icon: '🎉', color: 'text-purple-600' }
                    ].map((alert, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{alert.icon}</span>
                          <div>
                            <div className="font-medium text-black">{alert.item}</div>
                            <div className={`text-sm ${alert.color}`}>{alert.change}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600">{alert.time}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Smart Alert Features */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-blue-600" />
                    Smart Alert Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">AI</div>
                      <div>
                        <div className="font-medium text-black">Trend Analysis</div>
                        <div className="text-sm text-gray-600">Predict future price movements</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">⚡</div>
                      <div>
                        <div className="font-medium text-black">Flash Sale Alerts</div>
                        <div className="text-sm text-gray-600">Instant notifications for limited-time offers</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Settings will apply to {filteredWishlist.length} wishlist items
                  </div>
                  <div className="flex space-x-3">
                    <Button 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setShowNotificationSettings(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={handleSaveAlertSettings}
                    >
                      <Bell className="h-4 w-4 mr-2" />
                      Save Alert Settings
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Comprehensive Quick Buy Modal */}
          <Dialog open={showQuickBuyModal} onOpenChange={setShowQuickBuyModal}>
            <DialogContent className="bg-white border-black max-w-5xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center text-xl">
                  <ShoppingBag className="h-6 w-6 mr-3 text-black" />
                  Quick Buy: {selectedProduct?.name}
                </DialogTitle>
                <p className="text-gray-600 text-sm">
                  Compare retailers and complete your purchase quickly
                </p>
              </DialogHeader>

              {selectedProduct && (
                <div className="space-y-6 py-4">
                  {/* Product Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                      <div className="aspect-square bg-gray-100 border border-gray-200 rounded-lg overflow-hidden">
                        <img 
                          src={selectedProduct.images?.[0] || "/api/placeholder/400/400"} 
                          alt={selectedProduct.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="mt-4 space-y-2">
                        <h3 className="font-bold text-black text-lg">{selectedProduct.name}</h3>
                        <p className="text-gray-600">{selectedProduct.brand.name}</p>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">4.8 (2,341 reviews)</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                      {/* Retailer Comparison */}
                      <div>
                        <h3 className="text-lg font-bold text-black mb-4">Available Retailers</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { name: 'Nordstrom', price: selectedProduct.minPrice, originalPrice: selectedProduct.maxPrice, inStock: true, shipping: 'Free shipping', rating: 4.9, delivery: '2-3 days' },
                            { name: 'Saks Fifth Avenue', price: (parseFloat(selectedProduct.minPrice) + 50).toFixed(0), originalPrice: selectedProduct.maxPrice, inStock: true, shipping: '$15 shipping', rating: 4.7, delivery: '1-2 days' },
                            { name: 'Net-A-Porter', price: (parseFloat(selectedProduct.minPrice) + 25).toFixed(0), originalPrice: selectedProduct.maxPrice, inStock: false, shipping: 'Free shipping', rating: 4.8, delivery: 'Out of stock' },
                            { name: 'Matches Fashion', price: (parseFloat(selectedProduct.minPrice) - 20).toFixed(0), originalPrice: selectedProduct.maxPrice, inStock: true, shipping: 'Free shipping', rating: 4.6, delivery: '3-5 days' }
                          ].map((retailer, index) => (
                            <div 
                              key={index}
                              className={`p-4 border-2 rounded-lg cursor-pointer ${
                                selectedRetailer?.name === retailer.name 
                                  ? 'border-black bg-gray-50' 
                                  : retailer.inStock 
                                    ? 'border-gray-200 bg-white' 
                                    : 'border-gray-200 bg-gray-50 opacity-60'
                              }`}
                              onClick={() => retailer.inStock && setSelectedRetailer(retailer)}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="font-bold text-black">{retailer.name}</div>
                                <div className={`w-4 h-4 rounded-full border-2 ${
                                  selectedRetailer?.name === retailer.name 
                                    ? 'border-black bg-black' 
                                    : 'border-gray-300'
                                }`} />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <span className="text-lg font-bold text-black">${retailer.price}</span>
                                  <span className="text-sm text-gray-500 line-through">${retailer.originalPrice}</span>
                                </div>
                                <div className="text-sm text-gray-600">{retailer.shipping}</div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-1">
                                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                    <span className="text-xs text-gray-600">{retailer.rating}</span>
                                  </div>
                                  <span className={`text-xs px-2 py-1 rounded-full ${
                                    retailer.inStock 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {retailer.delivery}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Product Options */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-black font-medium mb-2 block">Size</Label>
                          <Select value={selectedSize} onValueChange={setSelectedSize}>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="XS">XS</SelectItem>
                              <SelectItem value="S">S</SelectItem>
                              <SelectItem value="M">M</SelectItem>
                              <SelectItem value="L">L</SelectItem>
                              <SelectItem value="XL">XL</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black font-medium mb-2 block">Color</Label>
                          <Select value={selectedColor} onValueChange={setSelectedColor}>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select color" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="Black">Black</SelectItem>
                              <SelectItem value="White">White</SelectItem>
                              <SelectItem value="Navy">Navy</SelectItem>
                              <SelectItem value="Brown">Brown</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black font-medium mb-2 block">Quantity</Label>
                          <div className="flex items-center space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="border-black text-black"
                              onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            >
                              -
                            </Button>
                            <span className="px-4 py-2 border border-black rounded text-center min-w-[50px]">
                              {quantity}
                            </span>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="border-black text-black"
                              onClick={() => setQuantity(quantity + 1)}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Purchase Summary */}
                  {selectedRetailer && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <h4 className="font-bold text-black mb-3">Purchase Summary</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Item Price</span>
                          <span className="text-black">${selectedRetailer.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Quantity</span>
                          <span className="text-black">{quantity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Shipping</span>
                          <span className="text-black">{selectedRetailer.shipping}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tax (estimated)</span>
                          <span className="text-black">${(parseFloat(selectedRetailer.price) * quantity * 0.08).toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between text-lg font-bold">
                          <span className="text-black">Total</span>
                          <span className="text-black">
                            ${(parseFloat(selectedRetailer.price) * quantity * 1.08 + (selectedRetailer.shipping.includes('Free') ? 0 : 15)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Additional Services */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <Gift className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-medium text-black">Gift Wrapping</p>
                      <p className="text-sm text-gray-600">Available for +$5</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-medium text-black">Protection Plan</p>
                      <p className="text-sm text-gray-600">2-year warranty +$25</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <Truck className="h-8 w-8 mx-auto mb-2 text-black" />
                      <p className="font-medium text-black">Express Delivery</p>
                      <p className="text-sm text-gray-600">Next day +$20</p>
                    </div>
                  </div>

                  {/* Size Guide and Care Instructions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-black mb-3">Size Guide</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span className="text-gray-600">Size</span>
                          <span className="text-gray-600">Measurements</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-black">XS</span>
                          <span className="text-black">32-34"</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-black">S</span>
                          <span className="text-black">34-36"</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-black">M</span>
                          <span className="text-black">36-38"</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-black mb-3">Care Instructions</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                          <span>Dry clean only</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                          <span>Store in dust bag</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                          <span>Avoid direct sunlight</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-600">
                      {selectedRetailer ? `Buying from ${selectedRetailer.name}` : 'Select a retailer to continue'}
                    </div>
                    <div className="flex space-x-3">
                      <Button 
                        variant="outline" 
                        className="border-black text-black"
                        onClick={() => setShowQuickBuyModal(false)}
                      >
                        Cancel
                      </Button>
                      <Button 
                        className="bg-black text-white"
                        onClick={handleQuickBuy}
                        disabled={!selectedRetailer}
                      >
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Comprehensive Export Modal */}
          <Dialog open={showExportModal} onOpenChange={setShowExportModal}>
            <DialogContent className="bg-white border-black max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center text-xl">
                  <Download className="h-6 w-6 mr-3 text-black" />
                  Export Wishlist
                </DialogTitle>
                <p className="text-gray-600 text-sm">
                  Export your wishlist in multiple formats with customizable options
                </p>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Export Statistics */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-black">{filteredWishlist.length}</div>
                    <div className="text-sm text-gray-600">Items</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">${analyticsData.totalValue.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">Total Value</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{Object.keys(analyticsData.categoryDistribution).length}</div>
                    <div className="text-sm text-gray-600">Categories</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{new Set(filteredWishlist.map(item => item.brand.name)).size}</div>
                    <div className="text-sm text-gray-600">Brands</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Export Format Selection */}
                  <div>
                    <h3 className="text-lg font-bold text-black mb-4">Export Format</h3>
                    <div className="space-y-3">
                      {[
                        { value: 'pdf', label: 'PDF Document', description: 'Professional document with images and formatting', icon: '📄' },
                        { value: 'excel', label: 'Excel Spreadsheet', description: 'Structured data for analysis and editing', icon: '📊' },
                        { value: 'csv', label: 'CSV File', description: 'Simple data format for import/export', icon: '📋' },
                        { value: 'json', label: 'JSON Data', description: 'Structured data for developers', icon: '💾' },
                        { value: 'lookbook', label: 'HTML Lookbook', description: 'Visual presentation with styling', icon: '🎨' }
                      ].map(format => (
                        <div 
                          key={format.value}
                          className={`p-4 border-2 rounded-lg cursor-pointer ${
                            exportFormat === format.value 
                              ? 'border-black bg-gray-50' 
                              : 'border-gray-200 bg-white'
                          }`}
                          onClick={() => setExportFormat(format.value)}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{format.icon}</span>
                            <div className="flex-1">
                              <div className="font-bold text-black">{format.label}</div>
                              <div className="text-sm text-gray-600">{format.description}</div>
                            </div>
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              exportFormat === format.value 
                                ? 'border-black bg-black' 
                                : 'border-gray-300'
                            }`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Export Options */}
                  <div>
                    <h3 className="text-lg font-bold text-black mb-4">Export Options</h3>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div>
                            <Label className="text-black font-medium">Include Product Images</Label>
                            <p className="text-sm text-gray-600">Add product photos to export</p>
                          </div>
                          <Switch 
                            checked={exportOptions.includeImages}
                            onCheckedChange={(checked) => 
                              setExportOptions(prev => ({ ...prev, includeImages: checked }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div>
                            <Label className="text-black font-medium">Include Pricing</Label>
                            <p className="text-sm text-gray-600">Show current and original prices</p>
                          </div>
                          <Switch 
                            checked={exportOptions.includePrices}
                            onCheckedChange={(checked) => 
                              setExportOptions(prev => ({ ...prev, includePrices: checked }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div>
                            <Label className="text-black font-medium">Include Analytics</Label>
                            <p className="text-sm text-gray-600">Add statistics and insights</p>
                          </div>
                          <Switch 
                            checked={exportOptions.includeAnalytics}
                            onCheckedChange={(checked) => 
                              setExportOptions(prev => ({ ...prev, includeAnalytics: checked }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div>
                            <Label className="text-black font-medium">Group by Category</Label>
                            <p className="text-sm text-gray-600">Organize items by type</p>
                          </div>
                          <Switch 
                            checked={exportOptions.groupByCategory}
                            onCheckedChange={(checked) => 
                              setExportOptions(prev => ({ ...prev, groupByCategory: checked }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div>
                            <Label className="text-black font-medium">Sort by Price</Label>
                            <p className="text-sm text-gray-600">Order from low to high</p>
                          </div>
                          <Switch 
                            checked={exportOptions.sortByPrice}
                            onCheckedChange={(checked) => 
                              setExportOptions(prev => ({ ...prev, sortByPrice: checked }))
                            }
                          />
                        </div>
                      </div>

                      {/* Export Preview */}
                      <div className="mt-6 p-3 bg-gray-100 border border-gray-200 rounded-lg">
                        <h4 className="font-bold text-black mb-2">Export Preview</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>Format: <span className="font-medium text-black">{exportFormat.toUpperCase()}</span></div>
                          <div>Items: <span className="font-medium text-black">{filteredWishlist.length}</span></div>
                          <div>File size: <span className="font-medium text-black">~{Math.ceil(filteredWishlist.length * 0.5)}KB</span></div>
                          <div>Estimated time: <span className="font-medium text-black">&lt;10 seconds</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Exports History */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Recent Exports</h3>
                  <div className="space-y-2">
                    {[
                      { date: '2024-01-15', format: 'PDF', items: 24, size: '2.3MB' },
                      { date: '2024-01-10', format: 'Excel', items: 18, size: '1.1MB' },
                      { date: '2024-01-05', format: 'JSON', items: 31, size: '156KB' }
                    ].map((export_item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center text-xs font-bold">
                            {export_item.format.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-medium text-black">{export_item.format} Export</div>
                            <div className="text-sm text-gray-600">{export_item.date} • {export_item.items} items • {export_item.size}</div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Export will include {filteredWishlist.length} items from your wishlist
                  </div>
                  <div className="flex space-x-3">
                    <Button 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setShowExportModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={handleExportWishlist}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export {exportFormat.toUpperCase()}
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}