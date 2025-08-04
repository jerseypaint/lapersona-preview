import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { 
  Heart, ExternalLink, ShoppingBag, X
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("");
  const [sortBy, setSortBy] = useState("recommended");
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const { toast } = useToast();

  // Fetch products from API
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/shop/products', { 
      category: selectedCategory, 
      brand: selectedBrand,
      size: selectedSize,
      color: selectedColor,
      priceRange,
      sortBy 
    }],
    queryFn: async () => {
      const params = new URLSearchParams({ sortBy });
      
      if (selectedCategory !== "all") {
        params.append('categoryNames', selectedCategory);
      }
      if (selectedBrand) {
        params.append('brandNames', selectedBrand);
      }
      if (priceRange) {
        const [min, max] = priceRange.split('-').map(v => v.replace('+', ''));
        params.append('minPrice', min);
        if (max) params.append('maxPrice', max);
      }
      
      const response = await fetch(`/api/shop/products?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Add to wishlist mutation
  const addToWishlist = useMutation({
    mutationFn: async (productId: string) => {
      await apiRequest("POST", "/api/shop/wishlist", { productId });
    },
    onSuccess: (_, productId) => {
      setWishlistItems(prev => new Set(prev).add(productId));
      queryClient.invalidateQueries({ queryKey: ['/api/shop/wishlist'] });
      toast({
        title: "Added to Wishlist",
        description: "Item saved to your wishlist",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add to wishlist",
        variant: "destructive",
      });
    }
  });

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("");
    setSelectedSize("");
    setSelectedColor("");
    setPriceRange("");
  };

  const hasActiveFilters = selectedCategory !== "all" || selectedBrand || selectedSize || selectedColor || priceRange;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-normal mb-6">Designer Clothing for Women</h1>
          
          {/* Filters Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Sale Filter */}
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "h-8 px-3 text-sm font-normal",
                  selectedCategory === "sale" && "bg-black text-white hover:bg-gray-800"
                )}
                onClick={() => setSelectedCategory(selectedCategory === "sale" ? "all" : "sale")}
              >
                Sale
              </Button>

              {/* Brands Dropdown */}
              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger className="h-8 w-[100px] text-sm font-normal">
                  <SelectValue placeholder="Brands" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Brands</SelectItem>
                  <SelectItem value="gucci">Gucci</SelectItem>
                  <SelectItem value="balenciaga">Balenciaga</SelectItem>
                  <SelectItem value="saint-laurent">Saint Laurent</SelectItem>
                  <SelectItem value="bottega-veneta">Bottega Veneta</SelectItem>
                  <SelectItem value="prada">Prada</SelectItem>
                  <SelectItem value="celine">Celine</SelectItem>
                  <SelectItem value="loewe">Loewe</SelectItem>
                </SelectContent>
              </Select>

              {/* Category Dropdown */}
              <Select 
                value={selectedCategory === "all" || selectedCategory === "sale" ? "" : selectedCategory} 
                onValueChange={(v) => setSelectedCategory(v || "all")}
              >
                <SelectTrigger className="h-8 w-[100px] text-sm font-normal">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Categories</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="bags">Bags</SelectItem>
                  <SelectItem value="shoes">Shoes</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                </SelectContent>
              </Select>

              {/* Size Dropdown */}
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="h-8 w-[80px] text-sm font-normal">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Sizes</SelectItem>
                  <SelectItem value="xs">XS</SelectItem>
                  <SelectItem value="s">S</SelectItem>
                  <SelectItem value="m">M</SelectItem>
                  <SelectItem value="l">L</SelectItem>
                  <SelectItem value="xl">XL</SelectItem>
                </SelectContent>
              </Select>

              {/* Price Dropdown */}
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="h-8 w-[90px] text-sm font-normal">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Prices</SelectItem>
                  <SelectItem value="0-250">Under $250</SelectItem>
                  <SelectItem value="250-500">$250-$500</SelectItem>
                  <SelectItem value="500-1000">$500-$1000</SelectItem>
                  <SelectItem value="1000+">Over $1000</SelectItem>
                </SelectContent>
              </Select>

              {/* Color Dropdown */}
              <Select value={selectedColor} onValueChange={setSelectedColor}>
                <SelectTrigger className="h-8 w-[80px] text-sm font-normal">
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Colors</SelectItem>
                  <SelectItem value="black">Black</SelectItem>
                  <SelectItem value="white">White</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="pink">Pink</SelectItem>
                </SelectContent>
              </Select>

              {/* Clear All */}
              {hasActiveFilters && (
                <Button
                  variant="link"
                  size="sm"
                  className="h-8 px-2 text-sm font-normal underline"
                  onClick={clearFilters}
                >
                  Clear all
                </Button>
              )}
            </div>

            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-8 w-[140px] text-sm font-normal">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">More Filters</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="discount">Biggest Discount</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results Info */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Sort by: <span className="font-medium">Recommended</span>
            </p>
            <p className="text-sm text-gray-600">
              We've found <span className="font-semibold">500+</span> products<br />
              from <span className="font-semibold">345</span> of our partner stores
            </p>
          </div>

          {/* 500+ Results Badge */}
          <div className="mt-4">
            <Badge variant="outline" className="text-xs font-normal px-2 py-1">
              500+ Results
            </Badge>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
            {products.map(product => {
              const lowestRetailer = product.retailers.find(r => r.price === product.lowestPrice);
              const hasDiscount = product.priceDropPercentage && product.priceDropPercentage > 0;
              const isWishlisted = wishlistItems.has(product.id);

              return (
                <div 
                  key={product.id} 
                  className="group cursor-pointer"
                  onClick={() => {
                    setSelectedProduct(product);
                    setShowProductModal(true);
                  }}
                >
                  {/* Product Image */}
                  <div className="relative mb-3">
                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToWishlist.mutate(product.id);
                      }}
                      className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart 
                        className={cn(
                          "w-5 h-5",
                          isWishlisted ? "fill-black text-black" : "text-gray-600"
                        )} 
                      />
                    </button>

                    <img 
                      src={product.images[0] || `https://via.placeholder.com/400x600/f8f8f8/333?text=${encodeURIComponent(product.name)}`} 
                      alt={product.name}
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="space-y-1">
                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-medium">${product.lowestPrice}</span>
                      {hasDiscount && product.retailers[0]?.originalPrice && (
                        <>
                          <span className="text-sm text-gray-500 line-through">
                            ${product.retailers[0].originalPrice}
                          </span>
                          <span className="text-xs text-red-600">
                            {product.priceDropPercentage}% OFF
                          </span>
                        </>
                      )}
                    </div>
                    
                    {/* Brand */}
                    <p className="text-sm font-medium">{product.brand}</p>
                    
                    {/* Product Name */}
                    <p className="text-sm text-gray-600 line-clamp-2">{product.name}</p>
                    
                    {/* Retailer Info */}
                    {lowestRetailer && (
                      <p className="text-xs text-gray-500 mt-1">
                        From {lowestRetailer.name}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Product Images */}
              <div className="space-y-4">
                <div className="overflow-hidden">
                  <img 
                    src={selectedProduct.images[0] || `https://via.placeholder.com/600x800/f8f8f8/333?text=${encodeURIComponent(selectedProduct.name)}`} 
                    alt={selectedProduct.name}
                    className="w-full"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {selectedProduct.images.slice(1, 5).map((image, idx) => (
                      <div key={idx} className="overflow-hidden">
                        <img 
                          src={image} 
                          alt={`${selectedProduct.name} ${idx + 2}`}
                          className="w-full aspect-square object-cover cursor-pointer hover:opacity-80 transition-opacity"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-medium mb-2">{selectedProduct.brand}</h2>
                  <p className="text-lg text-gray-700">{selectedProduct.name}</p>
                  {selectedProduct.priceDropPercentage && (
                    <Badge className="mt-2 bg-red-600 text-white">
                      {selectedProduct.priceDropPercentage}% OFF
                    </Badge>
                  )}
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-base font-medium mb-4">Compare prices from {selectedProduct.retailers.length} stores</h3>
                  <div className="space-y-3">
                    {selectedProduct.retailers.sort((a, b) => a.price - b.price).map(retailer => (
                      <div key={retailer.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{retailer.name}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-lg font-semibold">${retailer.price}</span>
                              {retailer.originalPrice && retailer.originalPrice > retailer.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  ${retailer.originalPrice}
                                </span>
                              )}
                              <Badge variant="secondary" className="text-xs">
                                {retailer.availability.replace('-', ' ')}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{retailer.shippingInfo}</p>
                          </div>
                          <Button 
                            size="sm"
                            className="bg-black text-white hover:bg-gray-800"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(retailer.link, '_blank');
                            }}
                          >
                            Shop Now
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-base font-medium mb-2">Description</h3>
                  <p className="text-sm text-gray-700">{selectedProduct.description}</p>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      addToWishlist.mutate(selectedProduct.id);
                    }}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Save to Wishlist
                  </Button>
                  <Button 
                    className="flex-1 bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      const lowestRetailer = selectedProduct.retailers.sort((a, b) => a.price - b.price)[0];
                      if (lowestRetailer) {
                        window.open(lowestRetailer.link, '_blank');
                      }
                    }}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Shop at Best Price
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}