import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Camera, Upload, Search, Sparkles, Eye, Target, Filter, Zap } from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VisualSearch() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const visualSearchMutation = useMutation({
    mutationFn: async (imageData: any) => {
      setIsAnalyzing(true);
      await apiRequest("/api/visual-search", {
        method: "POST",
        body: JSON.stringify({ image: imageData }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: (data) => {
      setSearchResults(data?.results || mockResults);
      setIsAnalyzing(false);
      toast({
        title: "Visual search complete!",
        description: "Found similar luxury items across multiple retailers.",
      });
    },
    onError: (error) => {
      setIsAnalyzing(false);
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Search failed",
        description: "Unable to analyze image. Please try again.",
        variant: "destructive",
      });
    },
  });

  const mockResults = [
    {
      id: 1,
      name: "Similar Silk Dress",
      brand: "The Row",
      price: "$1,890",
      originalPrice: "$2,100",
      image: "/api/placeholder/300/400",
      similarity: "96%",
      availableAt: ["Net-a-Porter", "Matches Fashion", "Saks"],
      colors: ["Black", "Navy", "Cream"]
    },
    {
      id: 2,
      name: "Comparable Design",
      brand: "Totême",
      price: "$890",
      originalPrice: "$890",
      image: "/api/placeholder/300/400",
      similarity: "89%",
      availableAt: ["Ssense", "24S"],
      colors: ["Black", "White"]
    },
    {
      id: 3,
      name: "Alternative Style",
      brand: "Khaite",
      price: "$1,450",
      originalPrice: "$1,650",
      image: "/api/placeholder/300/400",
      similarity: "84%",
      availableAt: ["Moda Operandi", "Bergdorf Goodman"],
      colors: ["Black", "Camel", "Grey"]
    }
  ];

  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        visualSearchMutation.mutate(e.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Visual Search Studio</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find any fashion item by simply uploading a photo. Our AI analyzes style, color, and design to match you with luxury alternatives.
            </p>
          </div>

          <Tabs defaultValue="upload" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="upload">Upload</TabsTrigger>
              <TabsTrigger value="camera">Camera</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Upload Area */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Upload className="h-5 w-5" />
                      <span>Upload Image</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {!uploadedImage ? (
                        <label className="cursor-pointer">
                          <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-gray-400 transition-colors">
                            <Upload className="h-16 w-16 text-gray-400 mb-4" />
                            <p className="text-lg font-medium text-gray-600 mb-2">
                              Drop your image here
                            </p>
                            <p className="text-sm text-gray-500 mb-4">
                              or click to browse
                            </p>
                            <Button variant="outline">Choose File</Button>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      ) : (
                        <div className="relative">
                          <img
                            src={uploadedImage}
                            alt="Uploaded"
                            className="w-full aspect-square object-cover rounded-lg"
                          />
                          {isAnalyzing && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                              <div className="text-center text-white">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                                <p className="text-lg font-medium">Analyzing image...</p>
                                <p className="text-sm opacity-75">Finding similar luxury items</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {uploadedImage && !isAnalyzing && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Button variant="outline" onClick={() => setUploadedImage(null)}>
                              Upload New
                            </Button>
                            <Button onClick={() => visualSearchMutation.mutate(uploadedImage)}>
                              Search Again
                            </Button>
                          </div>
                          
                          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <Eye className="h-4 w-4 text-blue-600" />
                              <span className="font-medium text-blue-900">AI Analysis</span>
                            </div>
                            <div className="text-sm space-y-1">
                              <p><span className="font-medium">Style:</span> Minimalist dress</p>
                              <p><span className="font-medium">Colors:</span> Black, neutral tones</p>
                              <p><span className="font-medium">Category:</span> Evening wear</p>
                              <p><span className="font-medium">Price Range:</span> $800 - $2,500</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Search Filters */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Filter className="h-5 w-5" />
                      <span>Refine Search</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Price Range</label>
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Min price" />
                        <Input placeholder="Max price" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Preferred Brands</label>
                      <div className="flex flex-wrap gap-2">
                        {["The Row", "Totême", "Khaite", "Ganni", "Acne Studios"].map((brand) => (
                          <Badge key={brand} variant="outline" className="cursor-pointer hover:bg-gray-100">
                            {brand}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Similarity Threshold</label>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Exact Match</span>
                          <span>Similar Style</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="100"
                          defaultValue="80"
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Retailers</label>
                      <div className="space-y-2">
                        {["Net-a-Porter", "Matches Fashion", "Ssense", "24S", "Moda Operandi"].map((retailer) => (
                          <label key={retailer} className="flex items-center space-x-2">
                            <input type="checkbox" className="rounded" defaultChecked />
                            <span className="text-sm">{retailer}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Search Results</h2>
                    <Badge variant="secondary">{searchResults.length} matches found</Badge>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockResults.map((item) => (
                      <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                        <div className="relative">
                          <div className="aspect-[3/4] bg-gray-100 rounded-t-lg"></div>
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-green-500 text-white">
                              {item.similarity} match
                            </Badge>
                          </div>
                          <div className="absolute top-3 left-3">
                            <Badge variant="secondary">
                              {item.availableAt.length} stores
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold">{item.name}</h3>
                              <p className="text-sm text-gray-600">{item.brand}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold">{item.price}</p>
                              {item.originalPrice !== item.price && (
                                <p className="text-sm text-gray-500 line-through">{item.originalPrice}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {item.colors.map((color, i) => (
                              <div
                                key={i}
                                className="w-4 h-4 rounded-full border border-gray-200"
                                style={{ backgroundColor: color.toLowerCase() }}
                              />
                            ))}
                          </div>

                          <div className="text-xs text-gray-500 mb-3">
                            Available at: {item.availableAt.join(", ")}
                          </div>

                          <div className="flex space-x-2">
                            <Button size="sm" className="flex-1">
                              View Details
                            </Button>
                            <Button size="sm" variant="outline">
                              <Target className="h-3 w-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="camera" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Camera className="h-5 w-5" />
                    <span>Live Camera Search</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[4/3] bg-gray-900 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">Camera Access Required</p>
                      <p className="text-sm opacity-75 mb-4">Allow camera access to search in real-time</p>
                      <Button variant="secondary">Enable Camera</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="group cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-gray-100 rounded-t-lg relative">
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary">
                          {95 - i * 3}% match
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Search #{6 - i}</span>
                        <span className="text-sm text-gray-500">2 days ago</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Found {Math.floor(Math.random() * 10) + 5} similar items
                      </p>
                      <Button size="sm" variant="outline" className="w-full">
                        View Results
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}