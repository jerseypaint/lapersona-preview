import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { 
  ShoppingBag, CreditCard, Truck, ArrowLeft, Lock,
  Package, User, Mail, Phone, MapPin, Home, Coins
} from "lucide-react";
import CryptoPayment from "@/components/crypto-payment";
import { SEOHead } from "@/components/seo-head";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zipCode: z.string().min(5, "ZIP code is required"),
  country: z.string().min(2, "Country is required"),
  paymentMethod: z.enum(["card", "crypto"]).default("card"),
  cardNumber: z.string().min(16, "Card number must be 16 digits").optional(),
  cardName: z.string().min(2, "Cardholder name is required").optional(),
  expiryDate: z.string().regex(/^\d{2}\/\d{2}$/, "Format: MM/YY").optional(),
  cvv: z.string().min(3, "CVV is required").optional(),
  shippingMethod: z.enum(["standard", "express", "overnight"]),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "crypto">("card");

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "United States",
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
      shippingMethod: "standard",
    },
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  // Calculate totals
  const subtotal = cart.total;
  const tax = subtotal * 0.1;
  const shippingCost = 
    form.watch("shippingMethod") === "overnight" ? 25 :
    form.watch("shippingMethod") === "express" ? 15 :
    subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shippingCost;

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear the cart after successful order
      clearCart();
      
      toast({
        title: "Order placed successfully!",
        description: `Your order has been confirmed. Order total: ${formatPrice(total)}`,
      });
      
      // Navigate to success page or back to shop
      navigate("/shop");
    } catch (error) {
      toast({
        title: "Payment failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16 max-w-4xl">
        <Card className="p-8 sm:p-16 text-center">
          <Package className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
          <h2 className="text-xl sm:text-2xl font-semibold mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">
            Add items to your cart before proceeding to checkout.
          </p>
          <Link href="/shop">
            <Button size="lg" data-testid="button-back-to-shop">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Shop
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <>
      <SEOHead 
        title="Checkout" 
        description="Complete your purchase securely"
      />
      
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-7xl">
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          <Lock className="h-8 w-8" />
          <h1 className="text-2xl sm:text-3xl font-bold">Secure Checkout</h1>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Information */}
                <Card className="p-4 sm:p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Contact Information
                  </h2>
                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input {...field} type="email" placeholder="john@example.com" data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="John" data-testid="input-first-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Doe" data-testid="input-last-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input {...field} type="tel" placeholder="(555) 123-4567" data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </Card>

                {/* Shipping Address */}
                <Card className="p-4 sm:p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Home className="h-5 w-5" />
                    Shipping Address
                  </h2>
                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Street Address</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="123 Main St" data-testid="input-address" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="New York" data-testid="input-city" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="NY" data-testid="input-state" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="zipCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ZIP Code</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="10001" data-testid="input-zip" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="United States" data-testid="input-country" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </Card>

                {/* Shipping Method */}
                <Card className="p-4 sm:p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Shipping Method
                  </h2>
                  <FormField
                    control={form.control}
                    name="shippingMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-accent">
                              <div className="flex items-center space-x-3">
                                <RadioGroupItem value="standard" id="standard" />
                                <Label htmlFor="standard" className="cursor-pointer">
                                  <div>
                                    <div className="font-medium">Standard Shipping</div>
                                    <div className="text-sm text-muted-foreground">5-7 business days</div>
                                  </div>
                                </Label>
                              </div>
                              <div className="font-medium">
                                {subtotal > 100 ? 'FREE' : formatPrice(10)}
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-accent">
                              <div className="flex items-center space-x-3">
                                <RadioGroupItem value="express" id="express" />
                                <Label htmlFor="express" className="cursor-pointer">
                                  <div>
                                    <div className="font-medium">Express Shipping</div>
                                    <div className="text-sm text-muted-foreground">2-3 business days</div>
                                  </div>
                                </Label>
                              </div>
                              <div className="font-medium">{formatPrice(15)}</div>
                            </div>
                            <div className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-accent">
                              <div className="flex items-center space-x-3">
                                <RadioGroupItem value="overnight" id="overnight" />
                                <Label htmlFor="overnight" className="cursor-pointer">
                                  <div>
                                    <div className="font-medium">Overnight Shipping</div>
                                    <div className="text-sm text-muted-foreground">Next business day</div>
                                  </div>
                                </Label>
                              </div>
                              <div className="font-medium">{formatPrice(25)}</div>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                {/* Payment Information */}
                <Card className="p-4 sm:p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Information
                  </h2>
                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name="cardNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Card Number</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="1234 5678 9012 3456" maxLength={16} data-testid="input-card-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cardName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cardholder Name</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="John Doe" data-testid="input-card-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="expiryDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Expiry Date</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="MM/YY" maxLength={5} data-testid="input-expiry" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="cvv"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>CVV</FormLabel>
                            <FormControl>
                              <Input {...field} type="password" placeholder="123" maxLength={4} data-testid="input-cvv" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="p-4 sm:p-6 lg:sticky lg:top-4">
                  <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                  
                  {/* Cart Items */}
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.items.map((item) => (
                      <div key={item.productId} className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium">{item.name}</h4>
                          <p className="text-xs text-muted-foreground">{item.brand}</p>
                          <div className="flex justify-between mt-1">
                            <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                            <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="my-4" />
                  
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
                        {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                      </span>
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="flex justify-between mb-6">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-xl font-bold">{formatPrice(total)}</span>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full mb-3" 
                    size="lg"
                    disabled={isProcessing}
                    data-testid="button-place-order"
                  >
                    {isProcessing ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <Lock className="mr-2 h-5 w-5" />
                        Place Order
                      </>
                    )}
                  </Button>
                  
                  <Link href="/cart">
                    <Button 
                      type="button"
                      variant="outline" 
                      className="w-full"
                      disabled={isProcessing}
                      data-testid="button-back-to-cart"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Cart
                    </Button>
                  </Link>

                  <div className="mt-6 text-center">
                    <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                      <Lock className="h-3 w-3" />
                      Your payment information is secure and encrypted
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}