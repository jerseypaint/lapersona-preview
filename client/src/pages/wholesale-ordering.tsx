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
  Eye, Star, DollarSign, Truck, Users, CheckCircle, Clock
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

export default function WholesaleOrdering() {
  const [selectedTab, setSelectedTab] = useState('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  const handlePlaceOrder = (brandId: string) => {
    toast({
      title: "Order Initiated",
      description: "Your wholesale order request has been sent to the supplier.",
    });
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="browse">Browse Suppliers</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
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