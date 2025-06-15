import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Bell, Trash2, ExternalLink, TrendingDown } from "lucide-react";
import Header from "@/components/header";
import { Link } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function PriceAlerts() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: priceAlerts, isLoading } = useQuery({
    queryKey: ["/api/price-alerts"],
    enabled: isAuthenticated,
  });

  const removePriceAlertMutation = useMutation({
    mutationFn: async (alertId: number) => {
      await apiRequest(`/api/price-alerts/${alertId}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/price-alerts"] });
      toast({
        title: "Alert removed",
        description: "Price alert has been removed.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to remove price alert.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Price Alerts</h1>
              <p className="text-gray-600">
                {priceAlerts?.length || 0} active price alerts
              </p>
            </div>
            <Bell className="h-8 w-8 text-blue-500" />
          </div>

          {!priceAlerts || priceAlerts.length === 0 ? (
            <Card className="text-center py-16">
              <CardContent>
                <Bell className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-semibold mb-2">No price alerts set</h3>
                <p className="text-gray-600 mb-6">
                  Set up price alerts to get notified when items go on sale
                </p>
                <Link href="/products">
                  <Button>Browse Products</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {priceAlerts.map((alert: any) => (
                <Card key={alert.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {alert.product.images && alert.product.images[0] ? (
                          <img 
                            src={alert.product.images[0]} 
                            alt={alert.product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-8 h-8 bg-gray-200 rounded"></div>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg mb-1 truncate">
                          {alert.product.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {alert.product.brand.name}
                        </p>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-500">Target Price:</span>
                            <span className="font-semibold text-green-600">
                              ${alert.targetPrice}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-500">Current Price:</span>
                            <span className="font-semibold">
                              ${alert.product.minPrice}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        {parseFloat(alert.product.minPrice) <= parseFloat(alert.targetPrice) ? (
                          <Badge variant="default" className="bg-green-100 text-green-800">
                            <TrendingDown className="h-3 w-3 mr-1" />
                            Target Reached!
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            ${(parseFloat(alert.product.minPrice) - parseFloat(alert.targetPrice)).toFixed(2)} over target
                          </Badge>
                        )}
                        
                        <Link href={`/products/${alert.product.slug}`}>
                          <Button variant="outline" size="sm">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </Link>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removePriceAlertMutation.mutate(alert.id)}
                          disabled={removePriceAlertMutation.isPending}
                          className="px-3"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                      Alert created: {new Date(alert.createdAt).toLocaleDateString()}
                      {alert.isActive && (
                        <span className="ml-4 text-green-600">• Active</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Info Card */}
          <Card className="mt-8 bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-blue-800">
                <Bell className="h-5 w-5" />
                <span>How Price Alerts Work</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-blue-700">
              <ul className="space-y-2 text-sm">
                <li>• Set target prices for items you want to buy</li>
                <li>• Get notified when prices drop to or below your target</li>
                <li>• We monitor prices across all retailers in real-time</li>
                <li>• You can set alerts from any product page</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}