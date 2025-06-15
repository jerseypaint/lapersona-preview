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
import { 
  Sparkles, Bot, Camera, Wand2, Eye, Heart, Star, 
  Upload, Calendar, MapPin, Thermometer, Crown,
  Palette, Shirt, ShoppingBag, Users, TrendingUp,
  Brain, Target, Zap, Gift, Award, MessageSquare,
  Clock, CheckCircle, XCircle, RotateCw, Play
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function AIFashionStylist() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [stylingRequest, setStylingRequest] = useState({
    occasion: "",
    season: "",
    budget: "",
    style: "",
    colors: "",
    bodyType: "",
    personalityType: "",
    lifestyle: ""
  });
  const [currentOutfit, setCurrentOutfit] = useState(null);
  const [stylingHistory, setStylingHistory] = useState([]);

  // AI Stylist Data
  const stylistData = {
    personalProfile: {
      stylePersonality: "Contemporary Minimalist",
      bodyType: "Athletic",
      colorProfile: "Cool Undertones",
      preferredBrands: ["COS", "Everlane", "Theory", "Uniqlo"],
      lifestyle: "Professional Creative",
      budget: "Mid-to-High Range",
      sustainability: "Eco-Conscious",
      confidence: 94.7
    },
    currentRecommendations: [
      {
        id: "rec_001",
        title: "Executive Meeting Look",
        confidence: 96.8,
        occasion: "Business Professional",
        season: "Fall/Winter",
        items: [
          {
            type: "blazer",
            brand: "Theory",
            name: "Good Wool Blazer",
            color: "Navy",
            price: "$425",
            confidence: 98.2,
            reasoning: "Perfect fit for body type, professional yet modern"
          },
          {
            type: "shirt",
            brand: "Everlane",
            name: "Silk Point Collar Shirt",
            color: "White",
            price: "$98",
            confidence: 95.4,
            reasoning: "Classic, complements blazer, high-quality fabric"
          },
          {
            type: "trousers",
            brand: "COS",
            name: "Tailored Wool Trousers",
            color: "Charcoal",
            price: "$125",
            confidence: 94.7,
            reasoning: "Modern cut, comfortable, versatile"
          },
          {
            type: "shoes",
            brand: "Cole Haan",
            name: "Modern Prep Loafer",
            color: "Black",
            price: "$180",
            confidence: 92.1,
            reasoning: "Professional yet comfortable, matches outfit tone"
          }
        ],
        totalCost: "$828",
        sustainability: "High",
        versatility: 8.9,
        trendiness: 7.8,
        appropriateness: 9.7
      },
      {
        id: "rec_002",
        title: "Weekend Creative",
        confidence: 91.3,
        occasion: "Casual Creative",
        season: "Spring/Summer",
        items: [
          {
            type: "sweater",
            brand: "Uniqlo",
            name: "Merino Crew Neck",
            color: "Sage Green",
            price: "$59",
            confidence: 93.8,
            reasoning: "Flattering color, quality material, relaxed fit"
          },
          {
            type: "jeans",
            brand: "Everlane",
            name: "The Way-High Jean",
            color: "Dark Wash",
            price: "$88",
            confidence: 95.2,
            reasoning: "Perfect rise for body type, sustainable denim"
          },
          {
            type: "sneakers",
            brand: "Allbirds",
            name: "Tree Runners",
            color: "Natural White",
            price: "$98",
            confidence: 89.4,
            reasoning: "Comfortable, sustainable, versatile styling"
          },
          {
            type: "accessories",
            brand: "Cuyana",
            name: "Structured Tote",
            color: "Camel",
            price: "$195",
            confidence: 91.7,
            reasoning: "Functional, timeless, complements casual look"
          }
        ],
        totalCost: "$440",
        sustainability: "Very High",
        versatility: 9.4,
        trendiness: 8.2,
        appropriateness: 9.1
      }
    ],
    aiInsights: {
      personalityAnalysis: {
        styleTraits: [
          { trait: "Minimalist", confidence: 92.4, description: "Prefers clean lines and simple silhouettes" },
          { trait: "Quality-focused", confidence: 88.7, description: "Values well-made pieces over trends" },
          { trait: "Versatile", confidence: 85.9, description: "Likes pieces that work in multiple contexts" },
          { trait: "Sustainable", confidence: 94.1, description: "Prioritizes ethical and eco-friendly brands" }
        ],
        colorAnalysis: {
          bestColors: ["Navy", "White", "Camel", "Sage Green", "Charcoal"],
          avoidColors: ["Bright Orange", "Hot Pink", "Neon Yellow"],
          undertone: "Cool",
          seasonalPalette: "True Winter"
        },
        bodyAnalysis: {
          type: "Athletic",
          bestSilhouettes: ["Tailored", "A-line", "Straight-leg", "Fitted"],
          recommendedFits: {
            tops: "Structured or semi-fitted",
            bottoms: "High-waisted, straight or wide-leg",
            dresses: "Sheath or A-line",
            outerwear: "Tailored blazers, structured coats"
          }
        }
      },
      trendForecasting: {
        personalizedTrends: [
          { trend: "Sustainable Luxury", match: 96.7, timeline: "Now - 6 months" },
          { trend: "Modern Minimalism", match: 94.2, timeline: "Now - 12 months" },
          { trend: "Tech-Enhanced Basics", match: 87.5, timeline: "3-9 months" },
          { trend: "Gender-Neutral Professional", match: 83.9, timeline: "6-18 months" }
        ],
        avoidTrends: [
          { trend: "Maximalist Prints", reason: "Conflicts with minimalist personality" },
          { trend: "Fast Fashion", reason: "Against sustainability values" },
          { trend: "Overly Trendy Items", reason: "Prefers timeless pieces" }
        ]
      }
    },
    virtualConsultation: {
      available: true,
      nextSlot: "Today 3:00 PM",
      duration: "45 minutes",
      stylistName: "Alexandra Chen",
      specialties: ["Sustainable Fashion", "Professional Wardrobe", "Minimalist Styling"],
      rating: 4.9,
      consultationTypes: [
        {
          type: "Wardrobe Audit",
          duration: "60 minutes",
          price: "$125",
          description: "Comprehensive review of existing wardrobe with recommendations"
        },
        {
          type: "Personal Shopping",
          duration: "90 minutes", 
          price: "$180",
          description: "Curated shopping session with real-time styling advice"
        },
        {
          type: "Occasion Styling",
          duration: "30 minutes",
          price: "$75",
          description: "Outfit recommendations for specific events or occasions"
        },
        {
          type: "Style Transformation",
          duration: "120 minutes",
          price: "$250",
          description: "Complete style overhaul with new direction and wardrobe plan"
        }
      ]
    }
  };

  // File upload handling
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          newImages.push(result);
          if (newImages.length === files.length) {
            setUploadedImages([...uploadedImages, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // AI styling mutation
  const generateOutfitMutation = useMutation({
    mutationFn: async (requestData: any) => {
      return apiRequest("POST", "/api/ai-stylist/generate-outfit", requestData);
    },
    onSuccess: (data) => {
      setCurrentOutfit(data);
      toast({
        title: "Outfit Generated!",
        description: "Your AI stylist has created a personalized outfit recommendation",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to use the AI stylist",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Styling failed",
        description: "Unable to generate outfit. Please try again.",
        variant: "destructive",
      });
    },
  });

  const bookConsultationMutation = useMutation({
    mutationFn: async (consultationData: any) => {
      return apiRequest("POST", "/api/ai-stylist/book-consultation", consultationData);
    },
    onSuccess: () => {
      toast({
        title: "Consultation Booked!",
        description: "Your virtual styling session has been scheduled",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mr-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">AI Fashion Stylist</h1>
                <p className="text-xl text-gray-600">Personalized styling powered by advanced AI</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
                <Brain className="h-4 w-4 mr-2" />
                AI Confidence: {stylistData.personalProfile.confidence}%
              </Badge>
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <CheckCircle className="h-4 w-4 mr-2" />
                Style Match: {stylistData.aiInsights.personalityAnalysis.styleTraits[0].confidence}%
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="recommendations" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              <TabsTrigger value="style-profile">Style Profile</TabsTrigger>
              <TabsTrigger value="virtual-tryon">Virtual Try-On</TabsTrigger>
              <TabsTrigger value="consultation">Consultation</TabsTrigger>
              <TabsTrigger value="wardrobe">Wardrobe</TabsTrigger>
            </TabsList>

            <TabsContent value="recommendations" className="space-y-8">
              {/* Current Recommendations */}
              <div className="grid lg:grid-cols-2 gap-8">
                {stylistData.currentRecommendations.map((rec, index) => (
                  <Card key={rec.id} className="relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full -mr-16 -mt-16"></div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{rec.title}</CardTitle>
                        <Badge className="bg-green-100 text-green-800">
                          {rec.confidence}% Match
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {rec.season}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {rec.occasion}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {rec.items.map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                <Shirt className="h-6 w-6 text-gray-600" />
                              </div>
                              <div>
                                <div className="font-medium">{item.name}</div>
                                <div className="text-sm text-gray-600">{item.brand} • {item.color}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{item.price}</div>
                              <div className="text-xs text-green-600">{item.confidence}% match</div>
                            </div>
                          </div>
                        ))}
                        
                        <div className="border-t pt-4">
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-medium">Total Cost:</span>
                            <span className="text-xl font-bold">{rec.totalCost}</span>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <div className="text-sm text-gray-600">Sustainability</div>
                              <div className="font-bold text-green-600">{rec.sustainability}</div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600">Versatility</div>
                              <div className="font-bold">{rec.versatility}/10</div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600">Trend Score</div>
                              <div className="font-bold">{rec.trendiness}/10</div>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2 mt-4">
                            <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Shop Outfit
                            </Button>
                            <Button variant="outline" className="flex-1">
                              <Heart className="h-4 w-4 mr-2" />
                              Save
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Styling Request */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wand2 className="h-5 w-5" />
                    <span>Quick Styling Request</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4 mb-6">
                    <Select onValueChange={(value) => setStylingRequest({...stylingRequest, occasion: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Occasion" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="formal">Formal</SelectItem>
                        <SelectItem value="date">Date Night</SelectItem>
                        <SelectItem value="travel">Travel</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select onValueChange={(value) => setStylingRequest({...stylingRequest, season: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spring">Spring</SelectItem>
                        <SelectItem value="summer">Summer</SelectItem>
                        <SelectItem value="fall">Fall</SelectItem>
                        <SelectItem value="winter">Winter</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select onValueChange={(value) => setStylingRequest({...stylingRequest, budget: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="budget">Under $200</SelectItem>
                        <SelectItem value="mid">$200-$500</SelectItem>
                        <SelectItem value="high">$500-$1000</SelectItem>
                        <SelectItem value="luxury">$1000+</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select onValueChange={(value) => setStylingRequest({...stylingRequest, style: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minimalist">Minimalist</SelectItem>
                        <SelectItem value="classic">Classic</SelectItem>
                        <SelectItem value="trendy">Trendy</SelectItem>
                        <SelectItem value="bohemian">Bohemian</SelectItem>
                        <SelectItem value="edgy">Edgy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                    onClick={() => generateOutfitMutation.mutate(stylingRequest)}
                    disabled={generateOutfitMutation.isPending}
                  >
                    {generateOutfitMutation.isPending ? (
                      <>
                        <RotateCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Bot className="h-4 w-4 mr-2" />
                        Generate AI Outfit
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="style-profile" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Eye className="h-5 w-5" />
                      <span>Style Personality Analysis</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {stylistData.aiInsights.personalityAnalysis.styleTraits.map((trait, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{trait.trait}</span>
                            <span className="text-sm text-gray-600">{trait.confidence}%</span>
                          </div>
                          <Progress value={trait.confidence} />
                          <p className="text-sm text-gray-600">{trait.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Palette className="h-5 w-5" />
                      <span>Color Analysis</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Best Colors</div>
                        <div className="flex flex-wrap gap-2">
                          {stylistData.aiInsights.personalityAnalysis.colorAnalysis.bestColors.map((color, i) => (
                            <Badge key={i} variant="outline" className="bg-gray-50">{color}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-600 mb-2">Avoid Colors</div>
                        <div className="flex flex-wrap gap-2">
                          {stylistData.aiInsights.personalityAnalysis.colorAnalysis.avoidColors.map((color, i) => (
                            <Badge key={i} variant="outline" className="bg-red-50 text-red-700">{color}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-sm text-gray-600">Undertone</div>
                          <div className="font-bold">{stylistData.aiInsights.personalityAnalysis.colorAnalysis.undertone}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Season</div>
                          <div className="font-bold">{stylistData.aiInsights.personalityAnalysis.colorAnalysis.seasonalPalette}</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Personalized Trend Forecast</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium mb-4">Recommended Trends</h3>
                      <div className="space-y-3">
                        {stylistData.aiInsights.trendForecasting.personalizedTrends.map((trend, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium">{trend.trend}</div>
                              <div className="text-sm text-gray-600">{trend.timeline}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-green-600">{trend.match}%</div>
                              <div className="text-xs text-gray-500">Match</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-4">Trends to Avoid</h3>
                      <div className="space-y-3">
                        {stylistData.aiInsights.trendForecasting.avoidTrends.map((trend, index) => (
                          <div key={index} className="p-3 border rounded-lg bg-red-50">
                            <div className="font-medium text-red-800">{trend.trend}</div>
                            <div className="text-sm text-red-600">{trend.reason}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="virtual-tryon" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Camera className="h-5 w-5" />
                    <span>Virtual Try-On Studio</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Upload your photo or take a picture</p>
                        <div className="space-y-2">
                          <Button 
                            variant="outline" 
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Photo
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Camera className="h-4 w-4 mr-2" />
                            Take Photo
                          </Button>
                        </div>
                      </div>
                      
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      
                      {uploadedImages.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {uploadedImages.map((image, index) => (
                            <img
                              key={index}
                              src={image}
                              alt={`Uploaded ${index}`}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-4">Virtual Try-On Features</h3>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Zap className="h-5 w-5 text-blue-600" />
                          <div>
                            <div className="font-medium">Real-time Fitting</div>
                            <div className="text-sm text-gray-600">See how clothes fit your body type</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Palette className="h-5 w-5 text-purple-600" />
                          <div>
                            <div className="font-medium">Color Matching</div>
                            <div className="text-sm text-gray-600">Test different colors and patterns</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Star className="h-5 w-5 text-yellow-600" />
                          <div>
                            <div className="font-medium">Style Scoring</div>
                            <div className="text-sm text-gray-600">AI rates outfit combinations</div>
                          </div>
                        </div>
                      </div>
                      
                      <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600">
                        <Play className="h-4 w-4 mr-2" />
                        Start Virtual Try-On
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="consultation" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5" />
                    <span>Virtual Styling Consultation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-center mb-6">
                        <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <Users className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-xl font-bold">{stylistData.virtualConsultation.stylistName}</h3>
                        <p className="text-gray-600">Professional Stylist</p>
                        <div className="flex items-center justify-center mt-2">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span className="font-bold">{stylistData.virtualConsultation.rating}</span>
                          <span className="text-gray-600 ml-1">(247 reviews)</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-6">
                        <h4 className="font-medium">Specialties</h4>
                        <div className="flex flex-wrap gap-2">
                          {stylistData.virtualConsultation.specialties.map((specialty, i) => (
                            <Badge key={i} variant="outline">{specialty}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-green-800">Next Available</span>
                        </div>
                        <p className="text-green-700">{stylistData.virtualConsultation.nextSlot}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-4">Consultation Types</h3>
                      <div className="space-y-3">
                        {stylistData.virtualConsultation.consultationTypes.map((type, index) => (
                          <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">{type.type}</span>
                              <span className="font-bold text-purple-600">{type.price}</span>
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                              <Clock className="h-3 w-3 inline mr-1" />
                              {type.duration}
                            </div>
                            <p className="text-sm text-gray-600">{type.description}</p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="mt-2 w-full"
                              onClick={() => bookConsultationMutation.mutate({type: type.type})}
                            >
                              Book Now
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wardrobe" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <ShoppingBag className="h-5 w-5" />
                    <span>Smart Wardrobe Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shirt className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="text-2xl font-bold">247</div>
                      <div className="text-sm text-gray-600">Total Items</div>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Star className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="text-2xl font-bold">89%</div>
                      <div className="text-sm text-gray-600">Utilization Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Crown className="h-8 w-8 text-purple-600" />
                      </div>
                      <div className="text-2xl font-bold">$2,847</div>
                      <div className="text-sm text-gray-600">Total Value</div>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <h3 className="font-medium mb-4">Wardrobe Insights</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <span>Most worn category</span>
                        <span className="font-bold">Business Casual</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <span>Sustainability score</span>
                        <span className="font-bold text-green-600">8.4/10</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <span>Items to consider donating</span>
                        <span className="font-bold text-yellow-600">12 items</span>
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