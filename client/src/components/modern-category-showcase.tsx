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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: [0.21, 1.11, 0.81, 0.99]
                }}
                className="group"
                onMouseEnter={() => setHoveredCard(category.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="premium-category-card sophisticated-glow h-full">
                  {/* Image */}
                  <div className="relative h-48 mb-6 rounded-xl overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    
                    {/* Icon Overlay */}
                    <div className="absolute top-4 right-4 w-12 h-12 gradient-monochrome rounded-full flex items-center justify-center text-white shadow-lg">
                      {category.icon}
                    </div>
                    
                    {/* Item Count Badge */}
                    <Badge className="absolute bottom-4 left-4 glass-minimal text-gray-800 font-semibold">
                      {category.itemCount}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="elegant-heading text-2xl mb-2 group-hover:monochrome-text transition-all duration-300">
                        {category.name}
                      </h3>
                      <p className="premium-text leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    {/* Featured Brands */}
                    <div className="flex flex-wrap gap-2">
                      {category.featured.map((brand) => (
                        <span
                          key={brand}
                          className="px-3 py-1 bg-gray-800 text-white text-sm font-semibold rounded-full shadow-sm"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>

                    {/* Action Button */}
                    <Link href={`/products?category=${category.id}`}>
                      <Button 
                        className="w-full gradient-monochrome text-white font-semibold py-3 rounded-xl elegant-hover shadow-lg border-0 group-hover:shadow-xl transition-all duration-300"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className={`w-5 h-5 ml-2 transition-transform duration-300 ${hoveredCard === category.id ? 'translate-x-1' : ''}`} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-16"
          >
            <p className="premium-text text-lg text-gray-800 mb-8 font-semibold">
              Can't find what you're looking for? Explore all categories
            </p>
            <Link href="/products">
              <Button className="gradient-monochrome text-white font-semibold px-12 py-4 rounded-xl text-lg elegant-hover shadow-xl">
                View All Products
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}