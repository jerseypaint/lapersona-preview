import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  ShoppingCart, Package, TrendingUp, Calculator, Truck, 
  CreditCard, Building, Users, CheckCircle, AlertCircle,
  Plus, Minus, Search, Filter, FileText, Eye, Star,
  Calendar, MapPin, Phone, Mail, Globe, Award, 
  Zap, Target, BarChart3, PieChart, Shield, Crown,
  Sparkles, Flame, Diamond, Gift, Heart
} from "lucide-react";

interface WholesaleAgreement {
  id: number;
  agreementName: string;
  brandId: number;
  minimumOrderQuantity: number;
  minimumOrderValue: string;
  discountPercentage: string;
  volumeDiscounts: Array<{
    quantity: number;
    discount: number;
    description: string;
  }>;
  paymentTerms: string;
  shippingTerms: string;
  status: string;
  brand: {
    id: number;
    name: string;
    slug: string;
    logo: string;
    isLuxury: boolean;
  };
}

interface WholesalePricing {
  id: number;
  productId: number;
  tierName: string;
  minimumQuantity: number;
  maximumQuantity?: number;
  wholesalePrice: string;
  retailPrice: string;
  discountPercentage: string;
  product: {
    id: number;
    name: string;
    slug: string;
    images: string[];
    colors: string[];
    sizes: string[];
  };
}

interface CartItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
  tier: string;
  size?: string;
  color?: string;
  image?: string;
}

interface WholesaleQuote {
  agreementId: number;
  brandId: number;
  items: CartItem[];
  subtotal: string;
  discountAmount: string;
  total: string;
  totalQuantity: number;
  shippingCost: string;
  meetsMinimumQuantity: boolean;
  meetsMinimumValue: boolean;
  minimumOrderQuantity: number;
  minimumOrderValue: string;
  paymentTerms: string;
  shippingTerms: string;
  validUntil: string;
}

