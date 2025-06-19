import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  TrendingUp, 
  Globe, 
  Music, 
  Gamepad2, 
  Film, 
  Sparkles, 
  Zap,
  Hash,
  Users,
  Calendar,
  MapPin,
  Star,
  Heart,
  Share2,
  Play,
  Volume2,
  Camera,
  Mic
} from "lucide-react";

export default function CulturalTrends() {
  const [selectedTrend, setSelectedTrend] = useState("viral-fashion");

  const culturalTrends = [
    {
      id: "viral-fashion",
      title: "Viral Fashion Challenges",
      category: "Social Media",
      popularity: 98,
      growth: "+245%",
      platform: "TikTok",
      hashtag: "#OutfitChallenge",
      participants: "2.3M",
      description: "Users recreate celebrity looks with budget-friendly alternatives",
      color: "bg-pink-100 text-pink-700",
      icon: TrendingUp
    },
    {
      id: "gaming-fashion",
      title: "Gaming Aesthetic",
      category: "Gaming Culture",
      popularity: 92,
      growth: "+189%",
      platform: "Twitch",
      hashtag: "#GamerFit",
      participants: "1.8M",
      description: "Fashion inspired by gaming characters and esports culture",
      color: "bg-purple-100 text-purple-700",
      icon: Gamepad2
    },
    {
      id: "music-video-looks",
      title: "Music Video Recreations",
      category: "Music Culture",
      popularity: 89,
      growth: "+156%",
      platform: "Instagram",
      hashtag: "#MVRecreate",
      participants: "1.2M",
      description: "Recreating iconic music video outfits and styling",
      color: "bg-green-100 text-green-700",
      icon: Music
    },
    {
      id: "anime-fashion",
      title: "Anime-Core Fashion",
      category: "Pop Culture",
      popularity: 87,
      growth: "+203%",
      platform: "Pinterest",
      hashtag: "#AnimeCore",
      participants: "950K",
      description: "Real-world interpretations of anime character fashion",
      color: "bg-blue-100 text-blue-700",
      icon: Sparkles
    },
    {
      id: "movie-cosplay",
      title: "Cinematic Cosplay",
      category: "Film Culture",
      popularity: 85,
      growth: "+134%",
      platform: "YouTube",
      hashtag: "#MovieFit",
      participants: "780K",
      description: "High-fashion interpretations of movie character looks",
      color: "bg-yellow-100 text-yellow-700",
      icon: Film
    }
  ];

  const viralChallenges = [
    {
      id: "1",
      title: "Celebrity Dupe Challenge",
      creator: "@fashionfinds",
      views: "12.4M",
      likes: "2.1M",
      trend: "Find affordable versions of celebrity outfits",
      difficulty: "Easy",
      timeToComplete: "30 mins",
      requiredItems: ["Basic wardrobe", "Thrift finds", "Accessories"]
    },
    {
      id: "2",
      title: "Aesthetic Transformation",
      creator: "@styleswitch",
      views: "8.7M",
      likes: "1.5M",
      trend: "Transform your entire aesthetic in 24 hours",
      difficulty: "Hard",
      timeToComplete: "1 day",
      requiredItems: ["New clothes", "Makeup", "Hair styling"]
    },
    {
      id: "3",
      title: "Thrift Flip Battle",
      creator: "@upcycleking",
      views: "15.2M",
      likes: "3.2M",
      trend: "Transform thrifted pieces into high-fashion looks",
      difficulty: "Medium",
      timeToComplete: "2 hours",
      requiredItems: ["Thrift items", "Sewing kit", "Creativity"]
    }
  ];

  const culturalMovements = [
    {
      name: "Dark Academia Revival",
      influence: "Literature & Education",
      keyPieces: ["Blazers", "Pleated skirts", "Oxford shoes", "Vintage books"],
      colors: ["Brown", "Beige", "Dark green", "Burgundy"],
      platforms: ["TikTok", "Pinterest", "Tumblr"],
      growth: "+180%"
    },
    {
      name: "Y2K Cyber Fashion",
      influence: "Technology & Nostalgia",
      keyPieces: ["Metallic fabrics", "Holographic accessories", "Platform shoes"],
      colors: ["Silver", "Neon pink", "Electric blue", "Holographic"],
      platforms: ["Instagram", "TikTok", "Twitter"],
      growth: "+225%"
    },
    {
      name: "Cottagecore Aesthetic",
      influence: "Rural Life & Sustainability",
      keyPieces: ["Floral dresses", "Cardigans", "Aprons", "Straw hats"],
      colors: ["Sage green", "Cream", "Dusty rose", "Lavender"],
      platforms: ["Pinterest", "Instagram", "YouTube"],
      growth: "+145%"
    }
  ];

  const currentTrend = culturalTrends.find(trend => trend.id === selectedTrend);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cultural Fashion Trends</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover and participate in the latest fashion movements from social media, gaming, music, and pop culture.
          </p>
        </div>

        {/* Trending Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Trending Now
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {culturalTrends.map((trend) => (
                <div
                  key={trend.id}
                  className={`cursor-pointer p-3 rounded-lg border transition-all ${
                    selectedTrend === trend.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedTrend(trend.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <trend.icon className="h-4 w-4" />
                    <Badge className={trend.color}>
                      {trend.growth}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{trend.title}</h4>
                  <p className="text-xs text-gray-600 mb-2">{trend.category}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{trend.platform}</span>
                    <span className="font-medium">{trend.participants}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Content */}
          <Card className="lg:col-span-3">
            <CardContent className="p-6">
              {currentTrend && (
                <>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{currentTrend.title}</h2>
                      <p className="text-gray-600 mb-4">{currentTrend.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Globe className="h-4 w-4 mr-1" />
                          {currentTrend.platform}
                        </div>
                        <div className="flex items-center">
                          <Hash className="h-4 w-4 mr-1" />
                          {currentTrend.hashtag}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {currentTrend.participants} participants
                        </div>
                      </div>
                    </div>
                    <Badge className={`${currentTrend.color} text-lg px-3 py-1`}>
                      {currentTrend.popularity}% Popular
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 mb-6">
                    <Button className="bg-black text-white">
                      <Play className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                    <Button variant="outline">
                      <Camera className="h-4 w-4 mr-2" />
                      Upload Look
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Trend
                    </Button>
                  </div>

                  {/* Trend Visualization */}
                  <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-lg p-6 mb-6">
                    <div className="text-center">
                      <div className="text-4xl mb-4">📈</div>
                      <h3 className="text-xl font-semibold mb-2">Trend Growth</h3>
                      <div className="text-3xl font-bold text-green-600 mb-2">{currentTrend.growth}</div>
                      <p className="text-sm text-gray-600">Growth in the last 30 days</p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Viral Challenges */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              Viral Fashion Challenges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              {viralChallenges.map((challenge) => (
                <Card key={challenge.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gradient-to-br from-black to-gray-800 text-white p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-white border-white">
                        Viral
                      </Badge>
                      <div className="flex items-center text-sm">
                        <Play className="h-4 w-4 mr-1" />
                        {challenge.views}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{challenge.title}</h3>
                    <p className="text-white/80 text-sm">{challenge.trend}</p>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Creator:</span>
                        <span className="font-medium">{challenge.creator}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Difficulty:</span>
                        <Badge variant="outline" className="text-xs">
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Time:</span>
                        <span className="font-medium">{challenge.timeToComplete}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Likes:</span>
                        <div className="flex items-center">
                          <Heart className="h-3 w-3 mr-1 text-red-500" />
                          {challenge.likes}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <p className="text-xs text-gray-600 mb-2">Required Items:</p>
                      <div className="flex flex-wrap gap-1">
                        {challenge.requiredItems.map((item, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Button className="w-full mt-4">
                      Join Challenge
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cultural Movements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              Cultural Fashion Movements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              {culturalMovements.map((movement, index) => (
                <Card key={index} className="border-2 border-gray-100 hover:border-gray-300 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">{movement.name}</h3>
                      <Badge className="bg-green-100 text-green-700">
                        {movement.growth}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">
                      <strong>Influenced by:</strong> {movement.influence}
                    </p>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Key Pieces:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.keyPieces.map((piece, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {piece}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Color Palette:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.colors.map((color, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs font-medium text-gray-700 mb-1">Popular On:</p>
                        <div className="flex flex-wrap gap-1">
                          {movement.platforms.map((platform, i) => (
                            <Badge key={i} className="bg-blue-100 text-blue-700 text-xs">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full mt-4">
                      Explore Movement
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}