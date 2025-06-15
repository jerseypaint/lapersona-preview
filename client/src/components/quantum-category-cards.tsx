import { motion } from "framer-motion";
import { Crown, Watch, Eye, Diamond, Star, Shirt, Sparkles, Zap } from "lucide-react";
import { HolographicCard } from "./glass-card";

interface CategoryData {
  id: string;
  name: string;
  icon: React.ReactNode;
  brands: string;
  itemCount: string;
  gradient: string;
  glowColor: string;
  description: string;
}

const categories: CategoryData[] = [
  {
    id: "haute-couture",
    name: "Haute Couture",
    icon: <Crown className="w-8 h-8" />,
    brands: "Chanel • Dior",
    itemCount: "1250+ curated pieces",
    gradient: "from-purple-600 via-pink-600 to-red-500",
    glowColor: "purple-500/30",
    description: "Transcendent luxury fashion from legendary ateliers"
  },
  {
    id: "timepieces",
    name: "Timepieces",
    icon: <Watch className="w-8 h-8" />,
    brands: "Rolex • Patek",
    itemCount: "850+ curated pieces",
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    glowColor: "blue-500/30",
    description: "Horological masterpieces that define temporal elegance"
  },
  {
    id: "eyewear",
    name: "Eyewear",
    icon: <Eye className="w-8 h-8" />,
    brands: "Gucci • Tom Ford",
    itemCount: "450+ curated pieces",
    gradient: "from-emerald-600 via-green-500 to-lime-400",
    glowColor: "emerald-500/30",
    description: "Visionary designs that reshape optical perception"
  },
  {
    id: "fine-jewelry",
    name: "Fine Jewelry",
    icon: <Diamond className="w-8 h-8" />,
    brands: "Cartier • Tiffany",
    itemCount: "950+ curated pieces",
    gradient: "from-amber-500 via-yellow-400 to-orange-400",
    glowColor: "amber-500/30",
    description: "Crystalline perfection in precious metal symphonies"
  },
  {
    id: "footwear",
    name: "Footwear",
    icon: <Star className="w-8 h-8" />,
    brands: "Louboutin • Manolo",
    itemCount: "1800+ curated pieces",
    gradient: "from-rose-600 via-pink-500 to-fuchsia-400",
    glowColor: "rose-500/30",
    description: "Architectural foundations for elevated existence"
  },
  {
    id: "leather-goods",
    name: "Leather Goods",
    icon: <Shirt className="w-8 h-8" />,
    brands: "Hermès • Bottega",
    itemCount: "2200+ curated pieces",
    gradient: "from-orange-600 via-red-500 to-pink-500",
    glowColor: "orange-500/30",
    description: "Artisanal leather craftsmanship at molecular precision"
  },
  {
    id: "ready-to-wear",
    name: "Ready-to-Wear",
    icon: <Sparkles className="w-8 h-8" />,
    brands: "Versace • Armani",
    itemCount: "3500+ curated pieces",
    gradient: "from-indigo-600 via-purple-500 to-pink-500",
    glowColor: "indigo-500/30",
    description: "Prêt-à-porter collections redefining modern elegance"
  },
  {
    id: "avant-garde",
    name: "Avant-Garde",
    icon: <Zap className="w-8 h-8" />,
    brands: "Comme des Garçons",
    itemCount: "250+ curated pieces",
    gradient: "from-slate-600 via-gray-500 to-zinc-400",
    glowColor: "slate-500/30",
    description: "Experimental fashion beyond conventional dimensions"
  }
];

interface QuantumCategoryCardsProps {
  onCategorySelect?: (categoryId: string) => void;
}

