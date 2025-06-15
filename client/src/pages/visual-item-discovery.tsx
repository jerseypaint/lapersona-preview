import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, Camera, Link, Search, Zap, Heart, ShoppingBag, 
  Eye, Sparkles, Target, Globe, Download, Share2, 
  ImageIcon, ScanLine, CheckCircle, ArrowRight
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VisualItemDiscovery() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [detectedItems, setDetectedItems] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeImageMutation = useMutation({
    mutationFn: async (imageData: string) => {
      setIsAnalyzing(true);
      setAnalysisProgress(0);
      
      // Simulate AI analysis progress
      const progressSteps = [
        { progress: 20, message: "Processing image..." },
        { progress: 40, message: "Detecting objects..." },
        { progress: 60, message: "Identifying fashion items..." },
        { progress: 80, message: "Matching products..." },
        { progress: 100, message: "Analysis complete!" }
      ];

      for (const step of progressSteps) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setAnalysisProgress(step.progress);
      }

      // Mock detected items
      const mockItems = [
        {
          id: 1,
          name: "Designer Sunglasses",
          brand: "Ray-Ban",
          confidence: 94,
          boundingBox: { x: 120, y: 80, width: 80, height: 40 },
          price: "$189",
          matchedProducts: [
            { id: 1, name: "Ray-Ban Aviator Classic", price: "$189", image: "/api/placeholder/150/150", similarity: 98 },
            { id: 2, name: "Ray-Ban Wayfarer", price: "$159", image: "/api/placeholder/150/150", similarity: 87 },
            { id: 3, name: "Ray-Ban Round Metal", price: "$169", image: "/api/placeholder/150/150", similarity: 85 }
          ]
        },
        {
          id: 2,
          name: "Leather Handbag",
          brand: "Gucci",
          confidence: 89,
          boundingBox: { x: 200, y: 150, width: 120, height: 100 },
          price: "$2,850",
          matchedProducts: [
            { id: 4, name: "Gucci GG Marmont Small", price: "$2,850", image: "/api/placeholder/150/150", similarity: 92 },
            { id: 5, name: "Gucci Dionysus Mini", price: "$2,400", image: "/api/placeholder/150/150", similarity: 78 },
            { id: 6, name: "Gucci Soho Disco", price: "$1,980", image: "/api/placeholder/150/150", similarity: 74 }
          ]
        },
        {
          id: 3,
          name: "Silk Blouse",
          brand: "Chanel",
          confidence: 87,
          boundingBox: { x: 80, y: 120, width: 140, height: 180 },
          price: "$1,200",
          matchedProducts: [
            { id: 7, name: "Chanel Silk Tweed Blouse", price: "$1,200", image: "/api/placeholder/150/150", similarity: 89 },
            { id: 8, name: "Chanel CC Button Blouse", price: "$1,050", image: "/api/placeholder/150/150", similarity: 82 },
            { id: 9, name: "Chanel Bow Silk Blouse", price: "$1,350", image: "/api/placeholder/150/150", similarity: 79 }
          ]
        },
        {
          id: 4,
          name: "High Heels",
          brand: "Louboutin",
          confidence: 91,
          boundingBox: { x: 100, y: 280, width: 60, height: 80 },
          price: "$795",
          matchedProducts: [
            { id: 10, name: "Christian Louboutin So Kate", price: "$795", image: "/api/placeholder/150/150", similarity: 95 },
            { id: 11, name: "Christian Louboutin Pigalle", price: "$675", image: "/api/placeholder/150/150", similarity: 88 },
            { id: 12, name: "Christian Louboutin Decollete", price: "$745", image: "/api/placeholder/150/150", similarity: 83 }
          ]
        }
      ];

      setDetectedItems(mockItems);
      setIsAnalyzing(false);
      
      return { items: mockItems, success: true };
    },
    onSuccess: () => {
      toast({
        title: "Image Analysis Complete!",
        description: `Found ${detectedItems.length} fashion items in the image`,
      });
    },
    onError: (error) => {
      setIsAnalyzing(false);
      setAnalysisProgress(0);
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to analyze images",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Analysis failed",
        description: "Unable to analyze the image. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setUploadedImage(imageData);
        setDetectedItems([]);
        analyzeImageMutation.mutate(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlAnalysis = () => {
    if (imageUrl.trim()) {
      setUploadedImage(imageUrl);
      setDetectedItems([]);
      analyzeImageMutation.mutate(imageUrl);
    }
  };

  const addToWishlistMutation = useMutation({
    mutationFn: async (productId: number) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return { success: true };
    },
    onSuccess: () => {
      toast({
        title: "Added to wishlist!",
        description: "Item saved to your wishlist",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Visual Item Discovery</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Upload any picture from the internet and discover every fashion item instantly. 
              Our AI identifies brands, finds exact matches, and shows you where to buy them.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="h-5 w-5" />
                    <span>Upload or Link Image</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Tabs defaultValue="upload" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="upload">Upload File</TabsTrigger>
                      <TabsTrigger value="url">Image URL</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="upload" className="space-y-4">
                      <div 
                        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-lg font-medium mb-2">Click to upload an image</p>
                        <p className="text-sm text-gray-500">JPG, PNG, or GIF up to 10MB</p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="url" className="space-y-4">
                      <div className="space-y-4">
                        <Input
                          placeholder="Paste image URL from Instagram, Pinterest, etc..."
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                        />
                        <Button 
                          onClick={handleUrlAnalysis}
                          disabled={!imageUrl.trim() || isAnalyzing}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                        >
                          <Link className="h-4 w-4 mr-2" />
                          Analyze Image from URL
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Analysis Progress */}
                  {isAnalyzing && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <ScanLine className="h-5 w-5 text-purple-600 animate-pulse" />
                        <span className="font-medium">AI Analysis in Progress</span>
                      </div>
                      <Progress value={analysisProgress} className="w-full" />
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Processing your image...</span>
                        <span>{analysisProgress}%</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Sample Images */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sparkles className="h-5 w-5" />
                    <span>Try These Examples</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { id: 1, title: "Street Style", image: "/api/placeholder/120/120" },
                      { id: 2, title: "Red Carpet", image: "/api/placeholder/120/120" },
                      { id: 3, title: "Fashion Blog", image: "/api/placeholder/120/120" }
                    ].map((sample) => (
                      <div 
                        key={sample.id}
                        className="aspect-square bg-gray-200 rounded-lg cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center"
                        onClick={() => {
                          setUploadedImage(sample.image);
                          analyzeImageMutation.mutate(sample.image);
                        }}
                      >
                        <div className="text-center">
                          <Camera className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                          <p className="text-xs font-medium">{sample.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {uploadedImage && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Eye className="h-5 w-5" />
                      <span>Analyzed Image</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ImageIcon className="h-16 w-16 text-gray-400" />
                        </div>
                        
                        {/* Item Detection Overlays */}
                        {detectedItems.map((item) => (
                          <div
                            key={item.id}
                            className="absolute border-2 border-purple-500 bg-purple-500/20 rounded cursor-pointer hover:bg-purple-500/30 transition-colors"
                            style={{
                              left: `${(item.boundingBox.x / 400) * 100}%`,
                              top: `${(item.boundingBox.y / 300) * 100}%`,
                              width: `${(item.boundingBox.width / 400) * 100}%`,
                              height: `${(item.boundingBox.height / 300) * 100}%`
                            }}
                            title={`${item.name} (${item.confidence}% confidence)`}
                          >
                            <div className="absolute -top-8 left-0 bg-purple-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                              {item.name}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      {detectedItems.length > 0 && (
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-green-600 text-white">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {detectedItems.length} items detected
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Detected Items */}
              {detectedItems.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="h-5 w-5" />
                      <span>Detected Fashion Items</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {detectedItems.map((item) => (
                      <div key={item.id} className="border rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-bold text-lg">{item.name}</h3>
                            <p className="text-gray-600">{item.brand}</p>
                          </div>
                          <div className="text-right">
                            <Badge className={`${item.confidence >= 90 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                              {item.confidence}% match
                            </Badge>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-gray-700">Similar Products:</h4>
                          <div className="grid grid-cols-1 gap-3">
                            {item.matchedProducts.slice(0, 3).map((product: any) => (
                              <div key={product.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                  <ImageIcon className="h-6 w-6 text-gray-400" />
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{product.name}</p>
                                  <p className="text-sm text-gray-600">{product.price}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline" className="text-xs">
                                    {product.similarity}% similar
                                  </Badge>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => addToWishlistMutation.mutate(product.id)}
                                  >
                                    <Heart className="h-3 w-3" />
                                  </Button>
                                  <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                                    <ShoppingBag className="h-3 w-3 mr-1" />
                                    Buy
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Empty State */}
              {!uploadedImage && !isAnalyzing && (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <Search className="h-16 w-16 text-gray-300 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Ready to Discover</h3>
                    <p className="text-gray-600 max-w-sm">
                      Upload an image or paste a URL to start identifying fashion items with our AI-powered visual search
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Zap className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Instant Recognition</h3>
                <p className="text-gray-600 text-sm">
                  AI identifies fashion items in seconds with 95%+ accuracy
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Global Sourcing</h3>
                <p className="text-gray-600 text-sm">
                  Find items from any image across millions of products worldwide
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <Target className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Precise Matching</h3>
                <p className="text-gray-600 text-sm">
                  Advanced algorithms find exact or similar items with confidence scores
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}