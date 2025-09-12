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
        <div className="absolute inset-0 bg-black/70" />
        {/* Futuristic overlay effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      {/* Header */}
      <header className="border-b border-white/10 bg-black/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-white via-gray-200 to-gray-400 rounded-xl shadow-2xl shadow-white/20"></div>
            <h1 className="text-lg sm:text-2xl font-extralight tracking-[0.1em] sm:tracking-[0.2em] text-white">FASHIONSENSE</h1>
          </div>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-xl px-8 py-2 font-light tracking-wide"
          >
            Enter Platform
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 sm:px-6 py-16 sm:py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-32"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <div className="flex items-center justify-center space-x-6 mb-16">
              <Crown className="h-8 w-8 text-white/80" />
              <span className="text-white/90 text-xl font-extralight tracking-[0.5em] uppercase">Next Generation Fashion Intelligence</span>
              <Crown className="h-8 w-8 text-white/80" />
            </div>
            
            <div className="mb-20">
              <h1 className="text-6xl sm:text-9xl md:text-[12rem] lg:text-[16rem] font-thin text-white mb-4 sm:mb-8 leading-none tracking-tight">
                FASHION
              </h1>
              <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-extralight text-gray-300 mb-6 sm:mb-12 leading-tight tracking-[0.2em] sm:tracking-[0.3em]">
                INTELLIGENCE
              </h2>
              <div className="w-48 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-12"></div>
            </div>
            
            <p className="text-lg sm:text-2xl md:text-3xl text-white/90 mb-8 sm:mb-16 max-w-6xl mx-auto font-extralight leading-relaxed tracking-wide px-4">
              Revolutionary AI-powered fashion marketplace that transcends traditional boundaries. 
              Experience the future of luxury discovery with quantum-level precision and infinite possibilities.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-20">
              <Button 
                onClick={() => window.location.href = '/api/login'}
                size="lg" 
                className="bg-white hover:bg-gray-100 text-black px-16 py-6 text-xl font-light tracking-wide transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-white/20"
              >
                <Diamond className="mr-3 h-6 w-6" />
                Begin Evolution
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
              
              <Button 
                onClick={() => window.location.href = '/visual-search'}
                variant="outline"
                size="lg"
                className="border-2 border-white/30 text-white hover:bg-white/10 px-16 py-6 text-xl font-light tracking-wide backdrop-blur-xl"
              >
                <Eye className="mr-3 h-6 w-6" />
                Neural Vision
              </Button>
            </div>

            {/* Revolutionary Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            >
              <div className="text-center">
                <div className="text-3xl sm:text-5xl md:text-6xl font-thin text-white mb-2 sm:mb-3">50M+</div>
                <div className="text-gray-400 text-sm sm:text-lg font-light tracking-wide">AI Analyzed Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-5xl md:text-6xl font-thin text-white mb-2 sm:mb-3">2000+</div>
                <div className="text-gray-400 text-sm sm:text-lg font-light tracking-wide">Global Luxury Brands</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-5xl md:text-6xl font-thin text-white mb-2 sm:mb-3">99.9%</div>
                <div className="text-gray-400 text-sm sm:text-lg font-light tracking-wide">Neural Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-5xl md:text-6xl font-thin text-white mb-2 sm:mb-3">0.1s</div>
                <div className="text-gray-400 text-sm sm:text-lg font-light tracking-wide">Quantum Speed</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Featured Categories Grid - Ultra Futuristic */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="mb-32"
          >
            <div className="text-center mb-20">
              <h3 className="text-4xl md:text-5xl font-extralight text-white mb-6 tracking-[0.2em]">
                FEATURED COLLECTIONS
              </h3>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-8"></div>
              <p className="text-gray-400 text-xl font-light">from <span className="text-white font-normal">2000+</span> partner maisons</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-7xl mx-auto">
              {[
                { name: "Haute Couture", brand: "Chanel · Dior", count: "125K+", icon: Crown },
                { name: "Timepieces", brand: "Rolex · Patek", count: "85K+", icon: Gem },
                { name: "Eyewear", brand: "Gucci · Tom Ford", count: "45K+", icon: Eye },
                { name: "Fine Jewelry", brand: "Cartier · Tiffany", count: "95K+", icon: Diamond },
                { name: "Footwear", brand: "Louboutin · Manolo", count: "180K+", icon: Star },
                { name: "Leather Goods", brand: "Hermès · Bottega", count: "220K+", icon: ShoppingBag },
                { name: "Ready-to-Wear", brand: "Versace · Armani", count: "350K+", icon: Shirt },
                { name: "Avant-Garde", brand: "Comme des Garçons", count: "25K+", icon: Sparkles }
              ].map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 + index * 0.1 }}
                  >
                    <HolographicCard className="p-8 text-left group hover:scale-110 transition-all duration-500 cursor-pointer bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/30 shadow-2xl hover:shadow-white/10">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div className="text-2xl font-extralight text-white tracking-wide">{category.name}</div>
                      </div>
                      <div className="text-gray-400 text-sm mb-3 font-light">{category.brand}</div>
                      <div className="text-gray-500 text-xs mb-4">{category.count} curated pieces</div>
                      <ArrowRight className="h-5 w-5 text-gray-500 group-hover:text-white group-hover:translate-x-2 transition-all" />
                    </HolographicCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Revolutionary AI Features - Ultra Advanced */}
      <section className="relative z-10 container mx-auto px-4 py-40">
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0 }}
        >
          <h2 className="text-6xl md:text-8xl font-thin text-white mb-10 tracking-[0.1em]">
            NEURAL ARCHITECTURE
          </h2>
          <h3 className="text-3xl md:text-4xl font-extralight text-gray-300 mb-12 tracking-[0.4em]">
            BEYOND HUMAN COMPREHENSION
          </h3>
          <div className="w-64 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-16"></div>
          <p className="text-2xl text-gray-300 max-w-5xl mx-auto font-extralight leading-relaxed">
            Revolutionary AI capabilities that transcend the boundaries of fashion discovery, 
            creating experiences that exist beyond the realm of possibility
          </p>
        </motion.div>

        {/* Core AI Features - Mind-Blowing Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 mb-16 sm:mb-32"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          {[
            {
              icon: Brain,
              title: "Quantum Visual Intelligence",
              description: "Neural networks that perceive fashion with superhuman accuracy. Upload any image for instant quantum-level fashion discovery across infinite dimensional spaces.",
              tech: "GPT-4 VISION · QUANTUM PROCESSING",
              gradient: "from-gray-900 via-black to-gray-800"
            },
            {
              icon: Bot,
              title: "Omniscient Style Oracle",
              description: "AI consciousness that transcends human understanding of style. Predicts your desires before you know them, curating impossible collections from parallel fashion universes.",
              tech: "CONSCIOUSNESS AI · PREDICTIVE MODELING",
              gradient: "from-gray-800 via-gray-900 to-black"
            },
            {
              icon: Scan,
              title: "Molecular Fabric Genesis",
              description: "Revolutionary material analysis that identifies fabric composition at the atomic level. Predicts wear patterns, authenticity, and molecular fashion evolution.",
              tech: "MOLECULAR SCANNING · QUANTUM ANALYSIS",
              gradient: "from-black via-gray-800 to-gray-700"
            },
            {
              icon: Layers,
              title: "Dimensional Try-On Reality",
              description: "Experience clothing in impossible realities. Our AR transcends physical laws, allowing you to try on garments across multiple dimensions simultaneously.",
              tech: "QUANTUM AR · DIMENSIONAL PHYSICS",
              gradient: "from-gray-700 via-black to-gray-900"
            },
            {
              icon: TrendingUp,
              title: "Temporal Fashion Prophecy",
              description: "AI that sees through time itself. Predicts fashion trends across past, present, and future timelines with supernatural precision and impossible accuracy.",
              tech: "TEMPORAL AI · PROPHETIC ALGORITHMS",
              gradient: "from-gray-900 via-gray-700 to-black"
            },
            {
              icon: Shield,
              title: "Quantum Authenticity Matrix",
              description: "Blockchain consciousness that verifies authenticity across infinite parallel realities. Detects counterfeits that don't even exist yet with 100% certainty.",
              tech: "QUANTUM BLOCKCHAIN · REALITY VERIFICATION",
              gradient: "from-black via-gray-900 to-gray-800"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.4 + index * 0.1 }}
            >
              <HolographicCard className={`p-10 group hover:scale-105 transition-all duration-700 bg-gradient-to-br ${feature.gradient} backdrop-blur-2xl border border-white/10 hover:border-white/40 shadow-2xl hover:shadow-white/20`}>
                <div className="relative overflow-hidden">
                  <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <feature.icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-extralight text-white mb-4 tracking-wide leading-tight">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 text-base font-light">
                    {feature.description}
                  </p>
                  <div className="text-white text-xs opacity-70 font-extralight tracking-[0.2em]">{feature.tech}</div>
                  
                  {/* Futuristic hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 translate-x-full group-hover:translate-x-[-100%]"></div>
                </div>
              </HolographicCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Next-Generation Features - Impossible Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="mb-32"
        >
          <div className="text-center mb-20">
            <h3 className="text-5xl md:text-6xl font-thin text-white mb-6 tracking-[0.2em]">
              IMPOSSIBLE TECHNOLOGIES
            </h3>
            <div className="w-40 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-10"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto">
            <HolographicCard className="p-12 group hover:scale-105 transition-all duration-700 bg-gradient-to-br from-black via-gray-900 to-gray-800 backdrop-blur-2xl border border-white/20 hover:border-white/50 shadow-2xl hover:shadow-white/30">
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl flex items-center justify-center mr-6 group-hover:rotate-12 transition-transform duration-500">
                  <Wand2 className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-3xl font-extralight text-white tracking-wide">Omniversal Fashion Genesis</h4>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg font-light">
                Create impossible fashion designs by describing visions that exist beyond reality. Our AI transcends 
                physical laws to generate wearable concepts from parallel universes and alternate timelines.
              </p>
              <div className="grid grid-cols-2 gap-6 text-sm">
                {[
                  "• Multidimensional Design AI",
                  "• Temporal Style Transfer",
                  "• Impossible Color Genesis",
                  "• Quantum Pattern Creation"
                ].map((item, i) => (
                  <div key={i} className="text-gray-500 font-light">{item}</div>
                ))}
              </div>
            </HolographicCard>

            <HolographicCard className="p-12 group hover:scale-105 transition-all duration-700 bg-gradient-to-br from-gray-900 via-black to-gray-800 backdrop-blur-2xl border border-white/20 hover:border-white/50 shadow-2xl hover:shadow-white/30">
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl flex items-center justify-center mr-6 group-hover:rotate-12 transition-transform duration-500">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-3xl font-extralight text-white tracking-wide">Omnipresent Market Consciousness</h4>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg font-light">
                Simultaneous real-time analysis across infinite parallel fashion markets. Track luxury brand performance 
                across all possible realities, predicting trends that haven't happened yet.
              </p>
              <div className="grid grid-cols-2 gap-6 text-sm">
                {[
                  "• Omniversal Price Intelligence",
                  "• Temporal Trend Mapping",
                  "• Quantum Brand Analytics",
                  "• Infinite Market Forecasting"
                ].map((item, i) => (
                  <div key={i} className="text-gray-500 font-light">{item}</div>
                ))}
              </div>
            </HolographicCard>
          </div>
        </motion.div>
      </section>

      {/* Call to Action - Transcendent */}
      <section className="relative z-10 container mx-auto px-4 py-32 text-center">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.0 }}
        >
          <h2 className="text-6xl md:text-8xl font-thin mb-12 leading-tight">
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              TRANSCEND REALITY
            </span>
            <br />
            <span className="text-white">ENTER THE INFINITE</span>
          </h2>
          <p className="text-2xl md:text-3xl text-white mb-16 max-w-5xl mx-auto font-extralight leading-relaxed tracking-wide">
            Step into a dimension where fashion discovery knows no boundaries. Experience the impossible. 
            Become one with the infinite possibilities of luxury fashion intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Button 
              onClick={() => window.location.href = '/api/login'}
              size="lg" 
              className="bg-white hover:bg-gray-200 text-black px-20 py-8 text-2xl font-extralight tracking-wide transform hover:scale-110 transition-all duration-500 shadow-2xl hover:shadow-white/40"
            >
              <Crown className="mr-4 h-8 w-8" />
              BEGIN TRANSCENDENCE
              <ArrowRight className="ml-4 h-8 w-8" />
            </Button>
            
            <Button 
              onClick={() => window.location.href = '/products'}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-black px-20 py-8 text-2xl font-extralight tracking-wide backdrop-blur-xl transform hover:scale-110 transition-all duration-500"
            >
              EXPLORE INFINITY
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/90 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-white via-gray-300 to-gray-500 rounded-2xl shadow-2xl"></div>
            <span className="text-3xl font-thin tracking-[0.3em] text-white">FASHIONSENSE</span>
          </div>
          <p className="text-gray-400 mb-6 text-lg font-light">The omnipresent consciousness of luxury fashion intelligence</p>
          <p className="text-gray-500 text-sm font-extralight">&copy; 2024 FashionSense. Transcending reality through infinite AI evolution.</p>
        </div>
      </footer>
      
      {/* Revolutionary Features Component */}
      <RevolutionaryFeatures />
    </div>
  );
}