export function QuantumCategoryCards({ onCategorySelect }: QuantumCategoryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 0.8, 
            delay: index * 0.1,
            type: "spring",
            stiffness: 100
          }}
          whileHover={{ 
            scale: 1.05, 
            rotateY: 8,
            transition: { duration: 0.3 }
          }}
          onClick={() => onCategorySelect?.(category.id)}
          className="cursor-pointer group"
        >
          <div className="h-80 p-0 overflow-hidden relative bg-gradient-to-br from-black/90 via-gray-900/50 to-black/90 backdrop-blur-2xl rounded-2xl border border-white/10 group-hover:border-cyan-400/30 transition-all duration-700">
            {/* Quantum Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-15 group-hover:opacity-25 transition-opacity duration-700`} />
            
            {/* Advanced Neural Network Pattern */}
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
              <svg className="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="none">
                <defs>
                  <pattern id={`neural-${category.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="4" cy="4" r="1" fill="currentColor" opacity="0.4">
                      <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="36" cy="36" r="1" fill="currentColor" opacity="0.4">
                      <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <line x1="4" y1="4" x2="36" y2="36" stroke="currentColor" strokeWidth="0.5" opacity="0.3">
                      <animate attributeName="opacity" values="0.1;0.5;0.1" dur="4s" repeatCount="indefinite" />
                    </line>
                    <circle cx="20" cy="20" r="0.5" fill="currentColor" opacity="0.6" />
                  </pattern>
                  <radialGradient id={`glow-${category.id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="100%" height="100%" fill={`url(#neural-${category.id})`} />
                <rect width="100%" height="100%" fill={`url(#glow-${category.id})`} opacity="0.2" />
              </svg>
            </div>

            {/* Scanline Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-8"
              animate={{ y: [0, 320, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            {/* Holographic Glow Effect */}
            <div className={`absolute inset-0 bg-${category.glowColor} blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-40`} />
            
            {/* Corner Data Streams */}
            <div className="absolute top-3 left-3">
              <div className="flex space-x-1">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 h-1 bg-cyan-400/60 rounded-full"
                    animate={{ 
                      scale: [0.5, 1, 0.5],
                      opacity: [0.3, 1, 0.3] 
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: i * 0.3 
                    }}
                  />
                ))}
              </div>
            </div>
            
            <div className="absolute top-3 right-3">
              <motion.div 
                className="text-[8px] font-mono text-cyan-400/70 tracking-widest"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                QNTM
              </motion.div>
            </div>
            
            {/* Content Container */}
            <div className="relative z-10 h-full flex flex-col justify-between p-6">
              {/* Header Section */}
              <div className="flex items-start justify-between">
                <motion.div 
                  className="text-white/90 group-hover:text-white transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {category.icon}
                </motion.div>
                
                <motion.div
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Main Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-thin text-white mb-2 tracking-[0.2em] uppercase font-mono">
                    {category.name.replace(/[\s-]/g, '')}
                  </h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" />
                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-mono">
                      {category.brands.replace(/\s/g, '').toUpperCase()}
                    </p>
                  </div>
                </div>
                
                <div className="relative">
                  <p className="text-[10px] text-gray-500 leading-[1.6] font-mono tracking-wide opacity-80">
                    {category.description.toUpperCase()}
                  </p>
                  <div className="absolute -left-2 top-0 w-px h-full bg-gradient-to-b from-cyan-400/50 to-transparent" />
                </div>
              </div>

              {/* Footer Section */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">
                    QTY
                  </span>
                  <span className="text-xs text-cyan-400 font-mono tracking-wide">
                    {category.itemCount.split(' ')[0]}
                  </span>
                </div>
                
                <motion.div
                  className="flex items-center space-x-2 text-white/60 group-hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                >
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-0.5 h-0.5 bg-current rounded-full"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ 
                          duration: 1.5, 
                          repeat: Infinity, 
                          delay: i * 0.2 
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase">ACCESS</span>
                  <motion.div
                    className="w-4 h-4 border border-current rounded-sm flex items-center justify-center"
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-1 h-1 bg-current rounded-full" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Quantum Particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/20 rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      x: [0, 20, -20, 0],
                      y: [0, -20, 20, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Holographic Border */}
            <div className="absolute inset-0 rounded-xl border border-white/10 group-hover:border-white/30 transition-colors duration-500" />
            
            {/* Corner Accents */}
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white/20 group-hover:border-white/40 transition-colors duration-300" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white/20 group-hover:border-white/40 transition-colors duration-300" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}