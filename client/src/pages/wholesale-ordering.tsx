import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  ShoppingCart, Package, Building, TrendingUp, Search, Filter,
  Eye, Star, DollarSign, Truck, Users, CheckCircle, Clock,
  BarChart3, ArrowUpDown, ArrowUp, ArrowDown, RefreshCw,
  PlusCircle, MinusCircle, Activity, Zap, AlertCircle, Target
} from 'lucide-react';

interface WholesaleOrder {
  id: string;
  brandId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'production' | 'shipping' | 'delivered' | 'cancelled' | 'draft';
  orderDate: string;
  estimatedDelivery: string;
  shippingAddress: string;
  notes?: string;
}

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  size?: string;
  color?: string;
}

interface Brand {
  id: string;
  name: string;
  logo: string;
  category: string;
  minimumOrder: number;
  rating: number;
  description: string;
}

interface TradingUnit {
  id: string;
  productName: string;
  category: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercentage: number;
  volume: number;
  high24h: number;
  low24h: number;
  marketCap: number;
  availableUnits: number;
  image: string;
  trend: 'up' | 'down' | 'stable';
}

interface TradeOrder {
  id: string;
  type: 'buy' | 'sell';
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  totalValue: number;
  status: 'pending' | 'filled' | 'cancelled';
  timestamp: string;
  userId: string;
  userName: string;
}

const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Premium Fashion Co.',
    logo: '🏢',
    category: 'Women\'s Apparel',
    minimumOrder: 100,
    rating: 4.8,
    description: 'Leading wholesale supplier of premium women\'s fashion'
  },
  {
    id: '2',
    name: 'Urban Style House',
    logo: '👔',
    category: 'Men\'s Fashion',
    minimumOrder: 50,
    rating: 4.6,
    description: 'Contemporary urban fashion for the modern man'
  }
];

const mockOrders: WholesaleOrder[] = [
  {
    id: '1',
    brandId: '1',
    items: [
      {
        productId: '1',
        productName: 'Summer Dress Collection',
        quantity: 50,
        unitPrice: 45.00,
        size: 'Mixed',
        color: 'Assorted'
      }
    ],
    totalAmount: 2250.00,
    status: 'confirmed',
    orderDate: '2024-01-15',
    estimatedDelivery: '2024-02-15',
    shippingAddress: '123 Business St, City, State 12345'
  }
];

const mockTradingUnits: TradingUnit[] = [
  {
    id: '1',
    productName: 'Premium Denim Collection',
    category: 'Apparel',
    currentPrice: 42.50,
    previousPrice: 38.20,
    change: 4.30,
    changePercentage: 11.26,
    volume: 1247,
    high24h: 44.80,
    low24h: 37.90,
    marketCap: 125000,
    availableUnits: 2940,
    image: '/api/placeholder/60/60',
    trend: 'up'
  },
  {
    id: '2',
    productName: 'Designer Handbags',
    category: 'Accessories',
    currentPrice: 89.75,
    previousPrice: 92.30,
    change: -2.55,
    changePercentage: -2.76,
    volume: 856,
    high24h: 95.60,
    low24h: 87.40,
    marketCap: 245000,
    availableUnits: 1823,
    image: '/api/placeholder/60/60',
    trend: 'down'
  },
  {
    id: '3',
    productName: 'Athletic Footwear',
    category: 'Shoes',
    currentPrice: 67.80,
    previousPrice: 67.45,
    change: 0.35,
    changePercentage: 0.52,
    volume: 2103,
    high24h: 70.20,
    low24h: 65.80,
    marketCap: 189000,
    availableUnits: 3567,
    image: '/api/placeholder/60/60',
    trend: 'stable'
  },
  {
    id: '4',
    productName: 'Luxury Watches',
    category: 'Accessories',
    currentPrice: 234.90,
    previousPrice: 218.75,
    change: 16.15,
    changePercentage: 7.38,
    volume: 432,
    high24h: 239.50,
    low24h: 215.30,
    marketCap: 567000,
    availableUnits: 987,
    image: '/api/placeholder/60/60',
    trend: 'up'
  },
  {
    id: '5',
    productName: 'Sustainable Activewear',
    category: 'Sportswear',
    currentPrice: 34.60,
    previousPrice: 36.80,
    change: -2.20,
    changePercentage: -5.98,
    volume: 1689,
    high24h: 38.90,
    low24h: 33.40,
    marketCap: 98000,
    availableUnits: 4521,
    image: '/api/placeholder/60/60',
    trend: 'down'
  }
];

