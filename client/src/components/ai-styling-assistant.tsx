import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Sparkles, Camera, Wand2, Bot, MessageCircle, Image, 
  Star, Heart, ShoppingCart, RefreshCw, Upload, Zap,
  Palette, Ruler, Calendar, Sun, Cloud, Snowflake
} from "lucide-react";

interface StyleRecommendation {
  id: string;
  occasion: string;
  style: string;
  description: string;
  items: Array<{
    id: number;
    name: string;
    brand: string;
    price: number;
    imageUrl: string;
    category: string;
    color: string;
    reasoning: string;
  }>;
  totalCost: number;
  confidence: number;
  tags: string[];
}

interface OutfitAnalysis {
  id: string;
  imageUrl: string;
  items: Array<{
    category: string;
    description: string;
    suggestedReplacement?: {
      name: string;
      price: number;
      imageUrl: string;
      reason: string;
    };
  }>;
  overallStyle: string;
  improvements: string[];
  rating: number;
}

export function AIStylingAssistant() {
  const [activeTab, setActiveTab] = useState<'chat' | 'outfit' | 'recommendations'>('chat');
  const [chatInput, setChatInput] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [style, setStyle] = useState("");
  const [weather, setWeather] = useState("");
  const [showUpload, setShowUpload] = useState(false);

  const { data: chatHistory, isLoading: chatLoading } = useQuery({
    queryKey: ['/api/ai/chat-history'],
    select: (data) => data as Array<{
      id: string;
      message: string;
      response: string;
      timestamp: Date;
      type: 'text' | 'image' | 'recommendation';
    }>
  });

  const { data: recommendations, isLoading: recLoading } = useQuery({
    queryKey: ['/api/ai/recommendations'],
    select: (data) => data as StyleRecommendation[]
  });

  const chatMutation = useMutation({
    mutationFn: (message: { text: string; image?: string }) =>
      fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
      }).then(res => res.json()),
    onSuccess: () => {
      setChatInput("");
      setUploadedImage(null);
    },
  });

  const outfitAnalysisMutation = useMutation({
    mutationFn: (imageData: { image: string }) =>
      fetch('/api/ai/analyze-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(imageData),
      }).then(res => res.json()),
    onSuccess: () => {
      setUploadedImage(null);
      setShowUpload(false);
    },
  });

  const generateRecommendationsMutation = useMutation({
    mutationFn: (criteria: { 
      occasion: string; 
      budget: number; 
      style: string; 
      weather: string 
    }) =>
      fetch('/api/ai/generate-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(criteria),
      }).then(res => res.json()),
    onSuccess: () => {
      setOccasion("");
      setBudget("");
      setStyle("");
      setWeather("");
    },
  });

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatInput.trim() || uploadedImage) {
      chatMutation.mutate({
        text: chatInput,
        image: uploadedImage || undefined
      });
    }
  };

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

  const handleOutfitAnalysis = () => {
    if (uploadedImage) {
      outfitAnalysisMutation.mutate({ image: uploadedImage });
    }
  };

  const handleGenerateRecommendations = () => {
    if (occasion && budget && style) {
      generateRecommendationsMutation.mutate({
        occasion,
        budget: parseFloat(budget),
        style,
        weather
      });
    }
  };

  const getWeatherIcon = (weather: string) => {
    switch (weather) {
      case 'sunny': return <Sun className="h-4 w-4" />;
      case 'rainy': return <Cloud className="h-4 w-4" />;
      case 'cold': return <Snowflake className="h-4 w-4" />;
      default: return <Sun className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-light tracking-wide flex items-center justify-center">
          <Sparkles className="h-8 w-8 mr-3" />
          AI Styling Assistant
        </h1>
        <p className="text-gray-600">Get personalized style recommendations powered by AI</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-6 py-2 rounded-md transition-colors ${
              activeTab === 'chat' 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            <MessageCircle className="h-4 w-4 mr-2 inline" />
            Style Chat
          </button>
          <button
            onClick={() => setActiveTab('outfit')}
            className={`px-6 py-2 rounded-md transition-colors ${
              activeTab === 'outfit' 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            <Camera className="h-4 w-4 mr-2 inline" />
            Outfit Analysis
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-6 py-2 rounded-md transition-colors ${
              activeTab === 'recommendations' 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            <Wand2 className="h-4 w-4 mr-2 inline" />
            Recommendations
          </button>
        </div>
      </div>

      {/* Style Chat Tab */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <Bot className="h-5 w-5 mr-2" />
                Chat with Style AI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {chatHistory?.map((chat) => (
                  <div key={chat.id} className="space-y-3">
                    <div className="flex justify-end">
                      <div className="bg-black text-white rounded-lg px-4 py-2 max-w-xs">
                        {chat.message}
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                        {chat.response}
                      </div>
                    </div>
                  </div>
                ))}
                
                {chatHistory?.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Start a conversation about style!</p>
                    <p className="text-sm">Ask about trends, outfit ideas, or styling tips</p>
                  </div>
                )}
              </div>

              <form onSubmit={handleChatSubmit} className="space-y-3">
                {uploadedImage && (
                  <div className="relative inline-block">
                    <img src={uploadedImage} alt="Upload" className="w-20 h-20 object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => setUploadedImage(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about styling, trends, or outfit ideas..."
                    className="flex-1"
                  />
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="p-2 border border-black/10 rounded-md hover:bg-gray-50">
                      <Image className="h-5 w-5" />
                    </div>
                  </label>
                  <Button 
                    type="submit" 
                    disabled={!chatInput.trim() && !uploadedImage}
                    className="bg-black text-white hover:bg-gray-800"
                  >
                    Send
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setChatInput("What's trending in fashion right now?")}
              >
                <Zap className="h-4 w-4 mr-2" />
                Current Trends
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setChatInput("Suggest an outfit for a date night")}
              >
                <Heart className="h-4 w-4 mr-2" />
                Date Night Look
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setChatInput("Help me build a capsule wardrobe")}
              >
                <Palette className="h-4 w-4 mr-2" />
                Capsule Wardrobe
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setChatInput("What colors work well together?")}
              >
                <Palette className="h-4 w-4 mr-2" />
                Color Matching
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Outfit Analysis Tab */}
      {activeTab === 'outfit' && (
        <Card className="bg-white border border-black/10">
          <CardHeader>
            <CardTitle className="flex items-center text-lg font-medium">
              <Camera className="h-5 w-5 mr-2" />
              AI Outfit Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  {uploadedImage ? (
                    <div className="space-y-4">
                      <img src={uploadedImage} alt="Outfit" className="max-w-full h-64 object-contain mx-auto rounded-lg" />
                      <div className="flex space-x-3 justify-center">
                        <Button onClick={handleOutfitAnalysis} className="bg-black text-white hover:bg-gray-800">
                          <Sparkles className="h-4 w-4 mr-2" />
                          Analyze Outfit
                        </Button>
                        <Button variant="outline" onClick={() => setUploadedImage(null)}>
                          Remove
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 mx-auto text-gray-400" />
                      <div>
                        <p className="text-lg font-medium">Upload Your Outfit</p>
                        <p className="text-gray-600">Take a photo or upload an image for AI analysis</p>
                      </div>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Button className="bg-black text-white hover:bg-gray-800">
                          <Camera className="h-4 w-4 mr-2" />
                          Upload Photo
                        </Button>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Analysis Results</h3>
                {outfitAnalysisMutation.isPending ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center space-y-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto"></div>
                      <p className="text-gray-600">Analyzing your outfit...</p>
                    </div>
                  </div>
                ) : outfitAnalysisMutation.data ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium">Overall Rating: {outfitAnalysisMutation.data.rating}/5</span>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Style Analysis</h4>
                      <p className="text-gray-600">{outfitAnalysisMutation.data.overallStyle}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Improvements</h4>
                      <ul className="space-y-1">
                        {outfitAnalysisMutation.data.improvements?.map((improvement: string, index: number) => (
                          <li key={index} className="text-sm text-gray-600 flex items-start">
                            <span className="mr-2">•</span>
                            {improvement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Suggested Alternatives</h4>
                      <div className="space-y-3">
                        {outfitAnalysisMutation.data.items?.map((item: any, index: number) => (
                          item.suggestedReplacement && (
                            <div key={index} className="border rounded-lg p-3">
                              <div className="flex items-center space-x-3">
                                <img 
                                  src={item.suggestedReplacement.imageUrl} 
                                  alt={item.suggestedReplacement.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{item.suggestedReplacement.name}</p>
                                  <p className="text-xs text-gray-600">{item.suggestedReplacement.reason}</p>
                                  <p className="text-sm font-semibold">${item.suggestedReplacement.price}</p>
                                </div>
                                <Button size="sm" className="bg-black text-white hover:bg-gray-800">
                                  <ShoppingCart className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Upload an outfit photo to get AI analysis</p>
                    <p className="text-sm">Get styling tips and improvement suggestions</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations Tab */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          <Card className="bg-white border border-black/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg font-medium">
                <Wand2 className="h-5 w-5 mr-2" />
                Generate Style Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="occasion">Occasion</Label>
                  <Select value={occasion} onValueChange={setOccasion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select occasion" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="work">Work/Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="date">Date Night</SelectItem>
                      <SelectItem value="party">Party/Event</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="workout">Workout</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget ($)</Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="500"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="style">Style</Label>
                  <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                      <SelectItem value="bohemian">Bohemian</SelectItem>
                      <SelectItem value="classic">Classic</SelectItem>
                      <SelectItem value="trendy">Trendy</SelectItem>
                      <SelectItem value="edgy">Edgy</SelectItem>
                      <SelectItem value="romantic">Romantic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weather">Weather</Label>
                  <Select value={weather} onValueChange={setWeather}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select weather" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sunny">Sunny</SelectItem>
                      <SelectItem value="rainy">Rainy</SelectItem>
                      <SelectItem value="cold">Cold</SelectItem>
                      <SelectItem value="mild">Mild</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleGenerateRecommendations}
                disabled={!occasion || !budget || !style}
                className="bg-black text-white hover:bg-gray-800"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Recommendations
              </Button>
            </CardContent>
          </Card>

          {/* Generated Recommendations */}
          {recommendations && recommendations.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendations.map((rec) => (
                <Card key={rec.id} className="bg-white border border-black/10">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-medium">{rec.occasion} Outfit</CardTitle>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {rec.confidence}% match
                      </Badge>
                    </div>
                    <p className="text-gray-600">{rec.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {rec.items.slice(0, 4).map((item) => (
                        <div key={item.id} className="border rounded-lg p-3">
                          <img 
                            src={item.imageUrl} 
                            alt={item.name}
                            className="w-full h-24 object-cover rounded mb-2"
                          />
                          <p className="font-medium text-xs line-clamp-2">{item.name}</p>
                          <p className="text-xs text-gray-600">{item.brand}</p>
                          <p className="text-sm font-semibold">${item.price}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Total: ${rec.totalCost}</span>
                      <div className="flex space-x-2">
                        {rec.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1 bg-black text-white hover:bg-gray-800">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Shop Outfit
                      </Button>
                      <Button variant="outline">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}