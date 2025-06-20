import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  ShoppingCart, Package, TrendingUp, Calculator, Truck, 
  CreditCard, Building, Users, CheckCircle, AlertCircle,
  Plus, Minus, Search, Filter, FileText, Eye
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
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Wholesale Bulk Ordering</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Purchase fashion items in bulk with special wholesale pricing from premium brands. 
              Access exclusive volume discounts and professional terms.
            </p>
          </div>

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
            <TabsContent value="browse" className="space-y-6">
              {/* Brand Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building className="h-5 w-5" />
                    <span>Select Brand & Agreement</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {agreementsLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {agreements?.map((agreement) => (
                        <Card 
                          key={agreement.id} 
                          className={`cursor-pointer transition-all ${
                            selectedAgreement?.id === agreement.id 
                              ? 'ring-2 ring-blue-500 bg-blue-50' 
                              : 'hover:shadow-md'
                          }`}
                          onClick={() => setSelectedAgreement(agreement)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3 mb-3">
                              <img 
                                src={agreement.brand.logo || "/api/placeholder/40/40"} 
                                alt={agreement.brand.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div>
                                <h3 className="font-semibold">{agreement.brand.name}</h3>
                                {agreement.brand.isLuxury && (
                                  <Badge variant="secondary" className="text-xs">Luxury</Badge>
                                )}
                              </div>
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                              <p>Min Order: {agreement.minimumOrderQuantity} items</p>
                              <p>Min Value: ${agreement.minimumOrderValue}</p>
                              <p>Base Discount: {agreement.discountPercentage}%</p>
                              <p>Terms: {agreement.paymentTerms.replace('_', ' ')}</p>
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
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="h-5 w-5" />
                      <span>Wholesale Products - {selectedAgreement.brand.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {pricingLoading ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="h-80 bg-gray-200 rounded-lg animate-pulse"></div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pricing?.map((product) => (
                          <WholesaleProductCard 
                            key={product.id}
                            product={product}
                            onAddToCart={addToCart}
                          />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Shopping Cart */}
            <TabsContent value="cart" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ShoppingCart className="h-5 w-5" />
                      <span>Wholesale Cart</span>
                    </div>
                    {cart.length > 0 && (
                      <Button onClick={requestQuote} disabled={generateQuoteMutation.isPending}>
                        <Calculator className="h-4 w-4 mr-2" />
                        {generateQuoteMutation.isPending ? "Generating..." : "Request Quote"}
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                      <p className="text-gray-600">Add wholesale products to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                          <img 
                            src={item.image} 
                            alt={item.productName}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium">{item.productName}</h4>
                            <div className="text-sm text-gray-600 space-y-1">
                              <p>Tier: {item.tier} | Unit Price: ${item.unitPrice}</p>
                              {item.size && <p>Size: {item.size}</p>}
                              {item.color && <p>Color: {item.color}</p>}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateCartQuantity(index, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-12 text-center font-medium">{item.quantity}</span>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateCartQuantity(index, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${item.lineTotal}</p>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => removeFromCart(index)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      ))}
                      
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center text-lg font-semibold">
                          <span>Total Quantity: {cartQuantity} items</span>
                          <span>Subtotal: ${cartTotal.toFixed(2)}</span>
                        </div>
                      </div>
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

  const savings = ((parseFloat(product.retailPrice) - parseFloat(product.wholesalePrice)) / parseFloat(product.retailPrice) * 100).toFixed(0);

  return (
    <Card className="overflow-hidden">
      <div className="aspect-square bg-gray-100">
        <img 
          src={product.product.images[0] || "/api/placeholder/300/300"} 
          alt={product.product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold mb-2">{product.product.name}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-green-600">${product.wholesalePrice}</span>
            <Badge variant="secondary">{savings}% off retail</Badge>
          </div>
          <p className="text-sm text-gray-600">
            Retail: <span className="line-through">${product.retailPrice}</span>
          </p>
          <p className="text-xs text-blue-600">
            Tier: {product.tierName} | Min: {product.minimumQuantity} units
          </p>
        </div>

        {/* Size Selection */}
        {product.product.sizes && product.product.sizes.length > 0 && (
          <div className="mb-3">
            <Label className="text-xs">Size</Label>
            <select 
              value={selectedSize} 
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full mt-1 p-2 border rounded text-sm"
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
          <div className="mb-3">
            <Label className="text-xs">Color</Label>
            <select 
              value={selectedColor} 
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full mt-1 p-2 border rounded text-sm"
            >
              <option value="">Select Color</option>
              {product.product.colors.map(color => (
                <option key={color} value={color}>{color}</option>
              ))}
            </select>
          </div>
        )}

        {/* Quantity Input */}
        <div className="flex items-center space-x-2 mb-4">
          <Label className="text-xs">Quantity</Label>
          <div className="flex items-center space-x-1">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setQuantity(Math.max(product.minimumQuantity, quantity - 1))}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <Input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Math.max(product.minimumQuantity, parseInt(e.target.value) || product.minimumQuantity))}
              className="w-20 text-center"
              min={product.minimumQuantity}
            />
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <Button 
          onClick={() => onAddToCart(product, quantity, selectedSize, selectedColor)}
          className="w-full"
          size="sm"
        >
          Add to Cart
        </Button>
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