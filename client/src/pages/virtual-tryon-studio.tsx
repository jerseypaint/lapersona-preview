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
  FlipVertical, Crop, Move, ZoomIn, ZoomOut, Home, User, Grid3X3, List,
  Tag, DollarSign, Edit, Trash2, Upload, Scissors, CloudRain, Snowflake,
  MousePointer, Compass, Feather, Gem, Hexagon, Layers3, Megaphone, 
  Microscope, Shuffle, Sliders, Umbrella, Gamepad2, PenTool, Focus,
  Aperture, Headphones, Radio, Flame, Crown, Diamond, Coins, Trophy,
  Lightbulb, Bell, BookOpen, Folder, Copy, CheckCircle, CreditCard,
  Truck, Package, Tv, Wifi, Bluetooth, Database, Server, Cloud
} from "lucide-react";

export default function VirtualTryOnStudio() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  
  // Main interface states
  const [activeTab, setActiveTab] = useState("virtual-mirror");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [viewMode, setViewMode] = useState("3d-immersive");
  
  // Virtual Try-On States
  const [isRecording, setIsRecording] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [lightingMode, setLightingMode] = useState("natural");
  const [backgroundMode, setBackgroundMode] = useState("studio");
  const [fitAdjustment, setFitAdjustment] = useState([0]);
  const [isAIAnalyzing, setIsAIAnalyzing] = useState(false);
  const [showStyleTips, setShowStyleTips] = useState(false);
  
  // Virtual Closet States
  const [closetViewMode, setClosetViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeason, setSelectedSeason] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);
  
  // Advanced Features States
  const [cameraAngle, setCameraAngle] = useState("front");
  const [zoomLevel, setZoomLevel] = useState([100]);
  const [bodyPosition, setBodyPosition] = useState("standing");
  const [environmentMode, setEnvironmentMode] = useState("studio");
  const [skinTone, setSkinTone] = useState("medium");
  const [hairStyle, setHairStyle] = useState("default");
  const [accessoriesEnabled, setAccessoriesEnabled] = useState(true);
  const [makeupEnabled, setMakeupEnabled] = useState(false);
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [autoRotation, setAutoRotation] = useState(false);
  const [motionCapture, setMotionCapture] = useState(false);
  
  // Style Analysis Details Modal States
  const [showStyleAnalysisDetails, setShowStyleAnalysisDetails] = useState(false);
  const [styleAnalysisDetailsStep, setStyleAnalysisDetailsStep] = useState(1);
  
  // Body measurements and fit analysis
  const [measurements, setMeasurements] = useState({
    height: 170,
    bust: 86,
    waist: 68,
    hips: 94,
    shoulderWidth: 38,
    armLength: 58,
    legLength: 102,
    neckSize: 36,
    footSize: 38,
    inseam: 76,
    thighCircumference: 54,
    armCircumference: 28,
    wristCircumference: 16,
    ankleCircumference: 23
  });

  // Comprehensive product catalog
  const virtualClosetItems = [
    {
      id: 1,
      name: "Sophia AI Recommended Blazer",
      category: "Blazers",
      brand: "Theory",
      season: "Fall",
      color: "Navy",
      size: "M",
      price: 495,
      image: "/api/placeholder/300/400",
      tags: ["Work", "Professional", "Versatile"],
      fitScore: 94,
      sustainabilityRating: 87,
      qualityScore: 91,
      styleMatch: 96,
      occasion: ["Business", "Formal", "Date Night"],
      materials: ["Wool Blend", "Polyester Lining"],
      careInstructions: "Dry Clean Only",
      brandStory: "Theory's commitment to modern sophistication",
      wearCount: 12,
      costPerWear: 41.25,
      lastWorn: "2024-01-15",
      purchased: "2023-11-20",
      condition: "Excellent",
      alterations: ["Sleeves shortened"],
      coordinates: ["White Shirt", "Black Trousers", "Nude Pumps"],
      weatherSuitability: ["Cool", "Moderate"],
      bodyTypeRecommendation: "Perfect for rectangle body shapes",
      stylistNotes: "Pairs beautifully with statement jewelry"
    },
    {
      id: 2,
      name: "Silk Midi Dress",
      category: "Dresses",
      brand: "Reformation",
      season: "Spring",
      color: "Emerald",
      size: "S",
      price: 248,
      image: "/api/placeholder/300/400",
      tags: ["Elegant", "Sustainable", "Event"],
      fitScore: 89,
      sustainabilityRating: 95,
      qualityScore: 88,
      styleMatch: 92,
      occasion: ["Cocktail", "Wedding Guest", "Date Night"],
      materials: ["100% Silk"],
      careInstructions: "Hand Wash Cold",
      brandStory: "Reformation's eco-conscious luxury",
      wearCount: 8,
      costPerWear: 31.00,
      lastWorn: "2024-01-10",
      purchased: "2023-12-05",
      condition: "Like New",
      alterations: ["Hem adjusted"],
      coordinates: ["Gold Heels", "Clutch Bag", "Statement Earrings"],
      weatherSuitability: ["Warm", "Mild"],
      bodyTypeRecommendation: "Flattering on pear and hourglass shapes",
      stylistNotes: "The color brings out green eyes beautifully"
    },
    {
      id: 3,
      name: "Premium Cashmere Sweater",
      category: "Knitwear",
      brand: "Everlane",
      season: "Winter",
      color: "Cream",
      size: "M",
      price: 138,
      image: "/api/placeholder/300/400",
      tags: ["Luxury", "Comfort", "Investment"],
      fitScore: 97,
      sustainabilityRating: 82,
      qualityScore: 95,
      styleMatch: 94,
      occasion: ["Casual", "Travel", "Weekend"],
      materials: ["100% Mongolian Cashmere"],
      careInstructions: "Hand Wash or Dry Clean",
      brandStory: "Everlane's radical transparency",
      wearCount: 24,
      costPerWear: 5.75,
      lastWorn: "2024-01-20",
      purchased: "2023-10-15",
      condition: "Good",
      alterations: [],
      coordinates: ["Dark Jeans", "Ankle Boots", "Scarf"],
      weatherSuitability: ["Cold", "Cool"],
      bodyTypeRecommendation: "Universally flattering silhouette",
      stylistNotes: "Perfect layering piece for transitional weather"
    }
  ];

  // Advanced outfit combinations
  const aiGeneratedOutfits = [
    {
      id: 1,
      name: "Executive Excellence",
      items: ["Navy Blazer", "White Silk Blouse", "Black Tailored Trousers", "Pointed Toe Pumps"],
      occasion: "Business Meeting",
      confidence: 96,
      styleScore: 94,
      appropriateness: 98,
      seasonality: "Year-round",
      budget: "$850",
      aiInsight: "This combination projects authority while maintaining sophistication. The structured blazer creates a powerful silhouette.",
      colorHarmony: 92,
      proportionBalance: 95,
      trendRelevance: 88,
      personalityMatch: 93,
      occasion_tags: ["Professional", "Leadership", "Presentation"],
      weather: "Indoor/Climate Controlled",
      timeOfDay: "9AM - 6PM",
      brandMix: ["Theory", "Equipment", "Vince", "Stuart Weitzman"],
      pricePoint: "Premium",
      versatility: 85,
      investment_value: 91
    },
    {
      id: 2,
      name: "Weekend Luxe",
      items: ["Cashmere Sweater", "High-Rise Jeans", "Leather Jacket", "White Sneakers"],
      occasion: "Casual Weekend",
      confidence: 89,
      styleScore: 91,
      appropriateness: 95,
      seasonality: "Fall/Winter",
      budget: "$645",
      aiInsight: "Effortless luxury meets comfort. The cashmere elevates casual denim to sophisticated weekend wear.",
      colorHarmony: 88,
      proportionBalance: 92,
      trendRelevance: 94,
      personalityMatch: 96,
      occasion_tags: ["Relaxed", "Stylish", "Comfortable"],
      weather: "Cool Weather",
      timeOfDay: "Anytime",
      brandMix: ["Everlane", "Frame", "Acne Studios", "Common Projects"],
      pricePoint: "Contemporary",
      versatility: 97,
      investment_value: 88
    },
    {
      id: 3,
      name: "Garden Party Chic",
      items: ["Floral Midi Dress", "Woven Belt", "Block Heel Sandals", "Straw Hat"],
      occasion: "Outdoor Event",
      confidence: 93,
      styleScore: 96,
      appropriateness: 97,
      seasonality: "Spring/Summer",
      budget: "$420",
      aiInsight: "Perfect balance of feminine charm and practical elegance for outdoor events. The midi length is sophisticated yet comfortable.",
      colorHarmony: 97,
      proportionBalance: 93,
      trendRelevance: 92,
      personalityMatch: 89,
      occasion_tags: ["Feminine", "Fresh", "Elegant"],
      weather: "Warm & Sunny",
      timeOfDay: "Afternoon",
      brandMix: ["Reformation", "J.Crew", "Madewell", "Lack of Color"],
      pricePoint: "Accessible Luxury",
      versatility: 78,
      investment_value: 82
    }
  ];

  // Sophia AI Style Analysis Data
  const styleAnalysis = {
    styleDNA: {
      primary: "Contemporary Classic",
      secondary: "Minimalist Chic",
      confidence: 94,
      evolution: "Trending towards sustainable luxury"
    },
    colorProfile: {
      dominantColors: ["Navy", "Black", "White", "Cream"],
      accentColors: ["Emerald", "Burgundy", "Camel"],
      seasonalPalette: "Deep Winter",
      colorConfidence: 91
    },
    bodyAnalysis: {
      shape: "Rectangle",
      bestFeatures: ["Long legs", "Defined shoulders"],
      recommendations: ["Cinched waists", "A-line silhouettes"],
      proportionScore: 88
    },
    lifestyleMatch: {
      professional: 95,
      casual: 82,
      formal: 89,
      travel: 76,
      overall: 85
    },
    budgetAnalysis: {
      averageSpend: "$285",
      priceRange: "$50-$800",
      valueConsciousness: 89,
      investmentPieces: 34
    }
  };

  // Fit scoring algorithm
  const calculateFitScore = (item, measurements) => {
    const sizeMapping = {
      'XS': { bust: 82, waist: 64, hips: 90 },
      'S': { bust: 86, waist: 68, hips: 94 },
      'M': { bust: 90, waist: 72, hips: 98 },
      'L': { bust: 94, waist: 76, hips: 102 }
    };
    
    const itemSize = sizeMapping[item.size] || sizeMapping['M'];
    const bustFit = Math.max(0, 100 - Math.abs(measurements.bust - itemSize.bust) * 2);
    const waistFit = Math.max(0, 100 - Math.abs(measurements.waist - itemSize.waist) * 2);
    const hipFit = Math.max(0, 100 - Math.abs(measurements.hips - itemSize.hips) * 2);
    
    return Math.round((bustFit + waistFit + hipFit) / 3);
  };

  // Enhanced handlers
  const handleStartVirtualTryOn = (product) => {
    setSelectedProduct(product);
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate body scanning process
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          toast({
            title: "Body Scan Complete",
            description: "3D body model generated with 99.2% accuracy. Ready for virtual try-on experience.",
          });
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const handleGenerateOutfits = () => {
    setIsAIAnalyzing(true);
    setTimeout(() => {
      setIsAIAnalyzing(false);
      toast({
        title: "Sophia AI Outfit Generator",
        description: "Created 15 sophisticated outfit combinations analyzing your style DNA, body measurements, and wardrobe pieces.",
      });
    }, 3000);
  };

  const handleStyleAnalysis = () => {
    setStyleAnalysisDetailsStep(1);
    setShowStyleAnalysisDetails(true);
  };

  const startBodyScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const scanSteps = [
      "Initializing 3D cameras...",
      "Detecting body landmarks...",
      "Measuring proportions...",
      "Analyzing posture...",
      "Calculating fit preferences...",
      "Generating 3D avatar...",
      "Finalizing measurements..."
    ];
    
    scanSteps.forEach((step, index) => {
      setTimeout(() => {
        setScanProgress((index + 1) * (100 / scanSteps.length));
        if (index === scanSteps.length - 1) {
          setIsScanning(false);
          toast({
            title: "3D Body Scan Complete",
            description: "Your virtual avatar is ready with precise measurements and fit preferences.",
          });
        }
      }, (index + 1) * 800);
    });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Enhanced Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Camera className="w-10 h-10 text-black" />
              <div>
                <h1 className="text-4xl font-bold text-black">Virtual Try-On Studio</h1>
                <p className="text-gray-600">Advanced AI-Powered Virtual Fitting & Wardrobe Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-black text-white px-3 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                Sophia AI Powered
              </Badge>
              <Badge className="bg-green-600 text-white px-3 py-2">
                <Shield className="w-4 h-4 mr-2" />
                3D Secure
              </Badge>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="text-center">
              <div className="text-2xl font-bold text-black">247</div>
              <div className="text-sm text-gray-600">Wardrobe Items</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">156</div>
              <div className="text-sm text-gray-600">Outfit Combinations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">94%</div>
              <div className="text-sm text-gray-600">Fit Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black">$12,450</div>
              <div className="text-sm text-gray-600">Wardrobe Value</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interface */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-gray-300 p-1 rounded-xl grid grid-cols-6 w-full h-12">
            <TabsTrigger value="virtual-mirror" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Camera className="w-4 h-4 mr-2" />
              Virtual Mirror
            </TabsTrigger>
            <TabsTrigger value="body-scan" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Scan className="w-4 h-4 mr-2" />
              3D Body Scan
            </TabsTrigger>
            <TabsTrigger value="smart-closet" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Shirt className="w-4 h-4 mr-2" />
              Smart Closet
            </TabsTrigger>
            <TabsTrigger value="outfit-builder" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Layers className="w-4 h-4 mr-2" />
              Outfit Builder
            </TabsTrigger>
            <TabsTrigger value="sophia-ai" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <Brain className="w-4 h-4 mr-2" />
              Sophia AI
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-black data-[state=active]:text-white text-black">
              <BarChart3 className="w-4 h-4 mr-2" />
              Style Analytics
            </TabsTrigger>
          </TabsList>

          {/* Virtual Mirror Tab */}
          <TabsContent value="virtual-mirror" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Virtual Mirror */}
              <div className="lg:col-span-2">
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-black">
                      <div className="flex items-center gap-2">
                        <Camera className="w-5 h-5" />
                        3D Virtual Mirror
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <RotateCw className="w-4 h-4 mr-1" />
                          Rotate
                        </Button>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Maximize className="w-4 h-4 mr-1" />
                          Fullscreen
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative bg-gray-100 aspect-[3/4] rounded-xl overflow-hidden">
                      {/* Virtual Mirror Display */}
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="text-center">
                          {isScanning ? (
                            <div className="space-y-4">
                              <Scan className="w-16 h-16 mx-auto text-black animate-spin" />
                              <div>
                                <div className="text-lg font-semibold text-black">Scanning Body...</div>
                                <Progress value={scanProgress} className="w-64 mx-auto mt-2" />
                                <div className="text-sm text-gray-600 mt-1">{scanProgress}% Complete</div>
                              </div>
                            </div>
                          ) : selectedProduct ? (
                            <div className="space-y-4">
                              <div className="w-64 h-80 bg-white rounded-lg shadow-lg mx-auto flex items-center justify-center">
                                <div className="text-center">
                                  <img 
                                    src={selectedProduct.image} 
                                    alt={selectedProduct.name}
                                    className="w-48 h-64 object-cover rounded"
                                  />
                                  <div className="mt-2 text-sm font-medium text-black">{selectedProduct.name}</div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-600">Virtual Try-On Active</div>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              <Camera className="w-16 h-16 mx-auto text-gray-400" />
                              <div>
                                <div className="text-lg font-semibold text-black">Start Your Virtual Try-On</div>
                                <div className="text-sm text-gray-600">Select an item or start body scanning</div>
                              </div>
                              <Button 
                                onClick={startBodyScan}
                                className="bg-black text-white hover:bg-gray-800"
                              >
                                <Scan className="w-4 h-4 mr-2" />
                                Start 3D Body Scan
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Controls Overlay */}
                      {selectedProduct && (
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="bg-white/90 backdrop-blur rounded-lg p-4">
                            <div className="grid grid-cols-4 gap-2 text-xs">
                              <Button variant="outline" size="sm" className="border-black text-black">
                                <RotateCcw className="w-3 h-3 mr-1" />
                                Rotate
                              </Button>
                              <Button variant="outline" size="sm" className="border-black text-black">
                                <ZoomIn className="w-3 h-3 mr-1" />
                                Zoom
                              </Button>
                              <Button variant="outline" size="sm" className="border-black text-black">
                                <Palette className="w-3 h-3 mr-1" />
                                Colors
                              </Button>
                              <Button variant="outline" size="sm" className="border-black text-black">
                                <Ruler className="w-3 h-3 mr-1" />
                                Fit
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Advanced Controls */}
                    <div className="mt-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-black">Camera Angle</Label>
                          <Select value={cameraAngle} onValueChange={setCameraAngle}>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="front">Front View</SelectItem>
                              <SelectItem value="side">Side View</SelectItem>
                              <SelectItem value="back">Back View</SelectItem>
                              <SelectItem value="360">360° Rotation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-black">Environment</Label>
                          <Select value={environmentMode} onValueChange={setEnvironmentMode}>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="studio">Photo Studio</SelectItem>
                              <SelectItem value="office">Office Setting</SelectItem>
                              <SelectItem value="casual">Casual Environment</SelectItem>
                              <SelectItem value="outdoor">Outdoor Scene</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-black">Zoom Level: {zoomLevel[0]}%</Label>
                        <Slider
                          value={zoomLevel}
                          onValueChange={setZoomLevel}
                          max={200}
                          min={50}
                          step={5}
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Try-On Controls */}
              <div className="space-y-6">
                {/* Quick Product Selection */}
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">Quick Try-On</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {virtualClosetItems.slice(0, 3).map((item) => (
                      <div 
                        key={item.id}
                        className={`cursor-pointer rounded-lg p-3 border transition-all ${
                          selectedProduct?.id === item.id 
                            ? 'border-black bg-gray-100' 
                            : 'border-gray-200 hover:border-black'
                        }`}
                        onClick={() => handleStartVirtualTryOn(item)}
                      >
                        <div className="flex items-center gap-3">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-12 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm text-black">{item.name}</h4>
                            <p className="text-xs text-gray-600">{item.brand}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs border-black text-black">
                                Fit: {item.fitScore}%
                              </Badge>
                              <span className="text-xs text-gray-500">{item.size}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <Button 
                      className="w-full bg-black text-white hover:bg-gray-800"
                      onClick={() => setActiveTab("smart-closet")}
                    >
                      <Shirt className="w-4 h-4 mr-2" />
                      Browse Full Closet
                    </Button>
                  </CardContent>
                </Card>

                {/* Fit Analysis */}
                {selectedProduct && (
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black text-sm">Fit Analysis</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Overall Fit</span>
                          <span className="text-sm font-semibold text-black">{selectedProduct.fitScore}%</span>
                        </div>
                        <Progress value={selectedProduct.fitScore} className="h-2" />
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Chest/Bust</span>
                          <span className="text-black">Perfect</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Waist</span>
                          <span className="text-black">Good</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Length</span>
                          <span className="text-black">Ideal</span>
                        </div>
                      </div>

                      <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                        <p className="text-xs font-medium text-green-800">Fit Recommendation</p>
                        <p className="text-xs text-green-700 mt-1">
                          Excellent fit for your body type. This size and style are perfect for your measurements.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          {/* 3D Body Scan Tab */}
          <TabsContent value="body-scan" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">3D Body Scanning</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="w-64 h-80 bg-gray-100 rounded-xl mx-auto flex items-center justify-center">
                      {isScanning ? (
                        <div className="space-y-4">
                          <Scan className="w-16 h-16 mx-auto text-black animate-spin" />
                          <div>
                            <div className="text-lg font-semibold text-black">Scanning...</div>
                            <Progress value={scanProgress} className="w-48 mx-auto mt-2" />
                            <div className="text-sm text-gray-600 mt-1">{scanProgress}% Complete</div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <User className="w-16 h-16 mx-auto text-gray-400" />
                          <div>
                            <div className="text-lg font-semibold text-black">Ready to Scan</div>
                            <div className="text-sm text-gray-600">Position yourself in the scanning area</div>
                          </div>
                          <Button 
                            onClick={startBodyScan}
                            className="bg-black text-white hover:bg-gray-800"
                          >
                            <Scan className="w-4 h-4 mr-2" />
                            Start Scan
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Measurement Input */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-black">Height (cm)</Label>
                      <Input 
                        type="number" 
                        value={measurements.height}
                        onChange={(e) => setMeasurements({...measurements, height: parseInt(e.target.value)})}
                        className="bg-white border-gray-300 text-black"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-black">Weight (kg)</Label>
                      <Input 
                        type="number" 
                        placeholder="Optional"
                        className="bg-white border-gray-300 text-black"
                      />
                    </div>
                  </div>

                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    <Download className="w-4 h-4 mr-2" />
                    Save Body Profile
                  </Button>
                </CardContent>
              </Card>

              {/* Measurements Display */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Body Measurements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(measurements).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-black">{value} cm</span>
                          <Button variant="ghost" size="sm" className="w-6 h-6 p-0">
                            <Edit className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Scanning Benefits</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• 99.2% measurement accuracy</li>
                      <li>• Personalized fit recommendations</li>
                      <li>• Enhanced virtual try-on experience</li>
                      <li>• Size prediction across all brands</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Smart Closet Tab */}
          <TabsContent value="smart-closet" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black">Smart Wardrobe</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <Input 
                    placeholder="Search your wardrobe..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 bg-white border-gray-300 text-black"
                  />
                </div>
                <Select value={closetViewMode} onValueChange={setClosetViewMode}>
                  <SelectTrigger className="w-32 bg-white border-gray-300 text-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="grid">
                      <Grid3X3 className="w-4 h-4 mr-2" />
                      Grid
                    </SelectItem>
                    <SelectItem value="list">
                      <List className="w-4 h-4 mr-2" />
                      List
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-white border-gray-300 text-black">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="tops">Tops</SelectItem>
                  <SelectItem value="bottoms">Bottoms</SelectItem>
                  <SelectItem value="dresses">Dresses</SelectItem>
                  <SelectItem value="outerwear">Outerwear</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                <SelectTrigger className="w-32 bg-white border-gray-300 text-black">
                  <SelectValue placeholder="Season" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Seasons</SelectItem>
                  <SelectItem value="spring">Spring</SelectItem>
                  <SelectItem value="summer">Summer</SelectItem>
                  <SelectItem value="fall">Fall</SelectItem>
                  <SelectItem value="winter">Winter</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-white border-gray-300 text-black">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recently Added</SelectItem>
                  <SelectItem value="worn">Most Worn</SelectItem>
                  <SelectItem value="fit">Best Fit Score</SelectItem>
                  <SelectItem value="price">Price: High to Low</SelectItem>
                  <SelectItem value="brand">Brand A-Z</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="border-black text-black">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>

            {/* Wardrobe Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {virtualClosetItems.map((item) => (
                <Card key={item.id} className="bg-white border-gray-200 overflow-hidden">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-2 left-2 flex gap-1">
                      <Badge className="bg-black text-white text-xs">
                        {item.fitScore}% Fit
                      </Badge>
                    </div>
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Button variant="secondary" size="sm" className="w-8 h-8 p-0 bg-white/80">
                        <Heart className="h-4 w-4 text-black" />
                      </Button>
                      <Button variant="secondary" size="sm" className="w-8 h-8 p-0 bg-white/80">
                        <Eye className="h-4 w-4 text-black" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm text-black">{item.name}</h3>
                      <p className="text-xs text-gray-600">{item.brand}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-black">${item.price}</span>
                        <Badge variant="outline" className="text-xs border-black text-black">
                          {item.condition}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs border-gray-300 text-gray-600">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-xs mt-3">
                        <div className="text-center">
                          <Clock className="h-3 w-3 mx-auto mb-1 text-gray-400" />
                          <span className="text-gray-600">{item.wearCount}x worn</span>
                        </div>
                        <div className="text-center">
                          <DollarSign className="h-3 w-3 mx-auto mb-1 text-gray-400" />
                          <span className="text-gray-600">${item.costPerWear}</span>
                        </div>
                        <div className="text-center">
                          <Star className="h-3 w-3 mx-auto mb-1 text-gray-400" />
                          <span className="text-gray-600">{item.styleMatch}%</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-black text-white hover:bg-gray-800 text-xs"
                          onClick={() => handleStartVirtualTryOn(item)}
                        >
                          <Camera className="h-3 w-3 mr-1" />
                          Try On
                        </Button>
                        <Button variant="outline" size="sm" className="border-black text-black text-xs">
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Outfit Builder Tab */}
          <TabsContent value="outfit-builder" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Outfit Canvas */}
              <div className="lg:col-span-2">
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-black">
                      <div className="flex items-center gap-2">
                        <Layers className="w-5 h-5" />
                        Outfit Builder
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <RefreshCw className="w-4 h-4 mr-1" />
                          Reset
                        </Button>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Download className="w-4 h-4 mr-1" />
                          Save
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4 h-96">
                      {/* Outfit Categories */}
                      <div className="space-y-4">
                        <div className="text-sm font-medium text-black">Top</div>
                        <div className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="text-sm font-medium text-black">Bottom</div>
                        <div className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="text-sm font-medium text-black">Shoes</div>
                        <div className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="text-sm font-medium text-black">Accessories</div>
                        <div className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Button 
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={handleGenerateOutfits}
                      >
                        <Brain className="w-4 h-4 mr-2" />
                        Generate AI Outfits
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* AI Generated Outfits */}
              <div>
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black text-sm">AI Outfit Suggestions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isAIAnalyzing ? (
                      <div className="text-center py-8">
                        <Brain className="w-12 h-12 mx-auto text-black animate-pulse mb-4" />
                        <div className="text-sm font-medium text-black">Sophia AI is creating outfits...</div>
                        <Progress value={66} className="w-full mt-2" />
                      </div>
                    ) : (
                      aiGeneratedOutfits.slice(0, 3).map((outfit) => (
                        <div key={outfit.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-sm text-black">{outfit.name}</h4>
                            <Badge className="bg-green-100 text-green-800 text-xs">
                              {outfit.confidence}% match
                            </Badge>
                          </div>
                          
                          <p className="text-xs text-gray-600 mb-3">{outfit.occasion}</p>
                          
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Style Score</span>
                              <span className="text-black">{outfit.styleScore}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Budget</span>
                              <span className="text-black">{outfit.budget}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Versatility</span>
                              <span className="text-black">{outfit.versatility}%</span>
                            </div>
                          </div>

                          <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                            <div className="font-medium text-black mb-1">AI Insight:</div>
                            <p className="text-gray-700">{outfit.aiInsight}</p>
                          </div>

                          <Button 
                            size="sm" 
                            className="w-full mt-3 bg-black text-white hover:bg-gray-800 text-xs"
                            onClick={() => setActiveTab("virtual-mirror")}
                          >
                            <Camera className="w-3 h-3 mr-1" />
                            Try This Outfit
                          </Button>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Sophia AI Tab */}
          <TabsContent value="sophia-ai" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Style DNA Analysis */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Brain className="w-5 h-5" />
                    Your Style DNA
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-black mb-2">{styleAnalysis.styleDNA.primary}</div>
                    <div className="text-lg text-gray-600">{styleAnalysis.styleDNA.secondary}</div>
                    <Badge className="mt-2 bg-green-100 text-green-800">
                      {styleAnalysis.styleDNA.confidence}% confidence
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-black">Color Profile Match</span>
                        <span className="text-sm text-gray-600">{styleAnalysis.colorProfile.colorConfidence}%</span>
                      </div>
                      <Progress value={styleAnalysis.colorProfile.colorConfidence} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-black">Body Shape Analysis</span>
                        <span className="text-sm text-gray-600">{styleAnalysis.bodyAnalysis.proportionScore}%</span>
                      </div>
                      <Progress value={styleAnalysis.bodyAnalysis.proportionScore} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-black">Lifestyle Match</span>
                        <span className="text-sm text-gray-600">{styleAnalysis.lifestyleMatch.overall}%</span>
                      </div>
                      <Progress value={styleAnalysis.lifestyleMatch.overall} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Style Evolution</h4>
                    <p className="text-sm text-blue-800">{styleAnalysis.styleDNA.evolution}</p>
                  </div>

                  <Button 
                    className="w-full bg-black text-white hover:bg-gray-800"
                    onClick={handleStyleAnalysis}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Update Style Analysis
                  </Button>
                </CardContent>
              </Card>

              {/* Color Palette */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Palette className="w-5 h-5" />
                    Personal Color Palette
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium text-black mb-3">Dominant Colors</h4>
                    <div className="grid grid-cols-4 gap-2">
                      {styleAnalysis.colorProfile.dominantColors.map((color, index) => (
                        <div key={index} className="text-center">
                          <div 
                            className={`w-12 h-12 rounded-full mx-auto mb-1 ${
                              color === 'Navy' ? 'bg-blue-900' :
                              color === 'Black' ? 'bg-black' :
                              color === 'White' ? 'bg-white border border-gray-300' :
                              color === 'Cream' ? 'bg-yellow-100' :
                              'bg-gray-400'
                            }`}
                          />
                          <span className="text-xs text-gray-600">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-black mb-3">Accent Colors</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {styleAnalysis.colorProfile.accentColors.map((color, index) => (
                        <div key={index} className="text-center">
                          <div 
                            className={`w-10 h-10 rounded-full mx-auto mb-1 ${
                              color === 'Emerald' ? 'bg-emerald-600' :
                              color === 'Burgundy' ? 'bg-red-900' :
                              color === 'Camel' ? 'bg-yellow-800' :
                              'bg-gray-400'
                            }`}
                          />
                          <span className="text-xs text-gray-600">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-900 mb-2">Season Analysis</h4>
                    <p className="text-sm text-yellow-800">
                      You are a <strong>{styleAnalysis.colorProfile.seasonalPalette}</strong> - rich, dramatic colors work best for you.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Style Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Wardrobe Analytics */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <BarChart3 className="w-5 h-5" />
                    Wardrobe Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black">247</div>
                      <div className="text-sm text-gray-600">Total Items</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-black">$12,450</div>
                      <div className="text-sm text-gray-600">Total Value</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-black">Category Distribution</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Tops (89 items)</span>
                          <span className="text-black">36%</span>
                        </div>
                        <Progress value={36} className="h-1" />
                        
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Bottoms (67 items)</span>
                          <span className="text-black">27%</span>
                        </div>
                        <Progress value={27} className="h-1" />
                        
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Dresses (45 items)</span>
                          <span className="text-black">18%</span>
                        </div>
                        <Progress value={18} className="h-1" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h4 className="font-medium text-purple-900 mb-2">Insight</h4>
                    <p className="text-sm text-purple-800">
                      Your wardrobe is well-balanced with a slight focus on versatile tops. Consider adding more outerwear for seasonal variety.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Cost Per Wear */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <DollarSign className="w-5 h-5" />
                    Cost Per Wear Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-black">$18.50</div>
                    <div className="text-sm text-gray-600">Average Cost Per Wear</div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Best Value Items</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">High ROI</Badge>
                    </div>
                    
                    {virtualClosetItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-8 h-10 object-cover rounded"
                          />
                          <div>
                            <div className="text-sm font-medium text-black">{item.name}</div>
                            <div className="text-xs text-gray-600">{item.wearCount}x worn</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-black">${item.costPerWear}</div>
                          <div className="text-xs text-gray-600">per wear</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-900 mb-2">Recommendation</h4>
                    <p className="text-sm text-green-800">
                      Focus on versatile pieces that can be worn multiple times. Your cashmere sweater has the best cost-per-wear ratio.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Style Analysis Details Modal */}
        {showStyleAnalysisDetails && (
          <Dialog open={showStyleAnalysisDetails} onOpenChange={setShowStyleAnalysisDetails}>
            <DialogContent className="bg-white border-black text-black max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3 text-black text-2xl">
                  <Brain className="h-8 w-8 text-black" />
                  Sophia AI Style Analysis Intelligence Platform
                </DialogTitle>
                <div className="text-gray-600 text-lg">
                  Advanced AI-powered style analysis featuring comprehensive personal style DNA evaluation, color profile assessment, 
                  fit scoring technology, and intelligent wardrobe optimization for personalized fashion recommendations and style enhancement
                </div>
              </DialogHeader>

              {/* Step Navigation */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    styleAnalysisDetailsStep === 1 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    1
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    styleAnalysisDetailsStep === 2 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    2
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    styleAnalysisDetailsStep === 3 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    3
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    styleAnalysisDetailsStep === 4 ? "bg-black text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    4
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-black font-semibold">
                    {styleAnalysisDetailsStep === 1 && "Style DNA Analysis"}
                    {styleAnalysisDetailsStep === 2 && "Color Profile Intelligence"}
                    {styleAnalysisDetailsStep === 3 && "Fit Technology Assessment"}
                    {styleAnalysisDetailsStep === 4 && "Wardrobe Optimization"}
                  </div>
                  <div className="text-gray-600 text-sm">Step {styleAnalysisDetailsStep} of 4</div>
                </div>
              </div>

              {/* Step 1: Style DNA Analysis */}
              {styleAnalysisDetailsStep === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Style DNA Analysis</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Comprehensive personal style intelligence featuring advanced DNA analysis with 94.2% accuracy, 
                      sophisticated style personality profiling, lifestyle pattern recognition, and AI-powered style evolution tracking 
                      for personalized fashion recommendations and intelligent wardrobe curation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Fingerprint className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">94.2%</h4>
                        <p className="text-gray-600 text-sm">Style DNA Accuracy</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{styleAnalysis.styleDNA.primary}</h4>
                        <p className="text-gray-600 text-sm">Primary Style Type</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">{styleAnalysis.styleDNA.confidence}%</h4>
                        <p className="text-gray-600 text-sm">Confidence Score</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-300">
                      <CardContent className="p-6 text-center">
                        <Compass className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                        <h4 className="font-bold text-black text-lg mb-2">8</h4>
                        <p className="text-gray-600 text-sm">Style Dimensions</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Fingerprint className="h-6 w-6 text-blue-600" />
                          Style DNA Breakdown
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Primary Style</h5>
                              <p className="text-gray-600 text-xs">Dominant personality trait</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">{styleAnalysis.styleDNA.primary}</div>
                              <Badge className="bg-blue-100 border border-blue-600 text-blue-700 text-xs">Dominant</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Secondary Style</h5>
                              <p className="text-gray-600 text-xs">Supporting characteristics</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">{styleAnalysis.styleDNA.secondary}</div>
                              <Badge className="bg-green-100 border border-green-600 text-green-700 text-xs">Supporting</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Style Evolution</h5>
                              <p className="text-gray-600 text-xs">Development pattern</p>
                            </div>
                            <div className="text-right">
                              <div className="text-purple-600 font-bold text-sm">Progressive</div>
                              <Badge className="bg-purple-100 border border-purple-600 text-purple-700 text-xs">Evolving</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-orange-600" />
                          Lifestyle Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Body Shape</h5>
                              <p className="text-gray-600 text-xs">Physical proportions</p>
                            </div>
                            <div className="text-right">
                              <div className="text-orange-600 font-bold text-sm">{styleAnalysis.bodyShapeAnalysis.shape}</div>
                              <Badge className="bg-orange-100 border border-orange-600 text-orange-700 text-xs">Identified</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Lifestyle Match</h5>
                              <p className="text-gray-600 text-xs">Daily activity alignment</p>
                            </div>
                            <div className="text-right">
                              <div className="text-teal-600 font-bold text-sm">{styleAnalysis.lifestyleMatch.primary}</div>
                              <Badge className="bg-teal-100 border border-teal-600 text-teal-700 text-xs">Active</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Activity Level</h5>
                              <p className="text-gray-600 text-xs">Movement patterns</p>
                            </div>
                            <div className="text-right">
                              <div className="text-indigo-600 font-bold text-sm">{styleAnalysis.lifestyleMatch.activityLevel}</div>
                              <Badge className="bg-indigo-100 border border-indigo-600 text-indigo-700 text-xs">Dynamic</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Brain className="w-5 h-5 mr-2" />
                      Comprehensive Style Intelligence Report
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-black mb-3">Style Characteristics:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-600" />
                            <span className="text-gray-600 text-sm">Classic sophistication with modern edge</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-600" />
                            <span className="text-gray-600 text-sm">Quality-focused investment approach</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-600" />
                            <span className="text-gray-600 text-sm">Versatile professional aesthetic</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-black mb-3">AI Recommendations:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Focus on structured silhouettes</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Invest in premium basics</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-gray-600 text-sm">Embrace monochromatic palettes</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setStyleAnalysisDetailsStep(2)}
                    >
                      Color Intelligence
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Color Profile Intelligence */}
              {styleAnalysisDetailsStep === 2 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Personal Color Profile Intelligence</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Advanced color analysis featuring personalized color psychology assessment, seasonal palette optimization, 
                      complexion harmony evaluation, and AI-powered color recommendations for enhanced personal style 
                      and confident color coordination across all wardrobe selections.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Palette className="h-6 w-6 text-purple-600" />
                          Seasonal Color Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center mb-4">
                          <div className="text-2xl font-bold text-purple-600 mb-2">{styleAnalysis.colorProfile.seasonalPalette}</div>
                          <Badge className="bg-purple-100 border border-purple-600 text-purple-700">Optimal Season</Badge>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <h5 className="font-semibold text-black mb-2">Dominant Colors:</h5>
                            <div className="grid grid-cols-4 gap-2">
                              {styleAnalysis.colorProfile.dominantColors.map((color, index) => (
                                <div key={index} className="text-center">
                                  <div 
                                    className={`w-12 h-12 rounded-full mx-auto mb-1 border-2 border-gray-300 ${
                                      color === 'Navy' ? 'bg-blue-900' :
                                      color === 'Black' ? 'bg-black' :
                                      color === 'White' ? 'bg-white' :
                                      color === 'Cream' ? 'bg-yellow-100' :
                                      'bg-gray-400'
                                    }`}
                                  />
                                  <span className="text-xs text-gray-600">{color}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <h5 className="font-semibold text-black mb-2">Accent Colors:</h5>
                            <div className="grid grid-cols-3 gap-2">
                              {styleAnalysis.colorProfile.accentColors.map((color, index) => (
                                <div key={index} className="text-center">
                                  <div 
                                    className={`w-10 h-10 rounded-full mx-auto mb-1 border-2 border-gray-300 ${
                                      color === 'Emerald' ? 'bg-emerald-600' :
                                      color === 'Burgundy' ? 'bg-red-900' :
                                      color === 'Camel' ? 'bg-yellow-800' :
                                      'bg-gray-400'
                                    }`}
                                  />
                                  <span className="text-xs text-gray-600">{color}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Eye className="h-6 w-6 text-green-600" />
                          Color Harmony Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Skin Undertone</h5>
                              <p className="text-gray-600 text-xs">Complexion analysis</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">Cool</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Identified</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Color Confidence</h5>
                              <p className="text-gray-600 text-xs">Palette accuracy</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">91.8%</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">High</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Contrast Level</h5>
                              <p className="text-gray-600 text-xs">Color intensity</p>
                            </div>
                            <div className="text-right">
                              <div className="text-purple-600 font-bold text-sm">Medium-High</div>
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Optimal</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                      <Palette className="w-5 h-5 mr-2" />
                      Personalized Color Recommendations
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-blue-700 mb-3">Best Colors for You:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-blue-900 rounded-full border border-white"></div>
                            <span className="text-blue-600 text-sm">Deep Navy - Power and sophistication</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-emerald-600 rounded-full border border-white"></div>
                            <span className="text-blue-600 text-sm">Emerald Green - Energy and confidence</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-red-900 rounded-full border border-white"></div>
                            <span className="text-blue-600 text-sm">Burgundy - Elegance and warmth</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-blue-700 mb-3">Colors to Avoid:</h5>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-orange-400 rounded-full border border-gray-300 opacity-60"></div>
                            <span className="text-gray-600 text-sm line-through">Bright Orange - Clashes with undertone</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-yellow-300 rounded-full border border-gray-300 opacity-60"></div>
                            <span className="text-gray-600 text-sm line-through">Bright Yellow - Overwhelms complexion</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 bg-pink-400 rounded-full border border-gray-300 opacity-60"></div>
                            <span className="text-gray-600 text-sm line-through">Hot Pink - Too warm for cool undertone</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStyleAnalysisDetailsStep(1)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setStyleAnalysisDetailsStep(3)}
                    >
                      Fit Technology
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Fit Technology Assessment */}
              {styleAnalysisDetailsStep === 3 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Advanced Fit Technology Assessment</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Precision fit analysis featuring 99.2% accurate 3D body modeling, comprehensive measurement tracking, 
                      intelligent size recommendations across all brands, and advanced fit scoring technology for optimal 
                      garment selection and personalized styling recommendations with professional-grade accuracy.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Ruler className="h-6 w-6 text-green-600" />
                          3D Body Scan Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center mb-4">
                          <div className="text-2xl font-bold text-green-600 mb-2">99.2%</div>
                          <Badge className="bg-green-100 border border-green-600 text-green-700">Scan Accuracy</Badge>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Body Type</h5>
                              <p className="text-gray-600 text-xs">Shape classification</p>
                            </div>
                            <div className="text-right">
                              <div className="text-green-600 font-bold text-sm">{styleAnalysis.bodyShapeAnalysis.shape}</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Confirmed</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Proportions</h5>
                              <p className="text-gray-600 text-xs">Balance analysis</p>
                            </div>
                            <div className="text-right">
                              <div className="text-blue-600 font-bold text-sm">Balanced</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Ideal</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Posture Score</h5>
                              <p className="text-gray-600 text-xs">Alignment assessment</p>
                            </div>
                            <div className="text-right">
                              <div className="text-purple-600 font-bold text-sm">87/100</div>
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Excellent</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-orange-600" />
                          Fit Scoring Algorithm
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Overall Fit Score</h5>
                              <p className="text-gray-600 text-xs">Comprehensive rating</p>
                            </div>
                            <div className="text-right">
                              <div className="text-orange-600 font-bold text-sm">94.3/100</div>
                              <Badge className="bg-orange-100 text-orange-700 text-xs">Excellent</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Size Consistency</h5>
                              <p className="text-gray-600 text-xs">Brand variation</p>
                            </div>
                            <div className="text-right">
                              <div className="text-teal-600 font-bold text-sm">Medium</div>
                              <Badge className="bg-teal-100 text-teal-700 text-xs">Optimal</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Alteration Needs</h5>
                              <p className="text-gray-600 text-xs">Adjustment requirements</p>
                            </div>
                            <div className="text-right">
                              <div className="text-indigo-600 font-bold text-sm">Minimal</div>
                              <Badge className="bg-indigo-100 text-indigo-700 text-xs">Low Cost</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-black mb-3 flex items-center">
                      <Ruler className="w-5 h-5 mr-2" />
                      Detailed Measurement Analysis
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-lg font-bold text-black">{measurements.height}cm</div>
                        <div className="text-sm text-gray-600">Height</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-lg font-bold text-black">{measurements.bust}cm</div>
                        <div className="text-sm text-gray-600">Bust</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-lg font-bold text-black">{measurements.waist}cm</div>
                        <div className="text-sm text-gray-600">Waist</div>
                      </div>
                      <div className="text-center p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-lg font-bold text-black">{measurements.hips}cm</div>
                        <div className="text-sm text-gray-600">Hips</div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h5 className="font-semibold text-blue-800 mb-2">AI Fit Recommendations:</h5>
                      <div className="space-y-1 text-sm text-blue-700">
                        <div>• Focus on structured shoulders to balance proportions</div>
                        <div>• A-line silhouettes enhance your natural waistline</div>
                        <div>• High-waisted bottoms create elongated leg lines</div>
                        <div>• Tailored fits work best for professional looks</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStyleAnalysisDetailsStep(2)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white"
                      onClick={() => setStyleAnalysisDetailsStep(4)}
                    >
                      Wardrobe Optimization
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Wardrobe Optimization */}
              {styleAnalysisDetailsStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-black mb-4">Intelligent Wardrobe Optimization</h3>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                      Comprehensive wardrobe intelligence featuring advanced outfit generation, cost-per-wear optimization, 
                      strategic shopping recommendations, and AI-powered wardrobe curation for maximum style impact, 
                      sustainable fashion choices, and personalized style enhancement with professional-grade insights.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <ShoppingBag className="h-6 w-6 text-purple-600" />
                          Smart Wardrobe Analytics
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-600">
                          Advanced wardrobe analysis with intelligent recommendations for maximizing style impact, 
                          optimizing cost-per-wear ratios, and strategic wardrobe investment planning.
                        </p>
                        <div className="space-y-3">
                          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className="bg-purple-100 text-purple-700 text-xs">Priority Investment</Badge>
                              <span className="text-black font-semibold text-sm">Statement Blazer</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                              96% style compatibility with professional wardrobe needs and versatile styling options.
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Button size="sm" className="bg-purple-600 text-white text-xs">Add to Wishlist</Button>
                              <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 text-xs">View Options</Button>
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className="bg-blue-100 text-blue-700 text-xs">High ROI</Badge>
                              <span className="text-black font-semibold text-sm">Quality Cashmere</span>
                            </div>
                            <p className="text-gray-600 text-sm">
                              92% investment value with excellent cost-per-wear potential and timeless appeal.
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Button size="sm" className="bg-blue-600 text-white text-xs">Research Brands</Button>
                              <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 text-xs">Price Tracking</Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-300">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center gap-2">
                          <Target className="h-6 w-6 text-green-600" />
                          Optimization Metrics
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-600">
                          Real-time wardrobe performance metrics and intelligent optimization recommendations 
                          for enhanced style efficiency and strategic wardrobe planning.
                        </p>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Wardrobe Efficiency</h5>
                              <p className="text-gray-600 text-xs">Usage optimization</p>
                            </div>
                            <div className="text-right">
                              <div className="text-black font-bold text-sm">87.3%</div>
                              <Badge className="bg-green-100 text-green-700 text-xs">Excellent</Badge>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <h5 className="text-black font-semibold text-sm">Style Versatility</h5>
                              <p className="text-gray-600 text-xs">Outfit potential</p>
                            </div>
                            <div className="text-right">
                              <div className="text-black font-bold text-sm">94.1%</div>
                              <Badge className="bg-blue-100 text-blue-700 text-xs">Outstanding</Badge>
                            </div>
                          </div>
                        </div>
                        
                        <Button className="w-full bg-green-600 text-white">
                          <Target className="h-4 w-4 mr-2" />
                          Generate Optimization Plan
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="bg-black text-white rounded-lg p-6">
                    <h4 className="font-bold text-white mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                      Your Style Analysis is Complete!
                    </h4>
                    <p className="text-gray-300 mb-4">
                      Sophia AI has analyzed your personal style with 94.2% accuracy. Your {styleAnalysis.styleDNA.primary} style DNA with {styleAnalysis.colorProfile.seasonalPalette} color profile creates the perfect foundation for sophisticated wardrobe optimization.
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Badge className="bg-blue-600 text-white">Style DNA: {styleAnalysis.styleDNA.primary}</Badge>
                        <Badge className="bg-green-600 text-white">Fit Score: 94.3%</Badge>
                        <Badge className="bg-purple-600 text-white">Color Match: {styleAnalysis.colorProfile.seasonalPalette}</Badge>
                      </div>
                      <Button className="bg-white text-black hover:bg-gray-100">
                        <Brain className="w-4 h-4 mr-2" />
                        Apply Recommendations
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button variant="outline" onClick={() => setStyleAnalysisDetailsStep(3)}>
                      <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                      Previous
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800"
                      onClick={() => {
                        setShowStyleAnalysisDetails(false);
                        toast({
                          title: "Style Analysis Complete",
                          description: `Comprehensive style intelligence analysis completed successfully with ${styleAnalysis.styleDNA.primary} style DNA and ${styleAnalysis.colorProfile.seasonalPalette} color profile.`,
                        });
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Complete Analysis
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}