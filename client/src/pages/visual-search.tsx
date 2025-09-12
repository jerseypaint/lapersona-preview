import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Upload, Sparkles, Zap, Search, Brain, Target, Eye, Filter, BarChart3, Clock, Users, TrendingUp, Award, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { SEOHead } from "@/components/seo-head";
import Header from "@/components/header";
import Footer from "@/components/footer";
import type { ProductWithDetails } from "@shared/schema";

export default function VisualSearch() {
  const [searchImage, setSearchImage] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<ProductWithDetails[]>([]);
  const [searchFilters, setSearchFilters] = useState({
    category: "all",
    priceRange: [0, 10000],
    brand: "all",
    similarity: 85
  });
  const [analysisResults, setAnalysisResults] = useState<any>(null);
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
      // Simulate AI visual search with detailed analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock detailed analysis results
      const analysis = {
        confidence: 94.2,
        detectedItems: [
          { item: "Structured Blazer", confidence: 96, coordinates: [120, 50, 300, 400] },
          { item: "High-waist Trousers", confidence: 92, coordinates: [150, 350, 280, 600] },
          { item: "Leather Handbag", confidence: 88, coordinates: [80, 200, 150, 300] }
        ],
        styleAnalysis: {
          aesthetic: "Minimalist Professional",
          colors: ["Black", "White", "Grey"],
          patterns: ["Solid", "Pinstripe"],
          occasion: "Business Formal",
          season: "All Season"
        },
        brandSimilarity: {
          "The Row": 94,
          "Bottega Veneta": 91,
          "Loro Piana": 89,
          "Max Mara": 86
        }
      };
      
      setAnalysisResults(analysis);
      
      // Enhanced mock results with detailed matching
      const mockResults: ProductWithDetails[] = [
        {
          id: 1,
          name: "Structured Wool Blazer",
          slug: "structured-wool-blazer",
          description: "Tailored blazer with sharp shoulders and clean lines, perfect for professional settings",
          images: ["/api/fashion-media/image/product"],
          brand: { id: 1, name: "The Row", slug: "the-row", description: null, website: null, logo: null, apiIntegration: null, isLuxury: true },
          category: { id: 1, name: "Blazers", slug: "blazers", image: null, parentId: null },
          retailers: [
            { id: 1, retailer: { id: 1, name: "Net-A-Porter", website: "netaporter.com", logo: null, apiIntegration: null, isPartner: true }, 
              productId: 1, retailerId: 1, retailerProductId: null, price: "2890", originalPrice: null, isOnSale: false, inStock: true, url: "https://netaporter.com/product/1", shippingInfo: null, lastUpdated: new Date(), priceHistory: [] }
          ],
          minPrice: "2890",
          maxPrice: "2890",
          colors: ["Black", "Navy", "Charcoal"],
          sizes: ["34", "36", "38", "40"],
          materials: ["Wool", "Silk Lining"],
          gender: "women",
          isWishlisted: false,
          hasPriceAlert: false,
          recommendationScore: 0.96,
          isNew: false,
          isOnSale: false,
          isTrending: true,
          rating: "4.9",
          reviewCount: 234,
          categoryId: 1,
          brandId: 1,
          price: "2890",
          originalPrice: null,
          material: "Wool",
          careInstructions: "Dry clean only",
          sustainabilityRating: 4,
          affiliateUrl: "https://netaporter.com/product/1",
          externalId: "NAP-001",
          inStock: true,
          styleVector: null,
          tags: null,
          createdAt: new Date()
        },
        {
          id: 2,
          name: "High-Waist Tailored Trousers",
          slug: "high-waist-tailored-trousers",
          description: "Elegant high-waisted trousers with a contemporary fit and sophisticated silhouette",
          images: ["/api/fashion-media/image/product"],
          brand: { id: 2, name: "Bottega Veneta", slug: "bottega-veneta", description: null, website: null, logo: null, apiIntegration: null, isLuxury: true },
          category: { id: 2, name: "Trousers", slug: "trousers", image: null, parentId: null },
          retailers: [
            { id: 2, retailer: { id: 2, name: "Matches Fashion", website: "matchesfashion.com", logo: null, apiIntegration: null, isPartner: true }, 
              productId: 2, retailerId: 2, retailerProductId: null, price: "1650", originalPrice: null, isOnSale: false, inStock: true, url: "https://matchesfashion.com/product/2", shippingInfo: null, lastUpdated: new Date(), priceHistory: [] }
          ],
          minPrice: "1650",
          maxPrice: "1650",
          colors: ["Black", "Charcoal", "Navy"],
          sizes: ["24", "26", "28", "30"],
          materials: ["Wool", "Elastane"],
          gender: "women",
          isWishlisted: false,
          hasPriceAlert: false,
          recommendationScore: 0.92,
          isNew: false,
          isOnSale: false,
          isTrending: false,
          rating: "4.7",
          reviewCount: 156,
          categoryId: 2,
          brandId: 2,
          price: "1650",
          originalPrice: null,
          material: "Wool",
          careInstructions: "Dry clean only",
          sustainabilityRating: 4,
          affiliateUrl: "https://matchesfashion.com/product/2",
          externalId: "MF-002",
          inStock: true,
          styleVector: null,
          tags: null,
          createdAt: new Date()
        },
        {
          id: 3,
          name: "Minimal Leather Handbag",
          slug: "minimal-leather-handbag",
          description: "Understated luxury handbag crafted from finest Italian leather with clean architectural lines",
          images: ["/api/fashion-media/image/product"],
          brand: { id: 3, name: "Loro Piana", slug: "loro-piana", description: null, website: null, logo: null, apiIntegration: null, isLuxury: true },
          category: { id: 3, name: "Handbags", slug: "handbags", image: null, parentId: null },
          retailers: [
            { id: 3, retailer: { id: 3, name: "Farfetch", website: "farfetch.com", logo: null, apiIntegration: null, isPartner: true }, 
              productId: 3, retailerId: 3, retailerProductId: null, price: "3200", originalPrice: null, isOnSale: false, inStock: true, url: "https://farfetch.com/product/3", shippingInfo: null, lastUpdated: new Date(), priceHistory: [] }
          ],
          minPrice: "3200",
          maxPrice: "3200",
          colors: ["Black", "Brown", "Grey"],
          sizes: ["One Size"],
          materials: ["Leather"],
          gender: "women",
          isWishlisted: false,
          hasPriceAlert: false,
          recommendationScore: 0.88,
          isNew: true,
          isOnSale: false,
          isTrending: false,
          rating: "4.8",
          reviewCount: 89,
          categoryId: 3,
          brandId: 3,
          price: "3200",
          originalPrice: null,
          material: "Leather",
          careInstructions: "Professional leather care",
          sustainabilityRating: 5,
          affiliateUrl: "https://farfetch.com/product/3",
          externalId: "FF-003",
          inStock: true,
          styleVector: null,
          tags: null,
          createdAt: new Date()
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
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="LAPERSONA AI Visual Search - Intelligent Fashion Discovery"
        description="Advanced AI-powered visual search technology for luxury fashion. Upload any image to discover similar products with unmatched precision and speed."
        keywords="AI visual search, fashion discovery, image recognition, luxury shopping, style matching, LAPERSONA"
      />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          <Tabs defaultValue="search" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4">
              <TabsTrigger value="search">Visual Search</TabsTrigger>
              <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
              <TabsTrigger value="filters">Advanced Filters</TabsTrigger>
              <TabsTrigger value="insights">Search Insights</TabsTrigger>
            </TabsList>

            {/* Main Visual Search Tab */}
            <TabsContent value="search" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Upload Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Camera className="h-5 w-5" />
                      <span>LAPERSONA Visual Search Engine</span>
                      <Badge className="bg-black text-white">AI-POWERED</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {!searchImage ? (
                      <div 
                        className="border-2 border-dashed border-gray-300 rounded-lg p-12 hover:border-black transition-colors cursor-pointer text-center"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <div className="flex flex-col items-center gap-4">
                          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                            <Upload className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-2">Upload Fashion Image</h3>
                            <p className="text-gray-600">
                              Drag and drop any fashion image or click to browse
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="relative">
                          <img 
                            src={searchImage} 
                            alt="Search input" 
                            className="w-full max-h-80 object-cover rounded-lg border"
                          />
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-white/90 text-black">Ready for Analysis</Badge>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <Button 
                            onClick={() => fileInputRef.current?.click()}
                            variant="outline"
                            className="flex-1"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Change Image
                          </Button>
                          <Button 
                            onClick={() => performVisualSearch(searchImage)}
                            disabled={isSearching}
                            className="flex-1 bg-black text-white hover:bg-gray-800"
                          >
                            {isSearching ? (
                              <>
                                <motion.div
                                  className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                                Analyzing...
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

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </CardContent>
                </Card>

                {/* Search Capabilities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>AI Capabilities</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg text-center">
                        <Eye className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">Object Detection</p>
                        <p className="text-sm text-gray-600">Identifies individual items</p>
                      </div>
                      <div className="p-4 border rounded-lg text-center">
                        <Target className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">Style Analysis</p>
                        <p className="text-sm text-gray-600">Understands aesthetics</p>
                      </div>
                      <div className="p-4 border rounded-lg text-center">
                        <BarChart3 className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">Brand Matching</p>
                        <p className="text-sm text-gray-600">Finds similar brands</p>
                      </div>
                      <div className="p-4 border rounded-lg text-center">
                        <Sparkles className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">Color Recognition</p>
                        <p className="text-sm text-gray-600">Precise color matching</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Search Performance</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Accuracy Rate</span>
                          <Badge className="bg-black text-white">94.7%</Badge>
                        </div>
                        <Progress value={94.7} className="h-2" />
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Processing Speed</span>
                          <Badge className="bg-black text-white">1.2s avg</Badge>
                        </div>
                        <Progress value={88} className="h-2" />
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Database Coverage</span>
                          <Badge className="bg-black text-white">12M+ items</Badge>
                        </div>
                        <Progress value={96} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Search Results */}
              {results.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">Search Results</h2>
                      <p className="text-gray-600">Found {results.length} products with {analysisResults?.confidence}% confidence</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Select>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="relevance">Relevance</SelectItem>
                          <SelectItem value="price-low">Price: Low to High</SelectItem>
                          <SelectItem value="price-high">Price: High to Low</SelectItem>
                          <SelectItem value="brand">Brand</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button size="sm" variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.map((product, index) => (
                      <Card key={product.id} className="overflow-hidden group hover:shadow-lg transition-all">
                        <div className="aspect-[3/4] bg-gray-100 relative">
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-black text-white">
                              {Math.round((product.recommendationScore || 0) * 100)}% Match
                            </Badge>
                          </div>
                          <div className="absolute top-3 right-3">
                            {product.isNew && <Badge className="bg-white text-black border">New</Badge>}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                              <Camera className="h-8 w-8 text-gray-500" />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="text-center text-white space-y-2">
                              <Button size="sm" variant="secondary">Quick View</Button>
                              <p className="text-xs">Click to see details</p>
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-semibold">{product.name}</p>
                                <p className="text-sm text-gray-600">{product.brand.name}</p>
                              </div>
                              <p className="font-bold">${product.minPrice.toLocaleString()}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <div key={i} className={`w-3 h-3 rounded-full ${i < 4 ? 'bg-black' : 'bg-gray-300'}`} />
                                ))}
                              </div>
                              <span className="text-sm text-gray-600">({product.reviewCount} reviews)</span>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" className="flex-1 bg-black text-white hover:bg-gray-800">
                                Shop Now
                              </Button>
                              <Button size="sm" variant="outline">
                                Save
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* AI Analysis Tab */}
            <TabsContent value="analysis" className="space-y-6">
              {analysisResults ? (
                <div className="grid lg:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Brain className="h-5 w-5" />
                        <span>Image Analysis Results</span>
                        <Badge className="bg-black text-white">{analysisResults.confidence}% Confidence</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold">Detected Items</h4>
                        {analysisResults.detectedItems.map((item: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <p className="font-medium">{item.item}</p>
                              <p className="text-sm text-gray-600">Detected with {item.confidence}% accuracy</p>
                            </div>
                            <Badge className="bg-black text-white">{item.confidence}%</Badge>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-semibold">Style Analysis</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm text-gray-600">Aesthetic</p>
                            <p className="font-medium">{analysisResults.styleAnalysis.aesthetic}</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm text-gray-600">Occasion</p>
                            <p className="font-medium">{analysisResults.styleAnalysis.occasion}</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm text-gray-600">Season</p>
                            <p className="font-medium">{analysisResults.styleAnalysis.season}</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <p className="text-sm text-gray-600">Colors</p>
                            <div className="flex space-x-1 mt-1">
                              {analysisResults.styleAnalysis.colors.map((color: string, index: number) => (
                                <div key={index} className="text-xs px-2 py-1 bg-gray-100 rounded">{color}</div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Brand Similarity Scores</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(analysisResults.brandSimilarity).map(([brand, score]) => (
                        <div key={brand} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{brand}</span>
                            <Badge className="bg-black text-white">{score as any}%</Badge>
                          </div>
                          <Progress value={score as number} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Brain className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-semibold mb-2">No Analysis Available</h3>
                    <p className="text-gray-600">Upload an image and run a search to see detailed AI analysis results</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Advanced Filters Tab */}
            <TabsContent value="filters" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Filter className="h-5 w-5" />
                      <span>Search Filters</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Category</label>
                      <Select value={searchFilters.category} onValueChange={(value) => 
                        setSearchFilters(prev => ({ ...prev, category: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="blazers">Blazers</SelectItem>
                          <SelectItem value="dresses">Dresses</SelectItem>
                          <SelectItem value="handbags">Handbags</SelectItem>
                          <SelectItem value="shoes">Shoes</SelectItem>
                          <SelectItem value="accessories">Accessories</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">Price Range</label>
                      <div className="px-3">
                        <Slider 
                          value={searchFilters.priceRange} 
                          onValueChange={(value) => 
                            setSearchFilters(prev => ({ ...prev, priceRange: value }))
                          }
                          max={10000}
                          step={100}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600 mt-2">
                          <span>${searchFilters.priceRange[0]}</span>
                          <span>${searchFilters.priceRange[1]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">Brand</label>
                      <Select value={searchFilters.brand} onValueChange={(value) => 
                        setSearchFilters(prev => ({ ...prev, brand: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Brands</SelectItem>
                          <SelectItem value="gucci">Gucci</SelectItem>
                          <SelectItem value="the-row">The Row</SelectItem>
                          <SelectItem value="bottega-veneta">Bottega Veneta</SelectItem>
                          <SelectItem value="loro-piana">Loro Piana</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">Similarity Threshold: {searchFilters.similarity}%</label>
                      <Slider 
                        value={[searchFilters.similarity]} 
                        onValueChange={(value) => 
                          setSearchFilters(prev => ({ ...prev, similarity: value[0] }))
                        }
                        min={50}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Info className="h-5 w-5" />
                      <span>Filter Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-2">Current Filters</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Category:</span>
                          <span className="font-medium">{searchFilters.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Price Range:</span>
                          <span className="font-medium">${searchFilters.priceRange[0]} - ${searchFilters.priceRange[1]}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Brand:</span>
                          <span className="font-medium">{searchFilters.brand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Similarity:</span>
                          <span className="font-medium">{searchFilters.similarity}%+</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Filter Tips</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 mt-0.5 text-gray-400" />
                          <span>Higher similarity thresholds return fewer but more accurate matches</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 mt-0.5 text-gray-400" />
                          <span>Category filters help narrow down results to specific item types</span>
                        </div>
                        <div className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 mt-0.5 text-gray-400" />
                          <span>Price range filtering helps find items within your budget</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Search Insights Tab */}
            <TabsContent value="insights" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Search Statistics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 border rounded-lg">
                        <p className="text-2xl font-bold">94.7%</p>
                        <p className="text-sm text-gray-600">Avg. Accuracy</p>
                      </div>
                      <div className="text-center p-3 border rounded-lg">
                        <p className="text-2xl font-bold">1.2s</p>
                        <p className="text-sm text-gray-600">Avg. Speed</p>
                      </div>
                      <div className="text-center p-3 border rounded-lg">
                        <p className="text-2xl font-bold">12M+</p>
                        <p className="text-sm text-gray-600">Total Items</p>
                      </div>
                      <div className="text-center p-3 border rounded-lg">
                        <p className="text-2xl font-bold">500+</p>
                        <p className="text-sm text-gray-600">Brands</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5" />
                      <span>Recent Searches</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">Blazer Search</span>
                        <Badge className="bg-black text-white">96%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">Dress Search</span>
                        <Badge className="bg-black text-white">92%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">Handbag Search</span>
                        <Badge className="bg-black text-white">88%</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5" />
                      <span>Search Quality</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Image Quality</span>
                          <span>Excellent</span>
                        </div>
                        <Progress value={95} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Object Clarity</span>
                          <span>Good</span>
                        </div>
                        <Progress value={85} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Lighting</span>
                          <span>Very Good</span>
                        </div>
                        <Progress value={90} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Popular Searches Today</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 border rounded-lg text-center">
                      <p className="font-semibold">Designer Blazers</p>
                      <p className="text-sm text-gray-600">1,247 searches</p>
                    </div>
                    <div className="p-4 border rounded-lg text-center">
                      <p className="font-semibold">Luxury Handbags</p>
                      <p className="text-sm text-gray-600">983 searches</p>
                    </div>
                    <div className="p-4 border rounded-lg text-center">
                      <p className="font-semibold">Evening Dresses</p>
                      <p className="text-sm text-gray-600">756 searches</p>
                    </div>
                    <div className="p-4 border rounded-lg text-center">
                      <p className="font-semibold">Designer Shoes</p>
                      <p className="text-sm text-gray-600">642 searches</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}