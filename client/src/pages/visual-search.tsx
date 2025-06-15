import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  Camera, Upload, Search, Eye, Wand2, Sparkles, 
  Brain, Target, Zap, Star, Heart, ShoppingBag,
  Filter, Grid, Image, Mic, Scan, CheckCircle,
  TrendingUp, Clock, MapPin, Palette, Settings,
  Download, Share2, RotateCw, Layers, Focus
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VisualSearch() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [searchMode, setSearchMode] = useState("visual");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [cameraActive, setCameraActive] = useState(false);

  // Visual Search Data
  const visualSearchData = {
    recentSearches: [
      {
        id: "search_001",
        type: "image",
        query: "Black leather jacket",
        timestamp: "2 hours ago",
        resultsCount: 247,
        thumbnail: "/api/placeholder/60/60"
      },
      {
        id: "search_002", 
        type: "voice",
        query: "Sustainable white sneakers under $200",
        timestamp: "1 day ago",
        resultsCount: 89,
        thumbnail: "/api/placeholder/60/60"
      },
      {
        id: "search_003",
        type: "text",
        query: "Minimalist office dress",
        timestamp: "3 days ago",
        resultsCount: 156,
        thumbnail: "/api/placeholder/60/60"
      }
    ],
    aiInsights: {
      recognitionAccuracy: 97.8,
      processingTime: "0.34 seconds",
      analysisDepth: [
        { feature: "Color Analysis", confidence: 98.5 },
        { feature: "Pattern Recognition", confidence: 94.2 },
        { feature: "Material Detection", confidence: 91.7 },
        { feature: "Style Classification", confidence: 96.3 },
        { feature: "Brand Identification", confidence: 88.9 },
        { feature: "Occasion Matching", confidence: 93.1 }
      ],
      detectedFeatures: {
        primaryColor: "Navy Blue",
        secondaryColors: ["White", "Silver"],
        materials: ["Cotton", "Polyester blend"],
        patterns: ["Solid", "Minimal detailing"],
        style: "Business Casual",
        occasion: "Professional",
        season: "All-season",
        gender: "Unisex"
      }
    },
    smartFilters: {
      priceRange: { min: 0, max: 1000, current: [50, 500] },
      brands: ["All", "Gucci", "Zara", "H&M", "Nike", "Adidas"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White", "Navy", "Gray", "Brown"],
      occasions: ["Casual", "Business", "Formal", "Sport", "Party"],
      sustainability: ["All", "Eco-friendly", "Recycled", "Organic", "Fair Trade"]
    },
    trendingSearches: [
      { query: "Y2K revival outfit", searches: 45670, trend: "+234%" },
      { query: "Sustainable luxury handbag", searches: 34890, trend: "+189%" },
      { query: "Oversized blazer minimalist", searches: 28760, trend: "+156%" },
      { query: "Vintage band t-shirt", searches: 23450, trend: "+145%" },
      { query: "Smart casual work from home", searches: 19870, trend: "+123%" }
    ],
    searchSuggestions: [
      {
        category: "Similar Style",
        items: [
          "Navy blue blazer",
          "Professional blouse",
          "Business casual pants",
          "Office appropriate dress"
        ]
      },
      {
        category: "Color Variations",
        items: [
          "Black version",
          "Gray alternative",
          "White option",
          "Burgundy style"
        ]
      },
      {
        category: "Price Alternatives",
        items: [
          "Budget-friendly version",
          "Premium upgrade",
          "Mid-range option",
          "Designer alternative"
        ]
      }
    ],
    visualDiscovery: {
      imageResults: [
        {
          id: "result_001",
          confidence: 96.8,
          matchType: "Exact Match",
          product: {
            name: "Executive Blazer",
            brand: "Theory",
            price: "$425",
            originalPrice: "$550",
            discount: "23%",
            rating: 4.7,
            reviews: 234,
            availability: "In Stock",
            fastShipping: true,
            sustainabilityScore: 8.4
          },
          image: "/api/placeholder/300/400",
          similarities: ["Color: 98%", "Style: 95%", "Material: 92%"]
        },
        {
          id: "result_002",
          confidence: 94.2,
          matchType: "Style Match",
          product: {
            name: "Modern Professional Jacket",
            brand: "COS",
            price: "$295",
            originalPrice: "$295",
            discount: null,
            rating: 4.5,
            reviews: 189,
            availability: "Limited Stock",
            fastShipping: false,
            sustainabilityScore: 9.2
          },
          image: "/api/placeholder/300/400",
          similarities: ["Style: 97%", "Fit: 91%", "Occasion: 94%"]
        },
        {
          id: "result_003",
          confidence: 91.5,
          matchType: "Color Match",
          product: {
            name: "Sustainable Navy Blazer",
            brand: "Everlane",
            price: "$178",
            originalPrice: "$178",
            discount: null,
            rating: 4.6,
            reviews: 567,
            availability: "In Stock",
            fastShipping: true,
            sustainabilityScore: 9.8
          },
          image: "/api/placeholder/300/400",
          similarities: ["Color: 99%", "Sustainability: 95%", "Price: 88%"]
        }
      ]
    }
  };

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUploadedImage(result);
        performVisualSearch(result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Perform visual search
  const performVisualSearch = async (imageData: string) => {
    setIsAnalyzing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSearchResults(visualSearchData.visualDiscovery.imageResults);
      toast({
        title: "Search Complete!",
        description: `Found ${visualSearchData.visualDiscovery.imageResults.length} similar items`,
      });
    } catch (error) {
      toast({
        title: "Search failed",
        description: "Unable to analyze image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Visual search mutation
  const visualSearchMutation = useMutation({
    mutationFn: async (searchData: any) => {
      return apiRequest("POST", "/api/visual-search", searchData);
    },
    onSuccess: (data) => {
      setSearchResults(data.results);
      toast({
        title: "Search Complete!",
        description: `Found ${data.results.length} matching items`,
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to use visual search",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Search failed",
        description: "Unable to perform visual search. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  // Capture photo
  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context?.drawImage(videoRef.current, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg');
      setUploadedImage(imageData);
      performVisualSearch(imageData);
      
      // Stop camera
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mr-4">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Visual Search & Discovery</h1>
                <p className="text-xl text-gray-600">Find fashion items using AI-powered image recognition</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                <Brain className="h-4 w-4 mr-2" />
                {visualSearchData.aiInsights.recognitionAccuracy}% Accuracy
              </Badge>
              <Badge className="bg-indigo-100 text-indigo-800 px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                {visualSearchData.aiInsights.processingTime}
              </Badge>
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <Target className="h-4 w-4 mr-2" />
                AI-Powered
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="search" className="space-y-8">
            <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4">
              <TabsTrigger value="search">Visual Search</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="space-y-8">
              {/* Search Input Methods */}
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Upload/Camera Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Camera className="h-5 w-5" />
                      <span>Visual Search</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Upload Area */}
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                        {uploadedImage ? (
                          <div className="space-y-4">
                            <img
                              src={uploadedImage}
                              alt="Uploaded"
                              className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                            />
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => setUploadedImage(null)}
                                className="flex-1"
                              >
                                <RotateCw className="h-4 w-4 mr-2" />
                                Try Another
                              </Button>
                              <Button
                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                                onClick={() => performVisualSearch(uploadedImage)}
                                disabled={isAnalyzing}
                              >
                                {isAnalyzing ? (
                                  <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Analyzing...
                                  </>
                                ) : (
                                  <>
                                    <Search className="h-4 w-4 mr-2" />
                                    Search
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        ) : cameraActive ? (
                          <div className="space-y-4">
                            <video
                              ref={videoRef}
                              autoPlay
                              className="max-w-full max-h-64 mx-auto rounded-lg"
                            />
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => {
                                  setCameraActive(false);
                                  const stream = videoRef.current?.srcObject as MediaStream;
                                  stream?.getTracks().forEach(track => track.stop());
                                }}
                                className="flex-1"
                              >
                                Cancel
                              </Button>
                              <Button
                                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                                onClick={capturePhoto}
                              >
                                <Camera className="h-4 w-4 mr-2" />
                                Capture
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
                              <Image className="h-12 w-12 text-gray-400" />
                            </div>
                            <div>
                              <p className="text-lg font-medium mb-2">Upload or take a photo</p>
                              <p className="text-gray-600 mb-4">Our AI will find similar fashion items instantly</p>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex-1"
                              >
                                <Upload className="h-4 w-4 mr-2" />
                                Upload Photo
                              </Button>
                              <Button
                                variant="outline"
                                onClick={startCamera}
                                className="flex-1"
                              >
                                <Camera className="h-4 w-4 mr-2" />
                                Take Photo
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />

                      {/* Text/Voice Search */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Input
                            placeholder="Describe what you're looking for..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1"
                          />
                          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                            <Search className="h-4 w-4" />
                          </Button>
                          <Button variant="outline">
                            <Mic className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {["Black leather jacket", "White sneakers", "Summer dress", "Vintage jeans"].map((suggestion, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="cursor-pointer hover:bg-blue-50"
                              onClick={() => setSearchQuery(suggestion)}
                            >
                              {suggestion}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Searches & Filters */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Clock className="h-5 w-5" />
                        <span>Recent Searches</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {visualSearchData.recentSearches.map((search, index) => (
                          <div key={search.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                              {search.type === "image" ? <Image className="h-6 w-6" /> :
                               search.type === "voice" ? <Mic className="h-6 w-6" /> :
                               <Search className="h-6 w-6" />}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium">{search.query}</div>
                              <div className="text-sm text-gray-600">{search.timestamp} • {search.resultsCount} results</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Filter className="h-5 w-5" />
                        <span>Smart Filters</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Price Range</label>
                          <div className="px-3">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>${visualSearchData.smartFilters.priceRange.current[0]}</span>
                              <span>${visualSearchData.smartFilters.priceRange.current[1]}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Brands</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="All Brands" />
                            </SelectTrigger>
                            <SelectContent>
                              {visualSearchData.smartFilters.brands.map((brand, i) => (
                                <SelectItem key={i} value={brand.toLowerCase()}>{brand}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Sustainability</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="All Options" />
                            </SelectTrigger>
                            <SelectContent>
                              {visualSearchData.smartFilters.sustainability.map((option, i) => (
                                <SelectItem key={i} value={option.toLowerCase()}>{option}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <Button className="w-full" variant="outline">
                          <Settings className="h-4 w-4 mr-2" />
                          More Filters
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {searchResults.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visualSearchData.visualDiscovery.imageResults.map((result, index) => (
                    <Card key={result.id} className="relative overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="absolute top-0 right-0 bg-gradient-to-l from-green-600 to-blue-600 text-white px-3 py-1 text-sm font-bold rounded-bl-lg">
                        {result.confidence}% Match
                      </div>
                      <div className="aspect-[3/4] bg-gray-200 overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white font-bold text-2xl">
                          {result.product.name}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-bold text-lg">{result.product.name}</h3>
                            <p className="text-gray-600">{result.product.brand}</p>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-2xl font-bold text-green-600">{result.product.price}</span>
                              {result.product.originalPrice && result.product.originalPrice !== result.product.price && (
                                <span className="text-sm text-gray-500 line-through ml-2">{result.product.originalPrice}</span>
                              )}
                            </div>
                            {result.product.discount && (
                              <Badge className="bg-red-100 text-red-800">{result.product.discount} OFF</Badge>
                            )}
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 mr-1" />
                              <span>{result.product.rating}</span>
                            </div>
                            <span className="text-gray-600">({result.product.reviews} reviews)</span>
                            {result.product.fastShipping && (
                              <Badge className="bg-blue-100 text-blue-800">Fast Shipping</Badge>
                            )}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-sm font-medium">Match Details:</div>
                            <div className="flex flex-wrap gap-1">
                              {result.similarities.map((sim, i) => (
                                <Badge key={i} variant="outline" className="text-xs">{sim}</Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <Badge className={`${
                              result.product.sustainabilityScore >= 9 ? "bg-green-100 text-green-800" :
                              result.product.sustainabilityScore >= 7 ? "bg-yellow-100 text-yellow-800" :
                              "bg-gray-100 text-gray-800"
                            }`}>
                              Eco: {result.product.sustainabilityScore}/10
                            </Badge>
                            <span className={`text-sm font-medium ${
                              result.product.availability === "In Stock" ? "text-green-600" :
                              result.product.availability === "Limited Stock" ? "text-yellow-600" :
                              "text-red-600"
                            }`}>
                              {result.product.availability}
                            </span>
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Shop Now
                            </Button>
                            <Button variant="outline">
                              <Heart className="h-4 w-4" />
                            </Button>
                            <Button variant="outline">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Scan className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No search results yet</h3>
                    <p className="text-gray-600 mb-4">Upload an image or enter a search query to find fashion items</p>
                    <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                      <Search className="h-4 w-4 mr-2" />
                      Start Searching
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>AI Analysis Performance</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {visualSearchData.aiInsights.analysisDepth.map((feature, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{feature.feature}</span>
                            <span className="text-sm text-gray-600">{feature.confidence}%</span>
                          </div>
                          <Progress value={feature.confidence} />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Focus className="h-5 w-5" />
                      <span>Detected Features</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(visualSearchData.aiInsights.detectedFeatures).map(([key, value], index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <span className="text-gray-700">
                            {Array.isArray(value) ? value.join(", ") : value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wand2 className="h-5 w-5" />
                    <span>Smart Suggestions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    {visualSearchData.searchSuggestions.map((category, index) => (
                      <div key={index}>
                        <h3 className="font-bold mb-3">{category.category}</h3>
                        <div className="space-y-2">
                          {category.items.map((item, i) => (
                            <Button
                              key={i}
                              variant="outline"
                              className="w-full justify-start text-left"
                              size="sm"
                            >
                              {item}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trending" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Trending Searches</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {visualSearchData.trendingSearches.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-center space-x-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-bold">{trend.query}</div>
                            <div className="text-sm text-gray-600">{trend.searches.toLocaleString()} searches</div>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {trend.trend}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}