import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  TrendingDown, TrendingUp, Bell, DollarSign, Target, 
  Calendar, BarChart3, AlertTriangle, Check, X, Settings
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface PriceAlert {
  id: string;
  productId: number;
  productName: string;
  brand: string;
  currentPrice: number;
  targetPrice: number;
  alertType: 'below' | 'above' | 'change';
  isActive: boolean;
  createdAt: Date;
  triggeredAt?: Date;
  imageUrl: string;
  productUrl: string;
  priceHistory: PricePoint[];
}

interface PricePoint {
  price: number;
  date: Date;
  retailer: string;
}

interface PriceDropAlert {
  id: string;
  productId: number;
  productName: string;
  originalPrice: number;
  currentPrice: number;
  discountPercentage: number;
  retailer: string;
  expiresAt?: Date;
  imageUrl: string;
}

export function PriceTracker() {
  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [targetPrice, setTargetPrice] = useState("");
  const [alertType, setAlertType] = useState<'below' | 'above' | 'change'>('below');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'triggered'>('all');

  const queryClient = useQueryClient();

  const { data: priceAlerts, isLoading: alertsLoading } = useQuery({
    queryKey: ['/api/price-alerts'],
    select: (data) => data as PriceAlert[]
  });

  const { data: priceDrops, isLoading: dropsLoading } = useQuery({
    queryKey: ['/api/price-drops'],
    select: (data) => data as PriceDropAlert[]
  });

  const { data: products } = useQuery({
    queryKey: ['/api/products'],
    select: (data) => data?.slice(0, 20) || []
  });

  const createAlertMutation = useMutation({
    mutationFn: (alertData: { 
      productId: number; 
      targetPrice: number; 
      alertType: 'below' | 'above' | 'change' 
    }) =>
      apiRequest('/api/price-alerts', {
        method: 'POST',
        body: JSON.stringify(alertData),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/price-alerts'] });
      setShowCreateAlert(false);
      setSelectedProduct(null);
      setTargetPrice("");
    },
  });

  const toggleAlertMutation = useMutation({
    mutationFn: ({ alertId, isActive }: { alertId: string; isActive: boolean }) =>
      apiRequest(`/api/price-alerts/${alertId}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/price-alerts'] });
    },
  });

  const deleteAlertMutation = useMutation({
    mutationFn: (alertId: string) =>
      apiRequest(`/api/price-alerts/${alertId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/price-alerts'] });
    },
  });

  const handleCreateAlert = () => {
    if (selectedProduct && targetPrice) {
      createAlertMutation.mutate({
        productId: selectedProduct,
        targetPrice: parseFloat(targetPrice),
        alertType,
      });
    }
  };

  const filteredAlerts = priceAlerts?.filter(alert => {
    if (filterStatus === 'active') return alert.isActive && !alert.triggeredAt;
    if (filterStatus === 'triggered') return alert.triggeredAt;
    return true;
  }) || [];

  const calculatePriceChange = (history: PricePoint[]) => {
    if (history.length < 2) return { change: 0, percentage: 0 };
    const latest = history[history.length - 1];
    const previous = history[history.length - 2];
    const change = latest.price - previous.price;
    const percentage = (change / previous.price) * 100;
    return { change, percentage };
  };

  const getAlertTypeColor = (type: string) => {
    switch (type) {
      case 'below': return 'bg-green-100 text-green-800 border-green-200';
      case 'above': return 'bg-red-100 text-red-800 border-red-200';
      case 'change': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (alertsLoading || dropsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
          <p className="text-gray-600">Loading price tracker...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">Price Tracker</h1>
          <p className="text-gray-600 mt-1">Monitor prices and get notified of deals</p>
        </div>
        
        <Dialog open={showCreateAlert} onOpenChange={setShowCreateAlert}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-gray-800">
              <Bell className="h-4 w-4 mr-2" />
              Create Price Alert
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Price Alert</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="product">Product</Label>
                <Select value={selectedProduct?.toString() || ""} onValueChange={(value) => setSelectedProduct(parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a product to track" />
                  </SelectTrigger>
                  <SelectContent>
                    {products?.map((product: any) => (
                      <SelectItem key={product.id} value={product.id.toString()}>
                        {product.name} - ${product.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="alertType">Alert Type</Label>
                <Select value={alertType} onValueChange={(value: 'below' | 'above' | 'change') => setAlertType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="below">Notify when price drops below</SelectItem>
                    <SelectItem value="above">Notify when price goes above</SelectItem>
                    <SelectItem value="change">Notify on any price change</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {alertType !== 'change' && (
                <div className="space-y-2">
                  <Label htmlFor="targetPrice">Target Price ($)</Label>
                  <Input
                    id="targetPrice"
                    type="number"
                    placeholder="Enter target price"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    min="0"
                    step="0.01"
                  />
                </div>
              )}

              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowCreateAlert(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateAlert}
                  disabled={!selectedProduct || (alertType !== 'change' && !targetPrice)}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Create Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Price Drops Section */}
      {priceDrops && priceDrops.length > 0 && (
        <Card className="bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="flex items-center text-lg font-medium">
              <TrendingDown className="h-5 w-5 mr-2 text-green-600" />
              Current Price Drops
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {priceDrops.slice(0, 6).map((drop) => (
                <div key={drop.id} className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <img
                      src={drop.imageUrl}
                      alt={drop.productName}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm line-clamp-2">{drop.productName}</h3>
                      <p className="text-sm text-gray-600 mb-2">{drop.retailer}</p>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-green-700">${drop.currentPrice}</span>
                          <span className="text-sm text-gray-500 line-through">${drop.originalPrice}</span>
                        </div>
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          {drop.discountPercentage}% OFF
                        </Badge>
                      </div>
                      
                      {drop.expiresAt && (
                        <p className="text-xs text-gray-600 mt-2">
                          Expires: {new Date(drop.expiresAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <Button size="sm" className="w-full mt-3 bg-green-600 text-white hover:bg-green-700">
                    Shop Now
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Price Alerts Management */}
      <Card className="bg-white border border-black/10">
        <CardHeader className="border-b border-black/10">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium">Your Price Alerts</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={filterStatus} onValueChange={(value: 'all' | 'active' | 'triggered') => setFilterStatus(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Alerts</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="triggered">Triggered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {filteredAlerts.length > 0 ? (
            <div className="space-y-4">
              {filteredAlerts.map((alert) => {
                const priceChange = calculatePriceChange(alert.priceHistory);
                const isTriggered = !!alert.triggeredAt;
                const hasReachedTarget = 
                  (alert.alertType === 'below' && alert.currentPrice <= alert.targetPrice) ||
                  (alert.alertType === 'above' && alert.currentPrice >= alert.targetPrice);

                return (
                  <div key={alert.id} className={`border rounded-lg p-4 ${isTriggered ? 'bg-green-50 border-green-200' : 'border-black/10'}`}>
                    <div className="flex items-start space-x-4">
                      <img
                        src={alert.imageUrl}
                        alt={alert.productName}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium line-clamp-2">{alert.productName}</h3>
                            <p className="text-sm text-gray-600">{alert.brand}</p>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {isTriggered && (
                              <Badge className="bg-green-100 text-green-800 border-green-200">
                                <Check className="h-3 w-3 mr-1" />
                                Triggered
                              </Badge>
                            )}
                            <Badge className={getAlertTypeColor(alert.alertType)}>
                              {alert.alertType}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Current Price</p>
                            <p className="font-semibold">${alert.currentPrice}</p>
                          </div>
                          
                          {alert.alertType !== 'change' && (
                            <div>
                              <p className="text-xs text-gray-500">Target Price</p>
                              <p className="font-semibold">${alert.targetPrice}</p>
                            </div>
                          )}
                          
                          <div>
                            <p className="text-xs text-gray-500">Price Change</p>
                            <div className="flex items-center space-x-1">
                              {priceChange.change > 0 ? (
                                <TrendingUp className="h-4 w-4 text-red-500" />
                              ) : priceChange.change < 0 ? (
                                <TrendingDown className="h-4 w-4 text-green-500" />
                              ) : null}
                              <span className={`text-sm font-medium ${
                                priceChange.change > 0 ? 'text-red-600' : 
                                priceChange.change < 0 ? 'text-green-600' : 'text-gray-600'
                              }`}>
                                {priceChange.change > 0 ? '+' : ''}${Math.abs(priceChange.change).toFixed(2)}
                              </span>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-xs text-gray-500">Created</p>
                            <p className="text-sm">{new Date(alert.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        
                        {hasReachedTarget && !isTriggered && (
                          <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-center space-x-2">
                              <AlertTriangle className="h-4 w-4 text-yellow-600" />
                              <span className="text-sm text-yellow-800">Target price reached!</span>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={alert.isActive}
                            onCheckedChange={(checked) =>
                              toggleAlertMutation.mutate({ alertId: alert.id, isActive: checked })
                            }
                          />
                          <span className="text-sm text-gray-600">
                            {alert.isActive ? 'Active' : 'Paused'}
                          </span>
                        </div>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteAlertMutation.mutate(alert.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No price alerts yet</h3>
              <p className="text-gray-600 mb-4">Create your first price alert to start tracking deals</p>
              <Button onClick={() => setShowCreateAlert(true)} className="bg-black text-white hover:bg-gray-800">
                <Bell className="h-4 w-4 mr-2" />
                Create Price Alert
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Bell className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Alerts</p>
                <p className="text-2xl font-semibold">{priceAlerts?.filter(a => a.isActive).length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingDown className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Price Drops Today</p>
                <p className="text-2xl font-semibold">{priceDrops?.length || 0}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border border-black/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Potential Savings</p>
                <p className="text-2xl font-semibold">
                  ${priceDrops?.reduce((sum, drop) => sum + (drop.originalPrice - drop.currentPrice), 0).toLocaleString() || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}