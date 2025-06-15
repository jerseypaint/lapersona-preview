import { TrendingUp, DollarSign, Brain } from "lucide-react";

export default function FeaturesBanner() {
  const features = [
    {
      icon: TrendingUp,
      title: "Price Tracking",
      description: "Get alerts when prices drop",
    },
    {
      icon: DollarSign,
      title: "Best Price Guarantee",
      description: "Compare across 17K+ brands",
    },
    {
      icon: Brain,
      title: "AI Recommendations",
      description: "Personalized just for you",
    },
  ];

  return (
    <div className="bg-soft-gray py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center justify-center space-x-3">
              <feature.icon className="text-premium-gold h-8 w-8" />
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
