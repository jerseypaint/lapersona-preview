import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Upload, Sparkles, Zap, Search, Brain, Star, Instagram, Twitter, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard, HolographicCard } from "@/components/glass-card";
import { FuturisticProductCard } from "@/components/futuristic-product-card";
import { SEOHead } from "@/components/seo-head";
import Header from "@/components/header";
import Footer from "@/components/footer";
import type { ProductWithDetails } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface CelebrityOutfit {
  id: string;
  celebrityName: string;
  profileImage: string;
  outfitImage: string;
  event: string;
  date: string;
  totalLooks: number;
  identifiedItems: {
    itemName: string;
    brand: string;
    price: string;
    confidence: number;
    boundingBox: { x: number; y: number; width: number; height: number };
    productId?: number;
  }[];
  socialMediaSource: 'instagram' | 'twitter' | 'tiktok' | 'pinterest';
  engagement: {
    likes: number;
    shares: number;
    views: number;
  };
}

const featuredCelebrityOutfits: CelebrityOutfit[] = [
  {
    id: "zendaya-dune-premiere",
    celebrityName: "Zendaya",
    profileImage: "/api/placeholder/100/100",
    outfitImage: "/api/placeholder/400/600",
    event: "Dune: Part Two Premiere",
    date: "2024-02-15",
    totalLooks: 156,
    socialMediaSource: "instagram",
    engagement: { likes: 2800000, shares: 45000, views: 8500000 },
    identifiedItems: [
      { itemName: "Custom Valentino Gown", brand: "Valentino", price: "$12,000", confidence: 98, boundingBox: { x: 10, y: 15, width: 80, height: 70 } },
      { itemName: "Bulgari Serpenti Necklace", brand: "Bulgari", price: "$85,000", confidence: 95, boundingBox: { x: 35, y: 15, width: 30, height: 15 } },
      { itemName: "Christian Louboutin Pumps", brand: "Louboutin", price: "$795", confidence: 92, boundingBox: { x: 40, y: 85, width: 20, height: 10 } }
    ]
  },
  {
    id: "bella-hadid-street",
    celebrityName: "Bella Hadid",
    profileImage: "/api/placeholder/100/100",
    outfitImage: "/api/placeholder/400/600",
    event: "NYC Street Style",
    date: "2024-03-08",
    totalLooks: 89,
    socialMediaSource: "instagram",
    engagement: { likes: 1200000, shares: 23000, views: 3400000 },
    identifiedItems: [
      { itemName: "Bottega Veneta Jacket", brand: "Bottega Veneta", price: "$3,200", confidence: 97, boundingBox: { x: 20, y: 25, width: 60, height: 40 } },
      { itemName: "Saint Laurent Bag", brand: "Saint Laurent", price: "$2,890", confidence: 94, boundingBox: { x: 65, y: 40, width: 25, height: 20 } },
      { itemName: "Gianvito Rossi Boots", brand: "Gianvito Rossi", price: "$1,295", confidence: 91, boundingBox: { x: 35, y: 75, width: 30, height: 20 } }
    ]
  }
];

