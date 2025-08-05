import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, Filter, Users, Verified, TrendingUp, 
  Star, Crown, Sparkles, Heart, MessageCircle, MapPin, Calendar, X
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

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
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [filters, setFilters] = useState({
    followerRange: [0, 500], // in millions
    engagementRange: [0, 20], // percentage
    location: "",
    verifiedOnly: false,
    collaborationTypes: [] as string[],
    priceRange: [0, 100000], // in dollars
    languages: [] as string[],
    contentTypes: [] as string[],
    joinedDate: "",
    minPosts: 0
  });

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

  // Filter options
  const collaborationTypes = ["Brand Partnerships", "Product Reviews", "Sponsored Posts", "Event Appearances", "Ambassador Program", "Content Creation", "Photography", "Video Content"];
  const languages = ["English", "Spanish", "French", "Italian", "German", "Portuguese", "Japanese", "Korean", "Mandarin", "Arabic"];
  const contentTypes = ["Fashion", "Beauty", "Lifestyle", "Travel", "Fitness", "Food", "Tech", "Art", "Music", "Photography"];
  const locations = ["New York", "Los Angeles", "London", "Paris", "Milan", "Tokyo", "São Paulo", "Sydney", "Toronto", "Dubai"];

  // Reset filters function
  const resetFilters = () => {
    setFilters({
      followerRange: [0, 500],
      engagementRange: [0, 20],
      location: "",
      verifiedOnly: false,
      collaborationTypes: [],
      priceRange: [0, 100000],
      languages: [],
      contentTypes: [],
      joinedDate: "",
      minPosts: 0
    });
  };

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         creator.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || creator.category === selectedCategory;
    
    // Convert follower string to number for comparison
    const followerCount = parseFloat(creator.followers.replace(/[^\d.]/g, ''));
    const matchesFollowers = followerCount >= filters.followerRange[0] && followerCount <= filters.followerRange[1];
    
    const matchesEngagement = !creator.engagement || 
      (creator.engagement >= filters.engagementRange[0] && creator.engagement <= filters.engagementRange[1]);
    
    const matchesVerified = !filters.verifiedOnly || creator.verified;
    
    const matchesPosts = !creator.posts || creator.posts >= filters.minPosts;
    
    return matchesSearch && matchesCategory && matchesFollowers && matchesEngagement && matchesVerified && matchesPosts;
  });

  return (
    <div className="min-h-screen bg-white pt-6 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">Creator Directory</h1>
          <p className="text-gray-600">Discover and connect with top fashion creators</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-white border-2 border-black">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Creators</p>
                  <p className="text-2xl font-bold text-black">{creators.length}</p>
                </div>
                <Users className="h-8 w-8 text-black" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-2 border-black">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Verified Creators</p>
                  <p className="text-2xl font-bold text-black">{creators.filter(c => c.verified).length}</p>
                </div>
                <Verified className="h-8 w-8 text-black" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-2 border-black">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Followers</p>
                  <p className="text-2xl font-bold text-black">2.3B+</p>
                </div>
                <Heart className="h-8 w-8 text-black" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-white border-2 border-black">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Engagement</p>
                  <p className="text-2xl font-bold text-black">10.2%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-black" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="bg-white border-2 border-black rounded-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creators by name or username..."
                className="pl-10 border-black text-black"
              />
            </div>
            <div className="flex gap-2">
              <Dialog open={showFilters} onOpenChange={setShowFilters}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 border-black text-black"
                  >
                    <Filter className="h-4 w-4" />
                    Filters
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white border-2 border-black max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-black text-xl">Advanced Creator Filters</DialogTitle>
                  </DialogHeader>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                    {/* Follower Range */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Follower Range (Millions)
                      </Label>
                      <Slider
                        value={filters.followerRange}
                        onValueChange={(value) => setFilters({...filters, followerRange: value})}
                        max={500}
                        min={0}
                        step={5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{filters.followerRange[0]}M</span>
                        <span>{filters.followerRange[1]}M</span>
                      </div>
                    </div>

                    {/* Engagement Range */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Engagement Rate (%)
                      </Label>
                      <Slider
                        value={filters.engagementRange}
                        onValueChange={(value) => setFilters({...filters, engagementRange: value})}
                        max={20}
                        min={0}
                        step={0.5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{filters.engagementRange[0]}%</span>
                        <span>{filters.engagementRange[1]}%</span>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Location
                      </Label>
                      <Select value={filters.location} onValueChange={(value) => setFilters({...filters, location: value})}>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="">All Locations</SelectItem>
                          {locations.map((location) => (
                            <SelectItem key={location} value={location}>{location}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Price Range */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium flex items-center gap-2">
                        <Star className="h-4 w-4" />
                        Price Range (USD)
                      </Label>
                      <Slider
                        value={filters.priceRange}
                        onValueChange={(value) => setFilters({...filters, priceRange: value})}
                        max={100000}
                        min={0}
                        step={1000}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>${filters.priceRange[0].toLocaleString()}</span>
                        <span>${filters.priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Minimum Posts */}
                    <div className="space-y-3">
                      <Label className="text-black font-medium flex items-center gap-2">
                        <MessageCircle className="h-4 w-4" />
                        Minimum Posts
                      </Label>
                      <Input
                        type="number"
                        value={filters.minPosts}
                        onChange={(e) => setFilters({...filters, minPosts: Number(e.target.value)})}
                        className="border-black"
                        min={0}
                      />
                    </div>

                    {/* Verified Only */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="verified"
                          checked={filters.verifiedOnly}
                          onCheckedChange={(checked) => setFilters({...filters, verifiedOnly: !!checked})}
                        />
                        <Label htmlFor="verified" className="text-black font-medium flex items-center gap-2">
                          <Verified className="h-4 w-4" />
                          Verified Creators Only
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Collaboration Types */}
                  <div className="space-y-3">
                    <Label className="text-black font-medium">Collaboration Types</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {collaborationTypes.map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={type}
                            checked={filters.collaborationTypes.includes(type)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setFilters({...filters, collaborationTypes: [...filters.collaborationTypes, type]});
                              } else {
                                setFilters({...filters, collaborationTypes: filters.collaborationTypes.filter(t => t !== type)});
                              }
                            }}
                          />
                          <Label htmlFor={type} className="text-sm text-black">{type}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="space-y-3">
                    <Label className="text-black font-medium">Languages</Label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                      {languages.map((language) => (
                        <div key={language} className="flex items-center space-x-2">
                          <Checkbox
                            id={language}
                            checked={filters.languages.includes(language)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setFilters({...filters, languages: [...filters.languages, language]});
                              } else {
                                setFilters({...filters, languages: filters.languages.filter(l => l !== language)});
                              }
                            }}
                          />
                          <Label htmlFor={language} className="text-sm text-black">{language}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Content Types */}
                  <div className="space-y-3">
                    <Label className="text-black font-medium">Content Types</Label>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                      {contentTypes.map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={type}
                            checked={filters.contentTypes.includes(type)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setFilters({...filters, contentTypes: [...filters.contentTypes, type]});
                              } else {
                                setFilters({...filters, contentTypes: filters.contentTypes.filter(t => t !== type)});
                              }
                            }}
                          />
                          <Label htmlFor={type} className="text-sm text-black">{type}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between pt-4 border-t border-gray-200">
                    <Button
                      variant="outline"
                      onClick={resetFilters}
                      className="border-black text-black"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Reset Filters
                    </Button>
                    <Button
                      onClick={() => setShowFilters(false)}
                      className="bg-black text-white"
                    >
                      Apply Filters ({filteredCreators.length} results)
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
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
                className={selectedCategory === category ? "bg-black text-white border-black" : "border-black text-black"}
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
              className="block"
            >
              <Card className="bg-white border-2 border-black h-full">
                <CardContent className="p-6">
                  {/* Profile Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center text-white font-bold text-xl">
                        {creator.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="font-semibold text-lg text-black">{creator.name}</h3>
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
                      <span className="font-semibold text-black">{creator.followers}</span>
                    </div>
                    {creator.posts && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Posts</span>
                        <span className="font-semibold text-black">{creator.posts.toLocaleString()}</span>
                      </div>
                    )}
                    {creator.engagement && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Engagement</span>
                        <span className="font-semibold text-black">{creator.engagement}%</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Category Badge */}
                  <Badge className="bg-gray-100 text-black border border-black mb-4">
                    {creator.category}
                  </Badge>
                  
                  {/* Action Button */}
                  <Button 
                    className="w-full bg-black text-white border-black"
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