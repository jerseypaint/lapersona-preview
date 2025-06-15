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
import { Slider } from "@/components/ui/slider";
import { 
  Box, Layers, Palette, Wand2, Download, Share2, 
  Camera, RotateCw, ZoomIn, ZoomOut, Eye, Move3D,
  Sparkles, Crown, Trophy, Users, TrendingUp, Heart,
  Play, Pause, Save, Upload, Settings, Target,
  Lightbulb, Rocket, Star, Award, Gift, Zap
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function ThreeDFashionStudio() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedTool, setSelectedTool] = useState("brush");
  const [designMode, setDesignMode] = useState("create");
  const [currentDesign, setCurrentDesign] = useState(null);
  const [isRendering, setIsRendering] = useState(false);

  // 3D Fashion Design Studio Data
  const studioData = {
    templates: [
      {
        id: "dress_001",
        name: "Evening Gown",
        category: "Formal",
        complexity: "Advanced",
        renderTime: "45s",
        materials: ["Silk", "Satin", "Chiffon"],
        preview: "/api/placeholder/300/400",
        popularity: 94.7,
        trending: true
      },
      {
        id: "jacket_002",
        name: "Blazer Collection",
        category: "Business",
        complexity: "Intermediate",
        renderTime: "30s",
        materials: ["Wool", "Cotton", "Linen"],
        preview: "/api/placeholder/300/400",
        popularity: 89.3,
        trending: false
      },
      {
        id: "casual_003",
        name: "Streetwear Set",
        category: "Casual",
        complexity: "Beginner",
        renderTime: "20s",
        materials: ["Cotton", "Denim", "Jersey"],
        preview: "/api/placeholder/300/400",
        popularity: 92.1,
        trending: true
      }
    ],
    tools: {
      design: [
        { name: "Pattern Brush", icon: "🎨", hotkey: "B" },
        { name: "Fabric Selector", icon: "🧵", hotkey: "F" },
        { name: "Seam Tool", icon: "✂️", hotkey: "S" },
        { name: "Draping Tool", icon: "📐", hotkey: "D" },
        { name: "Color Mixer", icon: "🌈", hotkey: "C" },
        { name: "Texture Painter", icon: "🖌️", hotkey: "T" }
      ],
      simulation: [
        { name: "Physics Engine", icon: "⚡", description: "Realistic fabric physics" },
        { name: "Wind Simulation", icon: "💨", description: "Dynamic movement effects" },
        { name: "Lighting Studio", icon: "💡", description: "Professional lighting setup" },
        { name: "Material Properties", icon: "🔬", description: "Advanced material behavior" }
      ]
    },
    materials: [
      {
        name: "Luxe Silk",
        type: "Natural",
        properties: { drape: 9.2, shine: 8.8, texture: 7.5 },
        colors: ["Ivory", "Champagne", "Midnight", "Ruby"],
        price: "$89/yard",
        sustainability: "High"
      },
      {
        name: "Eco Cotton",
        type: "Sustainable",
        properties: { drape: 6.4, shine: 2.1, texture: 8.9 },
        colors: ["Natural", "Stone", "Sage", "Terracotta"],
        price: "$24/yard",
        sustainability: "Very High"
      },
      {
        name: "Tech Mesh",
        type: "Synthetic",
        properties: { drape: 7.8, shine: 4.2, texture: 6.7 },
        colors: ["Silver", "Carbon", "Neon", "Holographic"],
        price: "$156/yard",
        sustainability: "Medium"
      },
      {
        name: "Smart Fabric",
        type: "Innovation",
        properties: { drape: 8.5, shine: 9.3, texture: 9.1 },
        colors: ["Adaptive", "Thermochromic", "LED-Embedded"],
        price: "$340/yard",
        sustainability: "High"
      }
    ],
    aiFeatures: {
      autoComplete: {
        enabled: true,
        suggestions: [
          "Add complementary sleeves based on body measurements",
          "Optimize seam placement for comfort and durability",
          "Suggest sustainable material alternatives",
          "Generate color palette based on skin tone analysis"
        ]
      },
      styleTransfer: {
        availableStyles: [
          { name: "Minimalist Chic", confidence: 96.8 },
          { name: "Bohemian Luxe", confidence: 93.4 },
          { name: "Futuristic Edge", confidence: 89.7 },
          { name: "Classic Elegance", confidence: 97.2 }
        ]
      },
      trendPrediction: {
        nextSeason: "Spring 2025",
        predictions: [
          { trend: "Flowing asymmetrical hemlines", probability: 89.4 },
          { trend: "Embedded technology accents", probability: 76.8 },
          { trend: "Sustainable luxury materials", probability: 94.7 },
          { trend: "Gender-neutral silhouettes", probability: 82.3 }
        ]
      }
    },
    collaboration: {
      activeProjects: 247,
      communityDesigns: 12847,
      topDesigners: [
        { name: "Alexandra Chen", designs: 89, likes: 45670, verified: true },
        { name: "Marcus Rodriguez", designs: 67, likes: 34890, verified: true },
        { name: "Zara Ahmed", designs: 156, likes: 78940, verified: false },
        { name: "Tokyo Fashion Lab", designs: 234, likes: 123450, verified: true }
      ],
      challenges: [
        {
          name: "Sustainable Future",
          deadline: "7 days",
          participants: 1247,
          prize: "$10,000",
          theme: "Design using only eco-friendly materials"
        },
        {
          name: "Tech Integration",
          deadline: "14 days", 
          participants: 892,
          prize: "$7,500",
          theme: "Incorporate smart technology into fashion"
        }
      ]
    },
    nftMarketplace: {
      featuredCollections: [
        {
          name: "Digital Couture 2024",
          creator: "Stella McCartney",
          items: 25,
          floorPrice: "2.4 ETH",
          volume: "847 ETH",
          verified: true
        },
        {
          name: "Metaverse Streetwear",
          creator: "Virtual Collective",
          items: 50,
          floorPrice: "0.8 ETH",
          volume: "234 ETH",
          verified: true
        },
        {
          name: "AI Generated Luxe",
          creator: "FashionSense AI",
          items: 100,
          floorPrice: "1.2 ETH",
          volume: "456 ETH",
          verified: true
        }
      ],
      userNFTs: 12,
      totalValue: "24.6 ETH",
      earnings: "8.9 ETH"
    }
  };

  // Mutations for 3D operations
  const generateDesignMutation = useMutation({
    mutationFn: async (designData: any) => {
      return apiRequest("POST", "/api/3d-studio/generate", designData);
    },
    onSuccess: (data) => {
      setCurrentDesign(data);
      toast({
        title: "Design Generated!",
        description: "Your 3D fashion design has been created",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to use the 3D studio",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Generation failed",
        description: "Unable to generate 3D design. Please try again.",
        variant: "destructive",
      });
    },
  });

  const renderDesignMutation = useMutation({
    mutationFn: async (renderData: any) => {
      setIsRendering(true);
      return apiRequest("POST", "/api/3d-studio/render", renderData);
    },
    onSuccess: () => {
      setIsRendering(false);
      toast({
        title: "Render Complete!",
        description: "Your high-quality 3D render is ready",
      });
    },
    onError: () => {
      setIsRendering(false);
      toast({
        title: "Render failed",
        description: "Unable to render design. Please try again.",
        variant: "destructive",
      });
    },
  });

  const mintNFTMutation = useMutation({
    mutationFn: async (nftData: any) => {
      return apiRequest("POST", "/api/nft/mint", nftData);
    },
    onSuccess: () => {
      toast({
        title: "NFT Minted!",
        description: "Your fashion design has been minted as an NFT",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mr-4">
                <Box className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">3D Fashion Studio</h1>
                <p className="text-xl text-gray-600">Design, visualize, and mint revolutionary fashion in 3D</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-indigo-100 text-indigo-800 px-4 py-2">
                <Rocket className="h-4 w-4 mr-2" />
                Next-Gen Design
              </Badge>
              <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
                <Crown className="h-4 w-4 mr-2" />
                NFT Marketplace
              </Badge>
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <Award className="h-4 w-4 mr-2" />
                AI-Powered
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="studio" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="studio">3D Studio</TabsTrigger>
              <TabsTrigger value="materials">Materials</TabsTrigger>
              <TabsTrigger value="collaboration">Community</TabsTrigger>
              <TabsTrigger value="nft">NFT Market</TabsTrigger>
              <TabsTrigger value="ai-features">AI Tools</TabsTrigger>
            </TabsList>

            <TabsContent value="studio" className="space-y-8">
              <div className="grid lg:grid-cols-4 gap-8">
                {/* Design Canvas */}
                <div className="lg:col-span-3">
                  <Card className="h-[600px]">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle>3D Design Canvas</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <ZoomIn className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <ZoomOut className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <RotateCw className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="relative w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                        <canvas
                          ref={canvasRef}
                          className="w-full h-full rounded-lg"
                          style={{ maxHeight: "500px" }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <Box className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 text-lg mb-4">3D Fashion Design Canvas</p>
                            <Button 
                              className="bg-gradient-to-r from-indigo-600 to-purple-600"
                              onClick={() => generateDesignMutation.mutate({ template: "dress_001" })}
                            >
                              <Sparkles className="h-4 w-4 mr-2" />
                              Start Creating
                            </Button>
                          </div>
                        </div>
                        
                        {isRendering && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                            <div className="text-center text-white">
                              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                              <p>Rendering high-quality 3D model...</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Tools Panel */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Design Tools</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2">
                        {studioData.tools.design.map((tool, index) => (
                          <Button
                            key={index}
                            variant={selectedTool === tool.name.toLowerCase().replace(" ", "") ? "default" : "outline"}
                            size="sm"
                            className="text-xs"
                            onClick={() => setSelectedTool(tool.name.toLowerCase().replace(" ", ""))}
                          >
                            <span className="mr-1">{tool.icon}</span>
                            {tool.name}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Templates</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {studioData.templates.map((template, index) => (
                          <div key={template.id} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm">{template.name}</span>
                              {template.trending && (
                                <Badge className="bg-orange-100 text-orange-800 text-xs">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Trending
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-gray-600 mb-2">{template.category} • {template.complexity}</div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">{template.renderTime}</span>
                              <span className="text-xs font-medium text-green-600">{template.popularity}% match</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button 
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600"
                        onClick={() => renderDesignMutation.mutate({ quality: "high" })}
                        disabled={isRendering}
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        Render Design
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Save className="h-4 w-4 mr-2" />
                        Save Project
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Design
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => mintNFTMutation.mutate({ design: currentDesign })}
                      >
                        <Crown className="h-4 w-4 mr-2" />
                        Mint as NFT
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="materials" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {studioData.materials.map((material, index) => (
                  <Card key={index} className="relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full -mr-10 -mt-10"></div>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{material.name}</CardTitle>
                        <Badge variant="outline">{material.type}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-2">Properties</div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-xs">Drape:</span>
                              <span className="text-xs font-bold">{material.properties.drape}/10</span>
                            </div>
                            <Progress value={material.properties.drape * 10} />
                            <div className="flex justify-between">
                              <span className="text-xs">Shine:</span>
                              <span className="text-xs font-bold">{material.properties.shine}/10</span>
                            </div>
                            <Progress value={material.properties.shine * 10} />
                            <div className="flex justify-between">
                              <span className="text-xs">Texture:</span>
                              <span className="text-xs font-bold">{material.properties.texture}/10</span>
                            </div>
                            <Progress value={material.properties.texture * 10} />
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-600 mb-2">Available Colors</div>
                          <div className="flex flex-wrap gap-1">
                            {material.colors.map((color, i) => (
                              <Badge key={i} variant="outline" className="text-xs">{color}</Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-lg">{material.price}</span>
                          <Badge className={`${
                            material.sustainability === "Very High" ? "bg-green-100 text-green-800" :
                            material.sustainability === "High" ? "bg-blue-100 text-blue-800" :
                            "bg-yellow-100 text-yellow-800"
                          }`}>
                            {material.sustainability}
                          </Badge>
                        </div>
                        
                        <Button className="w-full" variant="outline">
                          <Palette className="h-4 w-4 mr-2" />
                          Apply Material
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="collaboration" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5" />
                      <span>Active Challenges</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {studioData.collaboration.challenges.map((challenge, index) => (
                        <div key={index} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold">{challenge.name}</h3>
                            <Badge className="bg-green-100 text-green-800">{challenge.prize}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{challenge.theme}</p>
                          <div className="flex items-center justify-between text-sm">
                            <span>{challenge.participants} participants</span>
                            <span className="font-medium">{challenge.deadline} left</span>
                          </div>
                          <Button className="w-full mt-3 bg-gradient-to-r from-indigo-600 to-purple-600">
                            <Rocket className="h-4 w-4 mr-2" />
                            Join Challenge
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Star className="h-5 w-5" />
                      <span>Top Designers</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {studioData.collaboration.topDesigners.map((designer, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                              {designer.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium flex items-center">
                                {designer.name}
                                {designer.verified && (
                                  <Badge className="ml-2 bg-blue-100 text-blue-800 text-xs">
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <div className="text-sm text-gray-600">{designer.designs} designs</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-purple-600">{designer.likes.toLocaleString()}</div>
                            <div className="text-xs text-gray-500">likes</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Community Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-3xl font-bold text-indigo-600">{studioData.collaboration.activeProjects.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Active Projects</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-purple-600">{studioData.collaboration.communityDesigns.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Community Designs</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-600">$147K</div>
                      <div className="text-sm text-gray-600">Total Prizes Awarded</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="nft" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Your NFT Portfolio</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">{studioData.nftMarketplace.userNFTs}</div>
                    <div className="text-sm text-gray-600 mb-4">Fashion NFTs Owned</div>
                    <div className="text-xl font-bold">{studioData.nftMarketplace.totalValue}</div>
                    <div className="text-sm text-gray-600">Total Value</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Creator Earnings</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">{studioData.nftMarketplace.earnings}</div>
                    <div className="text-sm text-gray-600 mb-4">Total Earnings</div>
                    <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600">
                      <Download className="h-4 w-4 mr-2" />
                      Withdraw
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Marketplace Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-2xl font-bold text-indigo-600 mb-2">1,547 ETH</div>
                    <div className="text-sm text-gray-600 mb-2">24h Volume</div>
                    <div className="text-lg font-bold text-green-600">+34.7%</div>
                    <div className="text-xs text-gray-500">vs yesterday</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Crown className="h-5 w-5" />
                    <span>Featured Collections</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    {studioData.nftMarketplace.featuredCollections.map((collection, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold">{collection.name}</h3>
                          {collection.verified && (
                            <Badge className="bg-blue-100 text-blue-800">
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mb-3">by {collection.creator}</div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Items:</span>
                            <span className="font-medium">{collection.items}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Floor:</span>
                            <span className="font-medium">{collection.floorPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Volume:</span>
                            <span className="font-medium">{collection.volume}</span>
                          </div>
                        </div>
                        <Button className="w-full mt-4" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          View Collection
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ai-features" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Wand2 className="h-5 w-5" />
                      <span>AI Auto-Complete</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <span>Enable AI Suggestions</span>
                      <Switch checked={studioData.aiFeatures.autoComplete.enabled} />
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-medium">Current Suggestions:</h4>
                      {studioData.aiFeatures.autoComplete.suggestions.map((suggestion, index) => (
                        <div key={index} className="p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{suggestion}</span>
                            <Button size="sm" variant="outline">
                              <Zap className="h-3 w-3 mr-1" />
                              Apply
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Palette className="h-5 w-5" />
                      <span>Style Transfer</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {studioData.aiFeatures.styleTransfer.availableStyles.map((style, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{style.name}</div>
                            <div className="text-sm text-gray-600">{style.confidence}% confidence</div>
                          </div>
                          <Button size="sm">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Apply
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Trend Prediction</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h3 className="font-medium mb-2">Predictions for {studioData.aiFeatures.trendPrediction.nextSeason}</h3>
                  </div>
                  <div className="space-y-3">
                    {studioData.aiFeatures.trendPrediction.predictions.map((prediction, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="font-medium">{prediction.trend}</span>
                        <div className="text-right">
                          <div className="font-bold text-green-600">{prediction.probability}%</div>
                          <div className="text-xs text-gray-500">probability</div>
                        </div>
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