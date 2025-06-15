import { motion } from "framer-motion";
import { Sparkles, Zap, Brain } from "lucide-react";
import { QuantumCategoryCards } from "@/components/quantum-category-cards";
import { SEOHead } from "@/components/seo-head";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Categories() {
  const handleCategorySelect = (categoryId: string) => {
    // Navigate to products page with category filter
    window.location.href = `/products?category=${categoryId}`;
  };

  return (
    <>
      <SEOHead 
        title="Luxury Categories - FashionSense"
        description="Explore curated luxury fashion categories with quantum-powered discovery. From haute couture to avant-garde designs."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <Header />
        
        {/* Hero Section */}
        <section className="relative pt-32 pb-16">
          {/* Quantum Background Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-cyan-900/20 animate-pulse" />
            
            {/* Neural Network Grid */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-12 gap-4 h-full">
                {[...Array(144)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="border border-white/5"
                    animate={{
                      opacity: [0.1, 0.3, 0.1],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-8"
            >
              <div className="flex items-center justify-center mb-8">
                <motion.div
                  className="relative w-20 h-20 mr-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 animate-pulse" />
                  <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
                    <Brain className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div className="absolute -inset-2 rounded-full border border-cyan-400/30 animate-ping" />
                </motion.div>
                <div className="text-left">
                  <div className="relative">
                    <h1 className="text-6xl md:text-8xl font-thin text-transparent bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text mb-3 tracking-[0.15em] font-mono uppercase">
                      QNTM
                    </h1>
                    <div className="absolute inset-0 text-6xl md:text-8xl font-thin text-cyan-400/20 blur-sm tracking-[0.15em] font-mono uppercase">
                      QNTM
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-px bg-gradient-to-r from-cyan-400 to-transparent" />
                    <p className="text-sm text-gray-400 font-mono tracking-[0.3em] uppercase">
                      LUXURY.CATEGORIES.SYS
                    </p>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
              
              <motion.p 
                className="text-lg text-gray-300 max-w-3xl mx-auto font-light leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                Navigate through dimensionally-curated luxury collections with neural-powered precision. 
                Each category represents a transcendent realm of fashion excellence, algorithmically organized 
                for maximum aesthetic resonance.
              </motion.p>
            </motion.div>

            {/* Quantum Metrics */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="text-center">
                <div className="text-3xl font-extralight text-cyan-400 mb-2">12,000+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Curated Pieces</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extralight text-purple-400 mb-2">8</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Luxury Categories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-extralight text-pink-400 mb-2">99.7%</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Neural Accuracy</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <QuantumCategoryCards onCategorySelect={handleCategorySelect} />
            </motion.div>
          </div>
        </section>

        {/* Advanced Features Section */}
        <section className="relative py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h2 className="text-4xl font-extralight text-white mb-4 tracking-wide">
                NEURAL CATEGORY INTELLIGENCE
              </h2>
              <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
                Each category is powered by quantum algorithms that understand luxury fashion 
                at a molecular level, ensuring perfect curation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Sparkles className="w-8 h-8" />,
                  title: "Holographic Visualization",
                  description: "Experience categories through dimensional interfaces that adapt to your neural patterns"
                },
                {
                  icon: <Zap className="w-8 h-8" />,
                  title: "Quantum Filtering",
                  description: "Instantaneous category refinement using parallel universe search algorithms"
                },
                {
                  icon: <Brain className="w-8 h-8" />,
                  title: "Predictive Curation",
                  description: "AI anticipates your category preferences before conscious thought formation"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl rounded-2xl p-8 border border-white/10 group-hover:border-white/20 transition-all duration-500">
                    <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-light text-white mb-3 tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Holographic glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}