const mockTradeOrders: TradeOrder[] = [
  {
    id: '1',
    type: 'buy',
    productId: '1',
    productName: 'Premium Denim Collection',
    quantity: 100,
    price: 42.50,
    totalValue: 4250.00,
    status: 'filled',
    timestamp: '2024-01-20 14:30:00',
    userId: 'user1',
    userName: 'Fashion Retailer Co.'
  },
  {
    id: '2',
    type: 'sell',
    productId: '2',
    productName: 'Designer Handbags',
    quantity: 50,
    price: 89.75,
    totalValue: 4487.50,
    status: 'pending',
    timestamp: '2024-01-20 15:45:00',
    userId: 'user2',
    userName: 'Luxury Boutique LLC'
  },
  {
    id: '3',
    type: 'buy',
    productId: '4',
    productName: 'Luxury Watches',
    quantity: 25,
    price: 234.90,
    totalValue: 5872.50,
    status: 'filled',
    timestamp: '2024-01-20 16:15:00',
    userId: 'user3',
    userName: 'Premium Accessories Inc.'
  }
];

export default function WholesaleOrdering() {
  const [selectedTab, setSelectedTab] = useState('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTradingUnit, setSelectedTradingUnit] = useState<TradingUnit | null>(null);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [tradeQuantity, setTradeQuantity] = useState('');
  const [tradePrice, setTradePrice] = useState('');
  const [showOrderBook, setShowOrderBook] = useState(false);
  const { toast } = useToast();

  const handlePlaceOrder = (brandId: string) => {
    toast({
      title: "Order Initiated",
      description: "Your wholesale order request has been sent to the supplier.",
    });
  };

  const handleExecuteTrade = () => {
    if (!selectedTradingUnit || !tradeQuantity || !tradePrice) {
      toast({
        title: "Error",
        description: "Please fill in all trade details.",
        variant: "destructive",
      });
      return;
    }

    const quantity = parseInt(tradeQuantity);
    const price = parseFloat(tradePrice);
    const totalValue = quantity * price;

    toast({
      title: "Trade Executed",
      description: `${tradeType.toUpperCase()} order for ${quantity} units of ${selectedTradingUnit.productName} at $${price.toFixed(2)} per unit (Total: $${totalValue.toFixed(2)})`,
    });

    // Reset form
    setTradeQuantity('');
    setTradePrice('');
    setSelectedTradingUnit(null);
  };

  const handleQuickTrade = (unit: TradingUnit, type: 'buy' | 'sell') => {
    setSelectedTradingUnit(unit);
    setTradeType(type);
    setTradePrice(unit.currentPrice.toString());
    setShowOrderBook(true);
  };

  const filteredBrands = mockBrands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || brand.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Wholesale Ordering Platform</h1>
          <p className="text-gray-600 text-lg">Connect with verified wholesale suppliers and manage bulk orders</p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="browse">Browse Suppliers</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
            <TabsTrigger value="trading">Unit Trading</TabsTrigger>
            <TabsTrigger value="negotiations">Negotiations</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search suppliers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Women's Apparel">Women's Apparel</SelectItem>
                  <SelectItem value="Men's Fashion">Men's Fashion</SelectItem>
                  <SelectItem value="Accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Supplier Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((brand) => (
                <Card key={brand.id} className="border border-gray-200 hover:border-gray-400 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{brand.logo}</div>
                        <div>
                          <CardTitle className="text-lg text-black">{brand.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs mt-1">{brand.category}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{brand.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 text-sm">{brand.description}</p>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Min. Order:</span>
                      <span className="font-semibold">{brand.minimumOrder} units</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        View Catalog
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-black text-white"
                        onClick={() => handlePlaceOrder(brand.id)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Request Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-6">
              {mockOrders.map((order) => (
                <Card key={order.id} className="border border-gray-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-black">Order #{order.id}</CardTitle>
                        <p className="text-gray-600 text-sm">Placed on {order.orderDate}</p>
                      </div>
                      <Badge 
                        className={
                          order.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Total Amount:</span>
                        <p className="font-semibold text-green-600">${order.totalAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Estimated Delivery:</span>
                        <p className="font-semibold">{order.estimatedDelivery}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Items:</span>
                        <p className="font-semibold">{order.items.length} products</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Order Items:</h4>
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                          <div>
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-sm text-gray-600">
                              Qty: {item.quantity} | Size: {item.size} | Color: {item.color}
                            </p>
                          </div>
                          <p className="font-semibold">${(item.quantity * item.unitPrice).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trading">
            <div className="space-y-6">
              {/* Trading Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-black mb-2">Unit Trading Platform</h2>
                  <p className="text-gray-600">Trade wholesale units in real-time with other retailers and wholesalers</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.location.reload()}
                    className="border-black text-black"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Markets
                  </Button>
                  <Badge className="bg-green-100 text-green-800 border border-green-500">
                    <Activity className="h-3 w-3 mr-1" />
                    Markets Open
                  </Badge>
                </div>
              </div>

              {/* Market Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Volume (24h)', value: '$1.2M', change: '+12.4%', icon: BarChart3, positive: true },
                  { label: 'Active Traders', value: '2,847', change: '+8.2%', icon: Users, positive: true },
                  { label: 'Total Market Cap', value: '$45.8M', change: '+3.1%', icon: TrendingUp, positive: true },
                  { label: 'Avg. Trade Size', value: '$3,240', change: '-2.4%', icon: Target, positive: false }
                ].map((stat, index) => (
                  <Card key={index} className="bg-white border border-black">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon className="h-5 w-5 text-black" />
                        <span className={`text-sm font-bold ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-black">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Trading Interface */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Market List */}
                <div className="lg:col-span-2">
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-black">Trading Markets</CardTitle>
                        <div className="flex items-center gap-2">
                          <Select defaultValue="volume">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="volume">Volume</SelectItem>
                              <SelectItem value="price">Price</SelectItem>
                              <SelectItem value="change">Change %</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockTradingUnits.map((unit) => (
                          <div key={unit.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-gray-400 transition-colors">
                            <div className="flex items-center gap-4">
                              <img 
                                src={unit.image} 
                                alt={unit.productName}
                                className="w-12 h-12 rounded-lg object-cover border border-black"
                              />
                              <div>
                                <h3 className="font-semibold text-black">{unit.productName}</h3>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                  <Badge variant="outline" className="border-black text-black">
                                    {unit.category}
                                  </Badge>
                                  <span>Vol: {unit.volume.toLocaleString()}</span>
                                  <span>{unit.availableUnits.toLocaleString()} units available</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <div className="text-xl font-bold text-black">${unit.currentPrice.toFixed(2)}</div>
                                <div className={`flex items-center gap-1 text-sm ${
                                  unit.changePercentage > 0 ? 'text-green-600' : 
                                  unit.changePercentage < 0 ? 'text-red-600' : 'text-gray-600'
                                }`}>
                                  {unit.changePercentage > 0 ? (
                                    <ArrowUp className="h-3 w-3" />
                                  ) : unit.changePercentage < 0 ? (
                                    <ArrowDown className="h-3 w-3" />
                                  ) : (
                                    <ArrowUpDown className="h-3 w-3" />
                                  )}
                                  {Math.abs(unit.changePercentage).toFixed(2)}%
                                </div>
                              </div>
                              
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  className="bg-black text-white hover:bg-gray-800"
                                  onClick={() => handleQuickTrade(unit, 'buy')}
                                >
                                  <PlusCircle className="h-3 w-3 mr-1" />
                                  Buy
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-red-600 text-red-600 hover:bg-red-50"
                                  onClick={() => handleQuickTrade(unit, 'sell')}
                                >
                                  <MinusCircle className="h-3 w-3 mr-1" />
                                  Sell
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Trading Panel */}
                <div className="space-y-4">
                  {/* Order Form */}
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Place Trade Order
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedTradingUnit && (
                        <div className="p-3 bg-gray-50 rounded-lg border">
                          <div className="flex items-center gap-2 mb-2">
                            <img 
                              src={selectedTradingUnit.image} 
                              alt={selectedTradingUnit.productName}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <div>
                              <div className="font-semibold text-sm text-black">{selectedTradingUnit.productName}</div>
                              <div className="text-xs text-gray-600">${selectedTradingUnit.currentPrice.toFixed(2)} per unit</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={tradeType === 'buy' ? 'default' : 'outline'}
                          className={`${tradeType === 'buy' ? 'bg-black text-white hover:bg-gray-800' : 'border-black text-black hover:bg-gray-100'}`}
                          onClick={() => setTradeType('buy')}
                        >
                          Buy
                        </Button>
                        <Button
                          variant={tradeType === 'sell' ? 'default' : 'outline'}
                          className={`${tradeType === 'sell' ? 'bg-black text-white hover:bg-gray-800' : 'border-black text-black hover:bg-gray-100'}`}
                          onClick={() => setTradeType('sell')}
                        >
                          Sell
                        </Button>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-black">Quantity</label>
                        <Input
                          type="number"
                          placeholder="Enter quantity"
                          value={tradeQuantity}
                          onChange={(e) => setTradeQuantity(e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-black">Price per Unit ($)</label>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="Enter price"
                          value={tradePrice}
                          onChange={(e) => setTradePrice(e.target.value)}
                          className="mt-1"
                        />
                      </div>

                      {tradeQuantity && tradePrice && (
                        <div className="p-3 bg-gray-50 rounded-lg border">
                          <div className="text-sm text-gray-600">Total Value</div>
                          <div className="text-xl font-bold text-black">
                            ${(parseInt(tradeQuantity || '0') * parseFloat(tradePrice || '0')).toFixed(2)}
                          </div>
                        </div>
                      )}

                      <Button
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={handleExecuteTrade}
                        disabled={!selectedTradingUnit || !tradeQuantity || !tradePrice}
                      >
                        Execute {tradeType.toUpperCase()} Order
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Recent Trades */}
                  <Card className="bg-white border border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Recent Trades</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {mockTradeOrders.slice(0, 5).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-3">
                              <Badge className={`${
                                order.type === 'buy' ? 'bg-green-100 text-green-800 border border-green-500' :
                                'bg-red-100 text-red-800 border border-red-500'
                              }`}>
                                {order.type.toUpperCase()}
                              </Badge>
                              <div>
                                <div className="font-medium text-sm text-black">{order.productName}</div>
                                <div className="text-xs text-gray-600">
                                  {order.quantity} units @ ${order.price.toFixed(2)}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-sm text-black">${order.totalValue.toLocaleString()}</div>
                              <Badge className={`text-xs ${
                                order.status === 'filled' ? 'bg-green-100 text-green-800 border border-green-500' :
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border border-yellow-500' :
                                'bg-red-100 text-red-800 border border-red-500'
                              }`}>
                                {order.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="negotiations">
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Active Negotiations</CardTitle>
                <CardDescription>Manage your ongoing price negotiations and contract discussions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No active negotiations. Start by requesting quotes from suppliers!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-black">Order Analytics</CardTitle>
                <CardDescription>Track your wholesale ordering performance and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Complete more orders to see analytics and insights!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}