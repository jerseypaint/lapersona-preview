import { useState } from "react";
import { Heart, Eye, Sparkles, Zap, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, HolographicCard } from "./glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProductWithDetails } from "@shared/schema";

interface FuturisticProductCardProps {
  product: ProductWithDetails;
  onAddToWishlist?: (productId: number) => void;
  onQuickView?: (product: ProductWithDetails) => void;
  variant?: 'glass' | 'holographic' | 'neural';
}

export function FuturisticProductCard({
  product,
  onAddToWishlist,
  onQuickView,
  variant = 'glass'
}: FuturisticProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(product.isWishlisted || false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    onAddToWishlist?.(product.id);
  };

  const CardWrapper = variant === 'holographic' ? HolographicCard : GlassCard;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <CardWrapper
        className="h-full overflow-hidden"
        glow={variant === 'glass'}
        animated={true}
      >
        {/* Image Container with Advanced Effects */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {/* Neural Network Background Pattern */}
          {variant === 'neural' && (
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="neural" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="1" fill="currentColor" className="text-blue-400" />
                    <line x1="20" y1="20" x2="35" y2="15" stroke="currentColor" strokeWidth="0.5" className="text-purple-400" />
                    <line x1="20" y1="20" x2="5" y2="25" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#neural)" />
              </svg>
            </div>
          )}

          {/* Product Image */}
          <motion.img
            src={product.images?.[0] || '/api/placeholder/300/400'}
            alt={product.name}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />

          {/* Holographic Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-transparent to-cyan-500/20"
              />
            )}
          </AnimatePresence>

          {/* Floating Action Buttons */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute top-4 right-4 flex flex-col gap-2"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleLike}
                  className={`p-2 rounded-full backdrop-blur-md border border-white/20 transition-all ${
                    isLiked 
                      ? 'bg-red-500/80 text-white' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickView?.(product);
                  }}
                  className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all"
                >
                  <Eye className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Status Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 border-0 text-white shadow-lg">
                <Sparkles className="w-3 h-3 mr-1" />
                New
              </Badge>
            )}
            {product.isTrending && (
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 border-0 text-white shadow-lg">
                <Zap className="w-3 h-3 mr-1" />
                Trending
              </Badge>
            )}
            {product.onSale && (
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 text-white shadow-lg">
                Sale
              </Badge>
            )}
          </div>

          {/* Price Overlay */}
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: isHovered ? 0 : 100 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4"
          >
            <div className="text-white">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">${product.minPrice}</span>
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 border-0"
                >
                  <ShoppingBag className="w-4 h-4 mr-1" />
                  Shop
                </Button>
              </div>
              {product.maxPrice !== product.minPrice && (
                <span className="text-sm text-gray-300">
                  Up to ${product.maxPrice}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-purple-400 dark:text-purple-300">
                {product.brand.name}
              </span>
              {product.recommendationScore && (
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                  <span className="text-xs text-yellow-400">
                    {Math.round(product.recommendationScore * 100)}% match
                  </span>
                </div>
              )}
            </div>
            
            <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {product.name}
            </h3>
          </div>

          {/* Color Options */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-2">
              {product.colors.slice(0, 4).map((color, index) => (
                <motion.div
                  key={color}
                  whileHover={{ scale: 1.2 }}
                  className="w-4 h-4 rounded-full border-2 border-white/50 shadow-sm"
                  style={{ backgroundColor: color.toLowerCase() }}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-gray-500 self-center">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Retailers */}
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Available at {product.retailers.length} store{product.retailers.length !== 1 ? 's' : ''}
            </span>
            {product.hasPriceAlert && (
              <Badge variant="outline" className="text-xs">
                Price Alert Set
              </Badge>
            )}
          </div>
        </div>
      </CardWrapper>
    </motion.div>
  );
}

export function FuturisticProductGrid({ 
  products,
  loading = false 
}: { 
  products: ProductWithDetails[];
  loading?: boolean;
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <GlassCard className="h-96">
              <div className="aspect-[3/4] bg-gray-300 dark:bg-gray-700 rounded-t-2xl" />
              <div className="p-6 space-y-3">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded" />
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3" />
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1 }}
    >
      {products.map((product, index) => (
        <FuturisticProductCard
          key={product.id}
          product={product}
          variant={index % 3 === 0 ? 'holographic' : index % 3 === 1 ? 'neural' : 'glass'}
        />
      ))}
    </motion.div>
  );
}