import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Shirt, 
  Plus, 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Heart, 
  Share2, 
  Calendar,
  Camera,
  Palette,
  Tag
} from "lucide-react";

export default function VirtualCloset() {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const closetItems = [
    {
      id: 1,
      name: "Black Blazer",
      category: "Jackets",
      brand: "Zara",
      color: "Black",
      size: "M",
      lastWorn: "2 days ago",
      wearCount: 15,
      image: "/api/placeholder/300/400",
      tags: ["work", "formal", "versatile"]
    },
    {
      id: 2,
      name: "White Button Shirt",
      category: "Shirts",
      brand: "Uniqlo",
      color: "White",
      size: "S",
      lastWorn: "1 week ago",
      wearCount: 22,
      image: "/api/placeholder/300/400",
      tags: ["basic", "work", "casual"]
    },
    {
      id: 3,
      name: "Blue Denim Jeans",
      category: "Pants",
      brand: "Levi's",
      color: "Blue",
      size: "M",
      lastWorn: "Yesterday",
      wearCount: 31,
      image: "/api/placeholder/300/400",
      tags: ["casual", "weekend", "comfort"]
    },
    {
      id: 4,
      name: "Red Summer Dress",
      category: "Dresses",
      brand: "H&M",
      color: "Red",
      size: "S",
      lastWorn: "3 weeks ago",
      wearCount: 8,
      image: "/api/placeholder/300/400",
      tags: ["summer", "party", "bright"]
    }
  ];

  const categories = [
    { id: "all", name: "All Items", count: closetItems.length },
    { id: "jackets", name: "Jackets", count: 1 },
    { id: "shirts", name: "Shirts", count: 1 },
    { id: "pants", name: "Pants", count: 1 },
    { id: "dresses", name: "Dresses", count: 1 }
  ];

  const outfitSuggestions = [
    {
      id: 1,
      name: "Business Casual",
      items: ["Black Blazer", "White Button Shirt", "Blue Denim Jeans"],
      occasion: "Work Meeting",
      weather: "Mild"
    },
    {
      id: 2,
      name: "Weekend Casual",
      items: ["White Button Shirt", "Blue Denim Jeans"],
      occasion: "Coffee Date",
      weather: "Warm"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Virtual Closet</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Organize your wardrobe digitally, track what you wear, and get smart outfit suggestions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Add Item */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="h-5 w-5 mr-2" />
                  Add Item
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Camera className="h-4 w-4 mr-2" />
                  Take Photo
                </Button>
                <Button variant="outline" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Manual Entry
                </Button>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`w-full text-left p-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{category.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {category.count}
                      </Badge>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-black">{closetItems.length}</div>
                  <div className="text-sm text-gray-600">Total Items</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">76</div>
                  <div className="text-sm text-gray-600">Total Wears</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">$2,340</div>
                  <div className="text-sm text-gray-600">Estimated Value</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="items" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="items">My Items</TabsTrigger>
                <TabsTrigger value="outfits">Outfit Ideas</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="items" className="space-y-6">
                {/* Search and Filter */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input placeholder="Search items..." className="pl-10" />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Filter className="h-4 w-4 mr-2" />
                          Filter
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                        >
                          {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Items Grid */}
                <div className={`grid gap-4 ${
                  viewMode === "grid" 
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                    : "grid-cols-1"
                }`}>
                  {closetItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`w-full object-cover ${
                            viewMode === "grid" ? "h-64" : "h-32"
                          }`}
                        />
                        <div className="absolute top-2 right-2 flex space-x-1">
                          <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <span>Brand:</span>
                            <span className="font-medium">{item.brand}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Size:</span>
                            <span className="font-medium">{item.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Last Worn:</span>
                            <span className="font-medium">{item.lastWorn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Wear Count:</span>
                            <span className="font-medium">{item.wearCount}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="outfits" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Suggested Outfits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      {outfitSuggestions.map((outfit) => (
                        <Card key={outfit.id} className="border-2 border-dashed border-gray-200 hover:border-gray-300">
                          <CardContent className="p-6">
                            <h3 className="font-semibold text-lg mb-3">{outfit.name}</h3>
                            <div className="space-y-2 mb-4">
                              <div className="flex items-center text-sm text-gray-600">
                                <Calendar className="h-4 w-4 mr-2" />
                                {outfit.occasion}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Palette className="h-4 w-4 mr-2" />
                                {outfit.weather} weather
                              </div>
                            </div>
                            <div className="space-y-1 mb-4">
                              {outfit.items.map((item, index) => (
                                <div key={index} className="text-sm font-medium">
                                  • {item}
                                </div>
                              ))}
                            </div>
                            <Button className="w-full" variant="outline">
                              Create Outfit
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Most Worn Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {closetItems
                          .sort((a, b) => b.wearCount - a.wearCount)
                          .slice(0, 3)
                          .map((item) => (
                            <div key={item.id} className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-10 h-10 rounded object-cover"
                                />
                                <div>
                                  <div className="font-medium text-sm">{item.name}</div>
                                  <div className="text-xs text-gray-600">{item.brand}</div>
                                </div>
                              </div>
                              <Badge>{item.wearCount} wears</Badge>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Wardrobe Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-black">$2,340</div>
                          <div className="text-sm text-gray-600">Total Estimated Value</div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Cost per wear (avg)</span>
                            <span className="font-medium">$30.79</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Most valuable item</span>
                            <span className="font-medium">Black Blazer</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Best value item</span>
                            <span className="font-medium">Blue Denim Jeans</span>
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
    </div>
  );
}