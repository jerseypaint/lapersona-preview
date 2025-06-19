import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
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
  Pause
} from "lucide-react";

export default function ThreeDFashionStudio() {
  const [activeModel, setActiveModel] = useState("dress");
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewMode, setViewMode] = useState("3d");
  const [selectedMaterial, setSelectedMaterial] = useState("silk");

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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">3D Fashion Studio</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create, customize, and visualize fashion items in stunning 3D. Design your next collection with professional-grade tools.
          </p>
        </div>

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

          {/* 3D Viewport */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Rotate3D className="h-5 w-5 mr-2" />
                  3D Viewport
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAnimating(!isAnimating)}
                  >
                    {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* 3D Viewport Container */}
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden">
                {/* Simulated 3D Model Display */}
                <div className="relative">
                  <div className="w-48 h-64 bg-gradient-to-b from-purple-400 to-purple-600 rounded-lg shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500">
                    <div className="absolute inset-4 bg-white/20 rounded backdrop-blur-sm"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white text-sm font-medium">
                        {fashionModels.find(m => m.id === activeModel)?.name}
                      </div>
                      <div className="text-white/80 text-xs">
                        Material: {selectedMaterial}
                      </div>
                    </div>
                  </div>
                  
                  {isAnimating && (
                    <div className="absolute inset-0 rounded-lg border-2 border-blue-400 animate-pulse"></div>
                  )}
                </div>

                {/* Viewport Controls */}
                <div className="absolute bottom-4 left-4 flex space-x-2">
                  <Button variant="secondary" size="sm">
                    <Move className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" size="sm">
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>

                {/* Rendering Mode */}
                <div className="absolute top-4 right-4">
                  <div className="flex space-x-1">
                    {renderingModes.map((mode) => (
                      <Button
                        key={mode.id}
                        variant={viewMode === mode.id ? "default" : "secondary"}
                        size="sm"
                        onClick={() => setViewMode(mode.id)}
                      >
                        <mode.icon className="h-4 w-4" />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Export Options */}
              <div className="flex justify-between mt-4">
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export Model
                </Button>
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

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Palette className="h-6 w-6 mb-1" />
                  <span className="text-sm">Color Picker</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Layers className="h-6 w-6 mb-1" />
                  <span className="text-sm">Add Layer</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Camera className="h-6 w-6 mb-1" />
                  <span className="text-sm">Screenshot</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-1" />
                  <span className="text-sm">Export HD</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}