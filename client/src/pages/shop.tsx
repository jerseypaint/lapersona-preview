import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, Filter, Heart, ShoppingBag, TrendingDown, TrendingUp, 
  Sparkles, Clock, Package, Star, ChevronDown, Grid3X3, List,
  ArrowUpDown, RefreshCw, Zap, Shield, Globe, DollarSign,
  Bell, ExternalLink, X, ChevronRight, Tag, Percent
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Retailer {
  id: string;
  name: string;
  logo: string;
  price: number;
  originalPrice?: number;
  currency: string;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  shippingInfo: string;
  returnPolicy: string;
  link: string;
}

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  images: string[];
  description: string;
  retailers: Retailer[];
  lowestPrice: number;
  highestPrice: number;
  priceHistory: Array<{ date: string; price: number }>;
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: string[];
  tags: string[];
  trending: boolean;
  priceDropPercentage?: number;
  lastPriceUpdate: Date;
  similarProducts: string[];
}

export default function Shop() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [sortBy, setSortBy] = useState("trending");
  const [showFilters, setShowFilters] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { toast } = useToast();

  // Fetch products with real-time multi-retailer data
  const { data: products = [], isLoading, refetch } = useQuery<Product[]>({
    queryKey: ['/api/shop/products', { searchQuery, selectedBrands, selectedCategories, priceRange, sortBy }],
    queryFn: async () => {
      const params = new URLSearchParams({
        searchQuery,
        minPrice: priceRange[0].toString(),
        maxPrice: priceRange[1].toString(),
        sortBy
      });
      
      // Add brand filters if any selected
      selectedBrands.forEach(brand => {
        params.append('brandNames', brand);
      });
      
      // Add category filters if any selected
      selectedCategories.forEach(category => {
        params.append('categoryNames', category);
      });
      
      const response = await fetch(`/api/shop/products?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    }
  });

  // Mock product data with multi-retailer information
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Oversized Wool Coat",
      brand: "The Row",
      category: "Clothing",
      subcategory: "Coats",
      images: ["https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400"],
      description: "Luxurious oversized wool coat with minimalist design",
      retailers: [
        {
          id: "net-a-porter",
          name: "Net-A-Porter",
          logo: "https://www.net-a-porter.com/favicon.ico",
          price: 3200,
          originalPrice: 4000,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Free Express Shipping",
          returnPolicy: "14 days return",
          link: "https://net-a-porter.com"
        },
        {
          id: "ssense",
          name: "SSENSE",
          logo: "https://www.ssense.com/favicon.ico",
          price: 3150,
          currency: "USD",
          availability: "low-stock",
          shippingInfo: "Free shipping over $300",
          returnPolicy: "30 days return",
          link: "https://ssense.com"
        },
        {
          id: "farfetch",
          name: "Farfetch",
          logo: "https://www.farfetch.com/favicon.ico",
          price: 3400,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Express delivery available",
          returnPolicy: "14 days return",
          link: "https://farfetch.com"
        }
      ],
      lowestPrice: 3150,
      highestPrice: 3400,
      priceHistory: [
        { date: "2024-12-01", price: 4000 },
        { date: "2024-12-15", price: 3500 },
        { date: "2025-01-01", price: 3150 }
      ],
      rating: 4.8,
      reviewCount: 127,
      sizes: ["XS", "S", "M", "L"],
      colors: ["Black", "Camel", "Grey"],
      tags: ["minimalist", "luxury", "winter", "bestseller"],
      trending: true,
      priceDropPercentage: 21,
      lastPriceUpdate: new Date(),
      similarProducts: ["2", "3", "4"]
    },
    {
      id: "2",
      name: "GG Marmont Small Shoulder Bag",
      brand: "Gucci",
      category: "Bags",
      subcategory: "Shoulder Bags",
      images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"],
      description: "Iconic GG Marmont matelassé leather shoulder bag",
      retailers: [
        {
          id: "gucci",
          name: "Gucci Official",
          logo: "https://www.gucci.com/favicon.ico",
          price: 2300,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Complimentary shipping",
          returnPolicy: "30 days return",
          link: "https://gucci.com"
        },
        {
          id: "nordstrom",
          name: "Nordstrom",
          logo: "https://www.nordstrom.com/favicon.ico",
          price: 2300,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Free shipping & returns",
          returnPolicy: "No time limit returns",
          link: "https://nordstrom.com"
        },
        {
          id: "saks",
          name: "Saks Fifth Avenue",
          logo: "https://www.saksfifthavenue.com/favicon.ico",
          price: 2300,
          currency: "USD",
          availability: "low-stock",
          shippingInfo: "Free shipping over $150",
          returnPolicy: "30 days return",
          link: "https://saksfifthavenue.com"
        }
      ],
      lowestPrice: 2300,
      highestPrice: 2300,
      priceHistory: [
        { date: "2024-11-01", price: 2300 },
        { date: "2024-12-01", price: 2300 },
        { date: "2025-01-01", price: 2300 }
      ],
      rating: 4.9,
      reviewCount: 892,
      sizes: ["One Size"],
      colors: ["Black", "Dusty Pink", "White"],
      tags: ["iconic", "luxury", "trending", "investment"],
      trending: true,
      lastPriceUpdate: new Date(),
      similarProducts: ["5", "6", "7"]
    },
    {
      id: "3",
      name: "Chunky Sneakers",
      brand: "Balenciaga",
      category: "Shoes",
      subcategory: "Sneakers",
      images: ["https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400"],
      description: "Triple S chunky sneakers in mixed materials",
      retailers: [
        {
          id: "balenciaga",
          name: "Balenciaga",
          logo: "https://www.balenciaga.com/favicon.ico",
          price: 995,
          originalPrice: 1150,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Express delivery",
          returnPolicy: "14 days return",
          link: "https://balenciaga.com"
        },
        {
          id: "matches",
          name: "MatchesFashion",
          logo: "https://www.matchesfashion.com/favicon.ico",
          price: 950,
          originalPrice: 1150,
          currency: "USD",
          availability: "in-stock",
          shippingInfo: "Next day delivery available",
          returnPolicy: "28 days return",
          link: "https://matchesfashion.com"
        }
      ],
      lowestPrice: 950,
      highestPrice: 995,
      priceHistory: [
        { date: "2024-11-01", price: 1150 },
        { date: "2024-12-15", price: 995 },
        { date: "2025-01-01", price: 950 }
      ],
      rating: 4.3,
      reviewCount: 445,
      sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
      colors: ["White/Grey", "Black", "Neon Yellow"],
      tags: ["streetwear", "chunky", "designer", "sale"],
      trending: false,
      priceDropPercentage: 17,
      lastPriceUpdate: new Date(),
      similarProducts: ["8", "9", "10"]
    }
  ];

  const brands = ["Gucci", "Balenciaga", "The Row", "Bottega Veneta", "Saint Laurent", "Prada", "Celine"];
  const categories = ["Clothing", "Bags", "Shoes", "Accessories", "Jewelry"];

  const handleAddToWishlist = async (product: Product) => {
    try {
      await apiRequest("POST", "/api/shop/wishlist", { productId: product.id });
      toast({
        title: "Added to Wishlist",
        description: `${product.name} has been saved to your wishlist`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add to wishlist",
        variant: "destructive",
      });
    }
  };

  const handlePriceAlert = async (product: Product) => {
    try {
      await apiRequest("POST", "/api/shop/price-alerts", { 
        productId: product.id,
        targetPrice: product.lowestPrice * 0.9 
      });
      toast({
        title: "Price Alert Set",
        description: `You'll be notified when the price drops below $${(product.lowestPrice * 0.9).toFixed(2)}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to set price alert",
        variant: "destructive",
      });
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPrice = product.lowestPrice >= priceRange[0] && product.lowestPrice <= priceRange[1];
    
    return matchesSearch && matchesBrand && matchesCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.lowestPrice - b.lowestPrice;
      case "price-high":
        return b.lowestPrice - a.lowestPrice;
      case "newest":
        return new Date(b.lastPriceUpdate).getTime() - new Date(a.lastPriceUpdate).getTime();
      case "trending":
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case "discount":
        return (b.priceDropPercentage || 0) - (a.priceDropPercentage || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Shop All Products</h1>
              <Badge className="bg-red-500 text-white">
                {filteredProducts.length} Items
              </Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                className="flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh Prices
              </Button>
              
              <div className="flex items-center gap-2 border rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="px-2"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="px-2"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden`}>
            <div className="bg-white rounded-lg p-6 sticky top-24 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">Filters</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium mb-2 block">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trending">Trending</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="discount">Biggest Discount</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={10000}
                  step={100}
                  className="mt-3"
                />
              </div>

              {/* Brands */}
              <div>
                <label className="text-sm font-medium mb-3 block">Brands</label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter(b => b !== brand));
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="text-sm font-medium mb-3 block">Categories</label>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategories([...selectedCategories, category]);
                          } else {
                            setSelectedCategories(selectedCategories.filter(c => c !== category));
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedBrands([]);
                  setSelectedCategories([]);
                  setPriceRange([0, 10000]);
                  setSortBy("trending");
                }}
              >
                Clear All Filters
              </Button>
            </div>
          </div>

          {/* Products Grid/List */}
          <div className="flex-1">
            {!showFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(true)}
                className="mb-4"
              >
                <Filter className="w-4 h-4 mr-2" />
                Show Filters
              </Button>
            )}

            {isLoading ? (
              <div className="grid grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <Card key={i} className="animate-pulse">
                    <div className="bg-gray-200 h-96 rounded-t-lg"></div>
                    <CardContent className="p-4">
                      <div className="bg-gray-200 h-4 rounded mb-2"></div>
                      <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-3 gap-6' : 'space-y-4'}>
                {sortedProducts.map(product => (
                  <Card 
                    key={product.id} 
                    className="group hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {viewMode === 'grid' ? (
                      <>
                        <div className="relative">
                          <img 
                            src={product.images[0]} 
                            alt={product.name}
                            className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          
                          {product.priceDropPercentage && (
                            <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                              -{product.priceDropPercentage}%
                            </Badge>
                          )}
                          
                          {product.trending && (
                            <Badge className="absolute top-3 right-3 bg-black text-white">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          
                          <div className="absolute bottom-3 left-3 right-3 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              size="sm" 
                              variant="secondary"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToWishlist(product);
                              }}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="secondary"
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePriceAlert(product);
                              }}
                            >
                              <Bell className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        
                        <CardContent className="p-4">
                          <h3 className="font-medium text-sm text-gray-600">{product.brand}</h3>
                          <p className="font-semibold mt-1">{product.name}</p>
                          
                          <div className="mt-3 flex items-center justify-between">
                            <div>
                              <p className="text-lg font-bold">${product.lowestPrice}</p>
                              {product.retailers.length > 1 && (
                                <p className="text-xs text-gray-500">
                                  at {product.retailers.find(r => r.price === product.lowestPrice)?.name}
                                </p>
                              )}
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {product.retailers.length} stores
                            </Badge>
                          </div>
                          
                          <div className="mt-2 flex items-center gap-2">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-xs ml-1">{product.rating}</span>
                            </div>
                            <span className="text-xs text-gray-400">({product.reviewCount})</span>
                          </div>
                        </CardContent>
                      </>
                    ) : (
                      <div className="flex">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-48 h-48 object-cover"
                        />
                        <CardContent className="flex-1 p-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-gray-600">{product.brand}</h3>
                              <p className="font-semibold text-lg mt-1">{product.name}</p>
                              <p className="text-gray-600 text-sm mt-2">{product.description}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold">${product.lowestPrice}</p>
                              {product.priceDropPercentage && (
                                <Badge className="bg-red-500 text-white mt-2">
                                  -{product.priceDropPercentage}%
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="mt-4 flex items-center gap-4">
                            {product.retailers.slice(0, 3).map(retailer => (
                              <div key={retailer.id} className="flex items-center gap-2">
                                <img src={retailer.logo} alt={retailer.name} className="w-6 h-6" />
                                <span className="text-sm">${retailer.price}</span>
                              </div>
                            ))}
                            {product.retailers.length > 3 && (
                              <span className="text-sm text-gray-500">
                                +{product.retailers.length - 3} more
                              </span>
                            )}
                          </div>
                          
                          <div className="mt-4 flex items-center gap-3">
                            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                              View Details
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToWishlist(product);
                              }}
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              Save
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePriceAlert(product);
                              }}
                            >
                              <Bell className="w-4 h-4 mr-2" />
                              Price Alert
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{selectedProduct.brand} - {selectedProduct.name}</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProduct(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedProduct.images[0]} 
                    alt={selectedProduct.name}
                    className="w-full rounded-lg"
                  />
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {selectedProduct.images.slice(1, 5).map((img, i) => (
                      <img 
                        key={i}
                        src={img} 
                        alt={`${selectedProduct.name} ${i + 2}`}
                        className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80"
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Available at {selectedProduct.retailers.length} Retailers</h3>
                    <div className="space-y-3">
                      {selectedProduct.retailers.map(retailer => (
                        <div key={retailer.id} className="border rounded-lg p-4 hover:border-black transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <img src={retailer.logo} alt={retailer.name} className="w-8 h-8" />
                              <div>
                                <p className="font-medium">{retailer.name}</p>
                                <p className="text-sm text-gray-500">{retailer.shippingInfo}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">${retailer.price}</p>
                              {retailer.originalPrice && (
                                <p className="text-sm text-gray-500 line-through">
                                  ${retailer.originalPrice}
                                </p>
                              )}
                              <Badge 
                                variant="outline" 
                                className={`text-xs mt-1 ${
                                  retailer.availability === 'in-stock' ? 'text-green-600' : 
                                  retailer.availability === 'low-stock' ? 'text-orange-600' : 
                                  'text-red-600'
                                }`}
                              >
                                {retailer.availability.replace('-', ' ')}
                              </Badge>
                            </div>
                          </div>
                          <Button 
                            className="w-full mt-3 bg-black text-white hover:bg-gray-800"
                            onClick={() => window.open(retailer.link, '_blank')}
                          >
                            Shop at {retailer.name}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleAddToWishlist(selectedProduct)}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Add to Wishlist
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handlePriceAlert(selectedProduct)}
                    >
                      <Bell className="w-4 h-4 mr-2" />
                      Set Price Alert
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}