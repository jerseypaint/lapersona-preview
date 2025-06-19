import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Brain, 
  Palette, 
  Wand2, 
  Scan, 
  Sparkles, 
  Target,
  Upload,
  Download,
  Zap,
  Eye,
  Camera,
  Shuffle,
  Settings,

  Cpu,
  Image as ImageIcon
} from "lucide-react";

export default function FashionAILab() {
  const [selectedTool, setSelectedTool] = useState("style-generator");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const aiTools = [
    {
      id: "style-generator",
      title: "AI Style Generator",
      description: "Generate complete outfits from text descriptions",
      icon: Wand2,
      category: "Generation",
      difficulty: "Beginner",
      processingTime: "15 seconds"
    },
    {
      id: "outfit-analyzer",
      title: "Outfit Intelligence",
      description: "Analyze outfit compatibility and suggest improvements",
      icon: Brain,
      category: "Analysis",
      difficulty: "Intermediate",
      processingTime: "8 seconds"
    },
    {
      id: "color-palette",
      title: "Color Harmony AI",
      description: "Generate color palettes that complement your style",
      icon: Palette,
      category: "Color Theory",
      difficulty: "Beginner",
      processingTime: "5 seconds"
    },
    {
      id: "trend-predictor",
      title: "Trend Prediction Engine",
      description: "Predict future fashion trends using AI analysis",
      icon: Target,
      category: "Forecasting",
      difficulty: "Advanced",
      processingTime: "30 seconds"
    },
    {
      id: "style-scanner",
      title: "Visual Style Scanner",
      description: "Scan any image to identify fashion elements and style",
      icon: Scan,
      category: "Recognition",
      difficulty: "Beginner",
      processingTime: "12 seconds"
    },
    {
      id: "virtual-stylist",
      title: "AI Personal Stylist",
      description: "Get personalized styling advice based on your preferences",
      icon: Sparkles,
      category: "Personalization",
      difficulty: "Intermediate",
      processingTime: "20 seconds"
    }
  ];

  const currentTool = aiTools.find(tool => tool.id === selectedTool);

  const generateStylePrompts = [
    "Minimalist chic outfit for a business meeting",
    "Y2K inspired streetwear with metallic accents",
    "Dark academia aesthetic for autumn",
    "Cottagecore dress with vintage accessories",
    "Cyberpunk fashion with neon highlights",
    "90s grunge revival with modern twist"
  ];

  const recentGenerations = [
    {
      id: 1,
      prompt: "Elegant evening wear with Art Deco influence",
      timestamp: "2 minutes ago",
      style: "Formal",
      colors: ["Black", "Gold", "Pearl"],
      thumbnail: "/api/placeholder/150/200"
    },
    {
      id: 2,
      prompt: "Sustainable streetwear with earth tones",
      timestamp: "15 minutes ago",
      style: "Casual",
      colors: ["Olive", "Tan", "Cream"],
      thumbnail: "/api/placeholder/150/200"
    },
    {
      id: 3,
      prompt: "Futuristic sportswear with holographic details",
      timestamp: "1 hour ago",
      style: "Athletic",
      colors: ["Silver", "Blue", "White"],
      thumbnail: "/api/placeholder/150/200"
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const processWithAI = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, parseInt(currentTool?.processingTime.split(' ')[0] || "10") * 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Fashion AI Laboratory</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Harness the power of artificial intelligence to create, analyze, and predict fashion trends with cutting-edge AI tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* AI Tools Sidebar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Cpu className="h-5 w-5 mr-2" />
                AI Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiTools.map((tool) => (
                <div
                  key={tool.id}
                  className={`cursor-pointer p-3 rounded-lg border transition-all ${
                    selectedTool === tool.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedTool(tool.id)}
                >
                  <div className="flex items-center mb-2">
                    <tool.icon className="h-4 w-4 mr-2" />
                    <Badge variant="outline" className="text-xs">
                      {tool.category}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{tool.title}</h4>
                  <p className="text-xs text-gray-600 mb-2">{tool.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{tool.difficulty}</span>
                    <span className="font-medium">{tool.processingTime}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main AI Interface */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                {currentTool && <currentTool.icon className="h-5 w-5 mr-2" />}
                {currentTool?.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTool === "style-generator" && (
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Style Description</label>
                    <Input 
                      placeholder="Describe the style you want to generate..."
                      className="mb-3"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {generateStylePrompts.slice(0, 6).map((prompt, index) => (
                        <Button 
                          key={index}
                          variant="outline" 
                          size="sm" 
                          className="text-xs text-left justify-start h-auto py-2"
                        >
                          {prompt}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Style Category</label>
                      <select className="w-full p-2 border rounded-md text-sm">
                        <option>Casual</option>
                        <option>Formal</option>
                        <option>Streetwear</option>
                        <option>Vintage</option>
                        <option>Avant-garde</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Color Preference</label>
                      <select className="w-full p-2 border rounded-md text-sm">
                        <option>Any</option>
                        <option>Monochrome</option>
                        <option>Earth Tones</option>
                        <option>Bright & Bold</option>
                        <option>Pastels</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-black text-white"
                    onClick={processWithAI}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Cpu className="h-4 w-4 mr-2 animate-spin" />
                        Generating Style...
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-4 w-4 mr-2" />
                        Generate AI Style
                      </>
                    )}
                  </Button>
                </div>
              )}

              {selectedTool === "style-scanner" && (
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    {uploadedImage ? (
                      <div className="space-y-4">
                        <img 
                          src={uploadedImage} 
                          alt="Uploaded" 
                          className="max-h-64 mx-auto rounded-lg"
                        />
                        <Button variant="outline" size="sm">
                          <Shuffle className="h-4 w-4 mr-2" />
                          Upload Different Image
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                        <div>
                          <p className="text-lg font-medium">Upload Fashion Image</p>
                          <p className="text-sm text-gray-600">Drag and drop or click to select</p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                        />
                        <label htmlFor="image-upload">
                          <Button asChild variant="outline">
                            <span>
                              <Upload className="h-4 w-4 mr-2" />
                              Choose Image
                            </span>
                          </Button>
                        </label>
                      </div>
                    )}
                  </div>

                  {uploadedImage && (
                    <Button 
                      className="w-full bg-black text-white"
                      onClick={processWithAI}
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <>
                          <Eye className="h-4 w-4 mr-2 animate-pulse" />
                          Analyzing Style...
                        </>
                      ) : (
                        <>
                          <Scan className="h-4 w-4 mr-2" />
                          Analyze Fashion Elements
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )}

              {selectedTool === "color-palette" && (
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Base Color or Inspiration</label>
                    <div className="flex items-center space-x-3 mb-4">
                      <Input placeholder="Enter a color or mood..." className="flex-1" />
                      <Button variant="outline" size="sm">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-2 mb-4">
                      {['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'].map((color, index) => (
                        <div 
                          key={index}
                          className="aspect-square rounded-lg cursor-pointer border-2 border-transparent hover:border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Palette Type</label>
                      <select className="w-full p-2 border rounded-md text-sm">
                        <option>Complementary</option>
                        <option>Analogous</option>
                        <option>Triadic</option>
                        <option>Monochromatic</option>
                        <option>Split-Complementary</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Mood</label>
                      <select className="w-full p-2 border rounded-md text-sm">
                        <option>Energetic</option>
                        <option>Calming</option>
                        <option>Sophisticated</option>
                        <option>Playful</option>
                        <option>Dramatic</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-black text-white"
                    onClick={processWithAI}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Palette className="h-4 w-4 mr-2 animate-bounce" />
                        Creating Palette...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Generate Color Harmony
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Processing Indicator */}
              {isProcessing && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <Cpu className="h-5 w-5 text-blue-600 animate-spin" />
                    <div>
                      <p className="font-medium text-blue-900">AI Processing</p>
                      <p className="text-sm text-blue-700">
                        Our advanced AI is analyzing your request. This may take {currentTool?.processingTime}.
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 bg-blue-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results & History */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sparkles className="h-5 w-5 mr-2" />
                Recent Generations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentGenerations.map((generation) => (
                <div key={generation.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <img 
                    src={generation.thumbnail} 
                    alt="Generated style"
                    className="w-full h-24 object-cover rounded-md mb-2"
                  />
                  <p className="text-xs font-medium mb-1 line-clamp-2">{generation.prompt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span>{generation.timestamp}</span>
                    <Badge variant="outline" className="text-xs">
                      {generation.style}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-1 mb-2">
                    {generation.colors.map((color, index) => (
                      <div 
                        key={index}
                        className="w-3 h-3 rounded-full border"
                        style={{ backgroundColor: color.toLowerCase() }}
                        title={color}
                      />
                    ))}
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="outline" size="sm" className="text-xs flex-1">
                      <Download className="h-3 w-3 mr-1" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs flex-1">
                      <Shuffle className="h-3 w-3 mr-1" />
                      Remix
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}