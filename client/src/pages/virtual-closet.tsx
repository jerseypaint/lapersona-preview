import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Shirt, Camera, Sparkles, TrendingUp, Palette, Calendar } from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function VirtualCloset() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isAddingItem, setIsAddingItem] = useState(false);

  const { data: closetItems, isLoading } = useQuery({
    queryKey: ["/api/virtual-closet"],
    enabled: isAuthenticated,
  });

  const { data: outfitSuggestions } = useQuery({
    queryKey: ["/api/outfit-suggestions"],
    enabled: isAuthenticated,
  });

  const addItemMutation = useMutation({
    mutationFn: async (itemData: any) => {
      await apiRequest("/api/virtual-closet", {
        method: "POST",
        body: JSON.stringify(itemData),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/virtual-closet"] });
      setIsAddingItem(false);
      toast({
        title: "Item added to closet",
        description: "Your virtual closet has been updated.",
      });
    },
    onError: (error) => {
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
        title: "Error",
        description: "Failed to add item to closet.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Virtual Closet</h1>
              <p className="text-gray-600">
                Organize your wardrobe and get smart outfit suggestions
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Dialog open={isAddingItem} onOpenChange={setIsAddingItem}>
                <DialogTrigger asChild>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Camera className="h-4 w-4 mr-2" />
                    Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Item to Closet</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Item Name</Label>
                      <Input placeholder="e.g., Black Leather Jacket" />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Input placeholder="e.g., Outerwear" />
                    </div>
                    <div>
                      <Label>Brand</Label>
                      <Input placeholder="e.g., Gucci" />
                    </div>
                    <div>
                      <Label>Colors</Label>
                      <Input placeholder="e.g., Black, Silver" />
                    </div>
                    <Button 
                      onClick={() => addItemMutation.mutate({})}
                      disabled={addItemMutation.isPending}
                      className="w-full"
                    >
                      Add to Closet
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs defaultValue="closet" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="closet">My Closet</TabsTrigger>
              <TabsTrigger value="outfits">Outfit Ideas</TabsTrigger>
              <TabsTrigger value="analytics">Style Analytics</TabsTrigger>
              <TabsTrigger value="calendar">Fashion Calendar</TabsTrigger>
            </TabsList>

            <TabsContent value="closet" className="space-y-6">
              {/* Closet Categories */}
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {["all", "tops", "bottoms", "outerwear", "shoes", "accessories"].map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className="capitalize whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Closet Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[...Array(12)].map((_, i) => (
                  <Card key={i} className="group hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                        <Shirt className="h-8 w-8 text-gray-400" />
                      </div>
                      <h3 className="font-medium text-sm mb-1">Sample Item {i + 1}</h3>
                      <p className="text-xs text-gray-600">Brand • Category</p>
                      <div className="flex items-center mt-2">
                        <Badge variant="outline" className="text-xs">Worn 3x</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="outfits" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="group hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between text-lg">
                        <span>Outfit #{i + 1}</span>
                        <Sparkles className="h-5 w-5 text-yellow-500" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {[...Array(3)].map((_, j) => (
                          <div key={j} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                            <Shirt className="h-6 w-6 text-gray-400" />
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">Smart Casual</Badge>
                        <Button size="sm" variant="outline">Try On</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Most Worn
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">Black Jeans</div>
                    <p className="text-xs text-gray-600">Worn 12 times this month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center">
                      <Palette className="h-4 w-4 mr-2" />
                      Favorite Colors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex space-x-2">
                      <div className="w-6 h-6 bg-black rounded-full"></div>
                      <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                      <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Black, Gray, Navy</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Closet Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">$12,450</div>
                    <p className="text-xs text-gray-600">Total estimated value</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium">Sustainability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">85%</div>
                    <p className="text-xs text-gray-600">Items regularly worn</p>
                  </CardContent>
                </Card>
              </div>

              {/* Style DNA */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Style DNA</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">40%</div>
                      <p className="text-sm text-gray-600">Minimalist</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">30%</div>
                      <p className="text-sm text-gray-600">Classic</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600">20%</div>
                      <p className="text-sm text-gray-600">Trendy</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600">10%</div>
                      <p className="text-sm text-gray-600">Avant-garde</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="calendar" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        Fashion Calendar
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { date: "Today", event: "Board Meeting", outfit: "Professional Chic" },
                          { date: "Tomorrow", event: "Dinner Date", outfit: "Elegant Evening" },
                          { date: "Friday", event: "Weekend Brunch", outfit: "Casual Luxe" },
                          { date: "Saturday", event: "Gallery Opening", outfit: "Artistic Flair" },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <p className="font-medium">{item.event}</p>
                              <p className="text-sm text-gray-600">{item.date}</p>
                            </div>
                            <Badge variant="outline">{item.outfit}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Weather-Based Suggestions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <p className="font-medium">Tomorrow: 72°F</p>
                          <p className="text-sm text-gray-600">Perfect for light layers</p>
                        </div>
                        <Button variant="outline" className="w-full">
                          See Weather Outfits
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Trending Now</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Badge variant="outline" className="w-full justify-center">
                          Oversized Blazers
                        </Badge>
                        <Badge variant="outline" className="w-full justify-center">
                          Statement Earrings
                        </Badge>
                        <Badge variant="outline" className="w-full justify-center">
                          Midi Skirts
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}