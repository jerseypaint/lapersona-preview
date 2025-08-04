import { useState, useEffect } from "react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { 
  Camera, Sparkles, RotateCcw, Download, Share2, Zap, Palette, Shirt, Ruler, 
  Scan, Brain, Heart, ShoppingBag, Layers, Eye, Settings, Play, Pause,
  Sun, Moon, Wind, Droplets, Clock, TrendingUp, Users, Award, Target,
  ArrowRight, ChevronRight, Filter, Search, Image, Video, Smartphone,
  Monitor, Tablet, Grid, BarChart3, PieChart, Activity, Calendar,
  Star, ThumbsUp, MessageCircle, Bookmark, RefreshCw, Check, X,
  Plus, Minus, MoreHorizontal, ExternalLink, Globe, Fingerprint,
  Shield, Lock, Unlock, AlertCircle, Info, HelpCircle, 
  Volume2, VolumeX, Maximize, Minimize, RotateCw, FlipHorizontal,
  FlipVertical, Crop, Move, ZoomIn, ZoomOut, Home, User
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VirtualTryOn() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [lightingMode, setLightingMode] = useState("natural");
  const [backgroundMode, setBackgroundMode] = useState("studio");
  const [fitAdjustment, setFitAdjustment] = useState([0]);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [viewMode, setViewMode] = useState("3d");
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [showStyleTips, setShowStyleTips] = useState(false);
  const [measurements, setMeasurements] = useState({
    height: 170,
    bust: 86,
    waist: 68,
    hips: 94,
    shoulderWidth: 38,
    armLength: 58,
    legLength: 102,
    neckSize: 36,
    footSize: 38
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
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-6">
              <TabsTrigger value="tryon">Try-On Studio</TabsTrigger>
              <TabsTrigger value="sizing">Smart Sizing</TabsTrigger>
              <TabsTrigger value="styling">AI Styling</TabsTrigger>
              <TabsTrigger value="outfits">Outfit Builder</TabsTrigger>
              <TabsTrigger value="analytics">Style Analytics</TabsTrigger>
              <TabsTrigger value="history">My Collection</TabsTrigger>
            </TabsList>

            <TabsContent value="tryon" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Advanced Virtual Mirror */}
                <Card className="lg:col-span-2 overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Camera className="h-5 w-5" />
                        <span>LAPERSONA Virtual Mirror 4.0</span>
                        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">AI-POWERED</Badge>
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Select value={viewMode} onValueChange={setViewMode}>
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3d">3D View</SelectItem>
                            <SelectItem value="ar">AR Mode</SelectItem>
                            <SelectItem value="360">360°</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-lg relative overflow-hidden mb-6">
                      {/* Scanning Animation */}
                      {isScanning && (
                        <div className="absolute inset-0 z-10">
                          <div className="absolute inset-0 bg-blue-500/20">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 animate-pulse" style={{ top: `${scanProgress}%` }} />
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center text-white">
                              <Scan className="h-16 w-16 mx-auto mb-4 animate-pulse text-blue-400" />
                              <p className="text-lg mb-2">Scanning Your Body...</p>
                              <Progress value={scanProgress} className="w-48 mx-auto mb-2" />
                              <p className="text-sm opacity-75">{Math.round(scanProgress)}% Complete</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Main Mirror Content */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="relative">
                            {selectedProduct ? (
                              <div className="space-y-4">
                                <div className="w-48 h-64 bg-white/10 rounded-lg mx-auto flex items-center justify-center">
                                  <Shirt className="h-24 w-24 text-white/60" />
                                </div>
                                <div className="bg-black/50 rounded-lg p-4">
                                  <h3 className="font-semibold text-lg">{selectedProduct.name}</h3>
                                  <p className="text-sm opacity-75">{selectedProduct.brand}</p>
                                  <Badge className="mt-2 bg-green-500">Perfect Fit - 96%</Badge>
                                </div>
                              </div>
                            ) : (
                              <>
                                <Camera className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                <p className="text-lg mb-2">AI-Powered Virtual Try-On Ready</p>
                                <p className="text-sm opacity-75">Select an item or start body scanning</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Advanced AR Controls */}
                      <div className="absolute top-4 right-4 space-y-2">
                        <div className="bg-black/50 rounded-lg p-2 space-y-2">
                          <Button size="sm" variant="secondary" className="w-10 h-10 p-0 bg-white/20 border-white/30">
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary" className="w-10 h-10 p-0 bg-white/20 border-white/30">
                            <FlipHorizontal className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary" className="w-10 h-10 p-0 bg-white/20 border-white/30">
                            <ZoomIn className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary" className="w-10 h-10 p-0 bg-white/20 border-white/30">
                            <Move className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Environment Controls */}
                      <div className="absolute top-4 left-4 space-y-2">
                        <div className="bg-black/50 rounded-lg p-2 space-y-2">
                          <Button 
                            size="sm" 
                            variant="secondary" 
                            className={`w-10 h-10 p-0 ${lightingMode === 'natural' ? 'bg-yellow-500' : 'bg-white/20'} border-white/30`}
                            onClick={() => setLightingMode('natural')}
                          >
                            <Sun className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="secondary" 
                            className={`w-10 h-10 p-0 ${lightingMode === 'studio' ? 'bg-blue-500' : 'bg-white/20'} border-white/30`}
                            onClick={() => setLightingMode('studio')}
                          >
                            <Zap className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="secondary" 
                            className={`w-10 h-10 p-0 ${lightingMode === 'evening' ? 'bg-purple-500' : 'bg-white/20'} border-white/30`}
                            onClick={() => setLightingMode('evening')}
                          >
                            <Moon className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Bottom Control Panel */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-black/70 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Button 
                                size="sm" 
                                variant="secondary"
                                onClick={() => {
                                  setIsScanning(true);
                                  setScanProgress(0);
                                  const interval = setInterval(() => {
                                    setScanProgress(prev => {
                                      if (prev >= 100) {
                                        clearInterval(interval);
                                        setIsScanning(false);
                                        toast({
                                          title: "Body Scan Complete!",
                                          description: "Your measurements have been updated for perfect fitting.",
                                        });
                                        return 100;
                                      }
                                      return prev + 2;
                                    });
                                  }, 100);
                                }}
                                disabled={isScanning}
                              >
                                <Scan className="h-4 w-4 mr-2" />
                                {isScanning ? "Scanning..." : "Body Scan"}
                              </Button>
                              <Button 
                                size="sm" 
                                variant="secondary"
                                onClick={() => {
                                  setIsAIAnalyzing(true);
                                  setTimeout(() => {
                                    setIsAIAnalyzing(false);
                                    setShowStyleTips(true);
                                    toast({
                                      title: "AI Analysis Complete!",
                                      description: "Sophia has analyzed your style and prepared recommendations.",
                                    });
                                  }, 3000);
                                }}
                                disabled={isAIAnalyzing}
                              >
                                <Brain className={`h-4 w-4 mr-2 ${isAIAnalyzing ? 'animate-pulse' : ''}`} />
                                {isAIAnalyzing ? "Analyzing..." : "AI Style Analysis"}
                              </Button>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="secondary">
                                <Download className="h-4 w-4 mr-2" />
                                Save Look
                              </Button>
                              <Button 
                                size="sm" 
                                variant="secondary"
                                onClick={() => setIsRecording(!isRecording)}
                                className={isRecording ? "bg-red-500 text-white" : ""}
                              >
                                {isRecording ? (
                                  <>
                                    <Pause className="h-4 w-4 mr-2" />
                                    Stop Recording
                                  </>
                                ) : (
                                  <>
                                    <Video className="h-4 w-4 mr-2" />
                                    Record Video
                                  </>
                                )}
                              </Button>
                              <Button size="sm" variant="secondary">
                                <Share2 className="h-4 w-4 mr-2" />
                                Share
                              </Button>
                            </div>
                          </div>
                          
                          {/* Quick Adjustment Sliders */}
                          <div className="grid grid-cols-3 gap-4 text-xs">
                            <div>
                              <Label className="text-white/80">Fit</Label>
                              <Slider
                                value={fitAdjustment}
                                onValueChange={setFitAdjustment}
                                max={100}
                                min={-100}
                                step={1}
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label className="text-white/80">Brightness</Label>
                              <Slider
                                defaultValue={[50]}
                                max={100}
                                min={0}
                                step={1}
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label className="text-white/80">Contrast</Label>
                              <Slider
                                defaultValue={[50]}
                                max={100}
                                min={0}
                                step={1}
                                className="mt-1"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Smart Actions Grid */}
                    <div className="grid grid-cols-4 gap-3">
                      <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                        <Sparkles className="h-5 w-5 mb-2" />
                        <span className="text-xs">Auto-Fit</span>
                      </Button>
                      <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                        <Palette className="h-5 w-5 mb-2" />
                        <span className="text-xs">Color Match</span>
                      </Button>
                      <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                        <Layers className="h-5 w-5 mb-2" />
                        <span className="text-xs">Layer Styles</span>
                      </Button>
                      <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
                        <Eye className="h-5 w-5 mb-2" />
                        <span className="text-xs">Style Preview</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Product Selection & Controls */}
                <div className="space-y-6">
                  {/* AI Style Assistant */}
                  {showStyleTips && (
                    <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-purple-800">
                          <Brain className="h-5 w-5" />
                          <span>Sophia's Style Analysis</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-purple-800">Perfect for your body type!</p>
                            <p className="text-xs text-purple-600 mt-1">
                              Based on your measurements, this silhouette enhances your natural proportions beautifully.
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3 bg-white rounded-lg border border-purple-200">
                            <div className="flex items-center space-x-2">
                              <Target className="h-4 w-4 text-purple-500" />
                              <span className="text-sm font-medium">Fit Score: 96%</span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">Optimal for your measurements</p>
                          </div>
                          <div className="p-3 bg-white rounded-lg border border-purple-200">
                            <div className="flex items-center space-x-2">
                              <Heart className="h-4 w-4 text-pink-500" />
                              <span className="text-sm font-medium">Style Match: 94%</span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">Matches your preferences</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => setShowStyleTips(false)}>
                          <X className="h-4 w-4 mr-2" />
                          Close Tips
                        </Button>
                      </CardContent>
                    </Card>
                  )}

                  {/* Smart Product Recommendations */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center space-x-2">
                          <Sparkles className="h-5 w-5" />
                          <span>Curated for You</span>
                        </CardTitle>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            <Filter className="h-4 w-4 mr-2" />
                            Filter
                          </Button>
                          <Button size="sm" variant="outline">
                            <Search className="h-4 w-4 mr-2" />
                            Search
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockProducts.map((product) => (
                          <div 
                            key={product.id}
                            className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                              selectedProduct?.id === product.id 
                                ? 'border-black bg-gray-50 shadow-lg transform scale-[1.02]' 
                                : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                            }`}
                            onClick={() => setSelectedProduct(product)}
                          >
                            <div className="flex items-center space-x-4">
                              <div className="relative">
                                <div className="w-20 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                                  <Shirt className="h-8 w-8 text-gray-400" />
                                </div>
                                {selectedProduct?.id === product.id && (
                                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <Check className="h-3 w-3 text-white" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h3 className="font-semibold text-lg">{product.name}</h3>
                                    <p className="text-sm text-gray-600 font-medium">{product.brand}</p>
                                    <p className="font-bold text-lg">{product.price}</p>
                                  </div>
                                  <div className="text-right">
                                    <Badge className="bg-green-100 text-green-800 mb-2">Perfect Match</Badge>
                                    <div className="flex items-center text-sm text-gray-500">
                                      <Eye className="h-4 w-4 mr-1" />
                                      <span>2.4k views</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-3 mt-3">
                                  <div className="flex items-center space-x-1">
                                    {[1,2,3,4,5].map(i => (
                                      <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full" />
                                    ))}
                                    <span className="text-sm text-gray-600 ml-2">4.8 (127 reviews)</span>
                                  </div>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                  <div className="flex space-x-2">
                                    <Badge variant="secondary" className="text-xs">{product.fit} Fit</Badge>
                                    <Badge variant="secondary" className="text-xs">{product.colors.length} Colors</Badge>
                                    <Badge variant="secondary" className="text-xs">Sustainable</Badge>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Button size="sm" variant="outline">
                                      <Heart className="h-4 w-4" />
                                    </Button>
                                    <Button 
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        startTryOnMutation.mutate(product.id);
                                      }}
                                      disabled={startTryOnMutation.isPending}
                                      className="bg-black text-white hover:bg-gray-800"
                                    >
                                      <Camera className="h-4 w-4 mr-2" />
                                      Try On Now
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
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

            {/* AI Styling Tab */}
            <TabsContent value="styling" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Brain className="h-5 w-5" />
                      <span>Sophia AI Style Consultant</span>
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">PREMIUM</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Brain className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-purple-800">Style DNA Analysis</h3>
                          <p className="text-sm text-purple-600 mt-1">
                            Based on your preferences, body measurements, and lifestyle, you have a sophisticated minimalist aesthetic with modern luxury influences.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Palette className="h-4 w-4 text-blue-500" />
                          <span className="font-medium text-sm">Color Profile</span>
                        </div>
                        <div className="flex space-x-1">
                          <div className="w-4 h-4 bg-black rounded-full"></div>
                          <div className="w-4 h-4 bg-white border rounded-full"></div>
                          <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                          <div className="w-4 h-4 bg-blue-900 rounded-full"></div>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">Sophisticated neutrals</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Shirt className="h-4 w-4 text-green-500" />
                          <span className="font-medium text-sm">Fit Preference</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">Tailored & Structured</Badge>
                        <p className="text-xs text-gray-600 mt-1">Clean lines, perfect fit</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">AI Recommendations</h4>
                      {[
                        { item: "Structured Blazer", confidence: 96, reason: "Enhances shoulder line" },
                        { item: "High-waist Trousers", confidence: 94, reason: "Elongates silhouette" },
                        { item: "Silk Camisole", confidence: 92, reason: "Adds elegance" },
                        { item: "Statement Necklace", confidence: 88, reason: "Focal point accent" }
                      ].map((rec, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm">{rec.item}</p>
                            <p className="text-xs text-gray-600">{rec.reason}</p>
                          </div>
                          <div className="text-right">
                            <Badge className="bg-green-100 text-green-800 text-xs">{rec.confidence}% match</Badge>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Complete Style Guide
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5" />
                      <span>Personal Style Evolution</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold">Style Journey Progress</h4>
                          <Badge variant="secondary">Level 7</Badge>
                        </div>
                        <Progress value={70} className="mb-2" />
                        <p className="text-sm text-gray-600">You're evolving into a confident style expert</p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-center p-3 border rounded-lg">
                          <TrendingUp className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                          <p className="text-sm font-medium">Confidence</p>
                          <p className="text-xs text-gray-600">+12%</p>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <Eye className="h-6 w-6 mx-auto text-green-500 mb-2" />
                          <p className="text-sm font-medium">Style Score</p>
                          <p className="text-xs text-gray-600">8.4/10</p>
                        </div>
                        <div className="text-center p-3 border rounded-lg">
                          <Users className="h-6 w-6 mx-auto text-purple-500 mb-2" />
                          <p className="text-sm font-medium">Influence</p>
                          <p className="text-xs text-gray-600">2.1k</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold">Style Challenges</h4>
                        {[
                          { challenge: "Monochrome Mastery", progress: 80, reward: "Color Expert Badge" },
                          { challenge: "Sustainable Fashion", progress: 60, reward: "Eco Warrior Badge" },
                          { challenge: "Statement Pieces", progress: 40, reward: "Bold Style Badge" }
                        ].map((challenge, i) => (
                          <div key={i} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-sm">{challenge.challenge}</p>
                              <Badge variant="outline" className="text-xs">{challenge.progress}%</Badge>
                            </div>
                            <Progress value={challenge.progress} className="mb-1" />
                            <p className="text-xs text-gray-600">Reward: {challenge.reward}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Outfit Builder Tab */}
            <TabsContent value="outfits" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Layers className="h-5 w-5" />
                      <span>Smart Outfit Builder</span>
                      <Badge className="bg-blue-100 text-blue-800">AI-POWERED</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { category: "Tops", count: 24, icon: Shirt },
                        { category: "Bottoms", count: 18, icon: Shirt },
                        { category: "Outerwear", count: 12, icon: Shirt },
                        { category: "Accessories", count: 31, icon: Shirt }
                      ].map((cat, i) => (
                        <div key={i} className="p-4 border rounded-lg text-center hover:border-black cursor-pointer transition-colors">
                          <cat.icon className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                          <p className="font-medium text-sm">{cat.category}</p>
                          <p className="text-xs text-gray-500">{cat.count} items</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-6 border-2 border-dashed border-gray-300 rounded-lg text-center">
                      <Layers className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <h3 className="font-semibold mb-2">Build Your Perfect Outfit</h3>
                      <p className="text-gray-600 mb-4">Drag items here or use AI suggestions to create looks</p>
                      <div className="flex items-center justify-center space-x-3">
                        <Button variant="outline">
                          <Sparkles className="h-4 w-4 mr-2" />
                          AI Outfit Suggestion
                        </Button>
                        <Button variant="outline">
                          <Palette className="h-4 w-4 mr-2" />
                          Color Coordinate
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Recent Combinations</h4>
                        <Button size="sm" variant="outline">View All</Button>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className="relative group">
                            <div className="aspect-[3/4] bg-gray-100 rounded-lg">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Layers className="h-8 w-8 text-gray-400" />
                              </div>
                            </div>
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                              <div className="text-center text-white">
                                <Button size="sm" variant="secondary" className="mb-2 w-16">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <p className="text-xs">Office Look</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Settings className="h-5 w-5" />
                      <span>Outfit Settings</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Occasion</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select occasion" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="work">Work/Office</SelectItem>
                            <SelectItem value="casual">Casual Day</SelectItem>
                            <SelectItem value="evening">Evening Out</SelectItem>
                            <SelectItem value="formal">Formal Event</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Season</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select season" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="spring">Spring</SelectItem>
                            <SelectItem value="summer">Summer</SelectItem>
                            <SelectItem value="fall">Fall</SelectItem>
                            <SelectItem value="winter">Winter</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Budget Range</Label>
                        <Slider
                          defaultValue={[500]}
                          max={2000}
                          min={100}
                          step={50}
                          className="mt-2"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>$100</span>
                          <span>$500</span>
                          <span>$2000+</span>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">Style Preference</Label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {["Minimalist", "Bohemian", "Classic", "Edgy", "Feminine", "Androgynous"].map((style) => (
                            <Badge key={style} variant="outline" className="cursor-pointer hover:bg-gray-100 justify-center py-2">
                              {style}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Outfit
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Style Analytics Tab */}
            <TabsContent value="analytics" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5" />
                      <span>Personal Style Analytics</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <ShoppingBag className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                        <p className="text-2xl font-bold">127</p>
                        <p className="text-sm text-gray-600">Items Tried</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <Heart className="h-8 w-8 mx-auto text-pink-500 mb-2" />
                        <p className="text-2xl font-bold">43</p>
                        <p className="text-sm text-gray-600">Favorites</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <Eye className="h-8 w-8 mx-auto text-green-500 mb-2" />
                        <p className="text-2xl font-bold">8.4</p>
                        <p className="text-sm text-gray-600">Style Score</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <TrendingUp className="h-8 w-8 mx-auto text-purple-500 mb-2" />
                        <p className="text-2xl font-bold">+12%</p>
                        <p className="text-sm text-gray-600">Confidence</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Style Breakdown</h4>
                      <div className="space-y-3">
                        {[
                          { style: "Minimalist", percentage: 45, color: "bg-blue-500" },
                          { style: "Classic", percentage: 30, color: "bg-green-500" },
                          { style: "Modern", percentage: 15, color: "bg-purple-500" },
                          { style: "Bohemian", percentage: 10, color: "bg-pink-500" }
                        ].map((style, i) => (
                          <div key={i} className="flex items-center space-x-3">
                            <div className="w-20 text-sm">{style.style}</div>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${style.color}`} 
                                style={{ width: `${style.percentage}%` }}
                              />
                            </div>
                            <div className="w-12 text-sm text-gray-600">{style.percentage}%</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Color Preferences</h4>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { color: "bg-black", usage: "35%" },
                            { color: "bg-white border", usage: "28%" },
                            { color: "bg-gray-500", usage: "20%" },
                            { color: "bg-blue-900", usage: "17%" }
                          ].map((color, i) => (
                            <div key={i} className="text-center">
                              <div className={`w-8 h-8 ${color.color} rounded-full mx-auto mb-1`}></div>
                              <p className="text-xs text-gray-600">{color.usage}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Fit Preferences</h4>
                        <div className="space-y-2">
                          {[
                            { fit: "Tailored", percentage: 60 },
                            { fit: "Relaxed", percentage: 25 },
                            { fit: "Oversized", percentage: 15 }
                          ].map((fit, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <span className="text-sm">{fit.fit}</span>
                              <span className="text-sm text-gray-600">{fit.percentage}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="h-5 w-5" />
                      <span>Style Goals</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      {[
                        { goal: "Build Professional Wardrobe", progress: 75, target: "85%" },
                        { goal: "Sustainable Fashion", progress: 60, target: "80%" },
                        { goal: "Statement Accessories", progress: 40, target: "70%" }
                      ].map((goal, i) => (
                        <div key={i} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-sm">{goal.goal}</p>
                            <Badge variant="outline" className="text-xs">{goal.progress}%</Badge>
                          </div>
                          <Progress value={goal.progress} className="mb-1" />
                          <p className="text-xs text-gray-600">Target: {goal.target}</p>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <Award className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">Achievement Unlocked!</span>
                      </div>
                      <p className="text-sm text-green-700">Style Consistency Expert</p>
                      <p className="text-xs text-green-600 mt-1">Maintained consistent style choices for 30 days</p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Recommendations</h4>
                      <div className="space-y-2">
                        {[
                          "Try bold patterns to expand your style range",
                          "Experiment with texture mixing",
                          "Add more color to your neutral palette"
                        ].map((rec, i) => (
                          <div key={i} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-sm text-gray-600">{rec}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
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

            {/* Enhanced My Collection Tab */}
            <TabsContent value="history" className="space-y-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold">My Virtual Wardrobe</h2>
                  <p className="text-gray-600">Curated collection of your tried and loved items</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Select defaultValue="recent">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Recent</SelectItem>
                      <SelectItem value="favorites">Favorites</SelectItem>
                      <SelectItem value="purchased">Purchased</SelectItem>
                      <SelectItem value="wishlist">Wishlist</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline">
                    <Grid className="h-4 w-4 mr-2" />
                    Grid View
                  </Button>
                  <Button size="sm" variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              {/* Stats Overview */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <Camera className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="text-2xl font-bold">127</p>
                      <p className="text-sm text-gray-600">Items Tried</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <Heart className="h-8 w-8 text-pink-500" />
                    <div>
                      <p className="text-2xl font-bold">43</p>
                      <p className="text-sm text-gray-600">Favorites</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <ShoppingBag className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold">18</p>
                      <p className="text-sm text-gray-600">Purchased</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-8 w-8 text-purple-500" />
                    <div>
                      <p className="text-2xl font-bold">24h</p>
                      <p className="text-sm text-gray-600">Try-On Time</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Button variant="outline" className="h-16 flex flex-col">
                  <Sparkles className="h-6 w-6 mb-2" />
                  <span className="text-sm">Create Lookbook</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col">
                  <Download className="h-6 w-6 mb-2" />
                  <span className="text-sm">Export Collection</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col">
                  <Share2 className="h-6 w-6 mb-2" />
                  <span className="text-sm">Share Wardrobe</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col">
                  <Brain className="h-6 w-6 mb-2" />
                  <span className="text-sm">AI Recommendations</span>
                </Button>
              </div>

              {/* Enhanced Item Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[
                  { name: "Silk Midi Dress", brand: "The Row", fit: 96, tried: "2 days ago", status: "loved", price: "$1,890" },
                  { name: "Cashmere Blazer", brand: "Loro Piana", fit: 94, tried: "1 week ago", status: "purchased", price: "$3,200" },
                  { name: "High-Waist Trousers", brand: "Bottega Veneta", fit: 92, tried: "3 days ago", status: "wishlist", price: "$1,450" },
                  { name: "Wool Coat", brand: "Max Mara", fit: 98, tried: "5 days ago", status: "loved", price: "$2,100" },
                  { name: "Silk Blouse", brand: "Saint Laurent", fit: 89, tried: "1 day ago", status: "trying", price: "$1,200" },
                  { name: "Leather Handbag", brand: "Hermès", fit: 95, tried: "1 week ago", status: "purchased", price: "$8,500" }
                ].map((item, i) => (
                  <Card key={i} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                    <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative">
                      {/* Status Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge 
                          className={`
                            ${item.status === 'loved' ? 'bg-pink-100 text-pink-800' :
                              item.status === 'purchased' ? 'bg-green-100 text-green-800' :
                              item.status === 'wishlist' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'}
                          `}
                        >
                          {item.status === 'loved' ? (
                            <><Heart className="h-3 w-3 mr-1" />Loved</>
                          ) : item.status === 'purchased' ? (
                            <><Check className="h-3 w-3 mr-1" />Owned</>
                          ) : item.status === 'wishlist' ? (
                            <><Bookmark className="h-3 w-3 mr-1" />Wishlist</>
                          ) : (
                            <><Eye className="h-3 w-3 mr-1" />Trying</>
                          )}
                        </Badge>
                      </div>

                      {/* Fit Score */}
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-white/90">
                          <Target className="h-3 w-3 mr-1" />
                          {item.fit}% Fit
                        </Badge>
                      </div>

                      {/* Item Preview */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Shirt className="h-16 w-16 text-gray-400" />
                      </div>

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="text-center text-white space-y-3">
                          <div className="flex items-center justify-center space-x-2">
                            <Button size="sm" variant="secondary">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="secondary">
                              <Camera className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="secondary">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button size="sm" className="bg-white text-black hover:bg-gray-100">
                            Try Again
                          </Button>
                        </div>
                      </div>

                      {/* Item Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                        <div className="text-white">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs opacity-90">Tried {item.tried}</p>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-sm">{item.brand}</p>
                          <p className="text-xs text-gray-600">{item.price}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button size="sm" variant="outline">
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Progress Bar for Fit */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-600">Perfect Fit</span>
                          <span className="text-xs font-medium">{item.fit}%</span>
                        </div>
                        <Progress value={item.fit} className="h-1" />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        {item.status === 'purchased' ? (
                          <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                            <Check className="h-4 w-4 mr-2" />
                            Owned
                          </Button>
                        ) : (
                          <Button size="sm" className="flex-1">
                            <ShoppingBag className="h-4 w-4 mr-2" />
                            Shop Now
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Collection Insights */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Collection Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Most Tried Categories</h4>
                      <div className="space-y-2">
                        {[
                          { category: "Dresses", percentage: 35, count: 44 },
                          { category: "Blazers", percentage: 28, count: 36 },
                          { category: "Trousers", percentage: 22, count: 28 },
                          { category: "Accessories", percentage: 15, count: 19 }
                        ].map((cat, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3 flex-1">
                              <span className="text-sm w-20">{cat.category}</span>
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-500 h-2 rounded-full" 
                                  style={{ width: `${cat.percentage}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-sm text-gray-600 ml-3">{cat.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Fit Success Rate</h4>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">94.2%</div>
                        <p className="text-sm text-gray-600">Average fit accuracy</p>
                        <Badge className="bg-green-100 text-green-800 mt-2">Excellent</Badge>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Style Evolution</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Minimalist</span>
                          <span className="text-sm text-gray-600">45%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Classic</span>
                          <span className="text-sm text-gray-600">30%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Contemporary</span>
                          <span className="text-sm text-gray-600">25%</span>
                        </div>
                      </div>
                    </div>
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