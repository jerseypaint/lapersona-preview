import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Box, 
  Rotate3D, 
  Palette, 
  Layers, 
  Download, 
  Upload, 
  Zap, 
  Eye, 
  Move, 
  RotateCcw,
  Save,
  Share2,
  Settings,
  Grid3X3,
  Camera,
  Play,
  Pause,
  Maximize,
  Minimize,
  Monitor,
  Smartphone,
  Tablet,
  VolumeX,
  Volume2,
  RefreshCw,
  Target,
  Sparkles,
  Scan,
  Cpu,
  HardDrive,
  Wifi,
  Battery,
  Sun,
  Moon,
  Lightbulb,
  Ruler,
  Scissors,
  Droplets,
  Wind,
  Thermometer,
  BarChart3,
  TrendingUp,
  Award,
  Lock,
  Unlock,
  ShoppingBag,
  DollarSign,
  Clock,
  Calendar,
  FileText,
  Folder,
  Search,
  Filter,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Plus,
  Minus,
  X,
  Check,
  Star,
  Heart,
  MessageCircle,
  Users,
  Globe,
  Smartphone as Phone
} from "lucide-react";

export default function ThreeDFashionStudio() {
  const { toast } = useToast();
  const [activeModel, setActiveModel] = useState("dress");
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewMode, setViewMode] = useState("3d");
  const [selectedMaterial, setSelectedMaterial] = useState("silk");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [renderQuality, setRenderQuality] = useState("ultra");
  const [renderProgress, setRenderProgress] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState("desktop");
  const [activeTab, setActiveTab] = useState("materials");
  const [collaborators, setCollaborators] = useState(3);
  const [projectSaved, setProjectSaved] = useState(true);
  const [showDesignOptions, setShowDesignOptions] = useState(false);
  const [showCustomParameters, setShowCustomParameters] = useState(false);
  const [selectedDesignCategory, setSelectedDesignCategory] = useState<string | null>(null);
  const [showRenderingDetails, setShowRenderingDetails] = useState(false);
  const [show360Details, setShow360Details] = useState(false);
  const [showBatchDetails, setShowBatchDetails] = useState(false);
  const [showManufacturingDetails, setShowManufacturingDetails] = useState(false);
  const [showCostAnalysisDetails, setShowCostAnalysisDetails] = useState(false);
  const [showLaunchStoreDetails, setShowLaunchStoreDetails] = useState(false);
  const [showColorLabDetails, setShowColorLabDetails] = useState(false);
  const [showFabricPhysicsDetails, setShowFabricPhysicsDetails] = useState(false);
  const [showSizeGradingDetails, setShowSizeGradingDetails] = useState(false);
  const [showPatternMakerDetails, setShowPatternMakerDetails] = useState(false);
  const [showQASuiteDetails, setShowQASuiteDetails] = useState(false);
  const [showSustainabilityDetails, setShowSustainabilityDetails] = useState(false);
  const [showCollaborationDetails, setShowCollaborationDetails] = useState(false);
  const [showViewportControlsDetails, setShowViewportControlsDetails] = useState(false);
  const [showCameraRenderDetails, setShowCameraRenderDetails] = useState(false);
  const [showVirtualTryOnDetails, setShowVirtualTryOnDetails] = useState(false);

  // Enhanced button handlers
  const handleRender = (quality: string) => {
    setIsRendering(true);
    setRenderProgress(0);
    toast({
      title: "LAPERSONA 3D Studio - Ultra Rendering Engine",
      description: `Initiating ${quality} quality render with real-time ray tracing, global illumination, advanced fabric physics simulation, HDR lighting calculations, and photorealistic material rendering. Processing 4K textures with AI-enhanced detail upscaling for professional fashion presentation.`
    });
    
    // Simulate rendering progress
    const interval = setInterval(() => {
      setRenderProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRendering(false);
          toast({
            title: "LAPERSONA 3D Studio - Render Complete",
            description: "Your ultra-high-definition fashion model has been rendered with photorealistic quality. Advanced post-processing includes color grading, depth of field, and fashion-specific lighting enhancements."
          });
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const handleExport = (format: string) => {
    toast({
      title: "LAPERSONA 3D Export Suite",
      description: `Exporting your fashion model in ${format} format with complete material data, UV mappings, skeletal animations, and LAPERSONA metadata. Includes multiple LOD levels, texture atlases, and compatibility files for major 3D software including Blender, Maya, and Marvelous Designer.`
    });
  };

  const handleCollaboration = () => {
    toast({
      title: "LAPERSONA Collaborative Design Studio",
      description: "Enabling real-time collaborative editing with version control, comment system, design approval workflows, and live cursor tracking. Team members can simultaneously edit materials, lighting, and animations with conflict resolution and design history preservation."
    });
  };

  const handleVirtualTryOn = () => {
    toast({
      title: "LAPERSONA AR Virtual Try-On Integration",
      description: "Launching augmented reality try-on experience with body scanning, fit analysis, size recommendations, and real-time fabric simulation. Supports multiple body types with accurate physics-based cloth behavior and lighting adaptation for realistic visualization."
    });
  };

  // Helper functions for design category content
  const getCategoryTitle = (category: string) => {
    const titles: { [key: string]: string } = {
      seasonal: "Seasonal Collections",
      capsule: "Capsule Wardrobes",
      sustainable: "Sustainable Fashion",
      luxury: "Luxury Accessories",
      streetwear: "Streetwear Concepts",
      formal: "Formal Wear",
      activewear: "Activewear",
      couture: "Custom Couture",
      technical: "Technical Specifications"
    };
    return titles[category] || "Design Category";
  };

  const getCategoryContent = (category: string) => {
    const content: { [key: string]: JSX.Element } = {
      seasonal: (
        <div>
          <p className="text-gray-700 mb-4">
            Create sophisticated seasonal collections with AI-powered trend analysis and climate-appropriate designs.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Spring/Summer Features:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Lightweight fabrics & breathable materials</li>
                <li>• Bright colors & floral patterns</li>
                <li>• UV protection & moisture-wicking</li>
                <li>• Resort wear & vacation pieces</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Fall/Winter Features:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Thermal insulation & layering systems</li>
                <li>• Rich textures & warm color palettes</li>
                <li>• Weather-resistant outerwear</li>
                <li>• Holiday & formal winter pieces</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      capsule: (
        <div>
          <p className="text-gray-700 mb-4">
            Design versatile capsule wardrobes with 15-20 essential pieces that create 50+ outfit combinations.
          </p>
          <div className="bg-white p-4 rounded-lg border mb-4">
            <h5 className="font-semibold mb-2">Core Pieces Include:</h5>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div>• Classic blazer</div>
              <div>• White button-down shirt</div>
              <div>• Dark wash jeans</div>
              <div>• Little black dress</div>
              <div>• Neutral trench coat</div>
              <div>• Quality T-shirts (3 colors)</div>
              <div>• Versatile knitwear</div>
              <div>• Professional trousers</div>
            </div>
          </div>
        </div>
      ),
      sustainable: (
        <div>
          <p className="text-gray-700 mb-4">
            Eco-conscious fashion design with sustainable materials, zero-waste patterns, and circular design principles.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Materials:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Organic cotton</li>
                <li>• Recycled polyester</li>
                <li>• Hemp & linen</li>
                <li>• Tencel & bamboo</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Processes:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Zero-waste cutting</li>
                <li>• Low-impact dyes</li>
                <li>• Water conservation</li>
                <li>• Local production</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Features:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Biodegradable threads</li>
                <li>• Recyclable hardware</li>
                <li>• Minimal packaging</li>
                <li>• Repair guides</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      luxury: (
        <div>
          <p className="text-gray-700 mb-4">
            Premium accessories with exquisite craftsmanship, precious materials, and timeless design aesthetic.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Handbags & Leather Goods:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Italian leather construction</li>
                <li>• Hand-stitched details</li>
                <li>• Precious metal hardware</li>
                <li>• Limited edition designs</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Jewelry & Timepieces:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Precious stones & metals</li>
                <li>• Master craftsman techniques</li>
                <li>• Heirloom quality pieces</li>
                <li>• Custom engraving options</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      streetwear: (
        <div>
          <p className="text-gray-700 mb-4">
            Urban-inspired designs blending comfort, style, and cultural expression with contemporary street aesthetics.
          </p>
          <div className="bg-white p-4 rounded-lg border mb-4">
            <h5 className="font-semibold mb-2">Key Elements:</h5>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <strong>Silhouettes:</strong>
                <ul className="mt-1 space-y-1">
                  <li>• Oversized fits</li>
                  <li>• Relaxed proportions</li>
                  <li>• Layering pieces</li>
                </ul>
              </div>
              <div>
                <strong>Details:</strong>
                <ul className="mt-1 space-y-1">
                  <li>• Bold graphics</li>
                  <li>• Statement logos</li>
                  <li>• Cultural references</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
      formal: (
        <div>
          <p className="text-gray-700 mb-4">
            Elegant formal wear for special occasions, featuring sophisticated silhouettes and luxurious fabrics.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Evening Gowns:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Floor-length elegance</li>
                <li>• Intricate beadwork</li>
                <li>• Flowing silhouettes</li>
                <li>• Red carpet worthy</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Formal Suits:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Tailored precision</li>
                <li>• Premium wool fabrics</li>
                <li>• Classic & modern cuts</li>
                <li>• Custom fitting options</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      activewear: (
        <div>
          <p className="text-gray-700 mb-4">
            High-performance athletic wear combining functionality, comfort, and style for active lifestyles.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Performance:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Moisture-wicking</li>
                <li>• 4-way stretch</li>
                <li>• Breathable mesh</li>
                <li>• Anti-odor treatment</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Sports:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Yoga & pilates</li>
                <li>• Running & cycling</li>
                <li>• CrossFit & HIIT</li>
                <li>• Tennis & golf</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Features:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Seamless construction</li>
                <li>• Reflective elements</li>
                <li>• Compression zones</li>
                <li>• Quick-dry technology</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      couture: (
        <div>
          <p className="text-gray-700 mb-4">
            Bespoke haute couture pieces with meticulous hand-craftsmanship and exclusive design elements.
          </p>
          <div className="bg-white p-4 rounded-lg border mb-4">
            <h5 className="font-semibold mb-2">Couture Process:</h5>
            <div className="space-y-3 text-sm text-gray-600">
              <div><strong>1. Consultation:</strong> Personal style analysis & vision development</div>
              <div><strong>2. Design:</strong> Custom sketches & fabric selection</div>
              <div><strong>3. Fitting:</strong> Multiple fittings for perfect proportions</div>
              <div><strong>4. Construction:</strong> Hand-sewn details & finishing</div>
              <div><strong>5. Delivery:</strong> Final fitting & styling consultation</div>
            </div>
          </div>
        </div>
      ),
      technical: (
        <div>
          <p className="text-gray-700 mb-4">
            Detailed technical specifications and production blueprints for professional manufacturing.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Pattern Specifications:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Graded size charts</li>
                <li>• Seam allowances</li>
                <li>• Construction details</li>
                <li>• Fit adjustments</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h5 className="font-semibold mb-2">Production Docs:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Material requirements</li>
                <li>• Assembly instructions</li>
                <li>• Quality checkpoints</li>
                <li>• Packaging guidelines</li>
              </ul>
            </div>
          </div>
        </div>
      )
    };
    return content[category] || <p>Select a design category to see details.</p>;
  };

  const fashionModels = [
    {
      id: "dress",
      name: "Evening Dress",
      category: "Formal Wear",
      polygons: "15.2K",
      materials: ["Silk", "Satin", "Velvet"],
      thumbnail: "/api/placeholder/200/300"
    },
    {
      id: "jacket",
      name: "Leather Jacket",
      category: "Outerwear",
      polygons: "22.8K",
      materials: ["Leather", "Denim", "Canvas"],
      thumbnail: "/api/placeholder/200/300"
    },
    {
      id: "pants",
      name: "Formal Trousers",
      category: "Bottoms",
      polygons: "12.5K",
      materials: ["Wool", "Cotton", "Polyester"],
      thumbnail: "/api/placeholder/200/300"
    },
    {
      id: "shoes",
      name: "High Heels",
      category: "Footwear",
      polygons: "18.7K",
      materials: ["Leather", "Patent", "Suede"],
      thumbnail: "/api/placeholder/200/300"
    }
  ];

  const materials = [
    { id: "silk", name: "Silk", color: "#F8F4E6", finish: "Glossy" },
    { id: "leather", name: "Leather", color: "#8B4513", finish: "Matte" },
    { id: "denim", name: "Denim", color: "#1E3A8A", finish: "Textured" },
    { id: "cotton", name: "Cotton", color: "#FFFFFF", finish: "Soft" },
    { id: "wool", name: "Wool", color: "#4B5563", finish: "Fibrous" },
    { id: "satin", name: "Satin", color: "#DC2626", finish: "Shiny" }
  ];

  const renderingModes = [
    { id: "wireframe", name: "Wireframe", icon: Grid3X3 },
    { id: "solid", name: "Solid", icon: Box },
    { id: "textured", name: "Textured", icon: Layers },
    { id: "raytraced", name: "Ray Traced", icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Header with Studio Controls */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Box className="h-8 w-8 text-black" />
                <h1 className="text-2xl font-bold text-black">LAPERSONA 3D Studio</h1>
              </div>
              <Badge variant="outline" className="text-xs">Professional Suite</Badge>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{collaborators} collaborators</span>
              </div>
              <div className="flex items-center space-x-1">
                {projectSaved ? (
                  <div className="flex items-center space-x-1 text-green-600 text-sm">
                    <Check className="h-4 w-4" />
                    <span>Saved</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 text-amber-600 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Saving...</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* Device Preview Toggle */}
              <div className="flex items-center space-x-1 border border-gray-200 rounded-md p-1">
                <div 
                  className={`p-1 rounded cursor-pointer ${selectedDevice === 'desktop' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setSelectedDevice('desktop')}
                >
                  <Monitor className="h-4 w-4" />
                </div>
                <div 
                  className={`p-1 rounded cursor-pointer ${selectedDevice === 'tablet' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setSelectedDevice('tablet')}
                >
                  <Tablet className="h-4 w-4" />
                </div>
                <div 
                  className={`p-1 rounded cursor-pointer ${selectedDevice === 'mobile' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setSelectedDevice('mobile')}
                >
                  <Smartphone className="h-4 w-4" />
                </div>
              </div>

              {/* Render Quality Selector */}
              <div className="flex items-center space-x-1 border border-gray-200 rounded-md p-1">
                <div 
                  className={`px-2 py-1 rounded text-xs cursor-pointer ${renderQuality === 'draft' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setRenderQuality('draft')}
                >
                  Draft
                </div>
                <div 
                  className={`px-2 py-1 rounded text-xs cursor-pointer ${renderQuality === 'high' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setRenderQuality('high')}
                >
                  High
                </div>
                <div 
                  className={`px-2 py-1 rounded text-xs cursor-pointer ${renderQuality === 'ultra' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  onClick={() => setRenderQuality('ultra')}
                >
                  Ultra
                </div>
              </div>
              
              {/* Collaboration Button */}
              <div 
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center"
                onClick={(e) => {
                  console.log("Collaboration button clicked!");
                  e.preventDefault();
                  setShowCollaborationDetails(!showCollaborationDetails);
                }}
              >
                <Users className="h-4 w-4 mr-2" />
                Collaborate
              </div>
              
              {/* Fullscreen Toggle */}
              <div 
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </div>
            </div>
          </div>
          
          {/* Render Progress Bar */}
          {isRendering && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Rendering in progress...</span>
                <span className="font-medium">{Math.round(renderProgress)}%</span>
              </div>
              <Progress value={renderProgress} className="h-2" />
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Model Library */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Box className="h-5 w-5 mr-2" />
                Model Library
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {fashionModels.map((model) => (
                <div
                  key={model.id}
                  className={`cursor-pointer rounded-lg p-3 border transition-all ${
                    activeModel === model.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveModel(model.id)}
                >
                  <img
                    src={model.thumbnail}
                    alt={model.name}
                    className="w-full h-32 object-cover rounded-md mb-2"
                  />
                  <h4 className="font-medium text-sm">{model.name}</h4>
                  <p className="text-xs text-gray-600">{model.category}</p>
                  <Badge variant="outline" className="text-xs mt-1">
                    {model.polygons} polygons
                  </Badge>
                </div>
              ))}
              
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Import Model
              </Button>
            </CardContent>
          </Card>

          {/* Enhanced 3D Viewport */}
          <Card className="lg:col-span-2 border-2 border-black">
            <CardHeader className="bg-black text-white">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Rotate3D className="h-5 w-5 mr-2" />
                  LAPERSONA 3D Viewport Pro
                </CardTitle>
                <div 
                  className="flex items-center space-x-2 cursor-pointer hover:bg-white/5 rounded-lg p-1 transition-colors"
                  onClick={(e) => {
                    console.log("Viewport controls clicked!");
                    e.preventDefault();
                    setShowViewportControlsDetails(!showViewportControlsDetails);
                  }}
                >
                  <div 
                    className="px-2 py-1 border border-white/20 rounded text-xs cursor-pointer hover:bg-white/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsAnimating(!isAnimating);
                    }}
                  >
                    {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </div>
                  <div 
                    className="px-2 py-1 border border-white/20 rounded text-xs cursor-pointer hover:bg-white/10"
                    onClick={(e) => {
                      console.log("Camera render button clicked!");
                      e.stopPropagation();
                      setShowCameraRenderDetails(!showCameraRenderDetails);
                    }}
                  >
                    <Camera className="h-4 w-4" />
                  </div>
                  <div 
                    className="px-2 py-1 border border-white/20 rounded text-xs cursor-pointer hover:bg-white/10"
                    onClick={(e) => {
                      console.log("Virtual try-on button clicked!");
                      e.stopPropagation();
                      setShowVirtualTryOnDetails(!showVirtualTryOnDetails);
                    }}
                  >
                    <Target className="h-4 w-4" />
                  </div>
                </div>
              </div>
              
              {/* Real-time Stats */}
              <div className="grid grid-cols-4 gap-4 mt-4 text-xs">
                <div className="text-center">
                  <div className="text-white/60">Polygons</div>
                  <div className="font-medium">{fashionModels.find(m => m.id === activeModel)?.polygons}</div>
                </div>
                <div className="text-center">
                  <div className="text-white/60">FPS</div>
                  <div className="font-medium">60</div>
                </div>
                <div className="text-center">
                  <div className="text-white/60">Quality</div>
                  <div className="font-medium capitalize">{renderQuality}</div>
                </div>
                <div className="text-center">
                  <div className="text-white/60">Device</div>
                  <div className="font-medium capitalize">{selectedDevice}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Enhanced 3D Viewport Container */}
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
                {/* Advanced 3D Model Display */}
                <div className="relative">
                  <div className={`w-56 h-72 bg-gradient-to-b from-black to-gray-800 rounded-lg shadow-2xl transform transition-all duration-700 ${
                    isAnimating ? 'rotate-12 scale-105' : 'rotate-6'
                  } hover:rotate-3 hover:scale-110`}>
                    {/* Model Surface Details */}
                    <div className="absolute inset-6 bg-white/10 rounded backdrop-blur-sm border border-white/20"></div>
                    <div className="absolute inset-8 bg-gradient-to-b from-transparent to-white/5 rounded"></div>
                    
                    {/* Material Preview */}
                    <div className="absolute top-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <Badge className="bg-white text-black text-xs">
                          {materials.find(m => m.id === selectedMaterial)?.name}
                        </Badge>
                        <div className="w-4 h-4 rounded-full border-2 border-white" 
                             style={{ backgroundColor: materials.find(m => m.id === selectedMaterial)?.color }}>
                        </div>
                      </div>
                    </div>
                    
                    {/* Model Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-sm font-medium mb-1">
                        {fashionModels.find(m => m.id === activeModel)?.name}
                      </div>
                      <div className="text-xs text-white/80 mb-2">
                        {fashionModels.find(m => m.id === activeModel)?.category}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <div className="text-white/60">Finish</div>
                          <div>{materials.find(m => m.id === selectedMaterial)?.finish}</div>
                        </div>
                        <div>
                          <div className="text-white/60">Polygons</div>
                          <div>{fashionModels.find(m => m.id === activeModel)?.polygons}</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Animation Indicator */}
                    {isAnimating && (
                      <div className="absolute inset-0 rounded-lg border-2 border-white animate-pulse"></div>
                    )}
                    
                    {/* Render Quality Overlay */}
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="bg-black/50 text-white border-white/20 text-xs">
                        {renderQuality.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Advanced Viewport Controls */}
                <div className="absolute bottom-4 left-4 flex space-x-2">
                  <div className="bg-black/80 rounded-lg p-2 backdrop-blur-sm">
                    <div className="flex space-x-1">
                      <div className="p-1 text-white hover:bg-white/20 rounded cursor-pointer">
                        <Move className="h-4 w-4" />
                      </div>
                      <div className="p-1 text-white hover:bg-white/20 rounded cursor-pointer">
                        <RotateCcw className="h-4 w-4" />
                      </div>
                      <div className="p-1 text-white hover:bg-white/20 rounded cursor-pointer">
                        <Eye className="h-4 w-4" />
                      </div>
                      <div className="p-1 text-white hover:bg-white/20 rounded cursor-pointer">
                        <Ruler className="h-4 w-4" />
                      </div>
                      <div className="p-1 text-white hover:bg-white/20 rounded cursor-pointer">
                        <Sun className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Rendering Mode Selector */}
                <div className="absolute top-4 right-4">
                  <div className="bg-black/80 rounded-lg p-2 backdrop-blur-sm">
                    <div className="flex space-x-1">
                      {renderingModes.map((mode) => (
                        <div
                          key={mode.id}
                          className={`p-1 rounded cursor-pointer transition-colors ${
                            viewMode === mode.id 
                              ? 'bg-white text-black' 
                              : 'text-white hover:bg-white/20'
                          }`}
                          onClick={() => setViewMode(mode.id)}
                        >
                          <mode.icon className="h-4 w-4" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Performance Monitor */}
                <div className="absolute top-4 left-4">
                  <div className="bg-black/80 rounded-lg p-2 backdrop-blur-sm text-white">
                    <div className="flex items-center space-x-2 text-xs">
                      <Cpu className="h-3 w-3" />
                      <span>GPU: 85%</span>
                      <div className="w-8 h-1 bg-white/20 rounded">
                        <div className="w-6 h-1 bg-white rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Export Suite */}
              <div className="p-4 bg-gray-50 border-t">
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <div 
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center"
                      onClick={() => toast({
                        title: "LAPERSONA Project Manager",
                        description: "Saving project with complete scene data, material definitions, lighting setups, and collaboration history. Auto-backup enabled with version control and recovery points."
                      })}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Project
                    </div>
                    <div 
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center"
                      onClick={() => toast({
                        title: "LAPERSONA Social Studio",
                        description: "Sharing high-resolution renders across professional networks including Behance, Instagram, LinkedIn, and fashion industry platforms with embedded project metadata and collaboration credits."
                      })}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Portfolio
                    </div>
                    <div 
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center"
                      onClick={() => handleRender('ultra')}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Ultra Render
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div 
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center"
                      onClick={() => handleExport('FBX')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export FBX
                    </div>
                    <div 
                      className="bg-black text-white hover:bg-gray-800 px-4 py-2 rounded-md text-sm font-medium cursor-pointer flex items-center"
                      onClick={() => handleExport('GLTF')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export GLTF
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Properties Panel */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Properties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="materials" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="materials">Materials</TabsTrigger>
                  <TabsTrigger value="lighting">Lighting</TabsTrigger>
                  <TabsTrigger value="animation">Animation</TabsTrigger>
                </TabsList>

                <TabsContent value="materials" className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">Material Library</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {materials.map((material) => (
                        <div
                          key={material.id}
                          className={`cursor-pointer p-2 rounded border ${
                            selectedMaterial === material.id 
                              ? 'border-black bg-gray-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setSelectedMaterial(material.id)}
                        >
                          <div 
                            className="w-full h-8 rounded mb-1"
                            style={{ backgroundColor: material.color }}
                          ></div>
                          <div className="text-xs font-medium">{material.name}</div>
                          <div className="text-xs text-gray-600">{material.finish}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Material Properties</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-600">Roughness</label>
                        <Slider defaultValue={[0.3]} max={1} step={0.1} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Metallic</label>
                        <Slider defaultValue={[0.0]} max={1} step={0.1} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Opacity</label>
                        <Slider defaultValue={[1.0]} max={1} step={0.1} className="mt-1" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="lighting" className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Environment</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-600">Intensity</label>
                        <Slider defaultValue={[1.0]} max={2} step={0.1} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Rotation</label>
                        <Slider defaultValue={[0]} max={360} step={10} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Saturation</label>
                        <Slider defaultValue={[1.0]} max={2} step={0.1} className="mt-1" />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="animation" className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Animation Controls</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-600">Speed</label>
                        <Slider defaultValue={[1.0]} max={3} step={0.1} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Rotation X</label>
                        <Slider defaultValue={[0]} max={360} step={10} className="mt-1" />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Rotation Y</label>
                        <Slider defaultValue={[45]} max={360} step={10} className="mt-1" />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Professional Tools Suite */}
        <div className="mt-8 space-y-6">
          {/* Advanced Features Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* AI-Powered Design Assistant */}
            <Card className="border-2 border-black">
              <CardHeader className="bg-black text-white">
                <CardTitle className="flex items-center text-lg">
                  <Sparkles className="h-5 w-5 mr-2" />
                  AI Design Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div 
                    className="w-full bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center"
                    onMouseDown={(e) => {
                      console.log("Generate Designs button clicked!");
                      console.log("Current showDesignOptions state:", showDesignOptions);
                      e.preventDefault();
                      setShowDesignOptions(!showDesignOptions);
                      console.log("Setting showDesignOptions to:", !showDesignOptions);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        console.log("Generate Designs keyboard activated!");
                        setShowDesignOptions(!showDesignOptions);
                      }
                    }}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Designs
                  </div>
                  
                  {/* Design Generation Options Panel */}
                  {showDesignOptions && (
                    <div className="mt-4 p-6 border-4 border-black rounded-lg bg-white shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">🎨 LAPERSONA AI Fashion Generator</h3>
                        <button 
                          onClick={() => setShowDesignOptions(false)}
                          className="p-2 hover:bg-gray-100 rounded-full border border-gray-300"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Activating advanced AI design system with comprehensive trend analysis, color harmony prediction, 
                        silhouette optimization, and market viability assessment.
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Seasonal Collections clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'seasonal' ? null : 'seasonal');
                          }}
                        >
                          <div className="font-medium text-sm">Seasonal Collections</div>
                          <div className="text-xs text-gray-500 mt-1">Spring/Summer & Fall/Winter designs</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Capsule Wardrobes clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'capsule' ? null : 'capsule');
                          }}
                        >
                          <div className="font-medium text-sm">Capsule Wardrobes</div>
                          <div className="text-xs text-gray-500 mt-1">Essential versatile pieces</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Sustainable Fashion clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'sustainable' ? null : 'sustainable');
                          }}
                        >
                          <div className="font-medium text-sm">Sustainable Fashion</div>
                          <div className="text-xs text-gray-500 mt-1">Eco-friendly materials & processes</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Luxury Accessories clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'luxury' ? null : 'luxury');
                          }}
                        >
                          <div className="font-medium text-sm">Luxury Accessories</div>
                          <div className="text-xs text-gray-500 mt-1">Premium bags, jewelry & shoes</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Streetwear Concepts clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'streetwear' ? null : 'streetwear');
                          }}
                        >
                          <div className="font-medium text-sm">Streetwear Concepts</div>
                          <div className="text-xs text-gray-500 mt-1">Urban & contemporary styles</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Formal Wear clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'formal' ? null : 'formal');
                          }}
                        >
                          <div className="font-medium text-sm">Formal Wear</div>
                          <div className="text-xs text-gray-500 mt-1">Evening gowns & suits</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Activewear clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'activewear' ? null : 'activewear');
                          }}
                        >
                          <div className="font-medium text-sm">Activewear</div>
                          <div className="text-xs text-gray-500 mt-1">Athletic & performance wear</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Custom Couture clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'couture' ? null : 'couture');
                          }}
                        >
                          <div className="font-medium text-sm">Custom Couture</div>
                          <div className="text-xs text-gray-500 mt-1">Bespoke high-end pieces</div>
                        </div>
                        <div 
                          className="p-3 border-2 border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-all"
                          onClick={(e) => {
                            console.log("Technical Specifications clicked!");
                            e.preventDefault();
                            setSelectedDesignCategory(selectedDesignCategory === 'technical' ? null : 'technical');
                          }}
                        >
                          <div className="font-medium text-sm">Technical Specifications</div>
                          <div className="text-xs text-gray-500 mt-1">Detailed production blueprints</div>
                        </div>
                      </div>
                      
                      {/* Design Category Details Panel */}
                      {selectedDesignCategory && (
                        <div className="mt-6 p-6 border-4 border-blue-400 rounded-lg bg-blue-50 shadow-2xl">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-black">🎯 {getCategoryTitle(selectedDesignCategory)}</h3>
                            <button 
                              onClick={() => setSelectedDesignCategory(null)}
                              className="p-2 hover:bg-blue-100 rounded-full border border-blue-400"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>
                          <div className="prose prose-sm max-w-none">
                            {getCategoryContent(selectedDesignCategory)}
                          </div>
                          <div className="mt-6 flex gap-3">
                            <Button className="flex-1 bg-blue-600 text-white hover:bg-blue-700">
                              Generate {getCategoryTitle(selectedDesignCategory)}
                            </Button>
                            <Button variant="outline" className="flex-1 border-blue-400 text-blue-600 hover:bg-blue-50">
                              Learn More
                            </Button>
                            <Button variant="outline" className="px-6 border-blue-400 text-blue-600 hover:bg-blue-50">
                              Save Template
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-4 flex gap-2">
                        <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                          Generate All Variations
                        </Button>
                        <Button 
                          variant="outline" 
                          className="flex-1"
                          onClick={(e) => {
                            console.log("Custom Parameters button clicked!");
                            e.preventDefault();
                            setShowCustomParameters(!showCustomParameters);
                          }}
                        >
                          Custom Parameters
                        </Button>
                      </div>
                      
                      {/* Custom Parameters Panel */}
                      {showCustomParameters && (
                        <div className="mt-4 p-6 border-4 border-gray-400 rounded-lg bg-gray-50 shadow-2xl">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-black">⚙️ Custom Design Parameters</h3>
                            <button 
                              onClick={() => setShowCustomParameters(false)}
                              className="p-2 hover:bg-gray-200 rounded-full border border-gray-400"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          </div>
                          <p className="text-sm text-gray-700 mb-6">
                            Fine-tune your AI design generation with advanced parameter controls for precise customization.
                          </p>
                          
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Style Parameters */}
                            <div className="space-y-4">
                              <h4 className="font-semibold text-black mb-3">Style Parameters</h4>
                              <div className="space-y-3">
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Target Demographic</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Gen Z (18-24)</option>
                                    <option>Millennials (25-40)</option>
                                    <option>Gen X (41-56)</option>
                                    <option>Baby Boomers (57+)</option>
                                  </select>
                                </div>
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Price Range</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Budget ($10-50)</option>
                                    <option>Mid-Range ($50-200)</option>
                                    <option>Premium ($200-500)</option>
                                    <option>Luxury ($500+)</option>
                                  </select>
                                </div>
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Season Focus</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Spring/Summer</option>
                                    <option>Fall/Winter</option>
                                    <option>Year-Round</option>
                                    <option>Resort/Cruise</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                            
                            {/* Technical Parameters */}
                            <div className="space-y-4">
                              <h4 className="font-semibold text-black mb-3">Technical Parameters</h4>
                              <div className="space-y-3">
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Sustainability Level</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Eco-Friendly Materials</option>
                                    <option>Zero-Waste Design</option>
                                    <option>Circular Fashion</option>
                                    <option>Standard Production</option>
                                  </select>
                                </div>
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Production Complexity</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Simple (Basic construction)</option>
                                    <option>Moderate (Standard details)</option>
                                    <option>Complex (Advanced techniques)</option>
                                    <option>Couture (Hand-finished)</option>
                                  </select>
                                </div>
                                <div className="p-3 border border-gray-300 rounded-lg bg-white">
                                  <label className="block text-sm font-medium mb-1">Color Palette</label>
                                  <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                    <option>Trending Colors</option>
                                    <option>Classic Neutrals</option>
                                    <option>Bold & Vibrant</option>
                                    <option>Monochromatic</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-6 grid md:grid-cols-3 gap-4">
                            <div className="p-3 border border-gray-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Design Count</label>
                              <input type="number" className="w-full p-2 border border-gray-200 rounded text-sm" 
                                     defaultValue="12" min="1" max="50" />
                            </div>
                            <div className="p-3 border border-gray-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Innovation Level</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Conservative</option>
                                <option>Moderate</option>
                                <option>Innovative</option>
                                <option>Experimental</option>
                              </select>
                            </div>
                            <div className="p-3 border border-gray-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Market Region</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>North America</option>
                                <option>Europe</option>
                                <option>Asia Pacific</option>
                                <option>Global</option>
                              </select>
                            </div>
                          </div>
                          
                          <div className="mt-6 flex gap-3">
                            <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                              Generate with Custom Parameters
                            </Button>
                            <Button variant="outline" className="flex-1" onClick={() => setShowCustomParameters(false)}>
                              Save Parameters
                            </Button>
                            <Button variant="outline" className="px-6">
                              Reset to Defaults
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <div 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center"
                    onMouseDown={(e) => {
                      console.log("Style Analysis button clicked!");
                      e.preventDefault();
                      toast({
                        title: "LAPERSONA Style DNA Analysis",
                        description: "Analyzing current design patterns, identifying style signatures, trend alignment, and providing personalized recommendations for design enhancement with market positioning insights. Comprehensive analysis includes: design aesthetic mapping, brand identity assessment, target demographic alignment, competitive positioning analysis, style evolution tracking, and detailed recommendations for design direction with consumer behavior insights and market opportunity identification."
                      });
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toast({
                          title: "LAPERSONA Style DNA Analysis",
                          description: "Analyzing current design patterns, identifying style signatures, trend alignment, and providing personalized recommendations for design enhancement with market positioning insights. Comprehensive analysis includes: design aesthetic mapping, brand identity assessment, target demographic alignment, competitive positioning analysis, style evolution tracking, and detailed recommendations for design direction with consumer behavior insights and market opportunity identification."
                        });
                      }
                    }}
                  >
                    <Scan className="h-4 w-4 mr-2" />
                    Style Analysis
                  </div>
                  <div 
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center"
                    onMouseDown={(e) => {
                      console.log("Trend Forecast button clicked!");
                      e.preventDefault();
                      toast({
                        title: "LAPERSONA Trend Prediction Engine",
                        description: "Processing global fashion data, runway analysis, celebrity influence, and consumer behavior patterns to predict emerging trends and optimize your designs for future market success. Advanced forecasting includes: seasonal trend mapping, color palette predictions, silhouette evolution analysis, fabric innovation tracking, cultural influence assessment, social media trend monitoring, and comprehensive market timing recommendations with detailed implementation strategies for maximum commercial impact."
                      });
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toast({
                          title: "LAPERSONA Trend Prediction Engine",
                          description: "Processing global fashion data, runway analysis, celebrity influence, and consumer behavior patterns to predict emerging trends and optimize your designs for future market success. Advanced forecasting includes: seasonal trend mapping, color palette predictions, silhouette evolution analysis, fabric innovation tracking, cultural influence assessment, social media trend monitoring, and comprehensive market timing recommendations with detailed implementation strategies for maximum commercial impact."
                        });
                      }
                    }}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Trend Forecast
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Professional Rendering */}
            <Card className="border-2 border-black">
              <CardHeader className="bg-black text-white">
                <CardTitle className="flex items-center text-lg">
                  <Camera className="h-5 w-5 mr-2" />
                  Professional Rendering
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div 
                    className="w-full bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center border-4 border-black transition-all"
                    onClick={(e) => {
                      console.log("8K Ultra Render button clicked!");
                      e.preventDefault();
                      setShowRenderingDetails(!showRenderingDetails);
                    }}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    8K Ultra Render
                  </div>
                  
                  {/* Ultra Rendering Details Panel */}
                  {showRenderingDetails && (
                    <div className="mt-4 p-6 border-4 border-purple-400 rounded-lg bg-purple-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">⚡ LAPERSONA Ultra Rendering Engine</h3>
                        <button 
                          onClick={() => setShowRenderingDetails(false)}
                          className="p-2 hover:bg-purple-100 rounded-full border border-purple-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Professional-grade rendering with real-time ray tracing, global illumination, and AI-enhanced detail upscaling.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Quality Settings */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Quality Settings</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Resolution</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>8K Ultra (7680×4320)</option>
                                <option>4K UHD (3840×2160)</option>
                                <option>2K QHD (2560×1440)</option>
                                <option>1080p Full HD</option>
                              </select>
                            </div>
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Ray Tracing Quality</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Ultra (Max bounces: 512)</option>
                                <option>High (Max bounces: 256)</option>
                                <option>Medium (Max bounces: 128)</option>
                                <option>Low (Max bounces: 64)</option>
                              </select>
                            </div>
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Anti-Aliasing</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>DLSS 3.0 (AI Enhanced)</option>
                                <option>MSAA 8x</option>
                                <option>FXAA</option>
                                <option>TAA</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Advanced Features */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Advanced Features</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Global Illumination</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Real-time GI (Ultra)</option>
                                <option>Screen Space GI</option>
                                <option>Lightmap Baking</option>
                                <option>Standard Lighting</option>
                              </select>
                            </div>
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Fabric Physics</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Ultra Realistic (GPU Compute)</option>
                                <option>High Quality</option>
                                <option>Standard</option>
                                <option>Optimized</option>
                              </select>
                            </div>
                            <div className="p-3 border border-purple-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Post-Processing</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Professional Grade</option>
                                <option>Enhanced</option>
                                <option>Standard</option>
                                <option>Minimal</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-purple-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Render Samples</label>
                          <input type="number" className="w-full p-2 border border-gray-200 rounded text-sm" 
                                 defaultValue="2048" min="64" max="8192" />
                        </div>
                        <div className="p-3 border border-purple-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Denoising</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>AI OptiX Denoiser</option>
                            <option>Intel Open Image Denoise</option>
                            <option>NVIDIA NRD</option>
                            <option>None</option>
                          </select>
                        </div>
                        <div className="p-3 border border-purple-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Output Format</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>EXR (32-bit HDR)</option>
                            <option>PNG (16-bit)</option>
                            <option>TIFF (Uncompressed)</option>
                            <option>JPEG (High Quality)</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-3 bg-white rounded-lg border border-purple-300">
                        <h5 className="font-semibold mb-2 text-sm">Estimated Render Time & Resources:</h5>
                        <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
                          <div><strong>Time:</strong> ~12-18 minutes</div>
                          <div><strong>GPU Memory:</strong> 16GB required</div>
                          <div><strong>File Size:</strong> ~250MB</div>
                          <div><strong>Quality Score:</strong> 98/100</div>
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-purple-600 text-white hover:bg-purple-700 text-xs py-1.5 px-2" onClick={() => handleRender('8K Ultra')}>
                          Start Rendering
                        </Button>
                        <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                          Preview
                        </Button>
                        <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                          Save
                        </Button>
                      </div>
                    </div>
                  )}
                  <div 
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-all"
                    onClick={(e) => {
                      console.log("360° Views button clicked!");
                      e.preventDefault();
                      setShow360Details(!show360Details);
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    360° Views
                  </div>
                  
                  {/* 360° Views Details Panel */}
                  {show360Details && (
                    <div className="mt-4 p-6 border-4 border-green-400 rounded-lg bg-green-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">🔄 LAPERSONA 360° Product Studio</h3>
                        <button 
                          onClick={() => setShow360Details(false)}
                          className="p-2 hover:bg-green-100 rounded-full border border-green-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Create immersive 360-degree product visualizations with interactive rotation, zoom capabilities, and professional e-commerce integration.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Capture Settings */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Capture Settings</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Rotation Frames</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>72 frames (5° steps)</option>
                                <option>36 frames (10° steps)</option>
                                <option>24 frames (15° steps)</option>
                                <option>18 frames (20° steps)</option>
                              </select>
                            </div>
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Camera Angle</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Eye Level (0°)</option>
                                <option>Slightly Above (+15°)</option>
                                <option>High Angle (+30°)</option>
                                <option>Low Angle (-15°)</option>
                              </select>
                            </div>
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Background</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Pure White Studio</option>
                                <option>Gradient Background</option>
                                <option>Transparent (PNG)</option>
                                <option>Custom Environment</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Output Options */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Output Options</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Output Format</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Interactive HTML5 Viewer</option>
                                <option>GIF Animation</option>
                                <option>Video (MP4)</option>
                                <option>Image Sequence</option>
                              </select>
                            </div>
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Image Quality</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Ultra High (4K per frame)</option>
                                <option>High (2K per frame)</option>
                                <option>Standard (1080p per frame)</option>
                                <option>Web Optimized (720p)</option>
                              </select>
                            </div>
                            <div className="p-3 border border-green-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Viewer Features</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Full Interactive (Zoom, Pan, Hotspots)</option>
                                <option>Zoom + Rotation</option>
                                <option>Rotation Only</option>
                                <option>Basic Viewer</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-green-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Lighting Style</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Studio Professional</option>
                            <option>Natural Daylight</option>
                            <option>Dramatic Shadows</option>
                            <option>Soft Ambient</option>
                          </select>
                        </div>
                        <div className="p-3 border border-green-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Auto-Play Speed</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Slow (3 sec/rotation)</option>
                            <option>Medium (2 sec/rotation)</option>
                            <option>Fast (1 sec/rotation)</option>
                            <option>Manual Only</option>
                          </select>
                        </div>
                        <div className="p-3 border border-green-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">File Compression</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Balanced Quality</option>
                            <option>Maximum Quality</option>
                            <option>Web Optimized</option>
                            <option>Mobile Friendly</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-white rounded-lg border border-green-300">
                        <h5 className="font-semibold mb-2">360° Generation Estimates:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div><strong>Total Frames:</strong> 72 images</div>
                          <div><strong>Generation Time:</strong> ~8-12 minutes</div>
                          <div><strong>Final Size:</strong> ~85MB</div>
                          <div><strong>Loading Speed:</strong> 2-3 seconds</div>
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-green-600 text-white hover:bg-green-700 text-xs py-1.5 px-2">
                          Generate 360°
                        </Button>
                        <Button variant="outline" className="flex-1 border-green-400 text-green-600 hover:bg-green-50 text-xs py-1.5 px-2">
                          Preview
                        </Button>
                        <Button variant="outline" className="flex-1 border-green-400 text-green-600 hover:bg-green-50 text-xs py-1.5 px-2">
                          Save
                        </Button>
                      </div>
                    </div>
                  )}
                  <div 
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-all"
                    onClick={(e) => {
                      console.log("Batch Process button clicked!");
                      e.preventDefault();
                      setShowBatchDetails(!showBatchDetails);
                    }}
                  >
                    <Layers className="h-4 w-4 mr-2" />
                    Batch Process
                  </div>
                  
                  {/* Batch Process Details Panel */}
                  {showBatchDetails && (
                    <div className="mt-4 p-6 border-4 border-orange-400 rounded-lg bg-orange-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">📊 LAPERSONA Batch Processing Engine</h3>
                        <button 
                          onClick={() => setShowBatchDetails(false)}
                          className="p-2 hover:bg-orange-100 rounded-full border border-orange-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Process multiple design variations simultaneously with consistent settings, automated workflows, and intelligent resource management.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Batch Configuration */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Batch Configuration</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Processing Type</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Multiple Variations (Colors/Materials)</option>
                                <option>Size Range Generation</option>
                                <option>Multiple Angles/Views</option>
                                <option>Season Collection Batch</option>
                              </select>
                            </div>
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Queue Priority</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>High Priority (GPU Boost)</option>
                                <option>Standard Processing</option>
                                <option>Economy Mode</option>
                                <option>Overnight Queue</option>
                              </select>
                            </div>
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Batch Size</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Large Batch (50+ items)</option>
                                <option>Medium Batch (20-49 items)</option>
                                <option>Small Batch (5-19 items)</option>
                                <option>Custom Size</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Output Management */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Output Management</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">File Organization</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Auto-Organized Folders</option>
                                <option>By Material/Color</option>
                                <option>By Size/Variation</option>
                                <option>Custom Structure</option>
                              </select>
                            </div>
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Naming Convention</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Product_Variation_Quality</option>
                                <option>SKU_Based_Naming</option>
                                <option>Sequential_Numbering</option>
                                <option>Custom Template</option>
                              </select>
                            </div>
                            <div className="p-3 border border-orange-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Delivery Method</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Cloud Download Package</option>
                                <option>Direct Cloud Storage</option>
                                <option>Email Notification + Link</option>
                                <option>API Integration</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-orange-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Quality Consistency</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Ultra Consistent</option>
                            <option>High Consistency</option>
                            <option>Balanced</option>
                            <option>Speed Optimized</option>
                          </select>
                        </div>
                        <div className="p-3 border border-orange-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Error Handling</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Auto-Retry Failed Items</option>
                            <option>Skip & Continue</option>
                            <option>Pause on Errors</option>
                            <option>Manual Review</option>
                          </select>
                        </div>
                        <div className="p-3 border border-orange-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Progress Updates</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Real-time Dashboard</option>
                            <option>Email Milestones</option>
                            <option>SMS Notifications</option>
                            <option>Completion Only</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-white rounded-lg border border-orange-300">
                        <h5 className="font-semibold mb-2">Batch Processing Estimates:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div><strong>Queue Position:</strong> #3 in line</div>
                          <div><strong>Start Time:</strong> ~5 minutes</div>
                          <div><strong>Total Duration:</strong> ~2-3 hours</div>
                          <div><strong>Items Per Hour:</strong> 15-20 renders</div>
                        </div>
                        <div className="mt-3 p-2 bg-orange-100 rounded text-xs text-gray-600">
                          <strong>Resource Optimization:</strong> Batch processing reduces individual render time by 40% through intelligent GPU scheduling and shared resource allocation.
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-orange-600 text-white hover:bg-orange-700 text-xs py-1.5 px-2">
                          Start Batch
                        </Button>
                        <Button variant="outline" className="flex-1 border-orange-400 text-orange-600 hover:bg-orange-50 text-xs py-1.5 px-2">
                          Configure
                        </Button>
                        <Button variant="outline" className="flex-1 border-orange-400 text-orange-600 hover:bg-orange-50 text-xs py-1.5 px-2">
                          Save
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Market Integration */}
            <Card className="border-2 border-black">
              <CardHeader className="bg-black text-white">
                <CardTitle className="flex items-center text-lg">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Market Integration
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div 
                    className="w-full bg-black text-white hover:bg-gray-800 px-4 py-3 rounded-md text-sm font-medium cursor-pointer flex items-center justify-center border-4 border-black transition-all"
                    onClick={(e) => {
                      console.log("Find Manufacturers button clicked!");
                      e.preventDefault();
                      setShowManufacturingDetails(!showManufacturingDetails);
                    }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Find Manufacturers
                  </div>
                  
                  {/* Manufacturing Details Panel */}
                  {showManufacturingDetails && (
                    <div className="mt-4 p-6 border-4 border-blue-400 rounded-lg bg-blue-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">🏭 LAPERSONA Manufacturing Connect</h3>
                        <button 
                          onClick={() => setShowManufacturingDetails(false)}
                          className="p-2 hover:bg-blue-100 rounded-full border border-blue-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Connect with verified manufacturers worldwide. Get automated quotes, quality certifications, and production timelines for your designs.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Manufacturing Requirements */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Manufacturing Requirements</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Production Type</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Cut & Sew Manufacturing</option>
                                <option>3D Printing Services</option>
                                <option>Knitting & Weaving</option>
                                <option>Leather Goods Production</option>
                                <option>Accessories Manufacturing</option>
                                <option>Footwear Production</option>
                              </select>
                            </div>
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Minimum Order Quantity</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>50-100 units</option>
                                <option>100-500 units</option>
                                <option>500-1000 units</option>
                                <option>1000+ units</option>
                                <option>Custom MOQ</option>
                              </select>
                            </div>
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Production Timeline</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Rush Order (2-4 weeks)</option>
                                <option>Standard (4-8 weeks)</option>
                                <option>Extended (8-12 weeks)</option>
                                <option>Flexible Timeline</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Manufacturer Criteria */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Manufacturer Criteria</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Geographic Region</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Global (All Regions)</option>
                                <option>North America</option>
                                <option>Europe</option>
                                <option>Asia-Pacific</option>
                                <option>South America</option>
                                <option>Domestic Only</option>
                              </select>
                            </div>
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Certifications Required</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>ISO 9001 + OEKO-TEX</option>
                                <option>GOTS Certified Organic</option>
                                <option>Fair Trade Certified</option>
                                <option>WRAP Compliance</option>
                                <option>All Certifications</option>
                              </select>
                            </div>
                            <div className="p-3 border border-blue-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Sustainability Level</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Eco-Friendly Priority</option>
                                <option>Carbon Neutral</option>
                                <option>Zero Waste Certified</option>
                                <option>Standard Practices</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-blue-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Budget Range</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Premium ($50-100/unit)</option>
                            <option>Mid-Range ($20-50/unit)</option>
                            <option>Budget ($5-20/unit)</option>
                            <option>Negotiable</option>
                          </select>
                        </div>
                        <div className="p-3 border border-blue-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Communication</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>English + Local Language</option>
                            <option>English Only</option>
                            <option>24/7 Support Required</option>
                            <option>Standard Business Hours</option>
                          </select>
                        </div>
                        <div className="p-3 border border-blue-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Sample Policy</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Free Samples Available</option>
                            <option>Paid Samples ($50-200)</option>
                            <option>Sample Fee Refundable</option>
                            <option>No Sample Required</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-white rounded-lg border border-blue-300">
                        <h5 className="font-semibold mb-2">Manufacturer Matching Results:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div><strong>Verified Partners:</strong> 247 manufacturers</div>
                          <div><strong>Average Quote Time:</strong> 24-48 hours</div>
                          <div><strong>Success Rate:</strong> 94% match rate</div>
                          <div><strong>Avg. Cost Savings:</strong> 15-25%</div>
                        </div>
                        <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-gray-600">
                          <strong>AI Matching:</strong> Our system analyzes 50+ factors to match you with the perfect manufacturing partners based on your specific requirements.
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-blue-600 text-white hover:bg-blue-700 text-xs py-1.5 px-2">
                          Find Partners
                        </Button>
                        <Button variant="outline" className="flex-1 border-blue-400 text-blue-600 hover:bg-blue-50 text-xs py-1.5 px-2">
                          View Samples
                        </Button>
                        <Button variant="outline" className="flex-1 border-blue-400 text-blue-600 hover:bg-blue-50 text-xs py-1.5 px-2">
                          Save
                        </Button>
                      </div>
                    </div>
                  )}
                  <div 
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-all"
                    onClick={(e) => {
                      console.log("Cost Analysis button clicked!");
                      e.preventDefault();
                      setShowCostAnalysisDetails(!showCostAnalysisDetails);
                    }}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Cost Analysis
                  </div>
                  
                  {/* Cost Analysis Details Panel */}
                  {showCostAnalysisDetails && (
                    <div className="mt-4 p-6 border-4 border-yellow-400 rounded-lg bg-yellow-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">💰 LAPERSONA Price Analytics</h3>
                        <button 
                          onClick={() => setShowCostAnalysisDetails(false)}
                          className="p-2 hover:bg-yellow-100 rounded-full border border-yellow-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Comprehensive cost analysis with material expenses, manufacturing costs, shipping logistics, and profit margin optimization.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Cost Breakdown */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Cost Breakdown</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Material Costs</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Detailed Material Analysis</option>
                                <option>Fabric Cost per Yard</option>
                                <option>Trim & Hardware Costs</option>
                                <option>Sustainable Material Premium</option>
                                <option>Bulk Purchase Discounts</option>
                              </select>
                            </div>
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Manufacturing Costs</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Labor Cost Analysis</option>
                                <option>Production Time Estimation</option>
                                <option>Equipment & Overhead</option>
                                <option>Quality Control Costs</option>
                                <option>Regional Cost Variations</option>
                              </select>
                            </div>
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Logistics & Shipping</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Global Shipping Analysis</option>
                                <option>Packaging & Handling</option>
                                <option>Customs & Duties</option>
                                <option>Express vs Standard</option>
                                <option>Carbon Offset Costs</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Pricing Strategy */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Pricing Strategy</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Target Profit Margin</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Premium Brand (60-80%)</option>
                                <option>Mid-Market (40-60%)</option>
                                <option>Competitive (20-40%)</option>
                                <option>Volume-Based (10-20%)</option>
                                <option>Custom Margin</option>
                              </select>
                            </div>
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Market Positioning</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Luxury Premium</option>
                                <option>Designer Contemporary</option>
                                <option>Accessible Luxury</option>
                                <option>Mass Market</option>
                                <option>Direct-to-Consumer</option>
                              </select>
                            </div>
                            <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Competitive Analysis</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Comprehensive Market Scan</option>
                                <option>Similar Product Analysis</option>
                                <option>Brand Positioning Map</option>
                                <option>Price Point Comparison</option>
                                <option>Value Proposition Analysis</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Sales Channel</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Multi-Channel Analysis</option>
                            <option>Direct-to-Consumer Only</option>
                            <option>Wholesale Distribution</option>
                            <option>Retail Partnership</option>
                          </select>
                        </div>
                        <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Volume Forecasting</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Conservative (100-500 units)</option>
                            <option>Moderate (500-2000 units)</option>
                            <option>Aggressive (2000+ units)</option>
                            <option>Data-Driven Model</option>
                          </select>
                        </div>
                        <div className="p-3 border border-yellow-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Currency & Region</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>USD - North America</option>
                            <option>EUR - Europe</option>
                            <option>GBP - United Kingdom</option>
                            <option>Multi-Currency Analysis</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-white rounded-lg border border-yellow-300">
                        <h5 className="font-semibold mb-2">Estimated Pricing Analysis:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div><strong>Total Cost:</strong> $47.50/unit</div>
                          <div><strong>Recommended Price:</strong> $120-140</div>
                          <div><strong>Profit Margin:</strong> 62-68%</div>
                          <div><strong>Break-even Volume:</strong> 285 units</div>
                        </div>
                        <div className="mt-3 p-2 bg-yellow-100 rounded text-xs text-gray-600">
                          <strong>Market Intelligence:</strong> Based on 500+ similar products, current market trends, and regional pricing variations. Updated every 24 hours.
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-yellow-600 text-white hover:bg-yellow-700 text-xs py-1.5 px-2">
                          Generate
                        </Button>
                        <Button variant="outline" className="flex-1 border-yellow-400 text-yellow-600 hover:bg-yellow-50 text-xs py-1.5 px-2">
                          Export
                        </Button>
                        <Button variant="outline" className="flex-1 border-yellow-400 text-yellow-600 hover:bg-yellow-50 text-xs py-1.5 px-2">
                          Save
                        </Button>
                      </div>
                    </div>
                  )}
                  <div 
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer flex items-center justify-center transition-all"
                    onClick={(e) => {
                      console.log("Launch Store button clicked!");
                      e.preventDefault();
                      setShowLaunchStoreDetails(!showLaunchStoreDetails);
                    }}
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Launch Store
                  </div>
                  
                  {/* Launch Store Details Panel */}
                  {showLaunchStoreDetails && (
                    <div className="mt-4 p-6 border-4 border-indigo-400 rounded-lg bg-indigo-50 shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-black">🏪 LAPERSONA Direct-to-Consumer Platform</h3>
                        <button 
                          onClick={() => setShowLaunchStoreDetails(false)}
                          className="p-2 hover:bg-indigo-100 rounded-full border border-indigo-400"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 mb-6">
                        Launch your designs directly to consumers with integrated e-commerce, inventory management, customer analytics, and automated fulfillment.
                      </p>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Store Configuration */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Store Configuration</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Platform Type</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Full E-commerce Store</option>
                                <option>Product Showcase + Orders</option>
                                <option>Pre-order Campaign</option>
                                <option>Limited Collection Drop</option>
                                <option>Made-to-Order Platform</option>
                              </select>
                            </div>
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Brand Identity</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Custom Brand Design</option>
                                <option>Minimalist Template</option>
                                <option>Luxury Fashion Theme</option>
                                <option>Contemporary Style</option>
                                <option>Streetwear Aesthetic</option>
                              </select>
                            </div>
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Domain & Hosting</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Custom Domain Included</option>
                                <option>LAPERSONA Subdomain</option>
                                <option>Existing Domain Integration</option>
                                <option>Multi-Domain Setup</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        
                        {/* Business Operations */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-black mb-3">Business Operations</h4>
                          <div className="space-y-3">
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Inventory Management</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Auto-Sync with Production</option>
                                <option>Manual Inventory Control</option>
                                <option>Just-in-Time Orders</option>
                                <option>Pre-order Management</option>
                                <option>Dropship Integration</option>
                              </select>
                            </div>
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Payment Processing</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Multi-Payment Gateway</option>
                                <option>Stripe + PayPal</option>
                                <option>Buy Now Pay Later</option>
                                <option>Cryptocurrency Support</option>
                                <option>Regional Payment Methods</option>
                              </select>
                            </div>
                            <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                              <label className="block text-sm font-medium mb-1">Fulfillment Strategy</label>
                              <select className="w-full p-2 border border-gray-200 rounded text-sm">
                                <option>Automated 3PL Integration</option>
                                <option>Self-Fulfillment</option>
                                <option>Hybrid Model</option>
                                <option>Global Distribution</option>
                                <option>Local Shipping Partners</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 grid md:grid-cols-3 gap-4">
                        <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Marketing Tools</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Full Marketing Suite</option>
                            <option>Social Media Integration</option>
                            <option>Email Marketing</option>
                            <option>Influencer Partnerships</option>
                          </select>
                        </div>
                        <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Analytics & Insights</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>Advanced Analytics</option>
                            <option>Customer Behavior</option>
                            <option>Sales Performance</option>
                            <option>Market Intelligence</option>
                          </select>
                        </div>
                        <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                          <label className="block text-sm font-medium mb-1">Customer Support</label>
                          <select className="w-full p-2 border border-gray-200 rounded text-sm">
                            <option>24/7 Live Chat</option>
                            <option>AI-Powered Support</option>
                            <option>Email & Phone</option>
                            <option>Self-Service Portal</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-300">
                        <h5 className="font-semibold mb-2">Store Launch Estimates:</h5>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                          <div><strong>Setup Time:</strong> 3-5 business days</div>
                          <div><strong>Monthly Cost:</strong> $149-399/month</div>
                          <div><strong>Transaction Fee:</strong> 2.9% + $0.30</div>
                          <div><strong>Break-even:</strong> ~45 sales/month</div>
                        </div>
                        <div className="mt-3 p-2 bg-indigo-100 rounded text-xs text-gray-600">
                          <strong>White Glove Service:</strong> Our team handles the complete setup including design customization, product uploads, payment configuration, and testing.
                        </div>
                      </div>
                      
                      <div className="mt-6 flex flex-col sm:flex-row gap-1">
                        <Button className="flex-1 bg-indigo-600 text-white hover:bg-indigo-700 text-xs py-1.5 px-2">
                          Launch
                        </Button>
                        <Button variant="outline" className="flex-1 border-indigo-400 text-indigo-600 hover:bg-indigo-50 text-xs py-1.5 px-2">
                          Preview
                        </Button>
                        <Button variant="outline" className="flex-1 border-indigo-400 text-indigo-600 hover:bg-indigo-50 text-xs py-1.5 px-2">
                          Quote
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Professional Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2" />
                LAPERSONA Professional Toolkit
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">Advanced tools for professional fashion design and production</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("Color Lab button clicked!");
                      e.preventDefault();
                      setShowColorLabDetails(!showColorLabDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Palette className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Color Lab</span>
                  </div>
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("Fabric Physics button clicked!");
                      e.preventDefault();
                      setShowFabricPhysicsDetails(!showFabricPhysicsDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Wind className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Fabric Physics</span>
                  </div>
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("Size Grading button clicked!");
                      e.preventDefault();
                      setShowSizeGradingDetails(!showSizeGradingDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Ruler className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Size Grading</span>
                  </div>
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("Pattern Maker button clicked!");
                      e.preventDefault();
                      setShowPatternMakerDetails(!showPatternMakerDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Scissors className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Pattern Maker</span>
                  </div>
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("QA Suite button clicked!");
                      e.preventDefault();
                      setShowQASuiteDetails(!showQASuiteDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Award className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">QA Suite</span>
                  </div>
                  <div 
                    className="h-20 flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg hover:border-black hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={(e) => {
                      console.log("Sustainability button clicked!");
                      e.preventDefault();
                      setShowSustainabilityDetails(!showSustainabilityDetails);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <Droplets className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">Sustainability</span>
                  </div>
                </div>

                {/* Color Lab Details Panel */}
                {showColorLabDetails && (
                  <div className="mt-4 p-6 border-4 border-purple-400 rounded-lg bg-purple-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🎨 LAPERSONA Advanced Color Laboratory</h3>
                      <button 
                        onClick={() => setShowColorLabDetails(false)}
                        className="p-2 hover:bg-purple-100 rounded-full border border-purple-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Professional color matching system with Pantone integration, seasonal palette analysis, trend-based color recommendations, and accessibility compliance checking.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Color Analysis Tools */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Color Analysis Tools</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Color Extraction Mode</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Advanced AI Recognition</option>
                              <option>Pantone Matching System</option>
                              <option>RAL Color Standard</option>
                              <option>Custom Color Space</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Harmony Generator</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Complementary Colors</option>
                              <option>Analogous Palette</option>
                              <option>Triadic Scheme</option>
                              <option>Monochromatic Range</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Trend Forecasting</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Current Season Analysis</option>
                              <option>Next Season Prediction</option>
                              <option>Long-term Trend Cycle</option>
                              <option>Custom Trend Research</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Professional Features */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Professional Features</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Brand Color Development</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Complete Brand Palette</option>
                              <option>Logo Color Optimization</option>
                              <option>Multi-platform Consistency</option>
                              <option>Print vs Digital Adjustment</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Accessibility Testing</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>WCAG AAA Compliance</option>
                              <option>Color Blind Testing</option>
                              <option>High Contrast Analysis</option>
                              <option>Universal Design Check</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Fabric Dye Matching</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Textile Color Accuracy</option>
                              <option>Natural Dye Solutions</option>
                              <option>Synthetic Color Matching</option>
                              <option>Eco-Friendly Alternatives</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Color Temperature</label>
                        <input type="range" className="w-full" min="2700" max="6500" defaultValue="5000" />
                        <div className="text-xs text-gray-600 mt-1">5000K (Daylight)</div>
                      </div>
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Saturation Level</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="75" />
                        <div className="text-xs text-gray-600 mt-1">75% Vibrant</div>
                      </div>
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Brightness</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="85" />
                        <div className="text-xs text-gray-600 mt-1">85% Bright</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-purple-300">
                      <h5 className="font-semibold mb-2">Color Analysis Results:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Primary Colors:</strong> 5 detected</div>
                        <div><strong>Harmony Score:</strong> 92/100</div>
                        <div><strong>Accessibility:</strong> AAA Compliant</div>
                        <div><strong>Trend Match:</strong> 87% current</div>
                      </div>
                      <div className="mt-3 p-2 bg-purple-100 rounded text-xs text-gray-600">
                        <strong>AI Recommendation:</strong> Your color palette shows excellent harmony with current fashion trends. Consider adjusting the secondary blue tone by +5% saturation for optimal digital display.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-purple-600 text-white hover:bg-purple-700 text-xs py-1.5 px-2">
                        Generate
                      </Button>
                      <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                        Export
                      </Button>
                      <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                        Save
                      </Button>
                    </div>
                  </div>
                )}

                {/* Fabric Physics Details Panel */}
                {showFabricPhysicsDetails && (
                  <div className="mt-4 p-6 border-4 border-cyan-400 rounded-lg bg-cyan-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🌪️ LAPERSONA Fabric Physics Simulator</h3>
                      <button 
                        onClick={() => setShowFabricPhysicsDetails(false)}
                        className="p-2 hover:bg-cyan-100 rounded-full border border-cyan-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Advanced fabric simulation with realistic draping behavior, stretch and recovery testing, wear analysis, and environmental condition modeling for accurate material behavior prediction.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Physical Properties */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Physical Properties</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Fabric Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Cotton Woven</option>
                              <option>Silk Charmeuse</option>
                              <option>Wool Crepe</option>
                              <option>Synthetic Blend</option>
                              <option>Denim</option>
                              <option>Custom Material</option>
                            </select>
                          </div>
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Drape Behavior</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Fluid Draping</option>
                              <option>Structured Hold</option>
                              <option>Crisp Fall</option>
                              <option>Soft Cascade</option>
                              <option>Memory Shape</option>
                            </select>
                          </div>
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Stretch Properties</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>2-Way Stretch</option>
                              <option>4-Way Stretch</option>
                              <option>No Stretch</option>
                              <option>Recovery Stretch</option>
                              <option>Mechanical Stretch</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Environmental Simulation */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Environmental Simulation</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Wind Simulation</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>No Wind</option>
                              <option>Light Breeze (5-10 mph)</option>
                              <option>Moderate Wind (15-25 mph)</option>
                              <option>Strong Wind (30+ mph)</option>
                              <option>Variable Gusts</option>
                            </select>
                          </div>
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Gravity Effects</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Standard Earth (9.8 m/s²)</option>
                              <option>Low Gravity</option>
                              <option>High Gravity</option>
                              <option>Zero Gravity</option>
                              <option>Variable Gravity</option>
                            </select>
                          </div>
                          <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Humidity & Temperature</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Standard (20°C, 50% RH)</option>
                              <option>Hot & Dry (35°C, 20% RH)</option>
                              <option>Cold & Dry (-5°C, 30% RH)</option>
                              <option>Humid Tropical (30°C, 85% RH)</option>
                              <option>Custom Environment</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Elasticity</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="45" />
                        <div className="text-xs text-gray-600 mt-1">45% Elastic Recovery</div>
                      </div>
                      <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Friction Coefficient</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="65" />
                        <div className="text-xs text-gray-600 mt-1">0.65 Static Friction</div>
                      </div>
                      <div className="p-3 border border-cyan-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Air Resistance</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="30" />
                        <div className="text-xs text-gray-600 mt-1">30% Air Drag</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-cyan-300">
                      <h5 className="font-semibold mb-2">Physics Simulation Results:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Drape Accuracy:</strong> 96%</div>
                        <div><strong>Movement Realism:</strong> 94%</div>
                        <div><strong>Stretch Analysis:</strong> 98%</div>
                        <div><strong>Collision Detection:</strong> 99%</div>
                      </div>
                      <div className="mt-3 p-2 bg-cyan-100 rounded text-xs text-gray-600">
                        <strong>AI Analysis:</strong> Fabric shows excellent draping characteristics with natural fall. Recommended for flowing garments. Consider adding interfacing for structured areas.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-cyan-600 text-white hover:bg-cyan-700 text-xs py-1.5 px-2">
                        Run Simulation
                      </Button>
                      <Button variant="outline" className="flex-1 border-cyan-400 text-cyan-600 hover:bg-cyan-50 text-xs py-1.5 px-2">
                        Export Data
                      </Button>
                      <Button variant="outline" className="flex-1 border-cyan-400 text-cyan-600 hover:bg-cyan-50 text-xs py-1.5 px-2">
                        Save Settings
                      </Button>
                    </div>
                  </div>
                )}

                {/* Size Grading Details Panel */}
                {showSizeGradingDetails && (
                  <div className="mt-4 p-6 border-4 border-amber-400 rounded-lg bg-amber-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">📏 LAPERSONA Size Grading System</h3>
                      <button 
                        onClick={() => setShowSizeGradingDetails(false)}
                        className="p-2 hover:bg-amber-100 rounded-full border border-amber-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Automated size grading with international standard compliance, fit optimization across body types, and custom size chart generation for global fashion markets.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Size Standards */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Size Standards & Regions</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Primary Standard</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>US Standard Sizing</option>
                              <option>European EN 13402</option>
                              <option>UK Sizing Standard</option>
                              <option>Asian Fit Sizing</option>
                              <option>International ISO 8559</option>
                              <option>Custom Brand Sizing</option>
                            </select>
                          </div>
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Target Demographics</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Contemporary Adult</option>
                              <option>Plus Size Inclusive</option>
                              <option>Petite Sizing</option>
                              <option>Tall Sizing</option>
                              <option>Youth & Teen</option>
                              <option>Universal Fit</option>
                            </select>
                          </div>
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Body Type Analysis</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Athletic Build</option>
                              <option>Pear Shape</option>
                              <option>Apple Shape</option>
                              <option>Rectangle Shape</option>
                              <option>Hourglass Shape</option>
                              <option>All Body Types</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Fit Optimization */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Fit Optimization</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Ease Allowance</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Close Fit (1-2 inches)</option>
                              <option>Fitted (2-3 inches)</option>
                              <option>Regular Fit (3-4 inches)</option>
                              <option>Relaxed Fit (4-5 inches)</option>
                              <option>Oversized (5+ inches)</option>
                              <option>Custom Ease</option>
                            </select>
                          </div>
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Grade Distribution</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Even Grade (1" increment)</option>
                              <option>Proportional Grade</option>
                              <option>Nested Grade</option>
                              <option>Jump Size Grade</option>
                              <option>Custom Grade Rules</option>
                            </select>
                          </div>
                          <div className="p-3 border border-amber-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Length Adjustments</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Standard Length</option>
                              <option>Petite Length (-2")</option>
                              <option>Tall Length (+2")</option>
                              <option>Extra Tall (+4")</option>
                              <option>Variable Length</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-amber-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Size Range</label>
                        <input type="range" className="w-full" min="6" max="30" defaultValue="14" />
                        <div className="text-xs text-gray-600 mt-1">XS-3XL (14 sizes)</div>
                      </div>
                      <div className="p-3 border border-amber-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Grade Accuracy</label>
                        <input type="range" className="w-full" min="85" max="99" defaultValue="96" />
                        <div className="text-xs text-gray-600 mt-1">96% Precision</div>
                      </div>
                      <div className="p-3 border border-amber-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Fit Coverage</label>
                        <input type="range" className="w-full" min="70" max="95" defaultValue="87" />
                        <div className="text-xs text-gray-600 mt-1">87% Population Fit</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-amber-300">
                      <h5 className="font-semibold mb-2">Size Grading Analysis:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Size Count:</strong> 14 sizes</div>
                        <div><strong>Fit Accuracy:</strong> 96%</div>
                        <div><strong>Grade Quality:</strong> Excellent</div>
                        <div><strong>Market Coverage:</strong> 87%</div>
                      </div>
                      <div className="mt-3 p-2 bg-amber-100 rounded text-xs text-gray-600">
                        <strong>AI Recommendation:</strong> Size range optimally covers target demographic. Consider adding size 0 and 4XL for expanded market reach. Current grade rules ensure consistent fit across all sizes.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-amber-600 text-white hover:bg-amber-700 text-xs py-1.5 px-2">
                        Generate Grades
                      </Button>
                      <Button variant="outline" className="flex-1 border-amber-400 text-amber-600 hover:bg-amber-50 text-xs py-1.5 px-2">
                        Export Chart
                      </Button>
                      <Button variant="outline" className="flex-1 border-amber-400 text-amber-600 hover:bg-amber-50 text-xs py-1.5 px-2">
                        Save Rules
                      </Button>
                    </div>
                  </div>
                )}

                {/* Pattern Maker Details Panel */}
                {showPatternMakerDetails && (
                  <div className="mt-4 p-6 border-4 border-rose-400 rounded-lg bg-rose-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">✂️ LAPERSONA Pattern Generation Studio</h3>
                      <button 
                        onClick={() => setShowPatternMakerDetails(false)}
                        className="p-2 hover:bg-rose-100 rounded-full border border-rose-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      AI-powered pattern creation with seam optimization, fabric waste minimization, automated technical drawings, and professional-grade pattern development for fashion production.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Pattern Creation Tools */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Pattern Creation Tools</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Pattern Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Basic Block Pattern</option>
                              <option>Fitted Bodice</option>
                              <option>A-Line Skirt</option>
                              <option>Straight Leg Trouser</option>
                              <option>Set-in Sleeve</option>
                              <option>Custom Design</option>
                            </select>
                          </div>
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Seam Allowance</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Standard (5/8")</option>
                              <option>Narrow (3/8")</option>
                              <option>Wide (1")</option>
                              <option>French Seam (1/4")</option>
                              <option>Overlock (1/2")</option>
                              <option>Custom Allowance</option>
                            </select>
                          </div>
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Grain Line Direction</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Straight Grain</option>
                              <option>Cross Grain</option>
                              <option>Bias Cut</option>
                              <option>True Bias</option>
                              <option>Off-Grain</option>
                              <option>Mixed Grains</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Technical Specifications */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Technical Specifications</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Pattern Notation</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Professional Symbols</option>
                              <option>International Standards</option>
                              <option>Simplified Notation</option>
                              <option>Custom Brand Style</option>
                              <option>Multi-Language</option>
                            </select>
                          </div>
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Fabric Layout</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Optimal Yield</option>
                              <option>Minimal Waste</option>
                              <option>Standard Layout</option>
                              <option>Nap Consideration</option>
                              <option>Pattern Matching</option>
                              <option>Zero Waste Design</option>
                            </select>
                          </div>
                          <div className="p-3 border border-rose-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Construction Method</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Traditional Sewing</option>
                              <option>Industrial Production</option>
                              <option>Couture Techniques</option>
                              <option>Quick Construction</option>
                              <option>Sustainable Methods</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-rose-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Fabric Efficiency</label>
                        <input type="range" className="w-full" min="70" max="98" defaultValue="89" />
                        <div className="text-xs text-gray-600 mt-1">89% Fabric Utilization</div>
                      </div>
                      <div className="p-3 border border-rose-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Pattern Complexity</label>
                        <input type="range" className="w-full" min="1" max="10" defaultValue="6" />
                        <div className="text-xs text-gray-600 mt-1">Level 6 (Intermediate)</div>
                      </div>
                      <div className="p-3 border border-rose-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Production Time</label>
                        <input type="range" className="w-full" min="30" max="480" defaultValue="120" />
                        <div className="text-xs text-gray-600 mt-1">2 hours estimated</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-rose-300">
                      <h5 className="font-semibold mb-2">Pattern Generation Results:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Pattern Pieces:</strong> 12 pieces</div>
                        <div><strong>Fabric Yield:</strong> 89%</div>
                        <div><strong>Waste Reduction:</strong> 15%</div>
                        <div><strong>Accuracy Score:</strong> 97%</div>
                      </div>
                      <div className="mt-3 p-2 bg-rose-100 rounded text-xs text-gray-600">
                        <strong>AI Optimization:</strong> Pattern layout optimized for minimal waste. Suggested fabric width: 60" for best yield. Consider rotating sleeve piece 15° for additional 3% fabric savings.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-rose-600 text-white hover:bg-rose-700 text-xs py-1.5 px-2">
                        Generate Pattern
                      </Button>
                      <Button variant="outline" className="flex-1 border-rose-400 text-rose-600 hover:bg-rose-50 text-xs py-1.5 px-2">
                        Export PDF
                      </Button>
                      <Button variant="outline" className="flex-1 border-rose-400 text-rose-600 hover:bg-rose-50 text-xs py-1.5 px-2">
                        Save Project
                      </Button>
                    </div>
                  </div>
                )}

                {/* QA Suite Details Panel */}
                {showQASuiteDetails && (
                  <div className="mt-4 p-6 border-4 border-green-400 rounded-lg bg-green-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🏆 LAPERSONA Quality Assurance Suite</h3>
                      <button 
                        onClick={() => setShowQASuiteDetails(false)}
                        className="p-2 hover:bg-green-100 rounded-full border border-green-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Comprehensive quality control with defect detection, measurement verification, color accuracy testing, production compliance monitoring, and automated quality scoring for fashion manufacturing.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Quality Testing */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Quality Testing Protocols</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Inspection Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Pre-Production Sample</option>
                              <option>In-Line Production</option>
                              <option>Final Quality Audit</option>
                              <option>Shipping Inspection</option>
                              <option>Random Batch Testing</option>
                              <option>Full Production Run</option>
                            </select>
                          </div>
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Defect Detection</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>AI Vision Analysis</option>
                              <option>Manual Inspection</option>
                              <option>Hybrid AI + Manual</option>
                              <option>Automated Scanning</option>
                              <option>3D Measurement</option>
                              <option>Multi-Point Check</option>
                            </select>
                          </div>
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Testing Standards</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>ASTM International</option>
                              <option>ISO 9001 Quality</option>
                              <option>AATCC Standards</option>
                              <option>BS EN Standards</option>
                              <option>Custom QC Protocol</option>
                              <option>Brand Specific</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Compliance Monitoring */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Compliance Monitoring</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Safety Standards</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>CPSC Compliance</option>
                              <option>OEKO-TEX Standard</option>
                              <option>REACH Regulations</option>
                              <option>CAN/CGSB Standards</option>
                              <option>JIS Standards</option>
                              <option>Global Compliance</option>
                            </select>
                          </div>
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Production Monitoring</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Real-time Tracking</option>
                              <option>Batch Monitoring</option>
                              <option>Statistical Process</option>
                              <option>Continuous Quality</option>
                              <option>Automated Alerts</option>
                              <option>Predictive Analysis</option>
                            </select>
                          </div>
                          <div className="p-3 border border-green-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Documentation</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Full Quality Reports</option>
                              <option>Certificate Generation</option>
                              <option>Audit Trail Logging</option>
                              <option>Compliance Records</option>
                              <option>Digital Signatures</option>
                              <option>Blockchain Verified</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-green-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Quality Score</label>
                        <input type="range" className="w-full" min="80" max="100" defaultValue="94" />
                        <div className="text-xs text-gray-600 mt-1">94% Quality Rating</div>
                      </div>
                      <div className="p-3 border border-green-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Defect Rate</label>
                        <input type="range" className="w-full" min="0" max="10" defaultValue="2" />
                        <div className="text-xs text-gray-600 mt-1">2% Defect Rate</div>
                      </div>
                      <div className="p-3 border border-green-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Compliance Level</label>
                        <input type="range" className="w-full" min="85" max="100" defaultValue="98" />
                        <div className="text-xs text-gray-600 mt-1">98% Compliant</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-green-300">
                      <h5 className="font-semibold mb-2">Quality Assessment Results:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Inspection Pass:</strong> 94%</div>
                        <div><strong>Color Accuracy:</strong> 97%</div>
                        <div><strong>Measurement:</strong> 99%</div>
                        <div><strong>Overall Grade:</strong> A+</div>
                      </div>
                      <div className="mt-3 p-2 bg-green-100 rounded text-xs text-gray-600">
                        <strong>QA Summary:</strong> Excellent quality standards maintained. Minor color variance detected in batch #1247 - recommend dye lot adjustment. All safety and compliance standards exceeded. Ready for production approval.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-green-600 text-white hover:bg-green-700 text-xs py-1.5 px-2">
                        Run QA Check
                      </Button>
                      <Button variant="outline" className="flex-1 border-green-400 text-green-600 hover:bg-green-50 text-xs py-1.5 px-2">
                        Export Report
                      </Button>
                      <Button variant="outline" className="flex-1 border-green-400 text-green-600 hover:bg-green-50 text-xs py-1.5 px-2">
                        Save Protocol
                      </Button>
                    </div>
                  </div>
                )}

                {/* Sustainability Details Panel */}
                {showSustainabilityDetails && (
                  <div className="mt-4 p-6 border-4 border-emerald-400 rounded-lg bg-emerald-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🌱 LAPERSONA Sustainability Tracker</h3>
                      <button 
                        onClick={() => setShowSustainabilityDetails(false)}
                        className="p-2 hover:bg-emerald-100 rounded-full border border-emerald-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Environmental impact analysis with carbon footprint calculation, sustainable material recommendations, circular design principles, and comprehensive lifecycle assessment for eco-conscious fashion production.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Environmental Impact */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Environmental Impact Analysis</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Carbon Footprint</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Full Lifecycle Assessment</option>
                              <option>Production Phase Only</option>
                              <option>Transportation Analysis</option>
                              <option>Usage Phase Impact</option>
                              <option>End-of-Life Analysis</option>
                              <option>Supply Chain Mapping</option>
                            </select>
                          </div>
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Water Usage</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Total Water Footprint</option>
                              <option>Blue Water Usage</option>
                              <option>Grey Water Impact</option>
                              <option>Green Water Analysis</option>
                              <option>Water Efficiency Score</option>
                              <option>Regional Water Stress</option>
                            </select>
                          </div>
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Chemical Impact</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Chemical Safety Score</option>
                              <option>Toxic Substance Analysis</option>
                              <option>Biodegradability Test</option>
                              <option>Eco-toxicity Assessment</option>
                              <option>Chemical Reduction Plan</option>
                              <option>Green Chemistry Options</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Sustainable Materials */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Sustainable Materials</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Material Source</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Recycled Fibers</option>
                              <option>Organic Materials</option>
                              <option>Bio-based Synthetics</option>
                              <option>Renewable Resources</option>
                              <option>Deadstock Fabrics</option>
                              <option>Circular Economy</option>
                            </select>
                          </div>
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Certification Level</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>GOTS Certified</option>
                              <option>OEKO-TEX Standard</option>
                              <option>Cradle to Cradle</option>
                              <option>Bluesign Approved</option>
                              <option>GRS Certified</option>
                              <option>Multiple Standards</option>
                            </select>
                          </div>
                          <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Circular Design</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Design for Disassembly</option>
                              <option>Mono-material Design</option>
                              <option>Recyclable Components</option>
                              <option>Biodegradable Elements</option>
                              <option>Repair & Refurbish</option>
                              <option>Closed Loop System</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Sustainability Score</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="78" />
                        <div className="text-xs text-gray-600 mt-1">78% Sustainable</div>
                      </div>
                      <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Carbon Reduction</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="65" />
                        <div className="text-xs text-gray-600 mt-1">65% CO₂ Reduction</div>
                      </div>
                      <div className="p-3 border border-emerald-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Circularity Index</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="82" />
                        <div className="text-xs text-gray-600 mt-1">82% Circular</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-emerald-300">
                      <h5 className="font-semibold mb-2">Environmental Impact Assessment:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Carbon Footprint:</strong> 2.1 kg CO₂e</div>
                        <div><strong>Water Usage:</strong> 1,850L saved</div>
                        <div><strong>Waste Reduction:</strong> 85%</div>
                        <div><strong>Eco Rating:</strong> A+ Grade</div>
                      </div>
                      <div className="mt-3 p-2 bg-emerald-100 rounded text-xs text-gray-600">
                        <strong>Sustainability Summary:</strong> Excellent environmental performance with 65% carbon reduction vs. conventional methods. Sustainable material choices and circular design principles implemented. Recommend exploring bio-based dyes for further improvement.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700 text-xs py-1.5 px-2">
                        Analyze Impact
                      </Button>
                      <Button variant="outline" className="flex-1 border-emerald-400 text-emerald-600 hover:bg-emerald-50 text-xs py-1.5 px-2">
                        Export Report
                      </Button>
                      <Button variant="outline" className="flex-1 border-emerald-400 text-emerald-600 hover:bg-emerald-50 text-xs py-1.5 px-2">
                        Save Assessment
                      </Button>
                    </div>
                  </div>
                )}

                {/* Collaboration Details Panel */}
                {showCollaborationDetails && (
                  <div className="mt-4 p-6 border-4 border-blue-400 rounded-lg bg-blue-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">👥 LAPERSONA Collaborative Design Studio</h3>
                      <button 
                        onClick={() => setShowCollaborationDetails(false)}
                        className="p-2 hover:bg-blue-100 rounded-full border border-blue-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Real-time collaborative editing with version control, design approval workflows, live cursor tracking, and integrated communication tools for distributed fashion design teams.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Team Management */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Team Management</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Team Role</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Lead Designer</option>
                              <option>Pattern Maker</option>
                              <option>Colorist</option>
                              <option>Technical Designer</option>
                              <option>Creative Director</option>
                              <option>Design Assistant</option>
                            </select>
                          </div>
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Permission Level</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Full Edit Access</option>
                              <option>Review & Comment</option>
                              <option>View Only</option>
                              <option>Material Editor</option>
                              <option>Color Consultant</option>
                              <option>Pattern Specialist</option>
                            </select>
                          </div>
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Workflow Stage</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Concept Development</option>
                              <option>Design Refinement</option>
                              <option>Technical Review</option>
                              <option>Approval Process</option>
                              <option>Production Ready</option>
                              <option>Final Approval</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Communication Tools */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Communication Tools</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Chat Integration</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Slack Integration</option>
                              <option>Microsoft Teams</option>
                              <option>Discord Channel</option>
                              <option>Built-in Chat</option>
                              <option>Email Notifications</option>
                              <option>Custom Webhook</option>
                            </select>
                          </div>
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Video Conferencing</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Zoom Integration</option>
                              <option>Google Meet</option>
                              <option>Microsoft Teams</option>
                              <option>Built-in Video</option>
                              <option>Screen Sharing</option>
                              <option>Recording Session</option>
                            </select>
                          </div>
                          <div className="p-3 border border-blue-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Feedback System</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Annotation Tools</option>
                              <option>Voice Comments</option>
                              <option>Design Markups</option>
                              <option>Approval Stamps</option>
                              <option>Change Requests</option>
                              <option>Version Comparison</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-blue-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Active Collaborators</label>
                        <input type="range" className="w-full" min="1" max="20" defaultValue="8" />
                        <div className="text-xs text-gray-600 mt-1">8 Team Members</div>
                      </div>
                      <div className="p-3 border border-blue-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Version Control</label>
                        <input type="range" className="w-full" min="1" max="50" defaultValue="12" />
                        <div className="text-xs text-gray-600 mt-1">Version 1.2.12</div>
                      </div>
                      <div className="p-3 border border-blue-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Sync Status</label>
                        <input type="range" className="w-full" min="0" max="100" defaultValue="98" />
                        <div className="text-xs text-gray-600 mt-1">98% Synchronized</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-blue-300">
                      <h5 className="font-semibold mb-2">Collaboration Activity:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Active Users:</strong> 8 online</div>
                        <div><strong>Comments:</strong> 24 pending</div>
                        <div><strong>Approvals:</strong> 3 needed</div>
                        <div><strong>Last Sync:</strong> 2 min ago</div>
                      </div>
                      <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-gray-600">
                        <strong>Team Status:</strong> All team members are synchronized with the latest design version. 3 pending approvals from Creative Director. Design review meeting scheduled for tomorrow at 2 PM EST.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-blue-600 text-white hover:bg-blue-700 text-xs py-1.5 px-2">
                        Start Session
                      </Button>
                      <Button variant="outline" className="flex-1 border-blue-400 text-blue-600 hover:bg-blue-50 text-xs py-1.5 px-2">
                        Invite Team
                      </Button>
                      <Button variant="outline" className="flex-1 border-blue-400 text-blue-600 hover:bg-blue-50 text-xs py-1.5 px-2">
                        Save Settings
                      </Button>
                    </div>
                  </div>
                )}

                {/* Viewport Controls Details Panel */}
                {showViewportControlsDetails && (
                  <div className="mt-4 p-6 border-4 border-indigo-400 rounded-lg bg-indigo-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🔧 LAPERSONA Advanced Viewport Controls</h3>
                      <button 
                        onClick={() => setShowViewportControlsDetails(false)}
                        className="p-2 hover:bg-indigo-100 rounded-full border border-indigo-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Professional 3D viewport controls with advanced rendering pipelines, real-time animation systems, HDR lighting environments, and photorealistic material preview capabilities.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Animation Controls */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Animation & Motion Systems</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Animation Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Turntable Rotation</option>
                              <option>Fabric Movement</option>
                              <option>Wind Simulation</option>
                              <option>Walk Cycle</option>
                              <option>Pose Animation</option>
                              <option>Custom Keyframes</option>
                            </select>
                          </div>
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Playback Speed</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>0.25x Slow Motion</option>
                              <option>0.5x Half Speed</option>
                              <option>1.0x Normal Speed</option>
                              <option>1.5x Faster</option>
                              <option>2.0x Double Speed</option>
                              <option>Custom Speed</option>
                            </select>
                          </div>
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Motion Blur</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>No Motion Blur</option>
                              <option>Subtle Blur (Low)</option>
                              <option>Realistic Blur (Medium)</option>
                              <option>Cinematic Blur (High)</option>
                              <option>Extreme Blur (Ultra)</option>
                              <option>Custom Blur Settings</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Rendering Pipeline */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Rendering Pipeline</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Render Engine</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>PathTracer Ultra</option>
                              <option>Real-time Ray Tracing</option>
                              <option>Hybrid Rendering</option>
                              <option>Deferred Shading</option>
                              <option>Forward+ Rendering</option>
                              <option>Clustered Deferred</option>
                            </select>
                          </div>
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Post Processing</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Fashion Studio Profile</option>
                              <option>Cinematic Look</option>
                              <option>Clean Minimal</option>
                              <option>High Contrast</option>
                              <option>Soft Beauty</option>
                              <option>Custom LUT</option>
                            </select>
                          </div>
                          <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Anti-Aliasing</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>TAA (Temporal)</option>
                              <option>MSAA 4x</option>
                              <option>MSAA 8x</option>
                              <option>FXAA Fast</option>
                              <option>SMAA Ultra</option>
                              <option>DLSS Quality</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Frame Rate</label>
                        <input type="range" className="w-full" min="24" max="120" defaultValue="60" />
                        <div className="text-xs text-gray-600 mt-1">60 FPS Smooth</div>
                      </div>
                      <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Sample Count</label>
                        <input type="range" className="w-full" min="1" max="256" defaultValue="64" />
                        <div className="text-xs text-gray-600 mt-1">64 Samples</div>
                      </div>
                      <div className="p-3 border border-indigo-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Viewport Quality</label>
                        <input type="range" className="w-full" min="25" max="100" defaultValue="90" />
                        <div className="text-xs text-gray-600 mt-1">90% Ultra Quality</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-300">
                      <h5 className="font-semibold mb-2">Viewport Performance Metrics:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div><strong>Render Time:</strong> 16.7ms</div>
                        <div><strong>GPU Usage:</strong> 85%</div>
                        <div><strong>Memory:</strong> 2.1GB</div>
                        <div><strong>Triangles:</strong> 2.4M</div>
                      </div>
                      <div className="mt-3 p-2 bg-indigo-100 rounded text-xs text-gray-600">
                        <strong>Performance Status:</strong> Optimal performance with high-quality rendering. Ray tracing active with 64 samples per pixel. DLSS Quality mode enabled for 4K output. All viewport controls responding in real-time.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button className="flex-1 bg-indigo-600 text-white hover:bg-indigo-700 text-xs py-1.5 px-2">
                        Optimize Settings
                      </Button>
                      <Button variant="outline" className="flex-1 border-indigo-400 text-indigo-600 hover:bg-indigo-50 text-xs py-1.5 px-2">
                        Reset Defaults
                      </Button>
                      <Button variant="outline" className="flex-1 border-indigo-400 text-indigo-600 hover:bg-indigo-50 text-xs py-1.5 px-2">
                        Save Preset
                      </Button>
                    </div>
                  </div>
                )}

                {/* Camera Render Details Panel */}
                {showCameraRenderDetails && (
                  <div className="mt-4 p-6 border-4 border-purple-400 rounded-lg bg-purple-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">📸 LAPERSONA Professional Camera System</h3>
                      <button 
                        onClick={() => setShowCameraRenderDetails(false)}
                        className="p-2 hover:bg-purple-100 rounded-full border border-purple-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Advanced camera rendering system with photorealistic lighting, HDR environments, depth of field controls, and professional fashion photography presets for studio-quality results.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Camera Settings */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Camera & Lens Configuration</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Camera Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Professional DSLR</option>
                              <option>Medium Format</option>
                              <option>Mirrorless Camera</option>
                              <option>Fashion Photography Rig</option>
                              <option>Studio Camera</option>
                              <option>360° Panoramic</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Lens Selection</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>85mm Portrait Lens</option>
                              <option>50mm Standard Lens</option>
                              <option>24-70mm Versatile Zoom</option>
                              <option>135mm Telephoto</option>
                              <option>35mm Wide Angle</option>
                              <option>Macro Lens (Detail Shots)</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Focus Mode</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Single Point AF</option>
                              <option>Continuous AF</option>
                              <option>Manual Focus</option>
                              <option>Eye Detection AF</option>
                              <option>Fabric Texture Focus</option>
                              <option>Zone Focus</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Render Quality */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Render Quality & Output</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Resolution</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>8K Ultra HD (7680×4320)</option>
                              <option>4K Cinema (4096×2160)</option>
                              <option>4K UHD (3840×2160)</option>
                              <option>2K Full HD (1920×1080)</option>
                              <option>Instagram Square (1080×1080)</option>
                              <option>Custom Resolution</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Render Engine</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Cycles PathTracing</option>
                              <option>Octane Render</option>
                              <option>V-Ray Fashion Mode</option>
                              <option>Arnold Renderer</option>
                              <option>Redshift GPU</option>
                              <option>Real-time Ray Tracing</option>
                            </select>
                          </div>
                          <div className="p-3 border border-purple-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Sample Quality</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Ultra Quality (512 samples)</option>
                              <option>High Quality (256 samples)</option>
                              <option>Medium Quality (128 samples)</option>
                              <option>Fast Preview (64 samples)</option>
                              <option>Real-time (32 samples)</option>
                              <option>Custom Sample Count</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Aperture (f-stop)</label>
                        <input type="range" className="w-full" min="1.4" max="16" step="0.1" defaultValue="2.8" />
                        <div className="text-xs text-gray-600 mt-1">f/2.8 Portrait</div>
                      </div>
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Shutter Speed</label>
                        <input type="range" className="w-full" min="1" max="1000" defaultValue="125" />
                        <div className="text-xs text-gray-600 mt-1">1/125s Sharp</div>
                      </div>
                      <div className="p-3 border border-purple-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">ISO Sensitivity</label>
                        <input type="range" className="w-full" min="100" max="6400" step="100" defaultValue="400" />
                        <div className="text-xs text-gray-600 mt-1">ISO 400</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-purple-300">
                      <h5 className="font-semibold mb-2">Photography Presets:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                        <button className="p-2 border border-purple-200 rounded hover:bg-purple-50 text-left">
                          <div className="font-medium">Fashion Portrait</div>
                          <div className="text-xs text-gray-600">f/2.8, 1/125s, ISO 400</div>
                        </button>
                        <button className="p-2 border border-purple-200 rounded hover:bg-purple-50 text-left">
                          <div className="font-medium">Product Detail</div>
                          <div className="text-xs text-gray-600">f/8, 1/60s, ISO 200</div>
                        </button>
                        <button className="p-2 border border-purple-200 rounded hover:bg-purple-50 text-left">
                          <div className="font-medium">Studio Lighting</div>
                          <div className="text-xs text-gray-600">f/5.6, 1/100s, ISO 100</div>
                        </button>
                        <button className="p-2 border border-purple-200 rounded hover:bg-purple-50 text-left">
                          <div className="font-medium">Runway Show</div>
                          <div className="text-xs text-gray-600">f/4, 1/250s, ISO 800</div>
                        </button>
                      </div>
                      <div className="mt-3 p-2 bg-purple-100 rounded text-xs text-gray-600">
                        <strong>Render Status:</strong> Professional camera system ready. HDR lighting configured with fashion-optimized settings. Depth of field calculations active. Ready for high-resolution fashion photography render.
                      </div>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button 
                        className="flex-1 bg-purple-600 text-white hover:bg-purple-700 text-xs py-1.5 px-2"
                        onClick={() => handleRender('ultra')}
                      >
                        Start Ultra Render
                      </Button>
                      <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                        Preview Settings
                      </Button>
                      <Button variant="outline" className="flex-1 border-purple-400 text-purple-600 hover:bg-purple-50 text-xs py-1.5 px-2">
                        Save Camera Preset
                      </Button>
                    </div>
                  </div>
                )}

                {/* Virtual Try-On Details Panel */}
                {showVirtualTryOnDetails && (
                  <div className="mt-4 p-6 border-4 border-teal-400 rounded-lg bg-teal-50 shadow-2xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold text-black">🎯 LAPERSONA Virtual Try-On Studio</h3>
                      <button 
                        onClick={() => setShowVirtualTryOnDetails(false)}
                        className="p-2 hover:bg-teal-100 rounded-full border border-teal-400"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mb-6">
                      Advanced virtual fitting system with AI-powered body scanning, real-time garment physics simulation, size prediction algorithms, and photorealistic fabric draping for accurate virtual try-on experiences.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Body Scanning & Fitting */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Body Scanning & Measurement</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Scanning Method</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>AI Body Recognition</option>
                              <option>3D Depth Scanning</option>
                              <option>Photo-based Measurement</option>
                              <option>Manual Input</option>
                              <option>Existing Size Profile</option>
                              <option>Industry Standard Fit</option>
                            </select>
                          </div>
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Body Type</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Athletic Build</option>
                              <option>Pear Shape</option>
                              <option>Apple Shape</option>
                              <option>Hourglass</option>
                              <option>Rectangle</option>
                              <option>Custom Measurements</option>
                            </select>
                          </div>
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Size System</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>US Sizing (2-24)</option>
                              <option>European Sizing (34-54)</option>
                              <option>International (XS-3XL)</option>
                              <option>UK Sizing (6-26)</option>
                              <option>Asian Sizing</option>
                              <option>Custom Measurements</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Garment Physics */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-black mb-3">Garment Physics & Draping</h4>
                        <div className="space-y-3">
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Fabric Simulation</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Ultra Realistic Physics</option>
                              <option>High Quality Draping</option>
                              <option>Standard Simulation</option>
                              <option>Fast Preview Mode</option>
                              <option>Real-time Interactive</option>
                              <option>Static Fit Preview</option>
                            </select>
                          </div>
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Movement Simulation</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>Walking Simulation</option>
                              <option>Sitting Position</option>
                              <option>Arm Movement</option>
                              <option>Full Body Motion</option>
                              <option>Static Pose</option>
                              <option>Custom Animation</option>
                            </select>
                          </div>
                          <div className="p-3 border border-teal-300 rounded-lg bg-white">
                            <label className="block text-sm font-medium mb-1">Fit Analysis</label>
                            <select className="w-full p-2 border border-gray-200 rounded text-sm">
                              <option>AI Fit Scoring</option>
                              <option>Comfort Assessment</option>
                              <option>Style Matching</option>
                              <option>Size Recommendations</option>
                              <option>Alteration Suggestions</option>
                              <option>Comprehensive Report</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 grid md:grid-cols-3 gap-4">
                      <div className="p-3 border border-teal-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Fit Accuracy</label>
                        <input type="range" className="w-full" min="70" max="99" defaultValue="95" />
                        <div className="text-xs text-gray-600 mt-1">95% Accurate</div>
                      </div>
                      <div className="p-3 border border-teal-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Physics Quality</label>
                        <input type="range" className="w-full" min="1" max="10" defaultValue="8" />
                        <div className="text-xs text-gray-600 mt-1">Ultra Realistic</div>
                      </div>
                      <div className="p-3 border border-teal-300 rounded-lg bg-white">
                        <label className="block text-sm font-medium mb-1">Processing Speed</label>
                        <input type="range" className="w-full" min="1" max="10" defaultValue="7" />
                        <div className="text-xs text-gray-600 mt-1">Fast Rendering</div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg border border-teal-300">
                      <h5 className="font-semibold mb-2">Try-On Results Dashboard:</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div><strong>Fit Score:</strong> 9.2/10</div>
                        <div><strong>Comfort Level:</strong> Excellent</div>
                        <div><strong>Recommended Size:</strong> Medium</div>
                        <div><strong>Style Match:</strong> 96%</div>
                        <div><strong>Fabric Drape:</strong> Natural</div>
                        <div><strong>Movement:</strong> Unrestricted</div>
                      </div>
                      <div className="mt-3 p-2 bg-teal-100 rounded text-xs text-gray-600">
                        <strong>Try-On Analysis:</strong> Perfect fit detected with excellent draping characteristics. Garment moves naturally with body motion. Size Medium provides optimal comfort and style. AI confidence level: 97%. Ready for virtual photoshoot or purchase decision.
                      </div>
                    </div>
                    
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
                      <button className="p-2 border border-teal-200 rounded hover:bg-teal-50 text-sm">
                        <div className="font-medium">360° View</div>
                        <div className="text-xs text-gray-600">Full rotation</div>
                      </button>
                      <button className="p-2 border border-teal-200 rounded hover:bg-teal-50 text-sm">
                        <div className="font-medium">Mirror Mode</div>
                        <div className="text-xs text-gray-600">Front view</div>
                      </button>
                      <button className="p-2 border border-teal-200 rounded hover:bg-teal-50 text-sm">
                        <div className="font-medium">Motion Test</div>
                        <div className="text-xs text-gray-600">Movement sim</div>
                      </button>
                      <button className="p-2 border border-teal-200 rounded hover:bg-teal-50 text-sm">
                        <div className="font-medium">Size Guide</div>
                        <div className="text-xs text-gray-600">Fit comparison</div>
                      </button>
                    </div>
                    
                    <div className="mt-6 flex flex-col sm:flex-row gap-1">
                      <Button 
                        className="flex-1 bg-teal-600 text-white hover:bg-teal-700 text-xs py-1.5 px-2"
                        onClick={() => handleVirtualTryOn()}
                      >
                        Start Virtual Try-On
                      </Button>
                      <Button variant="outline" className="flex-1 border-teal-400 text-teal-600 hover:bg-teal-50 text-xs py-1.5 px-2">
                        Save Measurements
                      </Button>
                      <Button variant="outline" className="flex-1 border-teal-400 text-teal-600 hover:bg-teal-50 text-xs py-1.5 px-2">
                        Share Try-On
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Analytics */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Studio Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-black">47</div>
                    <div className="text-xs text-gray-600">Models Created</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">1.2TB</div>
                    <div className="text-xs text-gray-600">Storage Used</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">156h</div>
                    <div className="text-xs text-gray-600">Render Time</div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>GPU Efficiency</span>
                    <span>94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>Render Quality</span>
                    <span>Ultra</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Team Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                        ET
                      </div>
                      <div>
                        <div className="text-sm font-medium">Emma Thompson</div>
                        <div className="text-xs text-gray-600">Design Lead</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600">Active now</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        MJ
                      </div>
                      <div>
                        <div className="text-sm font-medium">Marcus Johnson</div>
                        <div className="text-xs text-gray-600">3D Artist</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600">2h ago</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        SC
                      </div>
                      <div>
                        <div className="text-sm font-medium">Sarah Chen</div>
                        <div className="text-xs text-gray-600">Material Specialist</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600">5h ago</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}