import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Clock, 
  TrendingDown, 
  Star, 
  Heart,
  Share2,
  ShoppingCart,
  Timer,
  Target,
  DollarSign,
  Percent
} from "lucide-react";

export default function GroupBuying() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const groupBuyings = [
    {
      id: 1,
      title: "Hermès Birkin 30 - Togo Leather",
      brand: "Hermès",
      originalPrice: 12500,
      groupPrice: 9800,
      savingsPercent: 22,
      currentParticipants: 147,
      targetParticipants: 200,
      timeLeft: "3 days 14 hours",
      image: "/api/placeholder/400/400",
      category: "luxury",
      description: "Authentic Hermès Birkin 30 in Togo leather, various colors available",
      minimumOrder: 1,
      maxPerPerson: 2,
      organizer: "LuxuryCollective",
      organizerRating: 4.9,
      estimatedDelivery: "6-8 weeks",
      benefits: ["Authenticity guarantee", "Free shipping", "30-day return"]
    },
    {
      id: 2,
      title: "Sustainable Cotton Basics Bundle",
      brand: "Everlane",
      originalPrice: 180,
      groupPrice: 120,
      savingsPercent: 33,
      currentParticipants: 89,
      targetParticipants: 100,
      timeLeft: "1 day 8 hours",
      image: "/api/placeholder/400/400",
      category: "sustainable",
      description: "5-piece sustainable cotton basics set including tees, tanks, and undergarments",
      minimumOrder: 1,
      maxPerPerson: 3,
      organizer: "EcoFashionHub",
      organizerRating: 4.7,
      estimatedDelivery: "2-3 weeks",
      benefits: ["Organic cotton", "Carbon neutral shipping", "Size exchange"]
    },
    {
      id: 3,
      title: "Designer Sneaker Collection",
      brand: "Golden Goose",
      originalPrice: 650,
      groupPrice: 480,
      savingsPercent: 26,
      currentParticipants: 234,
      targetParticipants: 300,
      timeLeft: "5 days 2 hours",
      image: "/api/placeholder/400/400",
      category: "sneakers",
      description: "Limited edition Golden Goose sneakers, multiple styles and sizes",
      minimumOrder: 1,
      maxPerPerson: 2,
      organizer: "SneakerSyndicate",
      organizerRating: 4.8,
      estimatedDelivery: "4-6 weeks",
      benefits: ["Authenticity verified", "Size guarantee", "Exclusive styles"]
    }
  ];

  const categories = [
    { id: "all", name: "All Categories", count: 24 },
    { id: "luxury", name: "Luxury Items", count: 8 },
    { id: "sustainable", name: "Sustainable Fashion", count: 12 },
    { id: "sneakers", name: "Sneakers", count: 6 },
    { id: "accessories", name: "Accessories", count: 15 },
    { id: "vintage", name: "Vintage Pieces", count: 9 }
  ];

  const myGroupBuys = [
    {
      id: 1,
      title: "Chanel Classic Flap Bag",
      status: "active",
      myContribution: 4800,
      participants: 156,
      target: 200,
      timeLeft: "2 days"
    },
    {
      id: 2,
      title: "Patagonia Winter Collection",
      status: "completed",
      myContribution: 320,
      savedAmount: 85,
      deliveryDate: "March 15, 2024"
    }
  ];

  const filteredGroupBuys = selectedCategory === "all" 
    ? groupBuyings 
    : groupBuyings.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Group Buying Power</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join forces with other fashion enthusiasts to unlock exclusive discounts on luxury and designer items through collective purchasing power.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">$2.4M</div>
              <div className="text-sm text-gray-600">Total Savings Generated</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">12,847</div>
              <div className="text-sm text-gray-600">Active Members</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">156</div>
              <div className="text-sm text-gray-600">Active Group Buys</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">28%</div>
              <div className="text-sm text-gray-600">Average Savings</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-black text-white'
                        : 'hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{category.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {category.count}
                      </Badge>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* My Group Buys */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>My Group Buys</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {myGroupBuys.map((buy) => (
                  <div key={buy.id} className="border-b pb-4 last:border-b-0">
                    <h4 className="font-medium text-sm mb-2">{buy.title}</h4>
                    <div className="text-xs text-gray-600 space-y-1">
                      {buy.status === 'active' ? (
                        <>
                          <div>Contribution: ${buy.myContribution.toLocaleString()}</div>
                          <div>Progress: {buy.participants}/{buy.target}</div>
                          <div>Time left: {buy.timeLeft}</div>
                        </>
                      ) : (
                        <>
                          <div>Saved: ${buy.savedAmount}</div>
                          <div>Delivered: {buy.deliveryDate}</div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredGroupBuys.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-600 text-white">
                        -{item.savingsPercent}%
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {/* Progress Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>{item.currentParticipants}/{item.targetParticipants} joined</span>
                        <span className="flex items-center">
                          <Timer className="h-4 w-4 mr-1" />
                          {item.timeLeft}
                        </span>
                      </div>
                      <Progress 
                        value={(item.currentParticipants / item.targetParticipants) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div className="text-sm text-gray-500 line-through">
                            ${item.originalPrice.toLocaleString()}
                          </div>
                          <div className="text-2xl font-bold text-green-600">
                            ${item.groupPrice.toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">
                            Save ${(item.originalPrice - item.groupPrice).toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">
                            {item.savingsPercent}% off
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Organizer Info */}
                    <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="text-sm font-medium">{item.organizer}</div>
                        <div className="flex items-center text-xs text-gray-600">
                          <Star className="h-3 w-3 mr-1 text-yellow-500" />
                          {item.organizerRating} rating
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 text-right">
                        <div>Delivery: {item.estimatedDelivery}</div>
                        <div>Max: {item.maxPerPerson} per person</div>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-4">
                      <div className="text-sm font-medium mb-2">Benefits:</div>
                      <div className="flex flex-wrap gap-1">
                        {item.benefits.map((benefit, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button className="flex-1">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Join Group Buy
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>

                    {/* Progress Stats */}
                    <div className="mt-4 grid grid-cols-3 gap-4 text-center text-xs">
                      <div>
                        <div className="font-medium">{item.currentParticipants}</div>
                        <div className="text-gray-600">Joined</div>
                      </div>
                      <div>
                        <div className="font-medium">{item.targetParticipants - item.currentParticipants}</div>
                        <div className="text-gray-600">Needed</div>
                      </div>
                      <div>
                        <div className="font-medium">{Math.round((item.currentParticipants / item.targetParticipants) * 100)}%</div>
                        <div className="text-gray-600">Complete</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* How It Works */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>How Group Buying Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <h4 className="font-medium mb-2">1. Join a Group</h4>
                    <p className="text-sm text-gray-600">Find items you want and join other buyers</p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Target className="h-6 w-6 text-green-600" />
                    </div>
                    <h4 className="font-medium mb-2">2. Reach Target</h4>
                    <p className="text-sm text-gray-600">Wait for enough people to unlock discounts</p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <DollarSign className="h-6 w-6 text-purple-600" />
                    </div>
                    <h4 className="font-medium mb-2">3. Pay Less</h4>
                    <p className="text-sm text-gray-600">Enjoy significant savings through bulk pricing</p>
                  </div>
                  <div>
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ShoppingCart className="h-6 w-6 text-orange-600" />
                    </div>
                    <h4 className="font-medium mb-2">4. Receive Items</h4>
                    <p className="text-sm text-gray-600">Get your items delivered with full guarantees</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}