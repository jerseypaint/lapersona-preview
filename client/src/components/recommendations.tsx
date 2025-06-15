import { Button } from "@/components/ui/button";
import { Eye, Heart, TrendingUp } from "lucide-react";

export default function Recommendations() {
  const features = [
    {
      icon: Eye,
      title: "Smart Style Analysis",
      description: "We analyze your browsing patterns and purchase history to understand your unique style preferences.",
    },
    {
      icon: Heart,
      title: "Personalized Picks",
      description: "Get recommendations tailored to your taste, size, and budget across thousands of brands.",
    },
    {
      icon: TrendingUp,
      title: "Price Optimization",
      description: "We track prices across retailers to ensure you get the best deals on items you love.",
    },
  ];

  return (
    <section className="py-16 gradient-luxury text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
            Curated Just for You
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Our AI analyzes your style preferences to recommend perfect pieces
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-premium-gold rounded-full p-3 flex-shrink-0">
                    <feature.icon className="text-luxury-black h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-300">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="mt-8 bg-premium-gold text-luxury-black hover:bg-yellow-400 rounded-full px-8">
              Get My Recommendations
            </Button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="AI fashion curation concept"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white text-luxury-black p-6 rounded-xl shadow-xl">
              <div className="text-sm text-gray-600 mb-1">Your Style Score</div>
              <div className="text-3xl font-bold text-premium-gold">94%</div>
              <div className="text-xs text-gray-500">Match Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
