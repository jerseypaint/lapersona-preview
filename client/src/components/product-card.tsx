import { useState } from "react";
import { Heart, ExternalLink, ShoppingBag, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { ProductWithDetails } from "@shared/schema";

interface ProductCardProps {
  product: ProductWithDetails;
  onWishlistToggle?: (productId: number, isWishlisted: boolean) => void;
  showAffiliateInfo?: boolean;
}

export default function ProductCard({ product, onWishlistToggle, showAffiliateInfo = false }: ProductCardProps) {
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const { toast } = useToast();

  const handleWishlistToggle = async () => {
    setIsWishlistLoading(true);
    try {
      if (product.isWishlisted) {
        await apiRequest("DELETE", `/api/wishlist/${product.id}`);
        onWishlistToggle?.(product.id, false);
        toast({
          title: "Removed from wishlist",
          description: `${product.name} has been removed from your wishlist.`,
        });
      } else {
        await apiRequest("POST", "/api/wishlist", { productId: product.id });
        onWishlistToggle?.(product.id, true);
        toast({
          title: "Added to wishlist",
          description: `${product.name} has been added to your wishlist.`,
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update wishlist",
        variant: "destructive",
      });
    } finally {
      setIsWishlistLoading(false);
    }
  };

  // Direct redirect to retailer like Lyst's model
  const handleBuyClick = (retailerId: number) => {
    // Direct redirect through our tracking endpoint
    const redirectUrl = `/redirect/${product.id}/${retailerId}`;
    window.open(redirectUrl, '_blank');
    
    if (showAffiliateInfo) {
      const retailer = product.retailers.find(r => r.retailerId === retailerId);
      const commission = retailer?.retailer.apiIntegration?.commission || 20;
      toast({
        title: "Redirecting to Retailer",
        description: `Commission: ${commission}% from ${retailer?.retailer.name}`,
        duration: 2000,
      });
    }
  };

  const primaryRetailer = product.retailers[0];
  const hasMultipleRetailers = product.retailers.length > 1;

  return (
    <Card className="group luxury-card hover-lift animate-fade-in-up rounded-xl overflow-hidden">
      <div className="relative">
        {/* Product Image */}
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={product.images?.[0] || "/api/placeholder/300/400"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ease-out"
          />
          
          {/* Overlay Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isTrending && (
              <Badge className="glassmorphism text-white font-poppins font-medium shadow-lg">
                <TrendingUp className="w-3 h-3 mr-1" />
                Trending
              </Badge>
            )}
            {product.isNew && (
              <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-poppins font-medium shadow-lg border-0">
                New
              </Badge>
            )}
            {showAffiliateInfo && primaryRetailer && (
              <Badge className="gradient-gold text-black font-poppins font-medium shadow-lg border-0">
                {primaryRetailer.retailer.apiIntegration?.commission || 20}% Commission
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 glassmorphism hover:bg-white/20 rounded-full w-10 h-10 p-0 hover-glow"
            onClick={handleWishlistToggle}
            disabled={isWishlistLoading}
          >
            <Heart
              className={`w-5 h-5 transition-all duration-300 ${
                product.isWishlisted ? "fill-red-500 text-red-500 animate-pulse" : "text-white"
              }`}
            />
          </Button>
        </div>

        <CardContent className="p-6">
          {/* Brand & Product Name */}
          <div className="mb-4">
            <p className="brand-name text-sophisticated-blue dark:text-white/80 mb-2 tracking-wider">
              {product.brand.name}
            </p>
            <h3 className="product-title text-gray-900 dark:text-white line-clamp-2 group-hover:text-premium-gold transition-all duration-300 text-shadow">
              {product.name}
            </h3>
          </div>

          {/* Price Range */}
          <div className="mb-4">
            {product.minPrice === product.maxPrice ? (
              <p className="price-tag text-xl text-gray-900 dark:text-white gradient-gold bg-clip-text text-transparent">
                ${product.minPrice}
              </p>
            ) : (
              <p className="price-tag text-xl text-gray-900 dark:text-white gradient-gold bg-clip-text text-transparent">
                ${product.minPrice} - ${product.maxPrice}
              </p>
            )}
            {product.retailers.length > 1 && (
              <p className="premium-text text-xs text-gray-500 dark:text-gray-400 mt-1">
                Available at {product.retailers.length} retailers
              </p>
            )}
          </div>

          {/* Ratings */}
          {product.rating && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(parseFloat(product.rating || "0"))
                        ? "fill-premium-gold text-premium-gold"
                        : "text-gray-300 dark:text-gray-600"
                    }`}
                  />
                ))}
              </div>
              <span className="premium-text text-sm text-gray-600 dark:text-gray-400">({product.rating})</span>
            </div>
          )}

          {/* Primary Buy Button */}
          {primaryRetailer && (
            <Button 
              className="w-full mb-3 gradient-luxury text-white font-poppins font-medium py-3 rounded-xl hover-lift shadow-lg border-0 text-shadow"
              onClick={() => handleBuyClick(primaryRetailer.retailerId)}
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Buy at {primaryRetailer.retailer.name}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          )}

          {/* Additional Retailers */}
          {hasMultipleRetailers && (
            <div className="space-y-2">
              <p className="premium-text text-sm font-medium text-gray-600 dark:text-gray-300 mb-3">
                Also available at:
              </p>
              {product.retailers.slice(1, 3).map((retailer) => (
                <Button
                  key={retailer.id}
                  variant="outline"
                  size="sm"
                  className="w-full glassmorphism border-2 border-gray-200 dark:border-gray-600 hover:border-premium-gold dark:hover:border-premium-gold font-poppins font-medium rounded-lg hover-glow"
                  onClick={() => handleBuyClick(retailer.retailerId)}
                >
                  {retailer.retailer.name} - ${retailer.price}
                  <ExternalLink className="w-4 h-4 ml-1" />
                </Button>
              ))}
              {product.retailers.length > 3 && (
                <p className="premium-text text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
                  +{product.retailers.length - 3} more retailers
                </p>
              )}
            </div>
          )}

          {/* Affiliate Revenue Info (for admin/debugging) */}
          {showAffiliateInfo && primaryRetailer && (
            <div className="mt-4 p-3 gradient-card rounded-lg border shadow-sm">
              <p className="font-poppins font-medium text-gray-700 dark:text-gray-300 text-sm">Revenue Potential:</p>
              <p className="premium-text text-gray-600 dark:text-gray-400 text-sm">
                Commission: {primaryRetailer.retailer.apiIntegration?.commission || 20}% 
                (${(parseFloat(primaryRetailer.price) * (primaryRetailer.retailer.apiIntegration?.commission || 20) / 100).toFixed(2)})
              </p>
            </div>
          )}
        </CardContent>
      </div>
    </Card>
  );
}