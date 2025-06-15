import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Heart, Bell, Zap, Camera, Users, Shirt, Sparkles, Brain, Search } from "lucide-react";
import { motion } from "framer-motion";
import { SEOHead } from "@/components/seo-head";
import { GlassCard, HolographicCard } from "@/components/glass-card";
import RevolutionaryFeatures from "@/components/revolutionary-features";

export default function Landing() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <SEOHead 
        title="FashionSense - The World's Most Advanced Luxury Fashion Marketplace"
        description="Discover luxury fashion with AI-powered search, visual discovery, and access to millions of products from top designer brands worldwide. Shop Gucci, Chanel, Louis Vuitton and more."
        keywords="luxury fashion, designer brands, fashion marketplace, AI fashion search, visual search, luxury shopping, designer products, fashion discovery"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "FashionSense - Advanced Luxury Fashion Marketplace",
          "description": "Revolutionary AI-driven fashion marketplace with comprehensive product discovery",
          "mainEntity": {
            "@type": "Organization",
            "name": "FashionSense",
            "description": "The world's most advanced luxury fashion marketplace"
          }
        }}
      />
      
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-cyan-900/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.4),rgba(255,255,255,0))]" />
      
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg"></div>
            <h1 className="text-2xl font-bold tracking-tight text-white">FashionSense</h1>
          </div>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-6 py-2"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Brain className="w-12 h-12 text-cyan-400" />
            <Sparkles className="w-8 h-8 text-purple-400" />
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              The Future of
            </span>
            <br />
            <span className="text-white">Luxury Fashion</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Experience the world's most advanced fashion marketplace powered by AI. 
            Discover millions of luxury products with revolutionary visual search, 
            real-time price tracking, and personalized recommendations.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-12 py-4 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Discovery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              onClick={() => window.location.href = '/visual-search'}
              variant="outline"
              size="lg"
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 px-12 py-4 text-lg font-semibold"
            >
              <Camera className="mr-2 h-5 w-5" />
              Try Visual Search
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">10M+</div>
              <div className="text-gray-400 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">500+</div>
              <div className="text-gray-400 text-sm">Luxury Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-pink-400 mb-2">99%</div>
              <div className="text-gray-400 text-sm">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">2s</div>
              <div className="text-gray-400 text-sm">Search Speed</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Revolutionary Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience next-generation fashion discovery with AI-powered tools that go beyond traditional shopping
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">AI Visual Search</h3>
            <p className="text-gray-300 leading-relaxed">
              Upload any image to find similar luxury products with 99% accuracy using advanced computer vision
            </p>
          </HolographicCard>

          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Real-Time Alerts</h3>
            <p className="text-gray-300 leading-relaxed">
              Instant notifications for price drops, new arrivals, and exclusive sales across 500+ luxury brands
            </p>
          </HolographicCard>

          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Style Intelligence</h3>
            <p className="text-gray-300 leading-relaxed">
              Personalized recommendations powered by machine learning that understand your unique fashion taste
            </p>
          </HolographicCard>

          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
              <Search className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Global Discovery</h3>
            <p className="text-gray-300 leading-relaxed">
              Access 10 million+ products from luxury retailers worldwide with instant price comparison
            </p>
          </HolographicCard>
        </motion.div>
      </section>

      {/* Brands Showcase */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Luxury Brands Worldwide
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Access exclusive collections from 500+ premium fashion houses and emerging designers
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          {[
            "Gucci", "Prada", "Balenciaga", "Valentino", 
            "Cartier", "Chanel", "Dior", "Versace",
            "Saint Laurent", "Hermès", "Nike", "Adidas"
          ].map((brand, index) => (
            <GlassCard 
              key={brand}
              className="text-center p-6 group hover:scale-105 transition-all duration-300"
            >
              <div className="text-lg font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors">
                {brand}
              </div>
            </GlassCard>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-4 py-20 text-center">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Begin Your Fashion
            </span>
            <br />
            <span className="text-white">Revolution Today</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join the future of luxury fashion discovery. Experience AI-powered search, 
            real-time price tracking, and access to millions of products from global retailers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-12 py-4 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Discovery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              onClick={() => window.location.href = '/products'}
              variant="outline"
              size="lg"
              className="border-2 border-white/30 text-white hover:bg-white/10 px-12 py-4 text-lg font-semibold"
            >
              Explore Products
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg"></div>
            <span className="text-2xl font-bold text-white">FashionSense</span>
          </div>
          <p className="text-gray-400 mb-4">The world's most advanced luxury fashion marketplace</p>
          <p className="text-gray-500 text-sm">&copy; 2024 FashionSense. Powered by AI and innovation.</p>
        </div>
      </footer>
      
      {/* Revolutionary Features Component */}
      <RevolutionaryFeatures />
    </div>
  );
}