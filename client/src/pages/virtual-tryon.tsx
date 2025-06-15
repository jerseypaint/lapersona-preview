import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Camera, Sparkles, RotateCcw, Download, Share2, Zap, Palette, Shirt, Ruler } from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VirtualTryOn() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [measurements, setMeasurements] = useState({
    height: 170,
    bust: 86,
    waist: 68,
    hips: 94,
    shoulderWidth: 38
  });

  const { data: tryOnHistory, isLoading } = useQuery({
    queryKey: ["/api/virtual-tryon/history"],
    enabled: isAuthenticated,
  });

  const { data: recommendedProducts } = useQuery({
    queryKey: ["/api/products/recommended-for-tryon"],
    enabled: isAuthenticated,
  });

  const startTryOnMutation = useMutation({
    mutationFn: async (productId: number) => {
      await apiRequest("/api/virtual-tryon/start", {
        method: "POST",
        body: JSON.stringify({ productId, measurements }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      toast({
        title: "Try-On Started!",
        description: "Generating your virtual fitting room...",
      });
    },
    onError: (error) => {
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
        title: "Error",
        description: "Failed to start virtual try-on.",
        variant: "destructive",
      });
    },
  });

  const mockProducts = [
    {
      id: 1,
      name: "Silk Midi Dress",
      brand: "The Row",
      price: "$1,890",
      image: "/api/placeholder/300/400",
      colors: ["Black", "Navy", "Cream"],
      sizes: ["XS", "S", "M", "L"],
      fit: "Relaxed"
    },
    {
      id: 2,
      name: "Cashmere Blazer",
      brand: "Loro Piana",
      price: "$3,200",
      image: "/api/placeholder/300/400",
      colors: ["Camel", "Navy", "Grey"],
      sizes: ["34", "36", "38", "40"],
      fit: "Tailored"
    },
    {
      id: 3,
      name: "High-Waist Trousers",
      brand: "Bottega Veneta",
      price: "$1,450",
      image: "/api/placeholder/300/400",
      colors: ["Black", "Brown", "Olive"],
      sizes: ["24", "26", "28", "30"],
      fit: "Slim"
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Virtual Try-On Studio</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the future of luxury shopping with AI-powered virtual fitting
            </p>
          </div>

          <Tabs defaultValue="tryon" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="tryon">Try-On</TabsTrigger>
              <TabsTrigger value="sizing">Smart Sizing</TabsTrigger>
              <TabsTrigger value="history">My Fits</TabsTrigger>
            </TabsList>

            <TabsContent value="tryon" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Virtual Mirror */}
                <Card className="overflow-hidden">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Camera className="h-5 w-5" />
                      <span>Virtual Mirror</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-[3/4] bg-gray-900 rounded-lg relative overflow-hidden mb-4">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg mb-2">Ready for Virtual Try-On</p>
                          <p className="text-sm opacity-75">Select an item to begin</p>
                        </div>
                      </div>
                      
                      {/* AR Controls Overlay */}
                      <div className="absolute top-4 right-4 space-y-2">
                        <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                          <Palette className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                          <Zap className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Bottom Controls */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <Button size="sm" variant="secondary">
                          <Download className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button 
                          size="sm" 
                          variant="secondary"
                          onClick={() => setIsRecording(!isRecording)}
                          className={isRecording ? "bg-red-500 text-white" : ""}
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          {isRecording ? "Stop" : "Record"}
                        </Button>
                        <Button size="sm" variant="secondary">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="flex items-center justify-center">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Auto-Fit
                      </Button>
                      <Button variant="outline" className="flex items-center justify-center">
                        <Palette className="h-4 w-4 mr-2" />
                        Try Colors
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Product Selection */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Select Item to Try</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-4">
                        {mockProducts.map((product) => (
                          <div 
                            key={product.id}
                            className={`flex items-center space-x-4 p-4 border rounded-lg cursor-pointer transition-all ${
                              selectedProduct?.id === product.id ? 'border-black bg-gray-50' : 'hover:border-gray-300'
                            }`}
                            onClick={() => setSelectedProduct(product)}
                          >
                            <div className="w-16 h-20 bg-gray-100 rounded"></div>
                            <div className="flex-1">
                              <h3 className="font-medium">{product.name}</h3>
                              <p className="text-sm text-gray-600">{product.brand}</p>
                              <p className="font-semibold">{product.price}</p>
                              <div className="flex items-center space-x-2 mt-2">
                                <Badge variant="outline" className="text-xs">{product.fit} Fit</Badge>
                                <Badge variant="outline" className="text-xs">{product.colors.length} Colors</Badge>
                              </div>
                            </div>
                            <Button 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                startTryOnMutation.mutate(product.id);
                              }}
                              disabled={startTryOnMutation.isPending}
                            >
                              Try On
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {selectedProduct && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Customize Fit</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium">Colors</Label>
                          <div className="flex space-x-2 mt-2">
                            {selectedProduct.colors.map((color, i) => (
                              <div key={i} className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer" />
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Size</Label>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {selectedProduct.sizes.map((size, i) => (
                              <Badge key={i} variant="outline" className="cursor-pointer hover:bg-gray-100">
                                {size}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Fit Adjustment</Label>
                          <Slider
                            defaultValue={[0]}
                            max={100}
                            min={-100}
                            step={1}
                            className="mt-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>Looser</span>
                            <span>Perfect Fit</span>
                            <span>Tighter</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="sizing" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Ruler className="h-5 w-5" />
                      <span>Your Measurements</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Object.entries(measurements).map(([key, value]) => (
                      <div key={key}>
                        <Label className="text-sm font-medium capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()} (cm)
                        </Label>
                        <div className="flex items-center space-x-4 mt-2">
                          <Slider
                            value={[value]}
                            onValueChange={(newValue) => 
                              setMeasurements(prev => ({ ...prev, [key]: newValue[0] }))
                            }
                            max={key === 'height' ? 200 : 120}
                            min={key === 'height' ? 140 : 50}
                            step={1}
                            className="flex-1"
                          />
                          <span className="w-12 text-sm font-medium">{value}cm</span>
                        </div>
                      </div>
                    ))}
                    <Button className="w-full">
                      <Camera className="h-4 w-4 mr-2" />
                      Scan My Measurements
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Smart Size Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { brand: "Gucci", size: "IT 40", confidence: "95%", fit: "Perfect" },
                        { brand: "Prada", size: "EU 38", confidence: "92%", fit: "Slightly loose" },
                        { brand: "Bottega Veneta", size: "S", confidence: "88%", fit: "True to size" },
                        { brand: "The Row", size: "2", confidence: "96%", fit: "Perfect" }
                      ].map((rec, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{rec.brand}</p>
                            <p className="text-sm text-gray-600">Size {rec.size} • {rec.fit}</p>
                          </div>
                          <Badge variant="secondary">{rec.confidence}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Size Chart Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Brand</th>
                          <th className="text-center py-2">XS</th>
                          <th className="text-center py-2">S</th>
                          <th className="text-center py-2">M</th>
                          <th className="text-center py-2">L</th>
                          <th className="text-center py-2">Your Size</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { brand: "Gucci", sizes: ["38", "40", "42", "44"], yours: "40" },
                          { brand: "Prada", sizes: ["36", "38", "40", "42"], yours: "38" },
                          { brand: "The Row", sizes: ["0", "2", "4", "6"], yours: "2" }
                        ].map((brand, i) => (
                          <tr key={i} className="border-b">
                            <td className="py-2 font-medium">{brand.brand}</td>
                            {brand.sizes.map((size, j) => (
                              <td key={j} className="text-center py-2">{size}</td>
                            ))}
                            <td className="text-center py-2">
                              <Badge variant="default">{brand.yours}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-[3/4] bg-gray-100 relative">
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary">85% Fit</Badge>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="bg-black/70 text-white p-2 rounded text-sm">
                          <p className="font-medium">Silk Midi Dress</p>
                          <p className="text-xs opacity-90">Tried 2 days ago</p>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-medium text-sm">The Row</p>
                          <p className="text-xs text-gray-600">Size M • Perfect Fit</p>
                        </div>
                        <Button size="sm" variant="outline">Try Again</Button>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Share2 className="h-3 w-3 mr-2" />
                          Share
                        </Button>
                        <Button size="sm" className="flex-1">
                          Shop Now
                        </Button>
                      </div>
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