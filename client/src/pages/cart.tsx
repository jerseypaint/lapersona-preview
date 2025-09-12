import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { 
  ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, 
  Package, ArrowLeft, Tag, Truck, Shield
} from "lucide-react";
import { SEOHead } from "@/components/seo-head";

export default function Cart() {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    isUpdating, 
    isRemoving, 
    isClearing 
  } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  // Calculate tax (10%) and shipping
  const subtotal = cart.total;
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
  const total = subtotal + tax + shipping;

  return (
    <>
      <SEOHead 
        title="Shopping Cart" 
        description="Review and manage items in your shopping cart"
      />
      
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <ShoppingBag className="h-8 w-8" />
            <h1 className="text-2xl sm:text-3xl font-bold">Shopping Cart</h1>
            {cart.count > 0 && (
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {cart.count} {cart.count === 1 ? 'item' : 'items'}
              </Badge>
            )}
          </div>
          {cart.items.length > 0 && (
            <Button
              variant="ghost"
              onClick={() => clearCart()}
              disabled={isClearing}
              className="text-destructive hover:text-destructive"
              data-testid="button-cart-clear-all"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear Cart
            </Button>
          )}
        </div>

        {cart.items.length === 0 ? (
          <Card className="p-8 sm:p-16 text-center">
            <Package className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-xl sm:text-2xl font-semibold mb-3">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you haven't added anything to your cart yet. 
              Start shopping to find amazing products!
            </p>
            <Link href="/shop">
              <Button size="lg" data-testid="button-start-shopping">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Start Shopping
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <Card key={item.productId} className="p-4 sm:p-6" data-testid={`cart-item-${item.productId}`}>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-lg">
                    />
                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.brand}</p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeFromCart(item.productId)}
                          disabled={isRemoving}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          data-testid={`button-remove-${item.productId}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {(item.size || item.color) && (
                        <div className="flex gap-4 mb-4">
                          {item.color && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">Color: </span>
                              <span className="font-medium">{item.color}</span>
                            </div>
                          )}
                          {item.size && (
                            <div className="text-sm">
                              <span className="text-muted-foreground">Size: </span>
                              <span className="font-medium">{item.size}</span>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-9 w-9"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            disabled={isUpdating || item.quantity <= 1}
                            data-testid={`button-decrease-${item.productId}`}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium" data-testid={`quantity-${item.productId}`}>
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-9 w-9"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            disabled={isUpdating}
                            data-testid={`button-increase-${item.productId}`}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                          {item.quantity > 1 && (
                            <div className="text-sm text-muted-foreground">
                              {formatPrice(item.price)} each
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-4 sm:p-6 lg:sticky lg:top-4">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <div className="text-sm text-green-600 flex items-center gap-1">
                      <Tag className="h-3 w-3" />
                      You qualify for free shipping!
                    </div>
                  )}
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between mb-6">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-xl font-bold">{formatPrice(total)}</span>
                </div>

                <Link href="/checkout">
                  <Button 
                    className="w-full mb-3" 
                    size="lg"
                    data-testid="button-proceed-checkout"
                  >
                    Proceed to Checkout
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <Link href="/shop">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    data-testid="button-continue-shopping"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Continue Shopping
                  </Button>
                </Link>

                <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    <span>Free shipping over $100</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </>
  );
}