import { motion } from "framer-motion";
import { Heart, Star, Eye, ShoppingBag, Zap, Crown, Diamond, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HolographicCard } from "./glass-card";

interface Product {
  id: number;
  name: string;
  brand?: { name: string } | null;
  images: string[] | null;
  minPrice: string;
  maxPrice: string;
  isWishlisted?: boolean;
  category?: { name: string } | null;
  colors?: string[] | null;
  materials?: string[] | null;
}

interface FuturisticProductCardProps {
  product: Product;
  index?: number;
  onWishlistToggle?: (productId: number) => void;
  onQuickView?: (product: Product) => void;
}

export function FuturisticProductCard({ 
  product, 
  index = 0, 
  onWishlistToggle, 
  onQuickView 
}: FuturisticProductCardProps) {
  const imageUrl = product.images?.[0] || '/api/fashion-media/image/product';
  const price = product.minPrice === product.maxPrice ? 
    `$${product.minPrice}` : 
    `$${product.minPrice} - $${product.maxPrice}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="group"
    >
      <HolographicCard className="overflow-hidden bg-black/60 backdrop-blur-2xl border border-white/20 hover:border-white/60 shadow-2xl hover:shadow-white/30 transition-all duration-700 relative">
        {/* Futuristic overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform skew-x-12 translate-x-full group-hover:translate-x-[-100%]"></div>
        
        {/* Image Container with Advanced Hover Effects */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-black">
          <div className="aspect-[3/4] relative group/image">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              onError={(e) => {
                e.currentTarget.src = '/api/placeholder/400/600';
              }}
            />
            
            {/* Holographic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Floating action buttons */}
            <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-8 group-hover:translate-x-0">
              <Button
                size="sm"
                variant="outline"
                className="w-12 h-12 rounded-full bg-black/70 border-white/30 hover:bg-white/20 backdrop-blur-xl text-white hover:text-white hover:scale-110 transition-all duration-300"
                onClick={() => onWishlistToggle?.(product.id)}
              >
                <Heart className={`h-4 w-4 ${product.isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              
              <Button
                size="sm"
                variant="outline"
                className="w-12 h-12 rounded-full bg-black/70 border-white/30 hover:bg-white/20 backdrop-blur-xl text-white hover:text-white hover:scale-110 transition-all duration-300"
                onClick={() => onQuickView?.(product)}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>

            {/* Premium badge */}
            {product.brand?.name && (
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-8 group-hover:translate-x-0">
                <div className="bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-xl text-white px-4 py-2 rounded-full text-xs font-light tracking-wide border border-white/20">
                  <Crown className="h-3 w-3 inline mr-2" />
                  LUXURY
                </div>
              </div>
            )}

            {/* Quick action overlay */}
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-8 group-hover:translate-y-0">
              <Button
                className="w-full bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-xl font-light tracking-wide"
                onClick={() => window.location.href = `/products/${product.id}`}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Neural Analysis
                <Zap className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content section with futuristic styling */}
        <div className="p-6 relative z-10">
          {/* Brand and category */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-xs font-extralight tracking-[0.2em] uppercase">
              {product.brand?.name || 'Unknown Brand'}
            </span>
            <span className="text-gray-500 text-xs font-extralight">
              {product.category?.name || 'Uncategorized'}
            </span>
          </div>

          {/* Product name with futuristic styling */}
          <h3 className="text-white text-lg font-extralight mb-4 leading-tight tracking-wide line-clamp-2 group-hover:text-gray-100 transition-colors">
            {product.name}
          </h3>

          {/* Advanced details grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Colors indicator */}
            {product.colors && product.colors.length > 0 && (
              <div className="flex items-center">
                <span className="text-gray-500 text-xs mr-2">Colors:</span>
                <div className="flex gap-1">
                  {product.colors.slice(0, 3).map((color, i) => (
                    <div 
                      key={i}
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: color.toLowerCase() }}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-gray-500 text-xs">+{product.colors.length - 3}</span>
                  )}
                </div>
              </div>
            )}

            {/* Materials indicator */}
            {product.materials && product.materials.length > 0 && (
              <div className="flex items-center">
                <span className="text-gray-500 text-xs mr-2">Material:</span>
                <span className="text-gray-400 text-xs font-light truncate">
                  {product.materials[0]}
                </span>
              </div>
            )}
          </div>

          {/* Price with luxury styling */}
          <div className="flex items-center justify-between">
            <div className="text-2xl font-thin text-white tracking-wide">
              {price}
            </div>
            
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span className="text-gray-400 text-sm font-light">4.9</span>
            </div>
          </div>

          {/* Neural recommendation score */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500 font-extralight tracking-wide">Neural Match</span>
              <div className="flex items-center gap-2">
                <div className="w-16 h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-white/60 to-white/40 rounded-full transition-all duration-1000"
                    style={{ width: '92%' }}
                  />
                </div>
                <span className="text-white font-light">92%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Futuristic corner accent */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 group-hover:border-white/60 transition-colors duration-500"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/20 group-hover:border-white/60 transition-colors duration-500"></div>
      </HolographicCard>
    </motion.div>
  );
}

export default FuturisticProductCard;