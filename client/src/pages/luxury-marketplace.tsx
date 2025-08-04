import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
  Clock, Shield, Zap, Eye, Tag, Percent, ArrowUpRight, Activity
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
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-black text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-light mb-4">The Ultimate Luxury Fashion Destination</h1>
            <p className="text-xl text-gray-300 mb-8">
              Shop from 12,000+ brands and 500+ premium retailers worldwide
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search designers, products, or trends..."
                className="pl-12 pr-4 py-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-semibold">2.5M+</p>
                <p className="text-sm text-gray-600">Products</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold">12K+</p>
                <p className="text-sm text-gray-600">Brands</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold">500+</p>
                <p className="text-sm text-gray-600">Retailers</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="px-3 py-1">
                <Activity className="w-3 h-3 mr-1" />
                Live Price Tracking
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Globe className="w-3 h-3 mr-1" />
                190 Countries
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Shop by Category</h3>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      className="w-full text-left p-2 hover:bg-gray-50 rounded flex items-center justify-between group"
                    >
                      <span className="text-sm">{cat.name}</span>
                      <span className="text-xs text-gray-500 group-hover:text-gray-700">
                        {cat.count.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trending Brands */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending Brands
                </h3>
                <div className="space-y-3">
                  {trendingBrands.map((brand, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-sm">{brand.name}</span>
                      <Badge variant="secondary" className="text-xs text-green-600">
                        {brand.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Tabs and Controls */}
            <div className="flex items-center justify-between mb-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
                <TabsList className="bg-white">
                  <TabsTrigger value="trending">Trending Now</TabsTrigger>
                  <TabsTrigger value="new">New Arrivals</TabsTrigger>
                  <TabsTrigger value="sale">On Sale</TabsTrigger>
                  <TabsTrigger value="exclusive">Exclusive</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(viewMode === "grid" && "bg-gray-100")}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={cn(viewMode === "list" && "bg-gray-100")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Featured Section */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-8 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Flash Sale: Up to 70% Off</h2>
                  <p className="text-purple-100">Limited time offers from premium brands</p>
                </div>
                <Button className="bg-white text-purple-600 hover:bg-gray-100">
                  Shop Now
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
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
                    <div 
                      key={product.id}
                      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="relative aspect-[3/4] bg-gray-50">
                        <img 
                          src={product.images[0] || `https://via.placeholder.com/400x600`} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-2 left-2 flex flex-col gap-2">
                          {product.trending && (
                            <Badge className="bg-black text-white">Trending</Badge>
                          )}
                          {product.priceDropPercentage && (
                            <Badge className="bg-red-500 text-white">
                              -{product.priceDropPercentage}%
                            </Badge>
                          )}
                        </div>
                        
                        {/* Wishlist */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToWishlist.mutate(product.id);
                          }}
                          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Heart className={cn(
                            "w-4 h-4",
                            isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                          )} />
                        </button>
                        
                        {/* Quick Shop */}
                        {hasRetailers && (
                          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              size="sm" 
                              className="w-full bg-white text-black hover:bg-gray-100"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (lowestRetailer?.link) {
                                  window.open(lowestRetailer.link, '_blank');
                                }
                              }}
                            >
                              Quick Shop
                              <ExternalLink className="w-3 h-3 ml-2" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      <div className="p-4">
                        <p className="font-medium text-sm mb-1">{product.brand}</p>
                        <p className="text-sm text-gray-600 line-clamp-1 mb-2">{product.name}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">${product.lowestPrice || 'Price on request'}</p>
                            {lowestRetailer?.originalPrice && (
                              <p className="text-xs text-gray-500 line-through">
                                ${lowestRetailer.originalPrice}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs">{product.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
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
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img 
                  src={selectedProduct.images[0]} 
                  alt={selectedProduct.name}
                  className="w-full rounded-lg"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">{selectedProduct.brand}</h2>
                  <p className="text-lg text-gray-700">{selectedProduct.name}</p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Compare {selectedProduct.retailers.length} Retailers</h3>
                  <div className="space-y-2">
                    {selectedProduct.retailers.map(retailer => (
                      <Card key={retailer.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{retailer.name}</p>
                              <p className="text-2xl font-semibold">${retailer.price}</p>
                            </div>
                            <Button
                              size="sm"
                              onClick={() => window.open(retailer.link, '_blank')}
                            >
                              Shop
                              <ExternalLink className="w-3 h-3 ml-1" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}