import { Button } from "@/components/ui/button";
import { Bell, TrendingUp, Percent } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PriceAlerts() {
  const features = [
    {
      icon: Bell,
      text: "Instant price drop notifications",
    },
    {
      icon: TrendingUp,
      text: "Historical price tracking",
    },
    {
      icon: Percent,
      text: "Exclusive member discounts",
    },
  ];

  const mockAlerts = [
    {
      name: "Gucci Handbag",
      currentPrice: "$1,890",
      originalPrice: "$2,360",
      discount: "-20%",
      isActive: true,
    },
    {
      name: "Balenciaga Sneakers",
      currentPrice: "$895",
      targetPrice: "$750",
      isActive: false,
    },
  ];

  return (
    <section className="py-16 bg-soft-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-6">
                Never Miss a Sale
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Set price alerts for your favorite items and get notified instantly when they go on sale.
                Our advanced tracking monitors prices across all partner retailers 24/7.
              </p>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <feature.icon className="text-premium-gold h-5 w-5" />
                    <span className="text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-luxury-black text-white hover:bg-gray-800 rounded-full px-8">
                Set Up Alerts
              </Button>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Price Alerts</h3>
                  <Badge className="bg-green-100 text-green-800">3 Active</Badge>
                </div>

                <div className="space-y-4">
                  {mockAlerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${
                        alert.isActive
                          ? "bg-red-50 border-red-200"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="w-12 h-12 bg-gray-200 rounded flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{alert.name}</div>
                        <div className="flex items-center space-x-2 text-xs">
                          {alert.isActive ? (
                            <>
                              <span className="text-red-600 font-semibold">
                                {alert.currentPrice}
                              </span>
                              <span className="text-gray-500 line-through">
                                {alert.originalPrice}
                              </span>
                              <span className="text-green-600">{alert.discount}</span>
                            </>
                          ) : (
                            <span className="text-gray-600">
                              Target: {alert.targetPrice} (Current: {alert.currentPrice})
                            </span>
                          )}
                        </div>
                      </div>
                      <Bell
                        className={`h-4 w-4 ${
                          alert.isActive ? "text-red-500" : "text-gray-400"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
