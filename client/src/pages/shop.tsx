import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Heart, ExternalLink, ShoppingBag, X, Search
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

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
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [reservedItems, setReservedItems] = useState<Set<string>>(new Set());
  const [followedBrands, setFollowedBrands] = useState<Set<string>>(new Set());
  const [showPreOrderSection, setShowPreOrderSection] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [displayLimit, setDisplayLimit] = useState(20);
  const { toast } = useToast();
  
  // Use cart and wishlist hooks
  const { addToCart, isInCart, isAddingToCart } = useCart();
  const { toggleWishlist, isInWishlist, isToggling } = useWishlist();

  // Fetch products from API
  const { data: allProducts = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/shop/products', { 
      category: selectedCategory, 
      brand: selectedBrand,
      size: selectedSize,
      color: selectedColor,
      priceRange,
      sortBy,
      searchQuery 
    }],
    queryFn: async () => {
      const params = new URLSearchParams({ sortBy });
      
      if (searchQuery) {
        params.append('searchQuery', searchQuery);
      }
      if (selectedCategory !== "all" && selectedCategory) {
        params.append('categoryNames', selectedCategory);
      }
      if (selectedBrand && selectedBrand !== "all") {
        params.append('brandNames', selectedBrand);
      }
      if (priceRange && priceRange !== "all") {
        const [min, max] = priceRange.split('-').map(v => v.replace('+', ''));
        params.append('minPrice', min);
        if (max) params.append('maxPrice', max);
      }
      // Note: Size and color filters not yet implemented in backend
      
      const response = await fetch(`/api/shop/products?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    }
  });

  // Paginate products for display
  const products = allProducts.slice(0, displayLimit);

  // Handler for adding to cart
  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product.id.toString(),
      name: product.name,
      brand: product.brand,
      price: product.lowestPrice,
      image: product.images[0] || '',
      quantity: 1
    });
  };

  // Handle product reservation
  const reserveProduct = useMutation({
    mutationFn: async (data: { productId: string; type: string; size?: string; color?: string }) => {
      await apiRequest("POST", "/api/shop/reservations", data);
    },
    onSuccess: (_, variables) => {
      setReservedItems(prev => new Set(prev).add(variables.productId));
      queryClient.invalidateQueries({ queryKey: ['/api/shop/reservations'] });
      setShowReservationModal(true);
      toast({
        title: "Reservation Confirmed!",
        description: "You'll be notified when this item becomes available",
      });
    },
    onError: () => {
      toast({
        title: "Reservation Failed",
        description: "Unable to reserve this item. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Handle brand following
  const followBrand = useMutation({
    mutationFn: async (brandName: string) => {
      await apiRequest("POST", "/api/brands/follow", { brandName });
    },
    onSuccess: (_, brandName) => {
      setFollowedBrands(prev => new Set(prev).add(brandName));
      toast({
        title: "Following Brand",
        description: `You'll receive notifications about ${brandName} pre-orders and releases`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Unable to follow brand",
        variant: "destructive",
      });
    }
  });

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSelectedSize("all");
    setSelectedColor("all");
    setPriceRange("all");
  };

  const hasActiveFilters = selectedCategory !== "all" || (selectedBrand && selectedBrand !== "all") || (selectedSize && selectedSize !== "all") || (selectedColor && selectedColor !== "all") || (priceRange && priceRange !== "all");

  // Mock pre-order products
  const preOrderProducts = [
    {
      id: "pre-1",
      brand: "PERSONA",
      name: "Signature Luxury Tote - Winter 2025",
      type: "limited_edition",
      releaseDate: "2025-02-15",
      estimatedPrice: 2850,
      reservationFee: 50,
      availableColors: ["Black", "Cream", "Burgundy"],
      currentReservations: 89,
      maxReservations: 100,
      image: null,
      description: "Exclusive PERSONA collection featuring premium Italian leather and distinctive minimalist design"
    },
    {
      id: "pre-2", 
      brand: "Bottega Veneta",
      name: "Spring 2025 Intrecciato Mini Bag",
      type: "upcoming_release",
      releaseDate: "2025-03-01",
      estimatedPrice: 3200,
      reservationFee: 100,
      availableColors: ["Sage Green", "Butter Yellow", "Deep Brown"],
      currentReservations: 156,
      maxReservations: 200,
      image: null,
      description: "Next season's most anticipated handbag featuring innovative weaving techniques"
    },
    {
      id: "pre-3",
      brand: "The Row",
      name: "Resort 2025 Cashmere Coat Collection",
      type: "seasonal_collection", 
      releaseDate: "2025-01-20",
      estimatedPrice: 4500,
      reservationFee: 200,
      availableColors: ["Camel", "Charcoal", "Ivory"],
      currentReservations: 23,
      maxReservations: 50,
      image: null,
      description: "Ultra-luxe cashmere coats from The Row's highly anticipated Resort collection"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <h1 className="text-2xl font-normal mb-6">Designer Clothing for Women</h1>
          
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDisplayLimit(20); // Reset pagination on new search
                }}
                className="w-full px-4 py-2 pl-10 pr-4 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                data-testid="search-input"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>
          
          {/* Filters Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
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
                  <SelectItem value="all">All Brands</SelectItem>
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
                  <SelectItem value="all">All Categories</SelectItem>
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
                  <SelectItem value="all">All Sizes</SelectItem>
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
                  <SelectItem value="all">All Prices</SelectItem>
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
                  <SelectItem value="all">All Colors</SelectItem>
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

      {/* Pre-Order & Reservations Section */}
      {showPreOrderSection && (
        <div className="bg-black text-white border-b-2">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <ShoppingBag className="h-6 w-6" />
                  Reserve Upcoming Releases
                </h2>
                <p className="text-gray-300">Secure your spot for highly anticipated drops from your favorite brands</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="border-white text-white hover:bg-white hover:text-black"
                onClick={() => setShowPreOrderSection(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {preOrderProducts.map(item => {
                const isReserved = reservedItems.has(item.id);
                const isBrandFollowed = followedBrands.has(item.brand);
                const reservationProgress = (item.currentReservations / item.maxReservations) * 100;
                const daysUntilRelease = Math.ceil((new Date(item.releaseDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

                return (
                  <div key={item.id} className="bg-white text-black p-6 rounded-lg border-2 border-gray-200">
                    {/* Product Image Placeholder */}
                    <div className="w-full h-48 bg-black rounded-lg mb-4 flex items-center justify-center">
                      <div className="text-white text-center">
                        <ShoppingBag className="h-12 w-12 mx-auto mb-2" />
                        <div className="text-sm">{item.brand}</div>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">{item.brand}</h3>
                          <p className="text-sm text-gray-700 line-clamp-2">{item.name}</p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`ml-2 text-xs ${
                            item.type === 'limited_edition' ? 'border-red-500 text-red-600' :
                            item.type === 'upcoming_release' ? 'border-blue-500 text-blue-600' :
                            'border-purple-500 text-purple-600'
                          }`}
                        >
                          {item.type === 'limited_edition' ? 'Limited' :
                           item.type === 'upcoming_release' ? 'Upcoming' : 'Collection'}
                        </Badge>
                      </div>

                      <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>

                      {/* Release Date & Pricing */}
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <div className="font-semibold">${item.estimatedPrice.toLocaleString()}</div>
                          <div className="text-gray-500">Est. Price</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{daysUntilRelease} days</div>
                          <div className="text-gray-500">Until Release</div>
                        </div>
                      </div>

                      {/* Reservation Progress */}
                      <div>
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>{item.currentReservations} reserved</span>
                          <span>{item.maxReservations} max</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-black h-2 rounded-full transition-all duration-300"
                            style={{ width: `${reservationProgress}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Available Colors */}
                      <div>
                        <div className="text-xs text-gray-600 mb-2">Available Colors:</div>
                        <div className="flex gap-1">
                          {item.availableColors.map(color => (
                            <div 
                              key={color}
                              className="w-6 h-6 rounded-full border-2 border-gray-300 bg-black"
                              title={color}
                            ></div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2 pt-2">
                        <Button 
                          className={`w-full text-sm ${
                            isReserved 
                              ? 'bg-gray-300 text-black cursor-not-allowed' 
                              : 'bg-black text-white hover:bg-gray-800'
                          }`}
                          onClick={() => {
                            if (!isReserved) {
                              reserveProduct.mutate({
                                productId: item.id,
                                type: item.type
                              });
                            }
                          }}
                          disabled={isReserved || reserveProduct.isPending}
                        >
                          {isReserved ? '✓ Reserved' : `Reserve Now ($${item.reservationFee} fee)`}
                        </Button>
                        
                        <Button 
                          variant="outline"
                          size="sm"
                          className={`w-full text-xs ${
                            isBrandFollowed ? 'border-black bg-black text-white' : 'border-black text-black hover:bg-black hover:text-white'
                          }`}
                          onClick={() => {
                            if (!isBrandFollowed) {
                              followBrand.mutate(item.brand);
                            }
                          }}
                        >
                          {isBrandFollowed ? '✓ Following Brand' : `Follow ${item.brand}`}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">48hr</div>
                <div className="text-sm text-gray-300">Early Access for Followers</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">$0</div>
                <div className="text-sm text-gray-300">Cancel Anytime</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-2xl font-bold mb-1">100%</div>
                <div className="text-sm text-gray-300">Guaranteed Allocation</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-y-8">
            {products.map(product => {
              const lowestRetailer = product.retailers.find(r => r.price === product.lowestPrice);
              const hasDiscount = product.priceDropPercentage && product.priceDropPercentage > 0;
              const isWishlisted = isInWishlist(product.id);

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
                        toggleWishlist(product.id.toString());
                      }}
                      disabled={isToggling}
                      className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                      data-testid={`wishlist-toggle-${product.id}`}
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
        
        {/* Load More Button */}
        {!isLoading && allProducts.length > displayLimit && (
          <div className="flex justify-center py-8">
            <Button
              variant="outline"
              onClick={() => setDisplayLimit(prev => prev + 20)}
              className="min-w-[200px]"
              data-testid="load-more-button"
            >
              Load More Products ({displayLimit} of {allProducts.length})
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
                <div className="overflow-hidden">
                  <img 
                    src={selectedProduct.images[0] || `https://via.placeholder.com/600x800/f8f8f8/333?text=${encodeURIComponent(selectedProduct.name)}`} 
                    alt={selectedProduct.name}
                    className="w-full"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
                      toggleWishlist(selectedProduct.id.toString());
                    }}
                    disabled={isToggling}
                    data-testid={`modal-wishlist-toggle-${selectedProduct?.id}`}
                  >
                    <Heart className={cn("w-4 h-4 mr-2", isInWishlist(selectedProduct?.id.toString()) && "fill-current")} />
                    {isInWishlist(selectedProduct?.id.toString()) ? "Remove from Wishlist" : "Save to Wishlist"}
                  </Button>
                  <Button 
                    className="flex-1 bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setShowProductModal(false);
                    }}
                    disabled={isAddingToCart}
                    data-testid={`modal-add-to-cart-${selectedProduct?.id}`}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    {isAddingToCart ? "Adding..." : "Add to Cart"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reservation Confirmation Modal */}
      <Dialog open={showReservationModal} onOpenChange={setShowReservationModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-green-600" />
              Reservation Confirmed
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Confirmation Header */}
            <div className="text-center p-6 bg-black text-white rounded-lg">
              <h2 className="text-3xl font-bold mb-2">You're All Set!</h2>
              <p className="text-lg text-gray-300">
                Your reservation has been secured for this exclusive release
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Badge className="bg-green-600 text-white">
                  ✓ Confirmed Reservation
                </Badge>
              </div>
            </div>

            {/* Reservation Benefits */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">Your Reservation Includes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-black p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <h4 className="font-semibold text-black">Guaranteed Allocation</h4>
                  </div>
                  <p className="text-sm text-gray-700">Your item is secured regardless of demand - no more sold out disappointments</p>
                </div>
                <div className="border-2 border-black p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <h4 className="font-semibold text-black">48-Hour Early Access</h4>
                  </div>
                  <p className="text-sm text-gray-700">Shop the full collection 48 hours before public release</p>
                </div>
                <div className="border-2 border-black p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <h4 className="font-semibold text-black">Priority Customer Service</h4>
                  </div>
                  <p className="text-sm text-gray-700">Dedicated support team for all reservation-related inquiries</p>
                </div>
                <div className="border-2 border-black p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                    <h4 className="font-semibold text-black">Flexible Cancellation</h4>
                  </div>
                  <p className="text-sm text-gray-700">Cancel anytime up to 24 hours before release with full refund</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">What Happens Next</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">✓</div>
                  <div>
                    <div className="font-semibold text-black">Reservation Confirmed</div>
                    <div className="text-sm text-gray-600">Payment method secured, spot reserved</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">Now</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <div className="font-semibold text-black">Release Reminder</div>
                    <div className="text-sm text-gray-600">Email notification 48 hours before release</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">48hrs prior</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <div className="font-semibold text-black">Early Access Begins</div>
                    <div className="text-sm text-gray-600">Exclusive 48-hour shopping window opens</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">Release day</div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">4</div>
                  <div>
                    <div className="font-semibold text-black">Purchase & Delivery</div>
                    <div className="text-sm text-gray-600">Complete purchase and receive expedited shipping</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">Your choice</div>
                </div>
              </div>
            </div>

            {/* Exclusive Perks */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold text-black mb-4">Exclusive Reservation Perks</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">48hr</div>
                  <div className="text-sm text-gray-300">Early Access</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">100%</div>
                  <div className="text-sm text-gray-300">Guaranteed</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">Free</div>
                  <div className="text-sm text-gray-300">Priority Ship</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">24/7</div>
                  <div className="text-sm text-gray-300">VIP Support</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 border-black text-black hover:bg-black hover:text-white">
                  <Heart className="h-4 w-4 mr-2" />
                  View My Reservations
                </Button>
                <Button variant="outline" className="flex-1 border-black text-black hover:bg-black hover:text-white">
                  Share with Friends
                </Button>
                <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}