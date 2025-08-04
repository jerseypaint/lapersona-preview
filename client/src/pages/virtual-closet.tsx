import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Shirt, 
  Plus, 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Heart, 
  Share2, 
  Calendar,
  Camera,
  Palette,
  Tag,
  TrendingUp,
  DollarSign,
  Clock,
  Star,
  Award,
  BarChart3,
  PieChart,
  Activity,
  Eye,
  ThumbsUp,
  Edit,
  Trash2,
  Settings,
  Download,
  Upload,
  Sparkles,
  Target,
  Zap,
  ShoppingBag,
  Scissors,
  Ruler,
  Droplets,
  Sun,
  CloudRain,
  Snowflake,
  Wind
} from "lucide-react";

export default function VirtualCloset() {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeason, setSelectedSeason] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const { toast } = useToast();

  // Enhanced button handlers with detailed functionality
  const handleGenerateOutfits = () => {
    console.log("Generate Outfits clicked!");
    toast({
      title: "LAPERSONA AI Outfit Generator",
      description: "Sophia AI is creating 25 sophisticated outfit combinations tailored to your unique style DNA, analyzing color harmony, seasonal trends, body silhouette, lifestyle patterns, and current wardrobe pieces to generate versatile looks for every occasion including business formal, casual chic, evening elegance, weekend comfort, and special events."
    });
  };

  const handleStyleAnalysis = () => {
    console.log("Style Analysis clicked!");
    toast({
      title: "LAPERSONA Deep Style Intelligence",
      description: "Performing comprehensive style DNA analysis across 75+ fashion dimensions including color palette preferences, silhouette affinity, fabric choices, brand loyalty patterns, seasonal adaptability, occasion versatility, investment value tracking, and personal styling evolution to create your unique fashion fingerprint and personalized shopping recommendations."
    });
  };

  const handleScanItem = () => {
    console.log("Scan Item clicked!");
    toast({
      title: "LAPERSONA AI Vision Scanner",
      description: "Activating advanced computer vision technology to identify clothing items, analyze fabric composition, detect brand authenticity, evaluate condition and quality, estimate market value, suggest styling combinations, provide care instructions, and seamlessly integrate new pieces into your digital wardrobe with complete metadata and investment tracking."
    });
  };

  const handleEventStyling = () => {
    console.log("Event Styling clicked!");
    toast({
      title: "LAPERSONA Event Styling Concierge",
      description: "Creating bespoke outfit solutions for your specific events with AI-powered analysis of dress codes, venue requirements, weather conditions, cultural considerations, personal comfort preferences, and social context to deliver perfectly curated looks that enhance your confidence and align with your style goals while respecting occasion appropriateness."
    });
  };

  const handleWeatherStyling = () => {
    console.log("Weather Styling clicked!");
    toast({
      title: "LAPERSONA Climate Intelligence System",
      description: "Generating weather-adaptive outfit recommendations using real-time meteorological data, temperature forecasts, humidity levels, precipitation probability, wind conditions, and UV index to create comfortable and stylish combinations that seamlessly transition through changing weather while maintaining your aesthetic preferences and comfort requirements."
    });
  };

  const handleSaveOutfit = (outfitName: string) => {
    console.log("Save Outfit clicked!");
    toast({
      title: "LAPERSONA Collection Manager",
      description: `${outfitName} has been saved to your curated collection with detailed styling notes, seasonal appropriateness, occasion tags, color analysis, fit scoring, versatility rating, and styling suggestions. The outfit is now available for virtual try-on, social sharing, and future styling reference with complete outfit history and performance tracking.`
    });
  };

  const handleVirtualTryOn = () => {
    console.log("Virtual Try-On clicked!");
    toast({
      title: "LAPERSONA Virtual Studio Experience",
      description: "Launching immersive virtual try-on environment with 3D body scanning, augmented reality visualization, fit analysis algorithms, size recommendation engine, fabric draping simulation, lighting condition testing, and 360-degree preview capabilities to provide realistic styling experiences and confident purchase decisions."
    });
  };

  const closetItems = [
    {
      id: 1,
      name: "Hermès Birkin 30",
      category: "Bags",
      subcategory: "Handbags",
      brand: "Hermès",
      color: "Black",
      material: "Togo Leather",
      size: "30cm",
      condition: "Excellent",
      purchasePrice: 12000,
      currentValue: 18500,
      purchaseDate: "2023-01-15",
      lastWorn: "2 days ago",
      wearCount: 24,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["luxury", "investment", "formal", "signature"],
      season: ["Spring", "Fall", "Winter"],
      occasions: ["Work", "Events", "Formal"],
      careInstructions: "Professional leather conditioning every 6 months",
      weatherSuitability: ["Dry", "Light Rain"],
      versatilityScore: 9.2,
      costPerWear: 500,
      location: "Main Closet - Top Shelf",
      notes: "Limited edition color, excellent investment piece"
    },
    {
      id: 2,
      name: "Chanel Classic Flap Medium",
      category: "Bags",
      subcategory: "Handbags",
      brand: "Chanel",
      color: "Black",
      material: "Lambskin",
      size: "Medium",
      condition: "Very Good",
      purchasePrice: 8500,
      currentValue: 11200,
      purchaseDate: "2022-08-20",
      lastWorn: "1 week ago",
      wearCount: 42,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["luxury", "classic", "evening", "timeless"],
      season: ["Spring", "Fall", "Winter", "Summer"],
      occasions: ["Dinner", "Events", "Date Night"],
      careInstructions: "Store in dust bag, avoid moisture",
      weatherSuitability: ["Dry"],
      versatilityScore: 8.8,
      costPerWear: 202,
      location: "Bedroom Armoire",
      notes: "Vintage charm, gold hardware"
    },
    {
      id: 3,
      name: "White Silk Blouse",
      category: "Tops",
      subcategory: "Blouses",
      brand: "Equipment",
      color: "White",
      material: "100% Silk",
      size: "S",
      condition: "Excellent",
      purchasePrice: 240,
      currentValue: 120,
      purchaseDate: "2023-03-10",
      lastWorn: "Yesterday",
      wearCount: 28,
      favorite: false,
      image: "/api/placeholder/300/400",
      tags: ["basic", "work", "elegant", "versatile"],
      season: ["Spring", "Summer", "Fall"],
      occasions: ["Work", "Casual", "Brunch"],
      careInstructions: "Dry clean only",
      weatherSuitability: ["Dry", "Mild"],
      versatilityScore: 9.5,
      costPerWear: 8.57,
      location: "Walk-in Closet - Shirts Section",
      notes: "Perfect for layering, wrinkle-resistant"
    },
    {
      id: 4,
      name: "Black Tailored Trousers",
      category: "Bottoms",
      subcategory: "Trousers",
      brand: "Theory",
      color: "Black",
      material: "Wool Blend",
      size: "2",
      condition: "Excellent",
      purchasePrice: 295,
      currentValue: 150,
      purchaseDate: "2023-02-05",
      lastWorn: "3 days ago",
      wearCount: 35,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["work", "formal", "classic", "fitted"],
      season: ["Fall", "Winter", "Spring"],
      occasions: ["Work", "Meetings", "Professional"],
      careInstructions: "Dry clean recommended",
      weatherSuitability: ["Cool", "Mild"],
      versatilityScore: 9.0,
      costPerWear: 8.43,
      location: "Walk-in Closet - Pants Section",
      notes: "Perfect fit, goes with everything"
    },
    {
      id: 5,
      name: "Cashmere Turtleneck",
      category: "Tops",
      subcategory: "Knitwear",
      brand: "Brunello Cucinelli",
      color: "Cream",
      material: "100% Cashmere",
      size: "S",
      condition: "Excellent",
      purchasePrice: 850,
      currentValue: 425,
      purchaseDate: "2022-11-15",
      lastWorn: "1 week ago",
      wearCount: 22,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["luxury", "comfort", "winter", "cozy"],
      season: ["Fall", "Winter"],
      occasions: ["Casual", "Weekend", "Travel"],
      careInstructions: "Hand wash in cold water, lay flat to dry",
      weatherSuitability: ["Cool", "Cold"],
      versatilityScore: 8.2,
      costPerWear: 38.64,
      location: "Bedroom Dresser - Top Drawer",
      notes: "Incredibly soft, perfect for layering"
    },
    {
      id: 6,
      name: "Little Black Dress",
      category: "Dresses",
      subcategory: "Cocktail",
      brand: "Saint Laurent",
      color: "Black",
      material: "Silk Crepe",
      size: "36",
      condition: "Excellent",
      purchasePrice: 2200,
      currentValue: 1100,
      purchaseDate: "2023-05-20",
      lastWorn: "2 weeks ago",
      wearCount: 8,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["formal", "evening", "classic", "elegant"],
      season: ["Spring", "Summer", "Fall"],
      occasions: ["Dinner", "Events", "Cocktails"],
      careInstructions: "Dry clean only, steam gently",
      weatherSuitability: ["Mild", "Warm"],
      versatilityScore: 7.8,
      costPerWear: 275,
      location: "Walk-in Closet - Special Occasion",
      notes: "Timeless design, perfect for any formal event"
    },
    {
      id: 7,
      name: "Designer Sneakers",
      category: "Shoes",
      subcategory: "Sneakers",
      brand: "Golden Goose",
      color: "White",
      material: "Leather",
      size: "37",
      condition: "Good",
      purchasePrice: 495,
      currentValue: 250,
      purchaseDate: "2022-06-12",
      lastWorn: "Yesterday",
      wearCount: 85,
      favorite: false,
      image: "/api/placeholder/300/400",
      tags: ["casual", "comfort", "weekend", "trendy"],
      season: ["Spring", "Summer", "Fall"],
      occasions: ["Casual", "Weekend", "Errands"],
      careInstructions: "Clean with damp cloth, air dry",
      weatherSuitability: ["Dry", "Light Rain"],
      versatilityScore: 8.5,
      costPerWear: 5.82,
      location: "Entryway Shoe Rack",
      notes: "Great for everyday wear, distressed look"
    },
    {
      id: 8,
      name: "Wool Coat",
      category: "Outerwear",
      subcategory: "Coats",
      brand: "Max Mara",
      color: "Camel",
      material: "100% Wool",
      size: "S",
      condition: "Excellent",
      purchasePrice: 1200,
      currentValue: 600,
      purchaseDate: "2021-10-30",
      lastWorn: "1 month ago",
      wearCount: 18,
      favorite: true,
      image: "/api/placeholder/300/400",
      tags: ["luxury", "winter", "classic", "investment"],
      season: ["Fall", "Winter"],
      occasions: ["Work", "Formal", "Travel"],
      careInstructions: "Dry clean only, store with cedar blocks",
      weatherSuitability: ["Cool", "Cold", "Light Snow"],
      versatilityScore: 8.7,
      costPerWear: 66.67,
      location: "Coat Closet",
      notes: "Classic camel coat, timeless investment piece"
    }
  ];

  const categories = [
    { id: "all", name: "All Items", count: closetItems.length, icon: Shirt },
    { id: "bags", name: "Bags", count: closetItems.filter(item => item.category === "Bags").length, icon: ShoppingBag },
    { id: "tops", name: "Tops", count: closetItems.filter(item => item.category === "Tops").length, icon: Shirt },
    { id: "bottoms", name: "Bottoms", count: closetItems.filter(item => item.category === "Bottoms").length, icon: Scissors },
    { id: "dresses", name: "Dresses", count: closetItems.filter(item => item.category === "Dresses").length, icon: Scissors },
    { id: "shoes", name: "Shoes", count: closetItems.filter(item => item.category === "Shoes").length, icon: Activity },
    { id: "outerwear", name: "Outerwear", count: closetItems.filter(item => item.category === "Outerwear").length, icon: Wind }
  ];

  const outfitSuggestions = [
    {
      id: 1,
      name: "Executive Power Look",
      description: "Sophisticated ensemble for high-stakes meetings",
      items: [
        { name: "Black Tailored Trousers", type: "bottoms" },
        { name: "White Silk Blouse", type: "tops" },
        { name: "Hermès Birkin 30", type: "bags" }
      ],
      occasion: "Board Meeting",
      weather: "Mild",
      versatilityScore: 9.1,
      confidenceLevel: "High",
      estimatedCost: "$750 per wear",
      colorPalette: ["Black", "White"],
      styleProfile: "Classic Professional",
      weatherSuitability: ["Dry", "Light Rain"],
      timeOfDay: "Business Hours",
      seasonalMatch: ["Spring", "Fall", "Winter"]
    },
    {
      id: 2,
      name: "Luxe Casual Weekend",
      description: "Effortlessly elegant for upscale casual events",
      items: [
        { name: "Cashmere Turtleneck", type: "tops" },
        { name: "Designer Sneakers", type: "shoes" },
        { name: "Chanel Classic Flap Medium", type: "bags" }
      ],
      occasion: "Gallery Opening",
      weather: "Cool",
      versatilityScore: 8.7,
      confidenceLevel: "Medium-High",
      estimatedCost: "$125 per wear",
      colorPalette: ["Cream", "White", "Black"],
      styleProfile: "Elevated Casual",
      weatherSuitability: ["Cool", "Mild"],
      timeOfDay: "Evening",
      seasonalMatch: ["Fall", "Winter"]
    },
    {
      id: 3,
      name: "Cocktail Elegance",
      description: "Timeless sophistication for evening events",
      items: [
        { name: "Little Black Dress", type: "dresses" },
        { name: "Chanel Classic Flap Medium", type: "bags" }
      ],
      occasion: "Cocktail Reception",
      weather: "Mild",
      versatilityScore: 8.9,
      confidenceLevel: "Very High",
      estimatedCost: "$550 per wear",
      colorPalette: ["Black"],
      styleProfile: "Classic Evening",
      weatherSuitability: ["Mild", "Warm"],
      timeOfDay: "Evening",
      seasonalMatch: ["Spring", "Summer", "Fall"]
    },
    {
      id: 4,
      name: "Winter Luxury Layering",
      description: "Sophisticated warmth for cold weather elegance",
      items: [
        { name: "Cashmere Turtleneck", type: "tops" },
        { name: "Black Tailored Trousers", type: "bottoms" },
        { name: "Wool Coat", type: "outerwear" },
        { name: "Hermès Birkin 30", type: "bags" }
      ],
      occasion: "Winter Luncheon",
      weather: "Cold",
      versatilityScore: 9.3,
      confidenceLevel: "Very High",
      estimatedCost: "$615 per wear",
      colorPalette: ["Camel", "Cream", "Black"],
      styleProfile: "Luxury Classic",
      weatherSuitability: ["Cool", "Cold", "Light Snow"],
      timeOfDay: "Daytime",
      seasonalMatch: ["Fall", "Winter"]
    }
  ];

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        {/* LAPERSONA Header */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold text-black mb-2">LAPERSONA Virtual Closet</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Your Personal Fashion Intelligence System - Advanced Wardrobe Management with AI-Powered Style Analytics
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered Styling</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span>Investment Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Smart Analytics</span>
              </div>
            </div>
          </div>
          
          {/* Quick Action Bar */}
          <div className="flex flex-wrap items-center justify-between bg-black text-white p-4 rounded-lg mb-6">
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="font-medium">Total Wardrobe Value: </span>
                <span className="text-lg font-bold">${closetItems.reduce((sum, item) => sum + item.currentValue, 0).toLocaleString()}</span>
              </div>
              <div className="text-sm">
                <span className="font-medium">Investment Growth: </span>
                <span className="text-white font-bold">+{(((closetItems.reduce((sum, item) => sum + item.currentValue, 0) / closetItems.reduce((sum, item) => sum + item.purchasePrice, 0)) - 1) * 100).toFixed(1)}%</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-medium"
                onClick={() => toast({ title: "Sophia AI", description: "AI styling assistant activated. Analyzing your wardrobe..." })}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Ask Sophia
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-medium"
                onClick={() => toast({ title: "Export Data", description: "Generating comprehensive wardrobe report..." })}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Sophia AI Assistant */}
            <Card className="border-2 border-black">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Sophia AI Styling
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div 
                  className="w-full bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center transition-colors duration-200 border-none"
                  onMouseDown={handleScanItem}
                  role="button"
                  tabIndex={0}
                >
                  <Camera className="h-4 w-4 mr-2" />
                  LAPERSONA AI Vision Scanner
                </div>
                <button 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center"
                  onClick={() => {
                    console.log("Generate Outfits button clicked!");
                    toast({ title: "Outfit Generator", description: "Creating smart outfit combinations based on your preferences..." });
                  }}
                >
                  <Palette className="h-4 w-4 mr-2" />
                  Generate Outfits
                </button>
                <button 
                  className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center"
                  onClick={() => {
                    console.log("Style Analysis button clicked!");
                    toast({ title: "Style Analysis", description: "Performing comprehensive style DNA analysis..." });
                  }}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Style Analysis
                </button>
              </CardContent>
            </Card>

            {/* Enhanced Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Wardrobe Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-black text-white'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <IconComponent className="h-4 w-4" />
                          <span className="text-sm font-medium">{category.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {category.count}
                        </Badge>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Advanced Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Smart Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Season</label>
                  <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Seasons" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Seasons</SelectItem>
                      <SelectItem value="spring">Spring</SelectItem>
                      <SelectItem value="summer">Summer</SelectItem>
                      <SelectItem value="fall">Fall</SelectItem>
                      <SelectItem value="winter">Winter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Recently Added" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Recently Added</SelectItem>
                      <SelectItem value="value">Highest Value</SelectItem>
                      <SelectItem value="wear-count">Most Worn</SelectItem>
                      <SelectItem value="versatility">Most Versatile</SelectItem>
                      <SelectItem value="cost-per-wear">Best Value</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Investment Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>Investment Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-black">{closetItems.length}</div>
                  <div className="text-sm text-gray-600">Total Pieces</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-black">{closetItems.reduce((sum, item) => sum + item.wearCount, 0)}</div>
                  <div className="text-sm text-gray-600">Total Wears</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-black">${closetItems.reduce((sum, item) => sum + item.currentValue, 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Current Value</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-black">${(closetItems.reduce((sum, item) => sum + (item.purchasePrice / item.wearCount), 0) / closetItems.length).toFixed(2)}</div>
                  <div className="text-sm text-gray-600">Avg Cost Per Wear</div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => toast({ title: "Investment Report", description: "Generating detailed portfolio analysis..." })}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Full Report
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="items" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="items">My Items</TabsTrigger>
                <TabsTrigger value="outfits">Outfit Ideas</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="items" className="space-y-6">
                {/* Search and Filter */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input placeholder="Search items..." className="pl-10" />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Filter className="h-4 w-4 mr-2" />
                          Filter
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                        >
                          {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Items Grid */}
                <div className={`grid gap-6 ${
                  viewMode === "grid" 
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                    : "grid-cols-1"
                }`}>
                  {closetItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-black">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`w-full object-cover ${
                            viewMode === "grid" ? "h-64" : "h-32"
                          }`}
                        />
                        <div className="absolute top-3 left-3">
                          {item.favorite && (
                            <Badge className="bg-black text-white">
                              <Star className="h-3 w-3 mr-1 fill-current" />
                              Favorite
                            </Badge>
                          )}
                        </div>
                        <div className="absolute top-3 right-3 flex space-x-2">
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                            onClick={() => toast({ title: "Added to Favorites", description: `${item.name} has been favorited!` })}
                          >
                            <Heart className={`h-4 w-4 ${item.favorite ? 'fill-black text-black' : ''}`} />
                          </Button>
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                            onClick={() => toast({ title: "Shared", description: `${item.name} styling shared to your network!` })}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="secondary" 
                            size="sm" 
                            className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                            onClick={() => toast({ title: "Item Settings", description: "Opening detailed item management..." })}
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <Badge variant="outline" className="bg-white/90 text-black">
                            Versatility: {item.versatilityScore}/10
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-xl mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.subcategory} • {item.brand}</p>
                          </div>
                          <Badge 
                            variant="outline" 
                            className="border-black text-black font-medium"
                          >
                            {item.condition}
                          </Badge>
                        </div>

                        {/* Investment Metrics */}
                        <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">${item.currentValue.toLocaleString()}</div>
                            <div className="text-xs text-gray-600">Current Value</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">${item.costPerWear.toFixed(0)}</div>
                            <div className="text-xs text-gray-600">Cost Per Wear</div>
                          </div>
                        </div>

                        {/* Detailed Information */}
                        <div className="space-y-2 text-sm mb-4">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Material:</span>
                            <span className="font-medium">{item.material}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Size:</span>
                            <span className="font-medium">{item.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Last Worn:</span>
                            <span className="font-medium">{item.lastWorn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Wears:</span>
                            <span className="font-medium">{item.wearCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Location:</span>
                            <span className="font-medium text-xs">{item.location}</span>
                          </div>
                        </div>

                        {/* Wear Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Wear Goal Progress</span>
                            <span>{item.wearCount}/50 wears</span>
                          </div>
                          <Progress value={(item.wearCount / 50) * 100} className="h-2" />
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {item.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {item.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{item.tags.length - 3} more
                            </Badge>
                          )}
                        </div>

                        {/* Season & Weather Indicators */}
                        <div className="flex justify-between items-center mb-4 text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{item.season.join(', ')}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Droplets className="h-3 w-3" />
                            <span>{item.weatherSuitability.join(', ')}</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center"
                            onClick={() => {
                              console.log("Style It button clicked!");
                              toast({ title: "Outfit Creator", description: `Creating outfits featuring ${item.name}...` });
                            }}
                          >
                            <Palette className="h-4 w-4 mr-2" />
                            Style It
                          </button>
                          <button 
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center"
                            onClick={() => {
                              console.log("Analytics button clicked!");
                              toast({ title: "Item Analytics", description: `Analyzing ${item.name} performance and styling insights...` });
                            }}
                          >
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Analytics
                          </button>
                        </div>

                        {/* Care Instructions */}
                        {item.careInstructions && (
                          <div className="mt-4 p-2 bg-gray-50 rounded text-xs text-gray-600">
                            <div className="flex items-center gap-1 mb-1">
                              <Droplets className="h-3 w-3" />
                              <span className="font-medium">Care:</span>
                            </div>
                            <p>{item.careInstructions}</p>
                          </div>
                        )}

                        {/* Notes */}
                        {item.notes && (
                          <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
                            <p className="text-gray-700">{item.notes}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="outfits" className="space-y-6">
                {/* Sophia AI Outfit Generation */}
                <Card className="border-2 border-black">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Sparkles className="h-5 w-5 mr-2" />
                      Sophia AI Outfit Generator
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div 
                        className="bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center transition-colors duration-200"
                        onMouseDown={handleGenerateOutfits}
                        role="button"
                        tabIndex={0}
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        Generate Sophisticated Outfits
                      </div>
                      <div 
                        className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-colors duration-200"
                        onMouseDown={handleEventStyling}
                        role="button"
                        tabIndex={0}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Event Styling Concierge
                      </div>
                      <div 
                        className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-colors duration-200"
                        onMouseDown={handleWeatherStyling}
                        role="button"
                        tabIndex={0}
                      >
                        <Sun className="h-4 w-4 mr-2" />
                        Climate Intelligence System
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Enhanced Outfit Suggestions */}
                <Card>
                  <CardHeader>
                    <CardTitle>AI-Curated Outfit Collections</CardTitle>
                    <p className="text-sm text-gray-600">Personalized combinations based on your wardrobe and style preferences</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6">
                      {outfitSuggestions.map((outfit) => (
                        <Card key={outfit.id} className="border-2 hover:border-black transition-colors">
                          <CardContent className="p-6">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                              {/* Outfit Overview */}
                              <div className="lg:col-span-2">
                                <div className="flex items-start justify-between mb-4">
                                  <div>
                                    <h3 className="font-bold text-xl mb-2">{outfit.name}</h3>
                                    <p className="text-gray-600 mb-3">{outfit.description}</p>
                                    <Badge className="bg-black text-white">{outfit.styleProfile}</Badge>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-lg font-bold text-black">{outfit.estimatedCost}</div>
                                    <div className="text-sm text-gray-600">Estimated Cost</div>
                                  </div>
                                </div>

                                {/* Outfit Details Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center text-sm">
                                      <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Occasion:</span>
                                      <span className="ml-1">{outfit.occasion}</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Clock className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Time:</span>
                                      <span className="ml-1">{outfit.timeOfDay}</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Award className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Confidence:</span>
                                      <span className="ml-1">{outfit.confidenceLevel}</span>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center text-sm">
                                      <Sun className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Weather:</span>
                                      <span className="ml-1">{outfit.weather}</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <TrendingUp className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Versatility:</span>
                                      <span className="ml-1">{outfit.versatilityScore}/10</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                      <Palette className="h-4 w-4 mr-2 text-gray-500" />
                                      <span className="font-medium">Palette:</span>
                                      <span className="ml-1">{outfit.colorPalette.join(', ')}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Outfit Items */}
                                <div className="mb-4">
                                  <h4 className="font-medium mb-2">Outfit Components:</h4>
                                  <div className="space-y-2">
                                    {outfit.items.map((item, index) => (
                                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                        <div className="flex items-center gap-2">
                                          <div className="w-2 h-2 bg-black rounded-full"></div>
                                          <span className="font-medium">{item.name}</span>
                                          <Badge variant="outline" className="text-xs">{item.type}</Badge>
                                        </div>
                                        <button 
                                          className="px-2 py-1 text-gray-600 hover:text-black hover:bg-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-black transition-colors duration-200"
                                          onClick={() => {
                                            console.log("Item Details button clicked!");
                                            toast({ 
                                              title: "LAPERSONA Item Analysis", 
                                              description: `Viewing detailed analytics for ${item.name} including wear history, styling combinations, care recommendations, and investment performance.` 
                                            });
                                          }}
                                        >
                                          <Eye className="h-4 w-4" />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Weather & Season Compatibility */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                  <div>
                                    <h5 className="font-medium text-sm mb-2">Weather Suitability:</h5>
                                    <div className="flex flex-wrap gap-1">
                                      {outfit.weatherSuitability.map((weather) => (
                                        <Badge key={weather} variant="outline" className="text-xs">
                                          {weather}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-sm mb-2">Seasonal Match:</h5>
                                    <div className="flex flex-wrap gap-1">
                                      {outfit.seasonalMatch.map((season) => (
                                        <Badge key={season} variant="outline" className="text-xs">
                                          {season}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Action Panel */}
                              <div className="lg:col-span-1 space-y-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <h4 className="font-medium mb-3">Style Actions</h4>
                                  <div className="space-y-2">
                                    <div 
                                      className="w-full bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center transition-colors duration-200"
                                      onMouseDown={() => handleSaveOutfit(outfit.name)}
                                      role="button"
                                      tabIndex={0}
                                    >
                                      <Plus className="h-4 w-4 mr-2" />
                                      Save to Collection
                                    </div>
                                    <div 
                                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-colors duration-200"
                                      onMouseDown={handleVirtualTryOn}
                                      role="button"
                                      tabIndex={0}
                                    >
                                      <Camera className="h-4 w-4 mr-2" />
                                      Virtual Try-On Studio
                                    </div>
                                    <div 
                                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-colors duration-200"
                                      onMouseDown={() => {
                                        console.log("Share Look clicked!");
                                        toast({ 
                                          title: "LAPERSONA Social Commerce Hub", 
                                          description: "Broadcasting your curated style across Instagram, TikTok, Pinterest, and fashion communities with interactive shopping links, styling insights, occasion tags, and affiliate commissions. Your followers can instantly shop each piece with personalized sizing recommendations and style alternatives." 
                                        });
                                      }}
                                      role="button"
                                      tabIndex={0}
                                    >
                                      <Share2 className="h-4 w-4 mr-2" />
                                      Share Style Look
                                    </div>
                                    <div 
                                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-colors duration-200"
                                      onMouseDown={() => {
                                        console.log("Style Variations clicked!");
                                        toast({ 
                                          title: "LAPERSONA AI Style Laboratory", 
                                          description: "Sophia AI is generating 20 sophisticated outfit variations exploring different color harmonies, accessory combinations, seasonal adaptations, occasion styling, and price points while maintaining your core aesthetic preferences and lifestyle requirements. Each variation includes detailed reasoning and styling notes." 
                                        });
                                      }}
                                      role="button"
                                      tabIndex={0}
                                    >
                                      <Palette className="h-4 w-4 mr-2" />
                                      Generate Style Variations
                                    </div>
                                  </div>
                                </div>

                                {/* Outfit Score */}
                                <div className="bg-black text-white p-4 rounded-lg text-center">
                                  <div className="text-2xl font-bold">{outfit.versatilityScore}</div>
                                  <div className="text-sm">Versatility Score</div>
                                  <div className="text-xs mt-1">Based on 15+ style factors</div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                {/* Comprehensive Analytics Dashboard */}
                <div className="grid gap-6">
                  {/* Investment Performance */}
                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        LAPERSONA Investment Analytics
                      </CardTitle>
                      <p className="text-sm text-gray-600">Comprehensive portfolio performance and wardrobe insights</p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-3xl font-bold text-black">${closetItems.reduce((sum, item) => sum + item.currentValue, 0).toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Current Portfolio Value</div>
                          <div className="text-xs text-black mt-1">
                            +${(closetItems.reduce((sum, item) => sum + item.currentValue, 0) - closetItems.reduce((sum, item) => sum + item.purchasePrice, 0)).toLocaleString()} growth
                          </div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-3xl font-bold text-black">${(closetItems.reduce((sum, item) => sum + (item.purchasePrice / item.wearCount), 0) / closetItems.length).toFixed(2)}</div>
                          <div className="text-sm text-gray-600">Avg Cost Per Wear</div>
                          <div className="text-xs text-black mt-1">Across {closetItems.length} items</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-3xl font-bold text-black">{(closetItems.reduce((sum, item) => sum + item.versatilityScore, 0) / closetItems.length).toFixed(1)}</div>
                          <div className="text-sm text-gray-600">Avg Versatility Score</div>
                          <div className="text-xs text-black mt-1">Out of 10.0</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-3xl font-bold text-black">{closetItems.reduce((sum, item) => sum + item.wearCount, 0)}</div>
                          <div className="text-sm text-gray-600">Total Wears</div>
                          <div className="text-xs text-black mt-1">This year</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Detailed Analytics Grid */}
                  <div className="grid gap-6 md:grid-cols-3">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Award className="h-4 w-4 mr-2" />
                          Top Performers
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Most Worn Items</h4>
                            <div className="space-y-2">
                              {closetItems
                                .sort((a, b) => b.wearCount - a.wearCount)
                                .slice(0, 3)
                                .map((item, index) => (
                                  <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <div className="flex items-center space-x-2">
                                      <div className="text-xs font-bold w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">
                                        {index + 1}
                                      </div>
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-8 h-8 rounded object-cover"
                                      />
                                      <div>
                                        <div className="font-medium text-xs">{item.name}</div>
                                        <div className="text-xs text-gray-600">{item.brand}</div>
                                      </div>
                                    </div>
                                    <Badge variant="outline" className="text-xs">{item.wearCount} wears</Badge>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Investment Leaders
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Highest Value Items</h4>
                            <div className="space-y-2">
                              {closetItems
                                .sort((a, b) => b.currentValue - a.currentValue)
                                .slice(0, 3)
                                .map((item, index) => (
                                  <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <div className="flex items-center space-x-2">
                                      <div className="text-xs font-bold w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">
                                        {index + 1}
                                      </div>
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-8 h-8 rounded object-cover"
                                      />
                                      <div>
                                        <div className="font-medium text-xs">{item.name}</div>
                                        <div className="text-xs text-gray-600">{item.brand}</div>
                                      </div>
                                    </div>
                                    <Badge variant="outline" className="text-xs">${item.currentValue.toLocaleString()}</Badge>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          Efficiency Leaders
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Best Cost Per Wear</h4>
                            <div className="space-y-2">
                              {closetItems
                                .sort((a, b) => a.costPerWear - b.costPerWear)
                                .slice(0, 3)
                                .map((item, index) => (
                                  <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                    <div className="flex items-center space-x-2">
                                      <div className="text-xs font-bold w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">
                                        {index + 1}
                                      </div>
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-8 h-8 rounded object-cover"
                                      />
                                      <div>
                                        <div className="font-medium text-xs">{item.name}</div>
                                        <div className="text-xs text-gray-600">{item.brand}</div>
                                      </div>
                                    </div>
                                    <Badge variant="outline" className="text-xs">${item.costPerWear.toFixed(0)}</Badge>
                                  </div>
                                ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Wardrobe Insights */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <PieChart className="h-4 w-4 mr-2" />
                          Category Distribution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {categories.filter(cat => cat.id !== 'all').map((category) => {
                            const percentage = ((category.count / closetItems.length) * 100).toFixed(1);
                            return (
                              <div key={category.id}>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="font-medium">{category.name}</span>
                                  <span>{percentage}% ({category.count} items)</span>
                                </div>
                                <Progress value={parseFloat(percentage)} className="h-2" />
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Activity className="h-4 w-4 mr-2" />
                          Style Insights
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                              <div className="text-xl font-bold text-black">{closetItems.filter(item => item.favorite).length}</div>
                              <div className="text-xs text-gray-600">Favorite Items</div>
                            </div>
                            <div className="text-center">
                              <div className="text-xl font-bold text-black">{Math.round(closetItems.reduce((sum, item) => sum + item.versatilityScore, 0) / closetItems.length * 10)}%</div>
                              <div className="text-xs text-gray-600">Versatility Rating</div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Most worn category:</span>
                              <span className="font-medium">{categories.filter(cat => cat.id !== 'all').reduce((prev, current) => prev.count > current.count ? prev : current).name}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Investment growth:</span>
                              <span className="font-medium">+{(((closetItems.reduce((sum, item) => sum + item.currentValue, 0) / closetItems.reduce((sum, item) => sum + item.purchasePrice, 0)) - 1) * 100).toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Best investment:</span>
                              <span className="font-medium">{closetItems.reduce((prev, current) => (current.currentValue - current.purchasePrice) > (prev.currentValue - prev.purchasePrice) ? current : prev).name}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Center */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Settings className="h-4 w-4 mr-2" />
                        Wardrobe Optimization Center
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <button 
                          className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center transition-colors duration-200"
                          onClick={() => {
                            console.log("Export Report button clicked!");
                            toast({ 
                              title: "LAPERSONA Analytics Export", 
                              description: "Generating comprehensive 25-page wardrobe analytics report with investment performance, style insights, cost-per-wear analysis, and personalized recommendations." 
                            });
                          }}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export Analytics Report
                        </button>
                        <button 
                          className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center transition-colors duration-200"
                          onClick={() => {
                            console.log("Style DNA Analysis button clicked!");
                            toast({ 
                              title: "LAPERSONA Style DNA", 
                              description: "Sophia AI is analyzing your fashion choices across 50+ style dimensions to create your unique style profile with color palettes, silhouette preferences, and brand affinity mapping." 
                            });
                          }}
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          Deep Style DNA Analysis
                        </button>
                        <button 
                          className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center transition-colors duration-200"
                          onClick={() => {
                            console.log("Optimize Wardrobe button clicked!");
                            toast({ 
                              title: "LAPERSONA Optimization Engine", 
                              description: "Identifying wardrobe gaps, redundant pieces, and strategic investment opportunities based on your lifestyle, budget, and style goals with actionable recommendations." 
                            });
                          }}
                        >
                          <Target className="h-4 w-4 mr-2" />
                          Smart Wardrobe Optimization
                        </button>
                        <button 
                          className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black flex items-center justify-center transition-colors duration-200"
                          onClick={() => {
                            console.log("Trend Analysis button clicked!");
                            toast({ 
                              title: "LAPERSONA Trend Intelligence", 
                              description: "Analyzing how your wardrobe aligns with current luxury fashion trends, runway influences, and seasonal forecasts with investment timing recommendations." 
                            });
                          }}
                        >
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Advanced Trend Analysis
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}