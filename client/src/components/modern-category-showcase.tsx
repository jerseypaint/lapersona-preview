import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

const categories = [
  {
    id: 1,
    name: "Haute Couture",
    description: "Exquisite handcrafted pieces from world-renowned designers",
    itemCount: "2000+ curated pieces",
    gradient: "gradient-electric",
    icon: <Sparkles className="w-6 h-6" />,
    featured: ["Chanel", "Dior", "Versace"],
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 2,
    name: "Timepieces",
    description: "Luxury watches and premium timepieces",
    itemCount: "650+ curated pieces",
    gradient: "gradient-coral",
    icon: <Star className="w-6 h-6" />,
    featured: ["Rolex", "Patek", "Omega"],
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 3,
    name: "Eyewear",
    description: "Designer sunglasses and optical frames",
    itemCount: "450+ curated pieces",
    gradient: "gradient-emerald",
    icon: <TrendingUp className="w-6 h-6" />,
    featured: ["Gucci", "Tom Ford", "Ray-Ban"],
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 4,
    name: "Fine Jewelry",
    description: "Premium jewelry and precious accessories",
    itemCount: "950+ curated pieces",
    gradient: "gradient-gold",
    icon: <Sparkles className="w-6 h-6" />,
    featured: ["Cartier", "Tiffany", "Bulgari"],
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 5,
    name: "Footwear",
    description: "Designer shoes for every occasion",
    itemCount: "1800+ curated pieces",
    gradient: "gradient-ocean",
    icon: <Star className="w-6 h-6" />,
    featured: ["Louboutin", "Manolo", "Jimmy Choo"],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 6,
    name: "Leather Goods",
    description: "Premium bags, wallets, and accessories",
    itemCount: "2200+ curated pieces",
    gradient: "gradient-coral",
    icon: <TrendingUp className="w-6 h-6" />,
    featured: ["Hermès", "Bottega", "Louis Vuitton"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 7,
    name: "Ready-to-Wear",
    description: "Contemporary fashion for modern lifestyles",
    itemCount: "3500+ curated pieces",
    gradient: "gradient-electric",
    icon: <Sparkles className="w-6 h-6" />,
    featured: ["Versace", "Armani", "Prada"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&w=800"
  },
  {
    id: 8,
    name: "Avant-Garde",
    description: "Cutting-edge designs and experimental fashion",
    itemCount: "250+ curated pieces",
    gradient: "gradient-gold",
    icon: <Star className="w-6 h-6" />,
    featured: ["Comme des Garçons", "Issey Miyake", "Yohji Yamamoto"],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&w=800"
  }
];

export default function ModernCategoryShowcase() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <>
      {/* Background Video */}
      <video
        className="video-background"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69fabf10848fc94fa11235abe1e861c97&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
      </video>
      <div className="video-overlay"></div>

      <section className="relative py-24 z-10 neural-network">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
            className="text-center mb-20"
          >
            <h2 className="futuristic-heading text-6xl md:text-8xl mb-8 tracking-wider">
              DISCOVER CATEGORIES
            </h2>
            <p className="cyber-text text-2xl max-w-4xl mx-auto leading-relaxed">
              Enter the future of luxury fashion. Each category represents a quantum leap in style and innovation.
            </p>
          </motion.div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 100, rotateY: -30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                transition={{ 
                  duration: 1.2, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 80
                }}
                className="group futuristic-hover"
                onMouseEnter={() => setHoveredCard(category.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="holographic-card quantum-border h-full p-8">
                  {/* Image */}
                  <div className="relative h-56 mb-8 rounded-2xl overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 filter group-hover:brightness-125 group-hover:saturate-150"
                    />
                    
                    {/* Holographic Scan Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 translate-x-full group-hover:-translate-x-full transition-all duration-1500"></div>
                    
                    {/* Neural Grid Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Icon Overlay */}
                    <div className="absolute top-4 right-4 w-16 h-16 cyber-gradient rounded-full flex items-center justify-center text-white shadow-2xl border-2 border-cyan-400/50 group-hover:animate-spin">
                      {category.icon}
                    </div>
                    
                    {/* Item Count Badge */}
                    <Badge className="absolute bottom-4 left-4 quantum-gradient text-white font-bold px-4 py-2 rounded-full border border-cyan-400/50 shadow-lg">
                      {category.itemCount}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="hologram-text text-3xl mb-4 group-hover:neon-text transition-all duration-500">
                        {category.name}
                      </h3>
                      <p className="cyber-text text-lg leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    {/* Featured Brands */}
                    <div className="flex flex-wrap gap-3">
                      {category.featured.map((brand, brandIndex) => (
                        <motion.span
                          key={brand}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + brandIndex * 0.05 }}
                          className="px-4 py-2 cyber-gradient text-white text-sm font-bold rounded-full shadow-xl border border-cyan-400/50 hover:scale-110 transition-transform duration-300"
                        >
                          {brand}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <Link href={`/products?category=${category.id}`}>
                      <Button 
                        className="w-full cyber-gradient text-white font-bold py-4 rounded-2xl futuristic-hover shadow-2xl border-2 border-cyan-400/50 group-hover:border-pink-400/50 transition-all duration-500 text-lg tracking-wider"
                      >
                        <span className="group-hover:neon-text">ENTER MATRIX</span>
                        <ArrowRight className={`w-6 h-6 ml-3 transition-all duration-500 ${hoveredCard === category.id ? 'translate-x-2 rotate-12' : ''}`} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 1.0, type: "spring" }}
            className="text-center mt-24 relative"
          >
            {/* Neural Network Background */}
            <div className="absolute inset-0 -m-8 rounded-3xl neural-network"></div>
            
            <div className="relative z-10 p-12">
              <p className="cyber-text text-2xl mb-10 max-w-2xl mx-auto">
                QUANTUM LEAP INTO THE FUTURE OF FASHION
              </p>
              <Link href="/products">
                <Button className="cyber-gradient text-white font-bold px-16 py-6 rounded-3xl text-2xl tracking-widest futuristic-hover shadow-2xl border-4 border-cyan-400/50 hover:border-pink-400/50 transition-all duration-700">
                  <span className="hologram-text">ENTER THE MATRIX</span>
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <ArrowRight className="w-8 h-8 ml-4" />
                  </motion.div>
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}