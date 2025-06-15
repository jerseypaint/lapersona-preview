import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, Pause, Volume2, VolumeX, MoreHorizontal, Share2, 
  Heart, ShoppingBag, Users, Clock, Calendar, Star, 
  Tv, Camera, Zap, Crown, Globe
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function LiveFashionShows() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedShow, setSelectedShow] = useState(null);
  const [viewerCount, setViewerCount] = useState(2847);

  const liveShows = [
    {
      id: 1,
      title: "Chanel Spring 2024 Haute Couture",
      brand: "Chanel",
      status: "live",
      viewers: 15420,
      duration: "45:32",
      thumbnail: "/api/placeholder/400/300",
      description: "Exclusive runway debut featuring 60 pieces from Virginie Viard's latest collection",
      location: "Paris Fashion Week",
      category: "Haute Couture"
    },
    {
      id: 2,
      title: "Hermès Fall 2024 Ready-to-Wear",
      brand: "Hermès",
      status: "starting_soon",
      viewers: 8350,
      startTime: "2024-06-15T20:00:00Z",
      thumbnail: "/api/placeholder/400/300",
      description: "Nadège Vanhee-Cybulski presents the newest ready-to-wear collection",
      location: "Milan Fashion Week",
      category: "Ready-to-Wear"
    },
    {
      id: 3,
      title: "Louis Vuitton Men's Spring 2024",
      brand: "Louis Vuitton",
      status: "replay",
      viewers: 12890,
      duration: "38:15",
      thumbnail: "/api/placeholder/400/300",
      description: "Pharrell Williams' debut menswear collection for Louis Vuitton",
      location: "Tokyo Fashion Week",
      category: "Menswear"
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Chanel Tweed Jacket",
      price: "$8,500",
      image: "/api/placeholder/200/200",
      showTime: "12:34",
      inStock: true
    },
    {
      id: 2,
      name: "Chanel Pearl Necklace",
      price: "$3,200",
      image: "/api/placeholder/200/200",
      showTime: "15:28",
      inStock: true
    },
    {
      id: 3,
      name: "Chanel Quilted Bag",
      price: "$6,800",
      image: "/api/placeholder/200/200",
      showTime: "22:15",
      inStock: false
    }
  ];

  const quickPurchaseMutation = useMutation({
    mutationFn: async (productId: number) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, orderId: `ORD-${Date.now()}` };
    },
    onSuccess: (data, productId) => {
      toast({
        title: "Added to cart!",
        description: "Item reserved for 10 minutes during live show",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to purchase items",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Purchase failed",
        description: "Unable to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleQuickPurchase = (productId: number) => {
    quickPurchaseMutation.mutate(productId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Live Fashion Shows</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience exclusive runway shows from the world's top fashion houses in real-time with instant shopping
            </p>
          </div>

          <Tabs defaultValue="live" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="live">Live Now</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="replay">Replay</TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="space-y-8">
              {/* Main Live Stream */}
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Card className="overflow-hidden">
                    <div className="relative aspect-video bg-black">
                      {/* Video Player */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white text-center">
                          <Tv className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg mb-2">Chanel Spring 2024 Haute Couture</p>
                          <p className="text-sm opacity-75">Live from Paris Fashion Week</p>
                        </div>
                      </div>
                      
                      {/* Live Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-red-600 text-white animate-pulse">
                          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                          LIVE
                        </Badge>
                      </div>
                      
                      {/* Viewer Count */}
                      <div className="absolute top-4 right-4">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          <Users className="h-3 w-3 mr-1" />
                          {viewerCount.toLocaleString()} viewers
                        </Badge>
                      </div>
                      
                      {/* Video Controls */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="text-white hover:bg-white/20"
                          >
                            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsMuted(!isMuted)}
                            className="text-white hover:bg-white/20"
                          >
                            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                          </Button>
                          <span className="text-white text-sm">45:32</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/20"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-white hover:bg-white/20"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold mb-2">Chanel Spring 2024 Haute Couture</h2>
                          <p className="text-gray-600 mb-4">
                            Exclusive runway debut featuring 60 pieces from Virginie Viard's latest collection. 
                            Experience the artistry of French haute couture with intricate hand-sewn details and luxurious fabrics.
                          </p>
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Globe className="h-4 w-4 mr-1" />
                              Paris Fashion Week
                            </span>
                            <span className="flex items-center">
                              <Crown className="h-4 w-4 mr-1" />
                              Haute Couture
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              Started 45 minutes ago
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-6">
                          <Button variant="outline" size="sm">
                            <Heart className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Shop the Show */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <ShoppingBag className="h-5 w-5" />
                        <span>Shop the Show</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {featuredProducts.map((product) => (
                        <div key={product.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                            <Camera className="h-6 w-6 text-gray-400" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{product.name}</p>
                            <p className="text-sm text-gray-600">{product.price}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {product.showTime}
                              </Badge>
                              {product.inStock ? (
                                <Badge className="bg-green-100 text-green-800 text-xs">
                                  In Stock
                                </Badge>
                              ) : (
                                <Badge variant="destructive" className="text-xs">
                                  Sold Out
                                </Badge>
                              )}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            disabled={!product.inStock || quickPurchaseMutation.isPending}
                            onClick={() => handleQuickPurchase(product.id)}
                            className="bg-gradient-to-r from-purple-600 to-pink-600"
                          >
                            <Zap className="h-3 w-3 mr-1" />
                            {quickPurchaseMutation.isPending ? "Adding..." : "Quick Buy"}
                          </Button>
                        </div>
                      ))}
                      
                      <div className="pt-4 border-t">
                        <Button className="w-full" variant="outline">
                          View Full Collection
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="h-5 w-5" />
                        <span>Live Chat</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-gray-50 rounded-lg p-4 overflow-y-auto space-y-3">
                        {[
                          { user: "Fashionista_NYC", message: "That tweed jacket is absolutely stunning! 😍", time: "45:32" },
                          { user: "LuxuryLover", message: "The craftsmanship is incredible", time: "45:28" },
                          { user: "StyleGuru", message: "Virginie Viard outdid herself this season", time: "45:15" },
                          { user: "ChanelAddict", message: "Already ordered the pearl necklace!", time: "45:02" },
                          { user: "ParisianChic", message: "This is why Chanel is timeless", time: "44:58" }
                        ].map((chat, i) => (
                          <div key={i} className="text-sm">
                            <span className="font-medium text-purple-600">{chat.user}</span>
                            <span className="text-gray-500 text-xs ml-2">{chat.time}</span>
                            <p className="text-gray-700 mt-1">{chat.message}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveShows.filter(show => show.status === "starting_soon").map((show) => (
                  <Card key={show.id} className="group hover:shadow-lg transition-shadow">
                    <div className="relative aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Camera className="h-12 w-12 text-gray-400" />
                      </div>
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-orange-500 text-white">
                          <Clock className="h-3 w-3 mr-1" />
                          Starting Soon
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          <Users className="h-3 w-3 mr-1" />
                          {show.viewers.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">{show.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{show.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span>{show.location}</span>
                        <span>{show.category}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-sm">
                          <p className="font-medium">Starts in 2 hours</p>
                          <p className="text-gray-500">8:00 PM EST</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Calendar className="h-4 w-4 mr-2" />
                          Remind Me
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="replay" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveShows.filter(show => show.status === "replay").map((show) => (
                  <Card key={show.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="h-12 w-12 text-gray-600 group-hover:text-purple-600 transition-colors" />
                      </div>
                      <div className="absolute top-3 left-3">
                        <Badge variant="secondary">
                          Replay
                        </Badge>
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          {show.duration}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">{show.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{show.description}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span>{show.location}</span>
                        <span>{show.category}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-medium">4.9</span>
                          <span className="text-sm text-gray-500">({show.viewers.toLocaleString()} views)</span>
                        </div>
                        <Button size="sm">
                          <Play className="h-4 w-4 mr-2" />
                          Watch
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}