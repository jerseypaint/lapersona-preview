import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Camera, Users, Shirt, Sparkles, Zap, Crown, Heart, 
  TrendingUp, Palette, Calendar, Trophy, Star, Gift
} from "lucide-react";

export default function RevolutionaryFeatures() {
  const [isOpen, setIsOpen] = useState(false);

  const features = [
    {
      id: "virtual-closet",
      title: "Virtual Closet",
      description: "Organize your entire wardrobe digitally with AI-powered outfit suggestions",
      icon: Shirt,
      href: "/virtual-closet",
      badge: "New",
      badgeColor: "bg-purple-500",
      highlights: [
        "Digital wardrobe organization",
        "AI outfit combinations",
        "Style analytics dashboard",
        "Weather-based suggestions"
      ]
    },
    {
      id: "ar-tryon",
      title: "AR Try-On Studio",
      description: "Experience luxury fashion with cutting-edge augmented reality technology",
      icon: Camera,
      href: "/virtual-tryon",
      badge: "AI",
      badgeColor: "bg-blue-500",
      highlights: [
        "Real-time virtual fitting",
        "Smart size recommendations",
        "Body measurement scanning",
        "Multi-angle visualization"
      ]
    },
    {
      id: "social-feed",
      title: "Fashion Social Network",
      description: "Connect with style influencers and discover trending fashion inspiration",
      icon: Users,
      href: "/social-feed",
      badge: "Hot",
      badgeColor: "bg-red-500",
      highlights: [
        "Style challenges & competitions",
        "Influencer collaborations",
        "Outfit sharing community",
        "Trending hashtags"
      ]
    },
    {
      id: "visual-search",
      title: "Visual Search Engine",
      description: "Find any fashion item by uploading a photo with AI-powered recognition",
      icon: TrendingUp,
      href: "/visual-search",
      badge: "Beta",
      badgeColor: "bg-cyan-500",
      highlights: [
        "Photo-based product search",
        "Style similarity matching",
        "Cross-retailer comparison",
        "Real-time camera search"
      ]
    },
    {
      id: "fabric-scanner",
      title: "Smart Fabric Scanner",
      description: "Quantum-level fabric analysis for authenticity and performance insights",
      icon: Zap,
      href: "/smart-fabric-scanner",
      badge: "Future",
      badgeColor: "bg-emerald-500",
      highlights: [
        "Molecular fabric analysis",
        "Authenticity verification",
        "Performance metrics",
        "Care instructions"
      ]
    },
    {
      id: "blockchain-auth",
      title: "Blockchain Authentication",
      description: "Immutable proof of authenticity using advanced blockchain technology",
      icon: Crown,
      href: "/blockchain-auth",
      badge: "Secure",
      badgeColor: "bg-amber-500",
      highlights: [
        "Blockchain verification",
        "Ownership history",
        "Counterfeit detection",
        "Investment tracking"
      ]
    },
    {
      id: "visual-item-discovery",
      title: "Visual Item Discovery",
      description: "Upload any internet picture and identify every fashion item with AI recognition",
      icon: Sparkles,
      href: "/visual-item-discovery",
      badge: "Revolutionary",
      badgeColor: "bg-gradient-to-r from-purple-500 to-pink-500",
      highlights: [
        "Universal image sourcing",
        "Multi-item detection",
        "Brand identification",
        "Instant product matching"
      ]
    }
  ];

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg" 
              className="h-14 w-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
            >
              <Sparkles className="h-6 w-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center">
                Revolutionary Fashion Experience
              </DialogTitle>
            </DialogHeader>
            
            <div className="mt-6">
              <Tabs defaultValue="features" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="exclusive">Exclusive</TabsTrigger>
                  <TabsTrigger value="coming-soon">Coming Soon</TabsTrigger>
                </TabsList>

                <TabsContent value="features" className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    {features.map((feature) => {
                      const IconComponent = feature.icon;
                      return (
                        <Card key={feature.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                          <CardHeader className="text-center">
                            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <IconComponent className="h-8 w-8 text-gray-700" />
                            </div>
                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                            <Badge className={`${feature.badgeColor} text-white`}>
                              {feature.badge}
                            </Badge>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                            <ul className="space-y-2 mb-4">
                              {feature.highlights.map((highlight, i) => (
                                <li key={i} className="flex items-center text-xs text-gray-500">
                                  <Star className="h-3 w-3 mr-2 text-yellow-500" />
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                            <Link href={feature.href}>
                              <Button className="w-full" onClick={() => setIsOpen(false)}>
                                Try Now
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>

                <TabsContent value="exclusive" className="space-y-6">
                  <div className="text-center mb-6">
                    <Crown className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Premium Member Exclusive</h3>
                    <p className="text-gray-600">Unlock advanced features with Premium membership</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/ai-stylist'}>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Zap className="h-5 w-5 mr-2 text-yellow-600" />
                          AI Personal Stylist
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">
                          Chat with Sophia, your AI fashion expert trained on celebrity stylist expertise for personalized advice.
                        </p>
                        <Badge variant="outline" className="border-yellow-500 text-yellow-700">
                          Available Now
                        </Badge>
                      </CardContent>
                    </Card>

                    <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Gift className="h-5 w-5 mr-2 text-purple-600" />
                          Luxury Concierge
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">
                          Personal shopping assistant for exclusive access to limited editions and private sales.
                        </p>
                        <Badge variant="outline" className="border-purple-500 text-purple-700">
                          VIP Access
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="text-center">
                    <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                      Upgrade to Premium
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="coming-soon" className="space-y-6">
                  <div className="text-center mb-6">
                    <TrendingUp className="h-16 w-16 mx-auto text-blue-500 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Coming Soon</h3>
                    <p className="text-gray-600">Revolutionary features launching in 2024</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "Virtual Fashion Shows",
                        description: "Attend exclusive runway shows in VR",
                        icon: Camera,
                        timeline: "Q2 2024"
                      },
                      {
                        title: "AI Trend Predictor",
                        description: "Predict next season's trends with AI",
                        icon: TrendingUp,
                        timeline: "Q3 2024"
                      },
                      {
                        title: "Sustainability Score",
                        description: "Track your fashion environmental impact",
                        icon: Heart,
                        timeline: "Q2 2024"
                      },
                      {
                        title: "Style DNA Matching",
                        description: "Find your fashion soulmates",
                        icon: Palette,
                        timeline: "Q4 2024"
                      }
                    ].map((feature, i) => {
                      const IconComponent = feature.icon;
                      return (
                        <Card key={i} className="opacity-75 hover:opacity-100 transition-opacity">
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle className="flex items-center text-lg">
                                <IconComponent className="h-5 w-5 mr-2" />
                                {feature.title}
                              </CardTitle>
                              <Badge variant="outline">{feature.timeline}</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  
                  <div className="text-center">
                    <Button variant="outline">
                      Get Notified
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Feature Highlights Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-2 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-center space-x-8 text-sm font-medium">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Styling</span>
            </div>
            <div className="flex items-center space-x-2">
              <Camera className="h-4 w-4" />
              <span>Virtual Try-On</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Fashion Community</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="h-4 w-4" />
              <span>Style Competitions</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}