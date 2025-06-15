import { useState } from "react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Bot, MessageCircle, Sparkles, Crown, Camera, Calendar, 
  MapPin, Thermometer, Star, ShoppingBag, Zap, Gift, CheckCircle
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function AIStylist() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<any[]>([
    {
      type: "ai",
      message: "Hello! I'm Sophia, your personal AI stylist. I'm trained on the expertise of top celebrity stylists and have access to the latest luxury fashion trends. How can I help you look absolutely stunning today?",
      timestamp: new Date().toISOString(),
      suggestions: []
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      setIsTyping(true);
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate contextual AI response based on message content
      const responses = {
        "outfit": {
          message: "Based on your style profile and current weather, I recommend a sophisticated ensemble. Let me curate some options that will make you look effortlessly chic.",
          suggestions: [
            {
              title: "Power Business Look",
              items: ["Tailored Blazer - The Row", "Silk Blouse - Totême", "Wide-leg Trousers - Khaite"],
              occasion: "Business Meeting",
              confidence: 95
            },
            {
              title: "Elegant Evening",
              items: ["Midi Dress - Bottega Veneta", "Statement Earrings - Celine", "Pointed Heels - Gianvito Rossi"],
              occasion: "Dinner Date",
              confidence: 92
            }
          ]
        },
        "event": {
          message: "Tell me more about the event! Is it formal, casual, indoor, outdoor? I'll create the perfect look that ensures you're the best-dressed person there.",
          suggestions: []
        },
        "color": {
          message: "Color is everything! Based on your skin tone analysis, you look absolutely radiant in deep jewel tones. Emerald green and sapphire blue will make your eyes pop magnificently.",
          suggestions: [
            {
              title: "Your Perfect Colors",
              items: ["Emerald Green", "Sapphire Blue", "Rich Burgundy", "Classic Navy"],
              occasion: "Universally Flattering",
              confidence: 98
            }
          ]
        },
        "default": {
          message: "I'd love to help you with that! As your personal stylist, I can assist with outfit planning, color coordination, seasonal updates, event styling, and building a timeless wardrobe. What specific styling challenge can I solve for you?",
          suggestions: []
        }
      };

      const responseKey = Object.keys(responses).find(key => 
        message.toLowerCase().includes(key)
      ) || "default";

      return responses[responseKey];
    },
    onSuccess: (response) => {
      setChatHistory(prev => [
        ...prev,
        { type: "user", message: chatMessage, timestamp: new Date().toISOString() },
        { 
          type: "ai", 
          message: response.message, 
          timestamp: new Date().toISOString(),
          suggestions: response.suggestions || []
        }
      ]);
      setChatMessage("");
      setIsTyping(false);
    },
    onError: (error) => {
      setIsTyping(false);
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
        title: "Connection error",
        description: "Unable to reach your AI stylist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      sendMessageMutation.mutate(chatMessage);
    }
  };

  const quickPrompts = [
    "What should I wear to a business meeting?",
    "Help me choose an outfit for a dinner date",
    "What colors look best on me?",
    "I need a capsule wardrobe",
    "Suggest accessories for my outfit",
    "What's trending this season?"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">AI Personal Stylist</h1>
                <p className="text-lg text-purple-600">Meet Sophia - Your Luxury Fashion Expert</p>
              </div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powered by advanced AI trained on celebrity stylist expertise, offering personalized fashion advice for every occasion
            </p>
          </div>

          <Tabs defaultValue="chat" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="wardrobe">Wardrobe Analysis</TabsTrigger>
              <TabsTrigger value="trends">Trend Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Chat Interface */}
                <div className="lg:col-span-2">
                  <Card className="h-[600px] flex flex-col">
                    <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <CardTitle className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/api/placeholder/40/40" />
                          <AvatarFallback className="bg-white text-purple-600">S</AvatarFallback>
                        </Avatar>
                        <div>
                          <span>Sophia - AI Stylist</span>
                          <p className="text-sm opacity-90">Celebrity stylist expertise • Available 24/7</p>
                        </div>
                        <Badge className="bg-white/20 text-white">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Premium AI
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                      {chatHistory.map((chat, i) => (
                        <div key={i} className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] ${chat.type === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-100'} rounded-lg p-4`}>
                            <p className="text-sm">{chat.message}</p>
                            {chat.suggestions && chat.suggestions.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {chat.suggestions.map((suggestion, j) => (
                                  <div key={j} className="bg-white/10 rounded-lg p-3">
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="font-medium text-sm">{suggestion.title}</span>
                                      <Badge variant="secondary" className="text-xs">
                                        {suggestion.confidence}% match
                                      </Badge>
                                    </div>
                                    <div className="text-xs space-y-1">
                                      {suggestion.items.map((item, k) => (
                                        <p key={k}>• {item}</p>
                                      ))}
                                    </div>
                                    <p className="text-xs opacity-75 mt-2">Perfect for: {suggestion.occasion}</p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                      
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-gray-100 rounded-lg p-4">
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                              </div>
                              <span className="text-sm text-gray-600">Sophia is thinking...</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                    
                    <div className="p-4 border-t">
                      <div className="flex space-x-3">
                        <Input
                          placeholder="Ask me anything about fashion and styling..."
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          className="flex-1"
                        />
                        <Button 
                          onClick={handleSendMessage}
                          disabled={isTyping || !chatMessage.trim()}
                          className="bg-gradient-to-r from-purple-600 to-pink-600"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Quick Actions & Context */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Zap className="h-5 w-5" />
                        <span>Quick Styling</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {quickPrompts.map((prompt, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          className="w-full text-left justify-start text-xs"
                          onClick={() => {
                            setChatMessage(prompt);
                            sendMessageMutation.mutate(prompt);
                          }}
                        >
                          {prompt}
                        </Button>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5" />
                        <span>Context</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span>Location:</span>
                          <span className="font-medium">New York, NY</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Weather:</span>
                          <div className="flex items-center space-x-1">
                            <Thermometer className="h-3 w-3" />
                            <span className="font-medium">72°F</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Season:</span>
                          <span className="font-medium">Spring 2024</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Occasion:</span>
                          <span className="font-medium">Business Casual</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Gift className="h-5 w-5" />
                        <span>Premium Features</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Celebrity stylist AI training</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Real-time trend analysis</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Personal color analysis</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>Occasion-specific styling</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="wardrobe" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Style Profile Analysis",
                    description: "AI analysis of your fashion preferences and body type",
                    stats: "89% Minimalist, 11% Classic",
                    icon: Bot
                  },
                  {
                    title: "Color Palette",
                    description: "Personalized color recommendations based on skin tone",
                    stats: "12 perfect colors identified",
                    icon: Sparkles
                  },
                  {
                    title: "Wardrobe Gaps",
                    description: "Missing pieces to complete your style goals",
                    stats: "3 key items recommended",
                    icon: ShoppingBag
                  },
                  {
                    title: "Outfit Combinations",
                    description: "AI-generated looks from your current wardrobe",
                    stats: "47 new combinations available",
                    icon: Camera
                  },
                  {
                    title: "Seasonal Updates",
                    description: "Trending pieces to refresh your wardrobe",
                    stats: "8 spring essentials",
                    icon: Calendar
                  },
                  {
                    title: "Investment Pieces",
                    description: "High-value items worth the splurge",
                    stats: "5 timeless recommendations",
                    icon: Star
                  }
                ].map((feature, i) => {
                  const IconComponent = feature.icon;
                  return (
                    <Card key={i} className="group hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <IconComponent className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-3">{feature.description}</p>
                        <Badge variant="secondary" className="text-xs">
                          {feature.stats}
                        </Badge>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>This Week's Trending</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { trend: "Oversized Blazers", growth: "+45%", brands: ["The Row", "Totême"] },
                        { trend: "Statement Earrings", growth: "+32%", brands: ["Bottega Veneta", "Celine"] },
                        { trend: "Wide-leg Trousers", growth: "+28%", brands: ["Khaite", "Frankie Shop"] },
                        { trend: "Midi Skirts", growth: "+25%", brands: ["Ganni", "Staud"] }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{item.trend}</p>
                            <p className="text-sm text-gray-600">{item.brands.join(", ")}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            {item.growth}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Seasonal Forecast</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                        <h3 className="font-semibold mb-2">Spring 2024 Key Trends</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>• Butter Yellow</span>
                          <span>• Cropped Cardigans</span>
                          <span>• Linen Textures</span>
                          <span>• Platform Sandals</span>
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                        <h3 className="font-semibold mb-2">Summer 2024 Preview</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>• Ocean Blues</span>
                          <span>• Mesh Details</span>
                          <span>• Cargo Shorts</span>
                          <span>• Strappy Sandals</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}