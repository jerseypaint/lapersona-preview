import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Heart, Trash2, ShoppingCart, Eye, Package, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Wishlist() {
  const { user, isAuthenticated } = useAuth();
  const { wishlist, isLoading, toggleWishlist, isToggling } = useWishlist();
  const { addToCart, isAddingToCart } = useCart();
  const { toast } = useToast();
  const [processingItems, setProcessingItems] = useState<Set<number>>(new Set());

  // Handle remove from wishlist
  const handleRemoveFromWishlist = async (productId: number) => {
    setProcessingItems(prev => new Set(prev).add(productId));
    toggleWishlist(productId);
    setTimeout(() => {
      setProcessingItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 500);
  };

  // Handle move to cart
  const handleMoveToCart = async (item: any) => {
    const product = item.product || item;
    const productId = item.productId || item.id;
    
    // Add to cart
    addToCart({
      productId: String(productId),
      name: product.name,
      brand: product.brand || product.brandName || 'Unknown',
      price: product.price,
      image: product.images?.[0] || product.image || '/api/placeholder/300/400',
      quantity: 1
    });
    
    // Remove from wishlist after adding to cart
    setTimeout(() => {
      handleRemoveFromWishlist(productId);
    }, 500);
    
    toast({
      title: "Moved to cart",
      description: "Item has been moved to your shopping cart",
    });
  };

  // Not authenticated state
  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert className="max-w-2xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please <Link href="/profile" className="underline font-semibold">sign in</Link> to view your wishlist.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-0">
                <Skeleton className="h-64 w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full mt-4" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Empty wishlist state
  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        <div className="text-center py-16">
          <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">
            Start adding items you love to your wishlist
          </p>
          <Link href="/shop">
            <Button size="lg">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        <Link href="/shop">
          <Button variant="outline">
            Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((item) => {
          const product = item.product || item;
          const productId = item.productId || item.id;
          const isProcessing = processingItems.has(productId);
          const brandName = product.brand?.name || product.brandName || product.brand || 'Unknown Brand';
          
          return (
            <Card key={item.id} className="overflow-hidden group">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                  <img
                    src={product.images?.[0] || product.image || '/api/placeholder/300/400'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = '/api/placeholder/300/400';
                    }}
                  />
                  <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                    <Heart className="h-3 w-3 mr-1 fill-current" />
                    Saved
                  </Badge>
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-2">
                  <div>
                    <p className="text-sm text-muted-foreground">{brandName}</p>
                    <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">${product.price}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <>
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </Badge>
                      </>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => handleMoveToCart(item)}
                      disabled={isAddingToCart || isProcessing}
                      data-testid={`button-move-to-cart-${productId}`}
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add to Cart
                    </Button>
                    <Link href={`/products/${productId}`} className="flex-1">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full"
                        data-testid={`button-view-product-${productId}`}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleRemoveFromWishlist(productId)}
                      disabled={isToggling || isProcessing}
                      data-testid={`button-remove-wishlist-${productId}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Section */}
      {wishlist.length > 0 && (
        <div className="mt-12 border-t pt-8">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-xl font-semibold mb-4">Wishlist Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Items:</span>
                <span className="font-semibold">{wishlist.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Total:</span>
                <span className="font-semibold">
                  ${wishlist.reduce((sum, item) => {
                    const product = item.product || item;
                    const price = product.price || 0;
                    return sum + price;
                  }, 0).toFixed(2)}
                </span>
              </div>
            </div>
            <Button 
              className="w-full mt-6" 
              size="lg"
              onClick={() => {
                wishlist.forEach(item => {
                  handleMoveToCart(item);
                });
              }}
              data-testid="button-add-all-to-cart"
            >
              Add All to Cart
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}