import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Heart, Bell, Zap, Camera, Users, Shirt, Sparkles, Brain, Search, Eye, Palette, ShoppingBag, TrendingUp, Globe, Shield, Cpu, Target, Diamond, Wand2, Scan, Bot, Layers, Headphones, Award, Crown, Gem } from "lucide-react";
import { motion } from "framer-motion";
import { SEOHead } from "@/components/seo-head";
import { GlassCard, HolographicCard } from "@/components/glass-card";
import RevolutionaryFeatures from "@/components/revolutionary-features";
import videoBackground from "@assets/AdobeStock_429063991 (1)_1750017915775.mov";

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
      
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={videoBackground} type="video/mp4" />
        </video>
        {/* Black overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Header */}
      <header className="border-b border-white/20 bg-black/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg"></div>
            <h1 className="text-2xl font-bold tracking-tight text-white">FashionSense</h1>
          </div>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-white hover:bg-gray-200 text-black px-6 py-2 font-semibold"
          >
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-4 mb-12">
              <Crown className="h-6 w-6 text-white" />
              <span className="text-white text-lg font-light tracking-widest uppercase">Luxury Fashion Intelligence</span>
              <Crown className="h-6 w-6 text-white" />
            </div>
            
            <div className="mb-16">
              <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-extralight text-white mb-6 leading-none tracking-tight">
                FASHION
              </h1>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-thin text-gray-300 mb-8 leading-tight tracking-[0.2em]">
                INTELLIGENCE
              </h2>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-8"></div>
            </div>
            
            <p className="text-xl md:text-2xl text-white mb-12 max-w-5xl mx-auto font-light leading-relaxed tracking-wide">
              The world's most sophisticated AI-powered fashion marketplace with comprehensive 
              global coverage and revolutionary visual discovery technology.
            </p>
          </motion.div>

          {/* Featured Categories Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-20"
          >
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-light text-white mb-4 tracking-wide">
                Featured Categories
              </h3>
              <div className="w-24 h-px bg-gray-400 mx-auto mb-8"></div>
              <p className="text-gray-400 text-lg font-light">from <span className="text-white font-medium">500+</span> partner stores</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { name: "Designer Handbags", brand: "Chanel", count: "25,000+" },
                { name: "Luxury Watches", brand: "Rolex", count: "18,000+" },
                { name: "Premium Sunglasses", brand: "Gucci", count: "12,000+" },
                { name: "Haute Couture", brand: "Dior", count: "8,500+" },
                { name: "Designer Shoes", brand: "Louboutin", count: "35,000+" },
                { name: "Fine Jewelry", brand: "Cartier", count: "15,000+" },
                { name: "Luxury Accessories", brand: "Hermès", count: "22,000+" },
                { name: "Exclusive Collections", brand: "Versace", count: "5,000+" }
              ].map((category, index) => (
                <HolographicCard key={index} className="p-6 text-left group hover:scale-105 transition-all duration-300 cursor-pointer">
                  <div className="text-lg font-light text-white mb-1">{category.name}</div>
                  <div className="text-gray-400 text-sm mb-2">{category.brand}</div>
                  <div className="text-gray-500 text-xs">{category.count} results</div>
                  <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-white transition-colors mt-3" />
                </HolographicCard>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="bg-white hover:bg-gray-200 text-black px-12 py-4 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Discovery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              onClick={() => window.location.href = '/visual-search'}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-12 py-4 text-lg font-semibold"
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
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">10M+</div>
              <div className="text-gray-400 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400 text-sm">Luxury Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">99%</div>
              <div className="text-gray-400 text-sm">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">2s</div>
              <div className="text-gray-400 text-sm">Search Speed</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Advanced AI Features Grid */}
      <section className="relative z-10 container mx-auto px-4 py-32">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <h2 className="text-5xl md:text-7xl font-extralight text-white mb-8 tracking-wide">
            INTELLIGENCE
          </h2>
          <h3 className="text-2xl md:text-3xl font-light text-gray-300 mb-8 tracking-[0.3em]">
            BEYOND IMAGINATION
          </h3>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-12"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-light leading-relaxed">
            Revolutionary AI-powered capabilities that transform how you discover, experience, and interact with luxury fashion
          </p>
        </motion.div>

        {/* Core AI Features */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-800 to-black rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">Neural Visual Search</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              Advanced computer vision with 99.7% accuracy. Upload any image for instant fashion discovery across millions of products.
            </p>
            <div className="text-white text-xs opacity-60">POWERED BY GPT-4 VISION</div>
          </HolographicCard>

          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Bot className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">AI Style Concierge</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              Personal AI stylist that learns your preferences and curates collections tailored to your unique taste and lifestyle.
            </p>
            <div className="text-white text-xs opacity-60">MACHINE LEARNING ALGORITHMS</div>
          </HolographicCard>

          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-black rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Scan className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">Smart Fabric Scanner</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              Revolutionary material recognition technology that identifies fabric composition, quality, and authenticity from images.
            </p>
            <div className="text-white text-xs opacity-60">PROPRIETARY TECHNOLOGY</div>
          </HolographicCard>

          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-800 to-gray-600 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Layers className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">3D Virtual Try-On</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              Immersive AR technology for realistic virtual fitting experiences. See how garments look and fit before purchasing.
            </p>
            <div className="text-white text-xs opacity-60">AUGMENTED REALITY</div>
          </HolographicCard>

          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-black to-gray-700 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">Predictive Analytics</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              AI-powered trend forecasting that predicts fashion movements, price fluctuations, and market demand patterns.
            </p>
            <div className="text-white text-xs opacity-60">DEEP LEARNING</div>
          </HolographicCard>

          <HolographicCard className="p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-gray-800 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-light text-white mb-3 tracking-wide">Authenticity Guard</h3>
            <p className="text-gray-400 leading-relaxed mb-4 text-sm">
              Blockchain-powered authentication system that verifies luxury product authenticity with 99.9% accuracy.
            </p>
            <div className="text-white text-xs opacity-60">BLOCKCHAIN VERIFICATION</div>
          </HolographicCard>
        </motion.div>

        {/* Next-Generation Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-wide">
              Future Technologies
            </h3>
            <div className="w-32 h-px bg-gray-400 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <HolographicCard className="p-10 group hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-gray-700 to-black rounded-xl flex items-center justify-center mr-4">
                  <Wand2 className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-2xl font-light text-white tracking-wide">AI Fashion Generator</h4>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Create custom fashion designs using generative AI. Describe your vision and watch as our neural networks generate unique, wearable designs tailored to your specifications.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-gray-500">• Text-to-Fashion AI</div>
                <div className="text-gray-500">• Style Transfer Learning</div>
                <div className="text-gray-500">• Color Palette Generation</div>
                <div className="text-gray-500">• Pattern Creation</div>
              </div>
            </HolographicCard>

            <HolographicCard className="p-10 group hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-800 rounded-xl flex items-center justify-center mr-4">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-2xl font-light text-white tracking-wide">Global Market Intelligence</h4>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Real-time fashion market analysis across 50+ countries. Track luxury brand performance, emerging designers, and regional fashion trends with AI-powered insights.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-gray-500">• Price Intelligence</div>
                <div className="text-gray-500">• Trend Mapping</div>
                <div className="text-gray-500">• Brand Analytics</div>
                <div className="text-gray-500">• Market Forecasting</div>
              </div>
            </HolographicCard>
          </div>
        </motion.div>

          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-black rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Style Intelligence</h3>
            <p className="text-gray-300 leading-relaxed">
              Personalized recommendations powered by machine learning that understand your unique fashion taste
            </p>
          </HolographicCard>

          <HolographicCard className="text-center p-8 group hover:scale-105 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-800 to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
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
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              Begin Your Fashion
            </span>
            <br />
            <span className="text-white">Revolution Today</span>
          </h2>
          <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto leading-relaxed">
            Join the future of luxury fashion discovery. Experience AI-powered search, 
            real-time price tracking, and access to millions of products from global retailers.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="bg-white hover:bg-gray-200 text-black px-12 py-4 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Discovery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              onClick={() => window.location.href = '/products'}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-12 py-4 text-lg font-semibold"
            >
              Explore Products
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg"></div>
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