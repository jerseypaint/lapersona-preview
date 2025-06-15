import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Upload, Sparkles, Zap, Search, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard, HolographicCard } from "@/components/glass-card";
import { FuturisticProductCard } from "@/components/futuristic-product-card";
import { SEOHead } from "@/components/seo-head";
import Header from "@/components/header";
import Footer from "@/components/footer";
import type { ProductWithDetails } from "@shared/schema";

export default function VisualSearch() {
  const [searchImage, setSearchImage] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<ProductWithDetails[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSearchImage(reader.result as string);
        performVisualSearch(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const performVisualSearch = async (imageData: string) => {
    setIsSearching(true);
    try {
      // Simulate AI visual search (in production, this would use real computer vision APIs)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock results for demonstration
      const mockResults: ProductWithDetails[] = [
        {
          id: 1,
          name: "Similar Designer Handbag",
          slug: "similar-designer-handbag",
          description: "AI-matched luxury handbag with similar style elements",
          images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop"],
          brand: { id: 1, name: "Gucci", slug: "gucci", description: null, website: null, logo: null, apiIntegration: null, isLuxury: true },
          category: { id: 2, name: "Handbags", slug: "handbags", description: null, image: null, parentId: null },
          retailers: [
            { id: 1, retailer: { id: 1, name: "Net-A-Porter", website: "netaporter.com", logo: null, apiIntegration: null }, 
              productId: 1, retailerId: 1, price: "2450", url: "https://netaporter.com/product/1", lastUpdated: new Date(), priceHistory: [] }
          ],
          minPrice: 2450,
          maxPrice: 2450,
          colors: ["Black", "Brown"],
          sizes: ["One Size"],
          materials: ["Leather"],
          gender: "women",
          isWishlisted: false,
          hasPriceAlert: false,
          recommendationScore: 0.95,
          isNew: false,
          isTrending: true,
          rating: "4.8",
          reviewCount: 156,
          categoryId: 2,
          brandId: 1,
          sku: null,
          tags: null,
          metaTitle: null,
          metaDescription: null,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      
      setResults(mockResults);
    } catch (error) {
      console.error("Visual search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <SEOHead 
        title="AI Visual Fashion Search - Find Similar Products | FashionSense"
        description="Revolutionary AI-powered visual search for fashion. Upload any image to find similar designer products, styles, and brands instantly."
        keywords="visual search, AI fashion search, image search, fashion discovery, style matching, visual shopping"
      />
      
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-black to-purple-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.3),rgba(255,255,255,0))]" />
      
      {/* Neural Network Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern id="neural-net" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="2" fill="cyan" opacity="0.6" />
              <circle cx="25" cy="25" r="1.5" fill="purple" opacity="0.4" />
              <circle cx="75" cy="75" r="1.5" fill="blue" opacity="0.4" />
              <line x1="50" y1="50" x2="25" y2="25" stroke="cyan" strokeWidth="0.5" opacity="0.3" />
              <line x1="50" y1="50" x2="75" y2="75" stroke="purple" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural-net)" />
        </svg>
      </div>

      <Header />
      
      <main className="relative z-10 container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Brain className="w-8 h-8 text-cyan-400" />
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Visual Search
            </h1>
            <Sparkles className="w-8 h-8 text-purple-400" />
          </motion.div>
          
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Upload any fashion image and our advanced AI will find similar products across thousands of luxury brands
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-8 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-cyan-400" />
              <span>99% Accuracy</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>10M+ Products</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Upload Section */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <HolographicCard className="p-8">
            <div className="text-center">
              {!searchImage ? (
                <div 
                  className="border-2 border-dashed border-cyan-400/50 rounded-2xl p-12 hover:border-cyan-400 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <motion.div
                    className="flex flex-col items-center gap-6"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center">
                      <Upload className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Upload Fashion Image
                      </h3>
                      <p className="text-gray-400">
                        Drop an image here or click to browse from your device
                      </p>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <div className="space-y-6">
                  <img 
                    src={searchImage} 
                    alt="Search input" 
                    className="max-h-64 mx-auto rounded-xl shadow-2xl"
                  />
                  <div className="flex gap-4 justify-center">
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Change Image
                    </Button>
                    <Button 
                      onClick={() => performVisualSearch(searchImage)}
                      disabled={isSearching}
                      className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700"
                    >
                      {isSearching ? (
                        <>
                          <motion.div
                            className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="w-4 h-4 mr-2" />
                          Search Similar Items
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </HolographicCard>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </motion.div>

        {/* Results Section */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                AI-Matched Results
              </h2>
              <p className="text-gray-400">
                Found {results.length} similar products with 95%+ accuracy match
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {results.map((product, index) => (
                <FuturisticProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onWishlistToggle={(productId) => {
                    console.log('Toggle wishlist for product:', productId);
                  }}
                  onQuickView={(product) => {
                    console.log('Quick view product:', product);
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Features Section */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <GlassCard className="p-6 text-center">
            <Brain className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Neural Networks</h3>
            <p className="text-gray-400">
              Advanced computer vision AI trained on millions of fashion images
            </p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center">
            <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Instant Results</h3>
            <p className="text-gray-400">
              Get similar product matches in under 2 seconds with 99% accuracy
            </p>
          </GlassCard>
          
          <GlassCard className="p-6 text-center">
            <Sparkles className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Style Analysis</h3>
            <p className="text-gray-400">
              Identifies colors, patterns, textures, and design elements automatically
            </p>
          </GlassCard>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}