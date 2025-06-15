import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Heart, Bell, Zap, Camera, Users, Shirt, Sparkles } from "lucide-react";
import RevolutionaryFeatures from "@/components/revolutionary-features";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-black to-gray-800 rounded-lg"></div>
            <h1 className="text-2xl font-bold tracking-tight">FashionSense</h1>
          </div>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-black hover:bg-gray-800 text-white px-6 py-2"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent">
              Luxury Fashion
            </span>
            <br />
            <span className="text-gray-600">Redefined</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-light">
            Discover exclusive pieces from the world's most prestigious brands. 
            Compare prices, track favorites, and never miss a deal.
          </p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="lg" 
            className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why FashionSense?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Advanced features that make luxury shopping effortless and intelligent
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 rounded-2xl border bg-white/50 backdrop-blur-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-4">
              <Star className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Recommendations</h3>
            <p className="text-gray-600">
              Personalized suggestions based on your style preferences and browsing history
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border bg-white/50 backdrop-blur-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-4">
              <Bell className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Price Alerts</h3>
            <p className="text-gray-600">
              Get notified instantly when your favorite items go on sale across retailers
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border bg-white/50 backdrop-blur-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-4">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Wishlist</h3>
            <p className="text-gray-600">
              Curate your dream wardrobe and track price changes effortlessly
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border bg-white/50 backdrop-blur-sm hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Price Comparison</h3>
            <p className="text-gray-600">
              Compare prices across premium retailers to find the best deals
            </p>
          </div>
        </div>
      </section>

      {/* Brands Showcase */}
      <section className="container mx-auto px-4 py-20 bg-white/30 backdrop-blur-sm">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Luxury Brands</h2>
          <p className="text-xl text-gray-600">
            Discover pieces from the world's most coveted fashion houses
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {[
            "Gucci", "Prada", "Balenciaga", "Valentino", 
            "Cartier", "Chanel", "Dior", "Versace",
            "Saint Laurent", "Hermès", "Nike", "Adidas"
          ].map((brand) => (
            <div 
              key={brand}
              className="text-center p-4 rounded-lg hover:bg-white/50 transition-colors"
            >
              <div className="text-lg font-semibold text-gray-800 tracking-wide">
                {brand}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Elevate Your Style?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join FashionSense today and experience luxury shopping like never before
          </p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="lg" 
            className="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-black rounded"></div>
            <span className="font-semibold">FashionSense</span>
          </div>
          <p>&copy; 2024 FashionSense. Luxury fashion intelligence platform.</p>
        </div>
      </footer>
      
      {/* Revolutionary Features Component */}
      <RevolutionaryFeatures />
    </div>
  );
}