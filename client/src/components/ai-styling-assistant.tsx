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
  Palette, Ruler, Calendar, Sun, Cloud, Snowflake,
  Crown, Package, TrendingUp, Eye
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
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Luxury Header */}
      <div className="text-center space-y-6 py-12 bg-gradient-to-b from-white to-gray-50 border border-black/5">
        <div className="space-y-4">
          <h1 className="text-4xl font-extralight tracking-[0.2em] text-black flex items-center justify-center">
            <Sparkles className="h-10 w-10 mr-4 text-black" />
            SOPHIA
          </h1>
          <div className="w-24 h-px bg-black mx-auto" />
          <p className="text-lg font-light text-black/70 max-w-2xl mx-auto leading-relaxed">
            Your Personal AI Fashion Expert
          </p>
          <p className="text-sm text-black/50 max-w-3xl mx-auto">
            Trained on the expertise of world-renowned celebrity stylists and powered by advanced AI to deliver 
            personalized luxury fashion recommendations with unprecedented precision
          </p>
        </div>
        
        {/* Sophia's Credentials */}
        <div className="flex items-center justify-center gap-8 text-xs text-black/40 uppercase tracking-widest mt-8">
          <div className="flex items-center gap-2">
            <Crown className="w-3 h-3" />
            <span>Celebrity Stylist Trained</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Star className="w-3 h-3" />
            <span>97% Accuracy Rate</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3" />
            <span>Real-time Trends</span>
          </div>
        </div>
      </div>

      {/* Luxury Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-white border border-black/10 p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'chat' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <MessageCircle className="h-4 w-4 mr-2 inline" />
            CONSULT SOPHIA
          </button>
          <button
            onClick={() => setActiveTab('outfit')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'outfit' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <Camera className="h-4 w-4 mr-2 inline" />
            OUTFIT ANALYSIS
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`px-8 py-3 transition-all duration-300 text-sm font-light tracking-wide ${
              activeTab === 'recommendations' 
                ? 'bg-black text-white' 
                : 'text-black/60 hover:text-black hover:bg-black/5'
            }`}
          >
            <Wand2 className="h-4 w-4 mr-2 inline" />
            PERSONAL CURATION
          </button>
        </div>
      </div>

      {/* Sophia Consultation Tab */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-light tracking-wide text-black">
                      PERSONAL CONSULTATION
                    </CardTitle>
                    <p className="text-sm text-black/60 mt-1">Live chat with Sophia, your AI fashion expert</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-black/40">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>ONLINE</span>
                </div>
              </div>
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
                  <div className="text-center py-16 space-y-6">
                    <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="h-10 w-10 text-white" />
                    </div>
                    <div className="space-y-3">
                      <p className="text-lg font-light text-black">Welcome to your personal styling consultation</p>
                      <p className="text-sm text-black/60 max-w-md mx-auto leading-relaxed">
                        Sophia is here to provide expert fashion advice, trend insights, and personalized styling recommendations. 
                        Ask anything about fashion, luxury brands, or your personal style journey.
                      </p>
                    </div>
                    
                    {/* Sophia's Expertise Areas */}
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mt-8">
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Crown className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Luxury Styling</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <TrendingUp className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Trend Forecasting</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Palette className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Color Analysis</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 border border-black/5">
                        <Star className="w-4 h-4 mx-auto mb-1 text-black/60" />
                        <p className="text-xs font-medium text-black">Personal Branding</p>
                      </div>
                    </div>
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

          <Card className="bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-4">
              <CardTitle className="text-lg font-light tracking-wide text-black">EXPERT CONSULTATIONS</CardTitle>
              <p className="text-xs text-black/60 mt-1">Quick access to Sophia's specialized services</p>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-3">
                <div className="text-xs font-medium text-black/40 uppercase tracking-widest mb-3">LUXURY STYLING</div>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Show me the latest luxury fashion trends from Paris Fashion Week")}
                >
                  <Crown className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Runway Trends</div>
                    <div className="text-xs text-black/50">Latest from PFW</div>
                  </div>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Create an elevated evening look for a high-end event")}
                >
                  <Star className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Evening Elegance</div>
                    <div className="text-xs text-black/50">High-end events</div>
                  </div>
                </Button>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-medium text-black/40 uppercase tracking-widest mb-3 pt-4 border-t border-black/5">WARDROBE STRATEGY</div>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Help me build a luxury capsule wardrobe with investment pieces")}
                >
                  <Package className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Investment Pieces</div>
                    <div className="text-xs text-black/50">Capsule wardrobe</div>
                  </div>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm border-black/10 hover:border-black hover:bg-black/5 transition-all"
                  onClick={() => setChatInput("Analyze my skin tone and suggest perfect colors for me")}
                >
                  <Palette className="h-4 w-4 mr-3 text-black/60" />
                  <div className="text-left">
                    <div className="font-medium">Color Analysis</div>
                    <div className="text-xs text-black/50">Personal palette</div>
                  </div>
                </Button>
              </div>

              <div className="pt-4 border-t border-black/5">
                <Button
                  className="w-full bg-black text-white hover:bg-black/80 transition-all text-sm"
                  onClick={() => setChatInput("I need a complete style transformation consultation")}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  STYLE TRANSFORMATION
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Luxury Outfit Analysis Tab */}
      {activeTab === 'outfit' && (
        <Card className="bg-white border border-black/10 shadow-lg">
          <CardHeader className="border-b border-black/5 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                  <Camera className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-light tracking-wide text-black">
                    OUTFIT ANALYSIS STUDIO
                  </CardTitle>
                  <p className="text-sm text-black/60 mt-1">Professional styling analysis powered by AI</p>
                </div>
              </div>
              <div className="text-right text-xs text-black/40">
                <div>ACCURACY RATE</div>
                <div className="text-lg font-light text-black">94.7%</div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-black/20 rounded-lg p-12 text-center bg-gray-50/50">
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
                      <div className="w-16 h-16 bg-black/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Upload className="h-8 w-8 text-black/60" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-light text-black">Professional Outfit Analysis</p>
                        <p className="text-sm text-black/60 max-w-md mx-auto leading-relaxed">
                          Upload your outfit photo for comprehensive styling analysis by Sophia's AI expertise
                        </p>
                        <p className="text-xs text-black/40 uppercase tracking-widest mt-4">
                          Supported: JPG, PNG • Max 10MB
                        </p>
                      </div>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <Button className="bg-black text-white hover:bg-black/80 h-12 px-8 font-light tracking-wide">
                          <Camera className="h-5 w-5 mr-3" />
                          UPLOAD FOR ANALYSIS
                        </Button>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="border-b border-black/10 pb-4">
                  <h3 className="text-xl font-light tracking-wide text-black">STYLING ANALYSIS</h3>
                  <p className="text-sm text-black/60 mt-1">Professional evaluation by Sophia's AI expertise</p>
                </div>
                
                {outfitAnalysisMutation.isPending ? (
                  <div className="flex items-center justify-center py-16">
                    <div className="text-center space-y-6">
                      <div className="relative">
                        <div className="w-16 h-16 border-2 border-black/20 rounded-full mx-auto"></div>
                        <div className="absolute inset-0 w-16 h-16 border-2 border-black border-t-transparent rounded-full animate-spin mx-auto"></div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-light text-black">Analyzing Your Style</p>
                        <p className="text-sm text-black/60">Sophia is evaluating fit, color harmony, and overall aesthetic</p>
                      </div>
                      <div className="flex items-center justify-center gap-4 text-xs text-black/40">
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse"></div>
                          <span>Color Analysis</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse delay-200"></div>
                          <span>Fit Assessment</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-black/40 rounded-full animate-pulse delay-500"></div>
                          <span>Style Coherence</span>
                        </div>
                      </div>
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

      {/* Luxury Personal Curation Tab */}
      {activeTab === 'recommendations' && (
        <div className="space-y-8">
          <Card className="bg-white border border-black/10 shadow-lg">
            <CardHeader className="border-b border-black/5 pb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
                    <Wand2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-light tracking-wide text-black">
                      PERSONAL CURATION STUDIO
                    </CardTitle>
                    <p className="text-sm text-black/60 mt-1">Bespoke fashion recommendations tailored to your lifestyle</p>
                  </div>
                </div>
                <div className="text-right text-xs text-black/40">
                  <div>CURATION ENGINE</div>
                  <div className="text-lg font-light text-black">AI-POWERED</div>
                </div>
              </div>
              
              {/* Curation Process Indicators */}
              <div className="flex items-center justify-center gap-8 mt-6 text-xs text-black/40 uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <Eye className="w-3 h-3" />
                  <span>Style Analysis</span>
                </div>
                <span>→</span>
                <div className="flex items-center gap-2">
                  <Palette className="w-3 h-3" />
                  <span>Color Matching</span>
                </div>
                <span>→</span>
                <div className="flex items-center gap-2">
                  <Crown className="w-3 h-3" />
                  <span>Luxury Curation</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="space-y-6">
                {/* Primary Curation Parameters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="occasion" className="text-sm font-medium text-black/70 uppercase tracking-wider">Occasion</Label>
                    <Select value={occasion} onValueChange={setOccasion}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select your occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="luxury-event">Luxury Event / Gala</SelectItem>
                        <SelectItem value="business-executive">Executive Business</SelectItem>
                        <SelectItem value="high-end-dinner">High-End Dinner</SelectItem>
                        <SelectItem value="art-gallery">Art Gallery Opening</SelectItem>
                        <SelectItem value="weekend-luxury">Weekend Luxury</SelectItem>
                        <SelectItem value="travel-first-class">First-Class Travel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="budget" className="text-sm font-medium text-black/70 uppercase tracking-wider">Investment Budget</Label>
                    <Input
                      id="budget"
                      type="number"
                      placeholder="5,000"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="border-black/20 focus:border-black h-12"
                    />
                    <p className="text-xs text-black/50">Recommended minimum: $2,000 for luxury curation</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="style" className="text-sm font-medium text-black/70 uppercase tracking-wider">Aesthetic Direction</Label>
                    <Select value={style} onValueChange={setStyle}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select your aesthetic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="luxury-minimalist">Luxury Minimalist</SelectItem>
                        <SelectItem value="haute-couture">Haute Couture</SelectItem>
                        <SelectItem value="modern-classic">Modern Classic</SelectItem>
                        <SelectItem value="avant-garde">Avant-Garde</SelectItem>
                        <SelectItem value="timeless-elegance">Timeless Elegance</SelectItem>
                        <SelectItem value="contemporary-luxury">Contemporary Luxury</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="weather" className="text-sm font-medium text-black/70 uppercase tracking-wider">Climate Considerations</Label>
                    <Select value={weather} onValueChange={setWeather}>
                      <SelectTrigger className="border-black/20 focus:border-black h-12">
                        <SelectValue placeholder="Select climate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperate">Temperate / Mild</SelectItem>
                        <SelectItem value="warm-climate">Warm Climate</SelectItem>
                        <SelectItem value="cool-weather">Cool Weather</SelectItem>
                        <SelectItem value="variable">Variable / Layering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Curation Action */}
                <div className="pt-6 border-t border-black/10">
                  <Button 
                    onClick={handleGenerateRecommendations}
                    disabled={!occasion || !budget || !style}
                    className="w-full bg-black text-white hover:bg-black/80 h-12 text-sm font-light tracking-wide transition-all"
                  >
                    <Sparkles className="h-5 w-5 mr-3" />
                    BEGIN LUXURY CURATION
                  </Button>
                  <p className="text-xs text-center text-black/50 mt-3">
                    Sophia will curate a personalized selection based on your preferences
                  </p>
                </div>
              </div>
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