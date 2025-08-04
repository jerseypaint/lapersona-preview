import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Heart, Search, ChevronDown, X, ExternalLink, ShoppingBag, Package, RefreshCw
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
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState("recommended");
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const { toast } = useToast();

  // Fetch products from API
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/shop/products', { 
      category: selectedCategory, 
      brandNames: selectedBrands, 
      minPrice: priceRange[0], 
      maxPrice: priceRange[1], 
      sortBy 
    }],
    queryFn: async () => {
      const params = new URLSearchParams({
        minPrice: priceRange[0].toString(),
        maxPrice: priceRange[1].toString(),
        sortBy
      });
      
      if (selectedCategory !== "all") {
        params.append('categoryNames', selectedCategory);
      }
      
      selectedBrands.forEach(brand => {
        params.append('brandNames', brand);
      });
      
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

  const categories = [
    { id: "all", name: "All", count: 500 },
    { id: "sale", name: "Sale", count: 145 },
    { id: "new", name: "New In", count: 89 },
    { id: "clothing", name: "Clothing", count: 234 },
    { id: "bags", name: "Bags", count: 98 },
    { id: "shoes", name: "Shoes", count: 156 },
    { id: "accessories", name: "Accessories", count: 87 }
  ];

  const brands = ["Gucci", "Balenciaga", "Saint Laurent", "Bottega Veneta", "Prada", "Versace", "Givenchy"];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-light mb-6">Designer Clothing for Women</h1>
          
          {/* Category Navigation */}
          <div className="flex items-center gap-8 mb-6">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "text-sm font-medium transition-colors relative pb-2",
                  selectedCategory === category.id
                    ? "text-black border-b-2 border-black"
                    : "text-gray-600 hover:text-black"
                )}
              >
                {category.name}
                {category.count > 0 && (
                  <span className="ml-1 text-xs text-gray-500">({category.count})</span>
                )}
              </button>
            ))}
          </div>

          {/* Filters Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Brand Filter */}
              <Select 
                value={selectedBrands[0] || ""} 
                onValueChange={(value) => {
                  if (value) setSelectedBrands([value]);
                  else setSelectedBrands([]);
                }}
              >
                <SelectTrigger className="w-[140px] border-gray-300">
                  <SelectValue placeholder="Brands" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Brands</SelectItem>
                  {brands.map(brand => (
                    <SelectItem key={brand} value={brand}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Size Filter */}
              <Select>
                <SelectTrigger className="w-[100px] border-gray-300">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  {["XS", "S", "M", "L", "XL", "XXL"].map(size => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Price Filter */}
              <Select
                onValueChange={(value) => {
                  switch(value) {
                    case "0-250":
                      setPriceRange([0, 250]);
                      break;
                    case "250-500":
                      setPriceRange([250, 500]);
                      break;
                    case "500-1000":
                      setPriceRange([500, 1000]);
                      break;
                    case "1000+":
                      setPriceRange([1000, 5000]);
                      break;
                    default:
                      setPriceRange([0, 5000]);
                  }
                }}
              >
                <SelectTrigger className="w-[120px] border-gray-300">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-250">Under $250</SelectItem>
                  <SelectItem value="250-500">$250 - $500</SelectItem>
                  <SelectItem value="500-1000">$500 - $1000</SelectItem>
                  <SelectItem value="1000+">Over $1000</SelectItem>
                </SelectContent>
              </Select>

              {/* Color Filter */}
              <Select>
                <SelectTrigger className="w-[100px] border-gray-300">
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent>
                  {["Black", "White", "Red", "Blue", "Green", "Pink"].map(color => (
                    <SelectItem key={color} value={color.toLowerCase()}>
                      {color}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedBrands([]);
                  setPriceRange([0, 5000]);
                }}
              >
                Clear all
              </Button>
            </div>

            {/* Sort and Results Count */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                We've found <strong>{products.length}+</strong> products
                {selectedBrands.length > 0 && ` from ${selectedBrands.length} of our partner stores`}
              </span>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[160px] border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="discount">Biggest Discount</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                  <div className="relative overflow-hidden bg-gray-50 rounded-sm mb-3">
                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToWishlist.mutate(product.id);
                      }}
                      className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart 
                        className={cn(
                          "w-4 h-4",
                          isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
                        )} 
                      />
                    </button>

                    {/* Product Image */}
                    <img 
                      src={product.images[0] || `https://via.placeholder.com/400x600/f8f8f8/333?text=${encodeURIComponent(product.name)}`} 
                      alt={product.name}
                      className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Sale Badge */}
                    {hasDiscount && (
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-red-500 text-white border-0">
                          SALE
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="space-y-1">
                    {/* Brand */}
                    <p className="text-sm font-medium text-gray-900">{product.brand}</p>
                    
                    {/* Product Name */}
                    <p className="text-sm text-gray-700 line-clamp-2">{product.name}</p>
                    
                    {/* Price */}
                    <div className="flex items-center gap-2 mt-2">
                      {hasDiscount && product.retailers[0]?.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.retailers[0].originalPrice}
                        </span>
                      )}
                      <span className="text-sm font-semibold text-gray-900">
                        ${product.lowestPrice}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-red-500 font-medium">
                          ({product.priceDropPercentage}% OFF)
                        </span>
                      )}
                    </div>
                    
                    {/* Retailer Info */}
                    {lowestRetailer && (
                      <p className="text-xs text-gray-500">
                        From {lowestRetailer.name}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More */}
        {products.length > 0 && (
          <div className="flex justify-center mt-12">
            <Button variant="outline" size="lg" className="min-w-[200px]">
              Load More Products
            </Button>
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
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <img 
                    src={selectedProduct.images[0]} 
                    alt={selectedProduct.name}
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {selectedProduct.images.slice(1, 5).map((image, idx) => (
                      <div key={idx} className="bg-gray-50 rounded overflow-hidden">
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
                  <h2 className="text-3xl font-light mb-2">{selectedProduct.brand}</h2>
                  <p className="text-xl text-gray-700">{selectedProduct.name}</p>
                  {selectedProduct.priceDropPercentage && (
                    <Badge className="mt-2 bg-red-500 text-white">
                      {selectedProduct.priceDropPercentage}% OFF
                    </Badge>
                  )}
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium mb-4">Available at {selectedProduct.retailers.length} stores</h3>
                  <div className="space-y-3">
                    {selectedProduct.retailers.sort((a, b) => a.price - b.price).map(retailer => (
                      <div key={retailer.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{retailer.name}</p>
                            <div className="flex items-center gap-4 mt-1">
                              {retailer.originalPrice && retailer.originalPrice > retailer.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  ${retailer.originalPrice}
                                </span>
                              )}
                              <span className="text-lg font-semibold">${retailer.price}</span>
                              <Badge variant="secondary" className="text-xs">
                                {retailer.availability.replace('-', ' ')}
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{retailer.shippingInfo}</p>
                          </div>
                          <Button 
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
                  <h3 className="text-lg font-medium mb-2">Description</h3>
                  <p className="text-gray-700">{selectedProduct.description}</p>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      addToWishlist.mutate(selectedProduct.id);
                      setShowProductModal(false);
                    }}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Wishlist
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
                    Shop Best Price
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