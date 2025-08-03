import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, Filter, Users, Verified, TrendingUp, 
  Star, Crown, Sparkles, Heart, MessageCircle
} from "lucide-react";

interface Creator {
  username: string;
  name: string;
  followers: string;
  category: string;
  verified: boolean;
  profileImage?: string;
  bio?: string;
  posts?: number;
  engagement?: number;
}

export default function CreatorDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock data for creators
  const creators: Creator[] = [
    { username: "bella_style", name: "Bella Hadid", followers: "58.2M", category: "Luxury Fashion", verified: true, posts: 2341, engagement: 8.2 },
    { username: "kendallj", name: "Kendall Jenner", followers: "294M", category: "Model & Style", verified: true, posts: 1823, engagement: 12.5 },
    { username: "zendaya", name: "Zendaya", followers: "184M", category: "Fashion Icon", verified: true, posts: 987, engagement: 15.3 },
    { username: "gigihadid", name: "Gigi Hadid", followers: "78.5M", category: "Supermodel", verified: true, posts: 1456, engagement: 9.7 },
    { username: "haileybieber", name: "Hailey Bieber", followers: "52.1M", category: "Beauty & Fashion", verified: true, posts: 2103, engagement: 11.2 },
    { username: "kimkardashian", name: "Kim Kardashian", followers: "364M", category: "Business & Fashion", verified: true, posts: 5234, engagement: 7.8 },
    { username: "arianagrande", name: "Ariana Grande", followers: "380M", category: "Music & Style", verified: true, posts: 892, engagement: 18.9 },
    { username: "selenagomez", name: "Selena Gomez", followers: "429M", category: "Entertainment", verified: true, posts: 1234, engagement: 14.6 },
    { username: "dualipa", name: "Dua Lipa", followers: "88.3M", category: "Music Fashion", verified: true, posts: 678, engagement: 16.2 },
    { username: "emrata", name: "Emily Ratajkowski", followers: "30.1M", category: "Model & Author", verified: true, posts: 2890, engagement: 6.4 },
    { username: "chiara", name: "Chiara Ferragni", followers: "29.5M", category: "Fashion Blogger", verified: true, posts: 12456, engagement: 4.8 },
    { username: "aimee_song", name: "Aimee Song", followers: "5.8M", category: "Fashion Influencer", verified: true, posts: 8934, engagement: 3.2 },
    { username: "camila_coelho", name: "Camila Coelho", followers: "9.6M", category: "Beauty Creator", verified: true, posts: 4567, engagement: 5.1 },
    { username: "alexachung", name: "Alexa Chung", followers: "5.5M", category: "Style Icon", verified: true, posts: 3421, engagement: 4.3 },
    { username: "oliviaculpo", name: "Olivia Culpo", followers: "5.3M", category: "Fashion & Lifestyle", verified: true, posts: 2145, engagement: 7.9 },
  ];

  const categories = ["all", "Luxury Fashion", "Model & Style", "Fashion Icon", "Beauty & Fashion", "Music & Style", "Fashion Blogger", "Fashion Influencer"];

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         creator.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || creator.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-6 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">Creator Directory</h1>
          <p className="text-gray-600">Discover and connect with top fashion creators</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Creators</p>
                  <p className="text-2xl font-bold">{creators.length}</p>
                </div>
                <Users className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Verified Creators</p>
                  <p className="text-2xl font-bold">{creators.filter(c => c.verified).length}</p>
                </div>
                <Verified className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500 to-teal-500 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Followers</p>
                  <p className="text-2xl font-bold">2.3B+</p>
                </div>
                <Heart className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Avg Engagement</p>
                  <p className="text-2xl font-bold">10.2%</p>
                </div>
                <TrendingUp className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creators by name or username..."
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>
          </div>
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Creator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCreators.map((creator) => (
            <Link
              key={creator.username}
              href={`/creator/${creator.username}`}
              className="block hover:transform hover:scale-105 transition-transform"
            >
              <Card className="bg-white hover:shadow-xl transition-shadow h-full">
                <CardContent className="p-6">
                  {/* Profile Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-xl">
                        {creator.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="font-semibold text-lg">{creator.name}</h3>
                          {creator.verified && (
                            <Verified className="h-4 w-4 text-blue-500 fill-current" />
                          )}
                        </div>
                        <p className="text-sm text-gray-500">@{creator.username}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Followers</span>
                      <span className="font-semibold">{creator.followers}</span>
                    </div>
                    {creator.posts && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Posts</span>
                        <span className="font-semibold">{creator.posts.toLocaleString()}</span>
                      </div>
                    )}
                    {creator.engagement && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Engagement</span>
                        <span className="font-semibold text-green-600">{creator.engagement}%</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Category Badge */}
                  <Badge className="bg-purple-100 text-purple-700 mb-4">
                    {creator.category}
                  </Badge>
                  
                  {/* Action Button */}
                  <Button 
                    className="w-full bg-black text-white hover:bg-gray-800"
                    size="sm"
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}