export default function WholesaleOrdering() {
  const [selectedBrand, setSelectedBrand] = useState<number | null>(null);
  const [selectedAgreement, setSelectedAgreement] = useState<WholesaleAgreement | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quote, setQuote] = useState<WholesaleQuote | null>(null);
  const [showQuoteDialog, setShowQuoteDialog] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    company: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    phone: ""
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch wholesale agreements
  const { data: agreements, isLoading: agreementsLoading } = useQuery({
    queryKey: ["/api/wholesale/agreements"],
    select: (data) => data as WholesaleAgreement[]
  });

  // Fetch pricing for selected agreement
  const { data: pricing, isLoading: pricingLoading } = useQuery({
    queryKey: ["/api/wholesale/pricing", selectedAgreement?.id],
    enabled: !!selectedAgreement,
    select: (data) => data as WholesalePricing[]
  });

  // Generate quote mutation
  const generateQuoteMutation = useMutation({
    mutationFn: async (quoteRequest: any) => {
      const response = await apiRequest("POST", "/api/wholesale/quote", quoteRequest);
      return response.json();
    },
    onSuccess: (data: WholesaleQuote) => {
      setQuote(data);
      setShowQuoteDialog(true);
    },
    onError: (error) => {
      toast({
        title: "Error generating quote",
        description: "Please try again later",
        variant: "destructive"
      });
    }
  });

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest("POST", "/api/wholesale/orders", orderData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Order Created Successfully",
        description: `Order ${data.orderNumber} has been submitted for processing`
      });
      setCart([]);
      setQuote(null);
      setShowOrderForm(false);
      setShowQuoteDialog(false);
      queryClient.invalidateQueries({ queryKey: ["/api/wholesale/orders"] });
    },
    onError: (error) => {
      toast({
        title: "Error creating order",
        description: "Please try again later",
        variant: "destructive"
      });
    }
  });

  const addToCart = (product: WholesalePricing, quantity: number, size?: string, color?: string) => {
    const lineTotal = parseFloat(product.wholesalePrice) * quantity;
    const cartItem: CartItem = {
      productId: product.productId,
      productName: product.product.name,
      quantity,
      unitPrice: product.wholesalePrice,
      lineTotal: lineTotal.toFixed(2),
      tier: product.tierName,
      size,
      color,
      image: product.product.images[0] || "/api/placeholder/100/100"
    };

    setCart(prev => {
      const existing = prev.find(item => 
        item.productId === product.productId && 
        item.size === size && 
        item.color === color
      );
      
      if (existing) {
        return prev.map(item => 
          item === existing 
            ? { ...item, quantity: item.quantity + quantity, lineTotal: (parseFloat(item.unitPrice) * (item.quantity + quantity)).toFixed(2) }
            : item
        );
      }
      
      return [...prev, cartItem];
    });

    toast({
      title: "Added to Cart",
      description: `${quantity} x ${product.product.name} added to wholesale cart`
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartQuantity = (index: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(index);
      return;
    }

    setCart(prev => prev.map((item, i) => 
      i === index 
        ? { ...item, quantity: newQuantity, lineTotal: (parseFloat(item.unitPrice) * newQuantity).toFixed(2) }
        : item
    ));
  };

  const requestQuote = () => {
    if (!selectedAgreement || cart.length === 0) return;

    const quoteRequest = {
      brandId: selectedAgreement.brandId,
      items: cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        size: item.size,
        color: item.color
      })),
      shippingAddress
    };

    generateQuoteMutation.mutate(quoteRequest);
  };

  const submitOrder = () => {
    if (!quote) return;

    const orderData = {
      agreementId: quote.agreementId,
      brandId: quote.brandId,
      totalQuantity: quote.totalQuantity,
      subtotal: quote.subtotal,
      discountAmount: quote.discountAmount,
      totalAmount: quote.total,
      items: quote.items,
      shippingAddress,
      billingAddress: shippingAddress, // Using same address for billing
      notes: ""
    };

    createOrderMutation.mutate(orderData);
  };

  const cartTotal = cart.reduce((sum, item) => sum + parseFloat(item.lineTotal), 0);
  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <Crown className="h-12 w-12 text-yellow-400 mr-4" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Luxury Wholesale Hub
              </h1>
              <Crown className="h-12 w-12 text-yellow-400 ml-4" />
            </div>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Access exclusive wholesale pricing from the world's most prestigious fashion brands. 
              Unlock professional terms, volume discounts, and luxury collections for your business.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Shield className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Verified Partners</h3>
                <p className="text-sm text-gray-200">Direct relationships with 50+ luxury brands</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Volume Savings</h3>
                <p className="text-sm text-gray-200">Up to 45% off retail pricing with bulk orders</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Fast Processing</h3>
                <p className="text-sm text-gray-200">48-hour quote turnaround guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">

          <Tabs defaultValue="browse" className="space-y-6">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4">
              <TabsTrigger value="browse">Browse Wholesale</TabsTrigger>
              <TabsTrigger value="cart" className="relative">
                Cart
                {cart.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cart.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="orders">Order History</TabsTrigger>
              <TabsTrigger value="agreements">Agreements</TabsTrigger>
            </TabsList>

            {/* Browse Wholesale Products */}
            <TabsContent value="browse" className="space-y-8">
              {/* Brand Selection */}
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-6">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3 text-2xl">
                      <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
                        <Building className="h-6 w-6 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        Premium Brand Partners
                      </span>
                    </CardTitle>
                    <Badge variant="outline" className="px-3 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      5 Active Agreements
                    </Badge>
                  </div>
                  <p className="text-gray-600 mt-2">
                    Choose from our curated selection of luxury fashion partners with exclusive wholesale terms
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  {agreementsLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl animate-pulse"></div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {agreements?.map((agreement) => (
                        <Card 
                          key={agreement.id} 
                          className={`group cursor-pointer transition-all duration-300 transform hover:scale-105 border-2 ${
                            selectedAgreement?.id === agreement.id 
                              ? 'ring-4 ring-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-300 shadow-xl' 
                              : 'hover:shadow-xl border-gray-200 bg-white hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedAgreement(agreement)}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative">
                                  <Avatar className="h-14 w-14 border-2 border-white shadow-lg">
                                    <AvatarImage 
                                      src={agreement.brand.logo || "/api/placeholder/56/56"} 
                                      alt={agreement.brand.name}
                                    />
                                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white font-bold">
                                      {agreement.brand.name.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  {agreement.brand.isLuxury && (
                                    <Crown className="absolute -top-1 -right-1 h-5 w-5 text-yellow-500" />
                                  )}
                                </div>
                                <div>
                                  <h3 className="font-bold text-lg text-gray-900">{agreement.brand.name}</h3>
                                  <div className="flex items-center space-x-2 mt-1">
                                    {agreement.brand.isLuxury && (
                                      <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs px-2 py-0.5">
                                        <Diamond className="h-3 w-3 mr-1" />
                                        Luxury
                                      </Badge>
                                    )}
                                    <Badge variant="outline" className="text-xs">
                                      <Award className="h-3 w-3 mr-1" />
                                      Verified
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              {selectedAgreement?.id === agreement.id && (
                                <CheckCircle className="h-6 w-6 text-green-500" />
                              )}
                            </div>
                            
                            <Separator className="my-4" />
                            
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <Package className="h-4 w-4 text-blue-500" />
                                    <span className="text-xs font-medium text-gray-600">Min Order</span>
                                  </div>
                                  <p className="font-bold text-gray-900">{agreement.minimumOrderQuantity} items</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <CreditCard className="h-4 w-4 text-green-500" />
                                    <span className="text-xs font-medium text-gray-600">Min Value</span>
                                  </div>
                                  <p className="font-bold text-gray-900">${parseInt(agreement.minimumOrderValue).toLocaleString()}</p>
                                </div>
                              </div>
                              
                              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                    <span className="text-sm font-medium text-green-800">Base Discount</span>
                                  </div>
                                  <Badge className="bg-green-500 text-white font-bold">
                                    {agreement.discountPercentage}% OFF
                                  </Badge>
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center space-x-2">
                                  <Calendar className="h-4 w-4 text-gray-500" />
                                  <span className="text-gray-600">Payment</span>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {agreement.paymentTerms.replace('_', ' ').toUpperCase()}
                                </Badge>
                              </div>
                              
                              {agreement.volumeDiscounts && agreement.volumeDiscounts.length > 0 && (
                                <div className="mt-3 pt-3 border-t">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Flame className="h-4 w-4 text-orange-500" />
                                    <span className="text-xs font-medium text-gray-600">Volume Bonuses</span>
                                  </div>
                                  <div className="flex flex-wrap gap-1">
                                    {agreement.volumeDiscounts.slice(0, 2).map((discount, index) => (
                                      <Badge key={index} variant="secondary" className="text-xs bg-orange-100 text-orange-800">
                                        {discount.quantity}+: {discount.discount}%
                                      </Badge>
                                    ))}
                                    {agreement.volumeDiscounts.length > 2 && (
                                      <Badge variant="secondary" className="text-xs">
                                        +{agreement.volumeDiscounts.length - 2} more
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Product Catalog */}
              {selectedAgreement && (
                <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
                  <CardHeader className="pb-6">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-3 text-2xl">
                        <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg">
                          <Package className="h-6 w-6 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                          {selectedAgreement.brand.name} Collection
                        </span>
                      </CardTitle>
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-3 py-1">
                          <Crown className="h-3 w-3 mr-1" />
                          Premium Wholesale
                        </Badge>
                        <Badge variant="outline" className="px-3 py-1">
                          <Target className="h-3 w-3 mr-1" />
                          {pricing?.length || 0} Products
                        </Badge>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-xl border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12 border-2 border-white shadow-lg">
                            <AvatarImage src={selectedAgreement.brand.logo || "/api/placeholder/48/48"} />
                            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white font-bold">
                              {selectedAgreement.brand.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-bold text-lg text-gray-900">{selectedAgreement.agreementName}</h3>
                            <p className="text-gray-600">Minimum: {selectedAgreement.minimumOrderQuantity} items • ${selectedAgreement.minimumOrderValue}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-500 text-white font-bold text-lg px-4 py-2">
                            {selectedAgreement.discountPercentage}% OFF
                          </Badge>
                          <p className="text-xs text-gray-600 mt-1">Base wholesale discount</p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    {pricingLoading ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="h-96 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 rounded-2xl animate-pulse"></div>
                        ))}
                      </div>
                    ) : pricing && pricing.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {pricing.map((product) => (
                          <WholesaleProductCard 
                            key={product.id}
                            product={product}
                            onAddToCart={addToCart}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-16">
                        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                          <Package className="h-12 w-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No products available</h3>
                        <p className="text-gray-600">This brand's wholesale catalog is being updated. Please check back soon.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Shopping Cart */}
            <TabsContent value="cart" className="space-y-8">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-6">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3 text-2xl">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                        <ShoppingCart className="h-6 w-6 text-white" />
                      </div>
                      <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        Wholesale Cart
                      </span>
                    </CardTitle>
                    {cart.length > 0 && (
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Cart Summary</p>
                          <p className="font-bold text-lg">{cartQuantity} items • ${cartTotal.toFixed(2)}</p>
                        </div>
                        <Button 
                          onClick={requestQuote} 
                          disabled={generateQuoteMutation.isPending}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6 py-3 h-auto"
                        >
                          <Calculator className="h-5 w-5 mr-2" />
                          {generateQuoteMutation.isPending ? (
                            <div className="flex items-center space-x-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              <span>Generating...</span>
                            </div>
                          ) : (
                            "Request Quote"
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                  {cart.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                        <div className="flex items-center space-x-2">
                          <Package className="h-5 w-5 text-blue-600" />
                          <span className="font-medium text-blue-900">Total Items</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-900 mt-1">{cartQuantity}</p>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                        <div className="flex items-center space-x-2">
                          <CreditCard className="h-5 w-5 text-green-600" />
                          <span className="font-medium text-green-900">Subtotal</span>
                        </div>
                        <p className="text-2xl font-bold text-green-900 mt-1">${cartTotal.toFixed(2)}</p>
                      </div>
                      <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg p-4 border border-purple-200">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-5 w-5 text-purple-600" />
                          <span className="font-medium text-purple-900">Potential Savings</span>
                        </div>
                        <p className="text-2xl font-bold text-purple-900 mt-1">Up to 45%</p>
                      </div>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="pt-0">
                  {cart.length === 0 ? (
                    <div className="text-center py-16">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                        <ShoppingCart className="h-12 w-12 text-gray-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Your wholesale cart is empty</h3>
                      <p className="text-gray-600 mb-6">Select a brand and add products to start building your bulk order</p>
                      <Badge variant="outline" className="px-4 py-2">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Start with minimum quantities for best pricing
                      </Badge>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item, index) => (
                        <Card key={index} className="border-2 border-gray-100 hover:border-gray-200 transition-all">
                          <CardContent className="p-6">
                            <div className="flex items-start space-x-6">
                              <div className="relative">
                                <img 
                                  src={item.image} 
                                  alt={item.productName}
                                  className="w-20 h-20 rounded-xl object-cover border-2 border-white shadow-md"
                                />
                                <Badge className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-0.5">
                                  {item.tier}
                                </Badge>
                              </div>
                              
                              <div className="flex-1">
                                <h4 className="font-bold text-lg text-gray-900 mb-2">{item.productName}</h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                                  <div className="bg-gray-50 rounded-lg p-2">
                                    <span className="text-gray-600">Unit Price</span>
                                    <p className="font-semibold text-green-600">${item.unitPrice}</p>
                                  </div>
                                  {item.size && (
                                    <div className="bg-gray-50 rounded-lg p-2">
                                      <span className="text-gray-600">Size</span>
                                      <p className="font-semibold">{item.size}</p>
                                    </div>
                                  )}
                                  {item.color && (
                                    <div className="bg-gray-50 rounded-lg p-2">
                                      <span className="text-gray-600">Color</span>
                                      <p className="font-semibold">{item.color}</p>
                                    </div>
                                  )}
                                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-2 border border-blue-200">
                                    <span className="text-blue-600">Line Total</span>
                                    <p className="font-bold text-blue-900">${item.lineTotal}</p>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex flex-col items-center space-y-4">
                                <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => updateCartQuantity(index, item.quantity - 1)}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <div className="bg-white border-2 border-gray-200 rounded-lg px-3 py-1 min-w-[60px] text-center">
                                    <span className="font-bold text-gray-900">{item.quantity}</span>
                                  </div>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => updateCartQuantity(index, item.quantity + 1)}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  onClick={() => removeFromCart(index)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <AlertCircle className="h-4 w-4 mr-1" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      
                      <Card className="bg-gradient-to-r from-slate-50 to-gray-50 border-2 border-gray-200">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg">
                                <BarChart3 className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-xl text-gray-900">Order Summary</h3>
                                <p className="text-gray-600">Review your wholesale selections</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-6">
                                <div>
                                  <p className="text-sm text-gray-600">Total Quantity</p>
                                  <p className="text-2xl font-bold text-gray-900">{cartQuantity} items</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Subtotal</p>
                                  <p className="text-3xl font-bold text-green-600">${cartTotal.toFixed(2)}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Order History */}
            <TabsContent value="orders">
              <WholesaleOrderHistory />
            </TabsContent>

            {/* Agreements */}
            <TabsContent value="agreements">
              <WholesaleAgreementsList agreements={agreements || []} />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Quote Dialog */}
      <Dialog open={showQuoteDialog} onOpenChange={setShowQuoteDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Wholesale Quote</DialogTitle>
          </DialogHeader>
          {quote && <WholesaleQuoteDetails quote={quote} onAccept={() => setShowOrderForm(true)} />}
        </DialogContent>
      </Dialog>

      {/* Order Form Dialog */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Complete Your Order</DialogTitle>
          </DialogHeader>
          <WholesaleOrderForm 
            quote={quote}
            shippingAddress={shippingAddress}
            onShippingAddressChange={setShippingAddress}
            onSubmit={submitOrder}
            isSubmitting={createOrderMutation.isPending}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Component for individual wholesale product cards
function WholesaleProductCard({ 
  product, 
  onAddToCart 
}: { 
  product: WholesalePricing; 
  onAddToCart: (product: WholesalePricing, quantity: number, size?: string, color?: string) => void;
}) {
  const [quantity, setQuantity] = useState(product.minimumQuantity);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [isHovered, setIsHovered] = useState(false);

  const savings = ((parseFloat(product.retailPrice) - parseFloat(product.wholesalePrice)) / parseFloat(product.retailPrice) * 100).toFixed(0);
  const totalPrice = parseFloat(product.wholesalePrice) * quantity;

  return (
    <Card 
      className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <img 
          src={product.product.images[0] || "/api/placeholder/400/400"} 
          alt={product.product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        
        {/* Floating badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-3 py-1">
            {savings}% OFF
          </Badge>
          <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-2 py-1 text-xs">
            {product.tierName.toUpperCase()}
          </Badge>
        </div>
        
        {/* Heart/wishlist icon */}
        <div className="absolute top-3 right-3">
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 rounded-full shadow-lg"
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Quick view overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/90 hover:bg-white text-gray-900 shadow-lg"
          >
            <Eye className="h-4 w-4 mr-2" />
            Quick View
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {product.product.name}
          </h3>
          
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-2xl font-bold text-green-600">${product.wholesalePrice}</span>
              <span className="text-sm text-gray-500 ml-2">per unit</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 line-through">${product.retailPrice}</p>
              <p className="text-xs text-green-600 font-medium">Save ${(parseFloat(product.retailPrice) - parseFloat(product.wholesalePrice)).toFixed(2)}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 border border-blue-200 mb-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Package className="h-4 w-4 text-blue-600" />
                <span className="text-blue-800 font-medium">Minimum Order</span>
              </div>
              <Badge variant="outline" className="bg-white">
                {product.minimumQuantity} units
              </Badge>
            </div>
          </div>
        </div>

        {/* Size Selection */}
        {product.product.sizes && product.product.sizes.length > 0 && (
          <div className="mb-4">
            <Label className="text-sm font-medium text-gray-700 mb-2 block">Size</Label>
            <select 
              value={selectedSize} 
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
            >
              <option value="">Select Size</option>
              {product.product.sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        )}

        {/* Color Selection */}
        {product.product.colors && product.product.colors.length > 0 && (
          <div className="mb-4">
            <Label className="text-sm font-medium text-gray-700 mb-2 block">Color</Label>
            <select 
              value={selectedColor} 
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
            >
              <option value="">Select Color</option>
              {product.product.colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
        )}

        {/* Quantity Input */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-700 mb-2 block">Quantity</Label>
          <div className="flex items-center space-x-3">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setQuantity(Math.max(product.minimumQuantity, quantity - 1))}
              className="h-10 w-10 p-0 border-2"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <div className="flex-1">
              <Input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(product.minimumQuantity, parseInt(e.target.value) || product.minimumQuantity))}
                className="text-center font-bold text-lg border-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                min={product.minimumQuantity}
              />
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setQuantity(quantity + 1)}
              className="h-10 w-10 p-0 border-2"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-600 mt-1 text-center">
            Min: {product.minimumQuantity} units
          </p>
        </div>

        {/* Price calculation */}
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Total for {quantity} units:</span>
            <span className="text-lg font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <Button 
          onClick={() => onAddToCart(product, quantity, selectedSize, selectedColor)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 h-auto transition-all duration-300 transform hover:scale-105"
          size="lg"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          Add to Wholesale Cart
        </Button>
        
        <div className="mt-3 flex items-center justify-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Shield className="h-3 w-3" />
            <span>Verified Wholesale</span>
          </div>
          <div className="flex items-center space-x-1">
            <Truck className="h-3 w-3" />
            <span>Fast Shipping</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Quote Details Component
function WholesaleQuoteDetails({ quote, onAccept }: { quote: WholesaleQuote; onAccept: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p><strong>Total Quantity:</strong> {quote.totalQuantity} items</p>
          <p><strong>Payment Terms:</strong> {quote.paymentTerms.replace('_', ' ')}</p>
        </div>
        <div>
          <p><strong>Shipping:</strong> {quote.shippingTerms.toUpperCase()}</p>
          <p><strong>Valid Until:</strong> {new Date(quote.validUntil).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="border rounded-lg p-4 bg-gray-50">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${quote.subtotal}</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Volume Discount:</span>
            <span>-${quote.discountAmount}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>${quote.shippingCost}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>${quote.total}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {!quote.meetsMinimumQuantity && (
          <div className="flex items-center space-x-2 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">Minimum quantity requirement not met ({quote.minimumOrderQuantity} items)</span>
          </div>
        )}
        {!quote.meetsMinimumValue && (
          <div className="flex items-center space-x-2 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">Minimum order value requirement not met (${quote.minimumOrderValue})</span>
          </div>
        )}
        {quote.meetsMinimumQuantity && quote.meetsMinimumValue && (
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">All requirements met - ready to order</span>
          </div>
        )}
      </div>

      {quote.meetsMinimumQuantity && quote.meetsMinimumValue && (
        <Button onClick={onAccept} className="w-full">
          Accept Quote & Place Order
        </Button>
      )}
    </div>
  );
}

// Order Form Component
function WholesaleOrderForm({ 
  quote, 
  shippingAddress, 
  onShippingAddressChange, 
  onSubmit, 
  isSubmitting 
}: {
  quote: WholesaleQuote | null;
  shippingAddress: any;
  onShippingAddressChange: (address: any) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}) {
  if (!quote) return null;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Shipping Address</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Company Name</Label>
            <Input 
              value={shippingAddress.company}
              onChange={(e) => onShippingAddressChange({...shippingAddress, company: e.target.value})}
              placeholder="Company Name"
            />
          </div>
          <div>
            <Label>Phone</Label>
            <Input 
              value={shippingAddress.phone}
              onChange={(e) => onShippingAddressChange({...shippingAddress, phone: e.target.value})}
              placeholder="Phone Number"
            />
          </div>
          <div className="col-span-2">
            <Label>Address Line 1</Label>
            <Input 
              value={shippingAddress.address1}
              onChange={(e) => onShippingAddressChange({...shippingAddress, address1: e.target.value})}
              placeholder="Street Address"
            />
          </div>
          <div className="col-span-2">
            <Label>Address Line 2 (Optional)</Label>
            <Input 
              value={shippingAddress.address2}
              onChange={(e) => onShippingAddressChange({...shippingAddress, address2: e.target.value})}
              placeholder="Apartment, suite, etc."
            />
          </div>
          <div>
            <Label>City</Label>
            <Input 
              value={shippingAddress.city}
              onChange={(e) => onShippingAddressChange({...shippingAddress, city: e.target.value})}
              placeholder="City"
            />
          </div>
          <div>
            <Label>State</Label>
            <Input 
              value={shippingAddress.state}
              onChange={(e) => onShippingAddressChange({...shippingAddress, state: e.target.value})}
              placeholder="State"
            />
          </div>
          <div>
            <Label>ZIP Code</Label>
            <Input 
              value={shippingAddress.zipCode}
              onChange={(e) => onShippingAddressChange({...shippingAddress, zipCode: e.target.value})}
              placeholder="ZIP Code"
            />
          </div>
          <div>
            <Label>Country</Label>
            <Input 
              value={shippingAddress.country}
              onChange={(e) => onShippingAddressChange({...shippingAddress, country: e.target.value})}
              placeholder="Country"
            />
          </div>
        </div>
      </div>

      <div className="border-t pt-4">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between font-bold">
            <span>Total Amount: ${quote.total}</span>
            <span>Items: {quote.totalQuantity}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            Payment Terms: {quote.paymentTerms.replace('_', ' ')}
          </p>
        </div>
      </div>

      <Button 
        onClick={onSubmit} 
        disabled={isSubmitting || !shippingAddress.company || !shippingAddress.address1}
        className="w-full"
      >
        {isSubmitting ? "Submitting Order..." : "Submit Wholesale Order"}
      </Button>
    </div>
  );
}

// Order History Component
function WholesaleOrderHistory() {
  const { data: orders, isLoading } = useQuery({
    queryKey: ["/api/wholesale/orders"],
    select: (data) => data as any[]
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        {orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{order.orderNumber}</h4>
                    <p className="text-sm text-gray-600">{order.brand.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${order.totalAmount}</p>
                    <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  <p>Quantity: {order.totalQuantity} items</p>
                  <p>Ordered: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-600">Your wholesale orders will appear here</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Agreements List Component
function WholesaleAgreementsList({ agreements }: { agreements: WholesaleAgreement[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Available Wholesale Agreements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {agreements.map((agreement) => (
            <div key={agreement.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <img 
                    src={agreement.brand.logo || "/api/placeholder/40/40"} 
                    alt={agreement.brand.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{agreement.brand.name}</h3>
                    <p className="text-sm text-gray-600">{agreement.agreementName}</p>
                  </div>
                </div>
                <Badge variant={agreement.status === 'active' ? 'default' : 'secondary'}>
                  {agreement.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="font-medium">Min Order Qty</p>
                  <p className="text-gray-600">{agreement.minimumOrderQuantity} items</p>
                </div>
                <div>
                  <p className="font-medium">Min Order Value</p>
                  <p className="text-gray-600">${agreement.minimumOrderValue}</p>
                </div>
                <div>
                  <p className="font-medium">Base Discount</p>
                  <p className="text-green-600">{agreement.discountPercentage}% off</p>
                </div>
                <div>
                  <p className="font-medium">Payment Terms</p>
                  <p className="text-gray-600">{agreement.paymentTerms.replace('_', ' ')}</p>
                </div>
              </div>

              {agreement.volumeDiscounts && agreement.volumeDiscounts.length > 0 && (
                <div className="mt-3 pt-3 border-t">
                  <p className="font-medium text-sm mb-2">Volume Discounts:</p>
                  <div className="flex flex-wrap gap-2">
                    {agreement.volumeDiscounts.map((discount, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {discount.quantity}+ units: {discount.discount}% off
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}