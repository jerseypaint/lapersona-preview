import { useState } from "react";
import { ProductWithDetails } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, Store } from "lucide-react";
import { Link } from "wouter";

interface ProductCardProps {
  product: ProductWithDetails;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const getBestPrice = () => {
    return product.retailers.reduce((best, current) => 
      parseFloat(current.price) < parseFloat(best.price) ? current : best
    );
  };

  const bestPrice = getBestPrice();
  const hasDiscount = bestPrice.isOnSale && bestPrice.originalPrice;

  return (
    <Link href={`/products/${product.slug}`}>
      <Card className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer hover-lift">
        <div className="relative overflow-hidden">
          <img
            src={product.images[0] || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3"}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`h-4 w-4 ${
                isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
              }`}
            />
          </Button>

          {/* Badges */}
          <div className="absolute bottom-3 left-3 flex flex-col gap-1">
            {hasDiscount && (
              <Badge className="bg-premium-gold text-luxury-black text-xs font-semibold">
                -{Math.round((1 - parseFloat(bestPrice.price) / parseFloat(bestPrice.originalPrice!)) * 100)}%
              </Badge>
            )}
            {product.isNew && (
              <Badge variant="destructive" className="text-xs font-semibold">
                New In
              </Badge>
            )}
            {product.isTrending && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs font-semibold">
                Trending
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="p-4">
          {/* Brand and Rating */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">
              {product.brand.name}
            </span>
            <div className="flex items-center text-xs text-gray-400">
              <Star className="h-3 w-3 text-yellow-400 mr-1 fill-current" />
              {product.rating} ({product.reviewCount})
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Pricing */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-gray-900">
                ${bestPrice.price}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 line-through">
                  ${bestPrice.originalPrice}
                </span>
              )}
            </div>
            
            {/* Price Status */}
            {parseFloat(product.minPrice) === parseFloat(bestPrice.price) && (
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                Best Price
              </Badge>
            )}
          </div>

          {/* Retailer Info */}
          <div className="text-xs text-gray-500 flex items-center">
            <Store className="h-3 w-3 mr-1" />
            Available at {product.retailers.length} retailer{product.retailers.length !== 1 ? 's' : ''}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
