import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Trophy, Heart, Upload, Eye, Share2, Crown, Star, 
  Calendar, Users, TrendingUp, Award, Camera, 
  Clock, Vote, Filter, Search, Flame, Zap
} from "lucide-react";

export default function SocialFashionChallenges() {
  const [activeTab, setActiveTab] = useState("trending");
  const [searchQuery, setSearchQuery] = useState("");

  const challenges = [
    {
      id: "challenge1",
      title: "Sustainable Summer Vibes",
      description: "Create the perfect summer look using only sustainable fashion brands",
      category: "sustainability",
      prize: "$2,500",
      participants: 1247,
      submissions: 892,
      timeLeft: "5 days",
      difficulty: "intermediate",
      tags: ["sustainable", "summer", "eco-friendly"],
      sponsor: "Patagonia",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=300&fit=crop",
      trending: true,
      featured: true
    },
    {
      id: "challenge2", 
      title: "Vintage Remix Challenge",
      description: "Style a modern look incorporating at least 3 vintage pieces",
      category: "vintage",
      prize: "$1,800",
      participants: 2156,
      submissions: 1423,
      timeLeft: "12 days",
      difficulty: "advanced",
      tags: ["vintage", "retro", "upcycling"],
      sponsor: "ThredUp",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop",
      trending: true
    },
    {
      id: "challenge3",
      title: "Monochrome Monday",
      description: "Create a stunning monochromatic outfit in any color",
      category: "styling",
      prize: "$1,200",
      participants: 3421,
      submissions: 2876,
      timeLeft: "2 days",
      difficulty: "beginner",
      tags: ["monochrome", "color", "minimalist"],
      sponsor: "COS",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=300&fit=crop"
    },
    {
      id: "challenge4",
      title: "Budget Boss Babe",
      description: "Create a luxury-looking outfit for under $100",
      category: "budget",
      prize: "$2,000",
      participants: 4532,
      submissions: 3245,
      timeLeft: "8 days",
      difficulty: "intermediate",
      tags: ["budget", "affordable", "styling"],
      sponsor: "H&M",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop",
      trending: true
    }
  ];

  const topSubmissions = [
    {
      id: "sub1",
      challengeId: "challenge1",
      user: {
        username: "StyleQueen23",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop",
        verified: true,
        followers: 12400
      },
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop",
      votes: 2847,
      views: 15620,
      description: "Thrifted denim jacket with organic cotton dress and recycled accessories ♻️",
      timeAgo: "2 hours ago",
      trending: true,
      featured: true
    },
    {
      id: "sub2",
      challengeId: "challenge2",
      user: {
        username: "VintageVibes",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        verified: false,
        followers: 8900
      },
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=400&fit=crop",
      votes: 1923,
      views: 11240,
      description: "70s blazer + 90s mom jeans + modern accessories = perfection",
      timeAgo: "4 hours ago"
    },
    {
      id: "sub3",
      challengeId: "challenge3",
      user: {
        username: "MinimalMood",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        verified: true,
        followers: 22100
      },
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=400&fit=crop",
      votes: 3156,
      views: 18750,
      description: "All black everything - sleek, sophisticated, and timeless",
      timeAgo: "6 hours ago",
      trending: true
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-700";
      case "intermediate": return "bg-yellow-100 text-yellow-700";
      case "advanced": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "sustainability": return <Zap className="h-4 w-4" />;
      case "vintage": return <Clock className="h-4 w-4" />;
      case "styling": return <Star className="h-4 w-4" />;
      case "budget": return <Trophy className="h-4 w-4" />;
      default: return <Award className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 text-black">
            Fashion Challenges
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join weekly challenges, showcase your creativity, compete with fashion enthusiasts worldwide, and win amazing prizes
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-4">
              <Trophy className="h-8 w-8 mx-auto mb-2 text-black" />
              <div className="text-2xl font-bold text-black">24</div>
              <div className="text-sm text-gray-600">Active Challenges</div>
            </CardContent>
          </Card>
          <Card className="text-center bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-4">
              <Users className="h-8 w-8 mx-auto mb-2 text-black" />
              <div className="text-2xl font-bold text-black">127K</div>
              <div className="text-sm text-gray-600">Participants</div>
            </CardContent>
          </Card>
          <Card className="text-center bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-4">
              <Award className="h-8 w-8 mx-auto mb-2 text-black" />
              <div className="text-2xl font-bold text-black">$85K</div>
              <div className="text-sm text-gray-600">Total Prizes</div>
            </CardContent>
          </Card>
          <Card className="text-center bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <CardContent className="p-4">
              <Flame className="h-8 w-8 mx-auto mb-2 text-black" />
              <div className="text-2xl font-bold text-black">892</div>
              <div className="text-sm text-gray-600">New Today</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    placeholder="Search challenges by name, category, or sponsor..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-2 border-black focus:border-black focus:ring-0"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-black hover:text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="border-2 border-black hover:bg-black hover:text-white">
                  Sort by Prize
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4">
            <TabsTrigger value="trending">🔥 Trending</TabsTrigger>
            <TabsTrigger value="new">✨ New</TabsTrigger>
            <TabsTrigger value="ending">⏰ Ending Soon</TabsTrigger>
            <TabsTrigger value="winners">🏆 Winners</TabsTrigger>
          </TabsList>

          <TabsContent value="trending" className="space-y-6">
            {/* Featured Challenge */}
            <Card className="overflow-hidden bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Badge className="bg-black text-white border border-black">Featured</Badge>
                      <Badge className="bg-white text-black border-2 border-black">$2,500 Prize</Badge>
                    </div>
                    <h2 className="text-3xl font-bold mb-4 text-black">Sustainable Summer Vibes</h2>
                    <p className="text-gray-700 mb-6 text-lg">
                      Create the perfect summer look using only sustainable fashion brands. 
                      Show the world that eco-friendly can be effortlessly chic.
                    </p>
                    <div className="flex items-center space-x-6 mb-6 text-black">
                      <div className="flex items-center">
                        <Users className="h-5 w-5 mr-2" />
                        <span>1,247 participants</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        <span>5 days left</span>
                      </div>
                    </div>
                    <Button size="lg" className="bg-black text-white hover:bg-gray-800 border-2 border-black">
                      <Upload className="h-5 w-5 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=600&fit=crop"
                      alt="Featured Challenge"
                      className="rounded-lg shadow-2xl"
                    />
                    <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                      892 submissions
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Challenge Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.slice(1).map((challenge) => (
                <Card key={challenge.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={challenge.image}
                      alt={challenge.title}
                      className="w-full h-48 object-cover"
                    />
                    {challenge.trending && (
                      <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                        <Flame className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {challenge.timeLeft}
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className={getDifficultyColor(challenge.difficulty)}>
                        {challenge.difficulty}
                      </Badge>
                      <div className="flex items-center text-green-600 font-bold">
                        <Trophy className="h-4 w-4 mr-1" />
                        {challenge.prize}
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2">{challenge.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{challenge.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-1" />
                        {challenge.participants.toLocaleString()}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Upload className="h-4 w-4 mr-1" />
                        {challenge.submissions.toLocaleString()}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {challenge.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">by {challenge.sponsor}</span>
                      <Button size="sm">
                        Join Challenge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new" className="space-y-6">
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">New Challenges Coming Soon</h3>
              <p className="text-gray-600">Fresh challenges are added every Monday. Check back soon!</p>
            </div>
          </TabsContent>

          <TabsContent value="ending" className="space-y-6">
            <div className="text-center py-12">
              <Clock className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">Hurry! These Challenges End Soon</h3>
              <p className="text-gray-600">Don't miss out on these final opportunities to win big!</p>
            </div>
          </TabsContent>

          <TabsContent value="winners" className="space-y-6">
            <div className="text-center py-12">
              <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">Hall of Fame</h3>
              <p className="text-gray-600">Celebrating our most creative and inspiring challenge winners!</p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Top Submissions */}
        <Card className="mt-8 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-black" />
              Trending Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topSubmissions.map((submission) => (
                <Card key={submission.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={submission.image}
                      alt="Submission"
                      className="w-full h-64 object-cover"
                    />
                    {submission.featured && (
                      <Badge className="absolute top-3 left-3 bg-purple-500 text-white">
                        <Crown className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={submission.user.avatar} />
                        <AvatarFallback>{submission.user.username[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-sm">{submission.user.username}</span>
                          {submission.user.verified && <Crown className="h-4 w-4 text-yellow-500" />}
                        </div>
                        <span className="text-xs text-gray-500">{submission.user.followers.toLocaleString()} followers</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-3">{submission.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1 text-red-500" />
                          {submission.votes.toLocaleString()}
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {submission.views.toLocaleString()}
                        </div>
                      </div>
                      <span>{submission.timeAgo}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Heart className="h-4 w-4 mr-1" />
                        Vote
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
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