export default function CelebrityStyle() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<CelebrityOutfit | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: trendingOutfits } = useQuery({
    queryKey: ["/api/celebrity-outfits/trending"],
    retry: false,
  });

  const analyzeCelebrityOutfit = useMutation({
    mutationFn: async (imageData: string) => {
      const response = await apiRequest("POST", "/api/analyze-celebrity-outfit", { image: imageData });
      return response.json();
    },
    onSuccess: (data: CelebrityOutfit) => {
      setAnalysisResults(data);
      setIsAnalyzing(false);
    },
    onError: () => {
      setIsAnalyzing(false);
    }
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const imageData = reader.result as string;
        setSelectedImage(imageData);
        setIsAnalyzing(true);
        analyzeCelebrityOutfit.mutate(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const searchCelebrityStyle = async () => {
    if (!searchQuery.trim()) return;
    // Implement celebrity style search
    console.log("Searching for celebrity style:", searchQuery);
  };

  return (
    <>
      <SEOHead 
        title="Celebrity Style AI - Identify Fashion with AI | FashionSense"
        description="Discover what celebrities are wearing with AI-powered outfit identification. Get fashion items from your favorite stars' looks."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <Header />
        
        {/* Hero Section */}
        <section className="relative pt-32 pb-16">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-900/20 via-purple-900/20 to-blue-900/20 animate-pulse" />
            
            {/* Celebrity Constellation Background */}
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white/20 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    scale: [1, 1.5, 1],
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

          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-8"
            >
              <div className="flex items-center justify-center mb-8">
                <motion.div
                  className="relative w-24 h-24 mr-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-pulse" />
                  <div className="absolute inset-2 rounded-full bg-black flex items-center justify-center">
                    <Star className="w-10 h-10 text-pink-400" />
                  </div>
                  <div className="absolute -inset-3 rounded-full border border-pink-400/30 animate-ping" />
                </motion.div>
                <div className="text-left">
                  <div className="relative">
                    <h1 className="text-6xl md:text-8xl font-thin text-transparent bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text mb-3 tracking-[0.15em] font-mono uppercase">
                      CELEB
                    </h1>
                    <div className="absolute inset-0 text-6xl md:text-8xl font-thin text-pink-400/20 blur-sm tracking-[0.15em] font-mono uppercase">
                      CELEB
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-16 h-px bg-gradient-to-r from-pink-400 to-transparent" />
                    <p className="text-sm text-gray-400 font-mono tracking-[0.3em] uppercase">
                      STYLE.IDENTIFICATION.AI
                    </p>
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
              
              <motion.p 
                className="text-lg text-gray-300 max-w-4xl mx-auto font-light leading-relaxed font-mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                ANALYZE CELEBRITY OUTFITS WITH QUANTUM AI PRECISION. IDENTIFY FASHION ITEMS, 
                BRANDS, AND PRICES FROM RED CARPET EVENTS AND SOCIAL MEDIA CONTENT. 
                GET THE EXACT LOOK WITH NEURAL-POWERED PRODUCT MATCHING.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Upload & Search Section */}
        <section className="relative py-16">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image Upload */}
              <HolographicCard className="p-8">
                <div className="text-center">
                  <div className="mb-6">
                    <Camera className="w-16 h-16 text-pink-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-mono text-white mb-2 tracking-wide uppercase">
                      UPLOAD CELEB IMAGE
                    </h3>
                    <p className="text-gray-400 font-mono text-sm">
                      AI WILL IDENTIFY FASHION ITEMS INSTANTLY
                    </p>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 font-mono tracking-wide"
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <motion.div
                        className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    ) : (
                      <Upload className="w-4 h-4 mr-2" />
                    )}
                    {isAnalyzing ? "ANALYZING..." : "SELECT IMAGE"}
                  </Button>
                </div>
              </HolographicCard>

              {/* Celebrity Search */}
              <HolographicCard className="p-8">
                <div className="text-center">
                  <div className="mb-6">
                    <Search className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                    <h3 className="text-2xl font-mono text-white mb-2 tracking-wide uppercase">
                      SEARCH CELEBRITY
                    </h3>
                    <p className="text-gray-400 font-mono text-sm">
                      FIND OUTFITS BY CELEBRITY NAME OR EVENT
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <Input
                      placeholder="ENTER CELEBRITY NAME..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-black/50 border-white/20 text-white font-mono uppercase tracking-wide"
                    />
                    <Button
                      onClick={searchCelebrityStyle}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 font-mono tracking-wide"
                    >
                      <Brain className="w-4 h-4 mr-2" />
                      SEARCH STYLES
                    </Button>
                  </div>
                </div>
              </HolographicCard>
            </div>
          </div>
        </section>

        {/* Featured Celebrity Outfits */}
        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <h2 className="text-4xl font-mono text-white mb-4 tracking-[0.2em] uppercase">
                TRENDING CELEBRITY LOOKS
              </h2>
              <p className="text-gray-400 font-mono text-sm max-w-2xl mx-auto">
                AI-ANALYZED OUTFITS FROM RED CARPETS, SOCIAL MEDIA, AND FASHION EVENTS
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredCelebrityOutfits.map((outfit, index) => (
                <motion.div
                  key={outfit.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="group cursor-pointer"
                >
                  <HolographicCard className="p-0 overflow-hidden">
                    <div className="relative">
                      {/* Outfit Image */}
                      <div className="aspect-[4/5] relative overflow-hidden">
                        <img 
                          src={outfit.outfitImage} 
                          alt={`${outfit.celebrityName} at ${outfit.event}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        
                        {/* AI Detection Overlays */}
                        {outfit.identifiedItems.map((item, i) => (
                          <motion.div
                            key={i}
                            className="absolute border-2 border-pink-400/70 bg-pink-400/10 backdrop-blur-sm"
                            style={{
                              left: `${item.boundingBox.x}%`,
                              top: `${item.boundingBox.y}%`,
                              width: `${item.boundingBox.width}%`,
                              height: `${item.boundingBox.height}%`,
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1 + i * 0.2 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <div className="absolute -top-8 left-0 bg-pink-400 text-black text-xs px-2 py-1 rounded font-mono">
                              {item.confidence}% MATCH
                            </div>
                          </motion.div>
                        ))}

                        {/* Social Media Source */}
                        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full p-2">
                          {outfit.socialMediaSource === 'instagram' && <Instagram className="w-4 h-4 text-pink-400" />}
                          {outfit.socialMediaSource === 'twitter' && <Twitter className="w-4 h-4 text-blue-400" />}
                        </div>
                      </div>

                      {/* Outfit Details */}
                      <div className="p-6">
                        <div className="flex items-center mb-4">
                          <img 
                            src={outfit.profileImage} 
                            alt={outfit.celebrityName}
                            className="w-12 h-12 rounded-full border-2 border-pink-400/50 mr-4"
                          />
                          <div>
                            <h3 className="text-xl font-mono text-white uppercase tracking-wide">
                              {outfit.celebrityName}
                            </h3>
                            <p className="text-gray-400 font-mono text-sm">
                              {outfit.event}
                            </p>
                          </div>
                        </div>

                        {/* Engagement Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <Heart className="w-4 h-4 text-pink-400 mr-1" />
                              <span className="text-pink-400 font-mono text-sm">
                                {(outfit.engagement.likes / 1000000).toFixed(1)}M
                              </span>
                            </div>
                            <div className="text-gray-500 font-mono text-xs">LIKES</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <Zap className="w-4 h-4 text-purple-400 mr-1" />
                              <span className="text-purple-400 font-mono text-sm">
                                {(outfit.engagement.shares / 1000).toFixed(0)}K
                              </span>
                            </div>
                            <div className="text-gray-500 font-mono text-xs">SHARES</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                              <Eye className="w-4 h-4 text-cyan-400 mr-1" />
                              <span className="text-cyan-400 font-mono text-sm">
                                {(outfit.engagement.views / 1000000).toFixed(1)}M
                              </span>
                            </div>
                            <div className="text-gray-500 font-mono text-xs">VIEWS</div>
                          </div>
                        </div>

                        {/* Identified Items */}
                        <div className="space-y-3">
                          <h4 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                            AI IDENTIFIED ITEMS ({outfit.identifiedItems.length})
                          </h4>
                          {outfit.identifiedItems.slice(0, 2).map((item, i) => (
                            <div key={i} className="flex justify-between items-center bg-white/5 rounded-lg p-3">
                              <div>
                                <div className="text-white font-mono text-sm">{item.itemName}</div>
                                <div className="text-gray-400 font-mono text-xs">{item.brand}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-pink-400 font-mono text-sm">{item.price}</div>
                                <div className="text-gray-500 font-mono text-xs">{item.confidence}% MATCH</div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full mt-6 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 font-mono tracking-wide">
                          VIEW ALL ITEMS ({outfit.identifiedItems.length})
                        </Button>
                      </div>
                    </div>
                  </HolographicCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Features */}
        <section className="relative py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h2 className="text-4xl font-mono text-white mb-4 tracking-[0.2em] uppercase">
                AI POWERED FEATURES
              </h2>
              <p className="text-gray-400 font-mono text-sm max-w-2xl mx-auto">
                ADVANCED COMPUTER VISION AND MACHINE LEARNING FOR CELEBRITY FASHION ANALYSIS
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Brain className="w-10 h-10" />,
                  title: "OUTFIT RECOGNITION",
                  description: "AI identifies fashion items in celebrity photos with 98% accuracy using advanced computer vision"
                },
                {
                  icon: <Zap className="w-10 h-10" />,
                  title: "REAL-TIME ANALYSIS",
                  description: "Instant identification and price matching from social media posts and red carpet events"
                },
                {
                  icon: <Sparkles className="w-10 h-10" />,
                  title: "TREND PREDICTION",
                  description: "Predict upcoming fashion trends based on celebrity outfit patterns and social engagement"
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
                  <HolographicCard className="p-8 text-center h-full">
                    <div className="text-pink-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-mono text-white mb-4 tracking-wide uppercase">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 font-mono text-sm leading-relaxed">
                      {feature.description.toUpperCase()}
                    </p>
                  </HolographicCard>
                  
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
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