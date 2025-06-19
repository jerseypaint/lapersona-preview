import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Camera, Users, Trophy, Zap, Crown, Flame } from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function SocialFeed() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isPosting, setIsPosting] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");

  const { data: feedData, isLoading } = useQuery({
    queryKey: ["/api/social-feed"],
    enabled: isAuthenticated,
  });

  const { data: trendingInfluencers } = useQuery({
    queryKey: ["/api/trending-influencers"],
    enabled: isAuthenticated,
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      await apiRequest("/api/social-feed", {
        method: "POST",
        body: JSON.stringify(postData),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-feed"] });
      setIsPosting(false);
      toast({
        title: "Post shared successfully!",
        description: "Your style inspiration is now live.",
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
        description: "Failed to share post.",
        variant: "destructive",
      });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: number) => {
      await apiRequest(`/api/social-feed/${postId}/like`, { method: "POST" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-feed"] });
    },
  });

  const mockPosts = [
    {
      id: 1,
      user: { name: "Isabella Rodriguez", avatar: "", verified: true, followers: "2.1M" },
      content: "Obsessed with this vintage Hermès find! Sometimes the best pieces are waiting to be rediscovered 💫",
      images: ["/api/placeholder/400/600"],
      likes: 12847,
      comments: 234,
      shares: 89,
      timeAgo: "2h",
      tags: ["#VintageHermes", "#SustainableFashion", "#LuxuryFinds"],
      outfit: {
        items: ["Hermès Vintage Scarf", "Zara Black Blazer", "Gianvito Rossi Pumps"],
        totalValue: "$3,200"
      }
    },
    {
      id: 2,
      user: { name: "Marcus Chen", avatar: "", verified: false, followers: "89K" },
      content: "Street style inspiration from Milan Fashion Week. The future is sustainable luxury ✨",
      images: ["/api/placeholder/400/500"],
      likes: 5643,
      comments: 127,
      shares: 45,
      timeAgo: "4h",
      tags: ["#MilanFashionWeek", "#StreetStyle", "#MensFashion"],
      outfit: {
        items: ["Stone Island Jacket", "Acne Studios Jeans", "Common Projects Sneakers"],
        totalValue: "$1,850"
      }
    },
    {
      id: 3,
      user: { name: "Sophia Laurent", avatar: "", verified: true, followers: "5.7M" },
      content: "Channeling 90s minimalism with a modern twist. Sometimes less really is more 🖤",
      images: ["/api/placeholder/400/550"],
      likes: 28934,
      comments: 456,
      shares: 178,
      timeAgo: "6h",
      tags: ["#90sMinimalism", "#ModernClassic", "#AllBlackEverything"],
      outfit: {
        items: ["The Row Blazer", "COS Trousers", "Bottega Veneta Bag"],
        totalValue: "$4,500"
      }
    }
  ];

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
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="feed" className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="feed">Feed</TabsTrigger>
                <TabsTrigger value="trending">Trending</TabsTrigger>
                <TabsTrigger value="challenges">Challenges</TabsTrigger>
              </TabsList>
              
              <Dialog open={isPosting} onOpenChange={setIsPosting}>
                <DialogTrigger asChild>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    <Camera className="h-4 w-4 mr-2" />
                    Share Style
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Share Your Style</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed">
                      <div className="text-center">
                        <Camera className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-600">Upload your outfit photo</p>
                      </div>
                    </div>
                    <Textarea placeholder="Share your style story..." className="min-h-20" />
                    <Input placeholder="Add tags (e.g., #streetstyle #luxury)" />
                    <Button 
                      onClick={() => createPostMutation.mutate({})}
                      disabled={createPostMutation.isPending}
                      className="w-full"
                    >
                      Share with Community
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <TabsContent value="feed" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {mockPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback>{post.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center space-x-1">
                                <span className="font-semibold">{post.user.name}</span>
                                {post.user.verified && <Crown className="h-4 w-4 text-yellow-500" />}
                              </div>
                              <p className="text-sm text-gray-600">{post.user.followers} followers • {post.timeAgo}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Follow</Button>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="mb-4">{post.content}</p>
                        
                        <div className="aspect-[4/5] bg-gray-100 rounded-lg mb-4 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                          <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-medium">Outfit Details</p>
                                <p className="text-xs opacity-90">Total Value: {post.outfit.totalValue}</p>
                              </div>
                              <Button size="sm" variant="secondary" className="text-black">
                                Shop Look
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => likePostMutation.mutate(post.id)}
                              className="flex items-center space-x-2"
                            >
                              <Heart className="h-4 w-4" />
                              <span>{post.likes.toLocaleString()}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                              <MessageCircle className="h-4 w-4" />
                              <span>{post.comments}</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                              <Share2 className="h-4 w-4" />
                              <span>{post.shares}</span>
                            </Button>
                          </div>
                          <Button variant="outline" size="sm">Save</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="space-y-6">
                  {/* Trending Influencers */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <Flame className="h-5 w-5 text-orange-500" />
                        <span className="font-semibold">Trending Creators</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { name: "Emma Thompson", handle: "@emmastyle", followers: "1.2M", growth: "+15%" },
                        { name: "David Kim", handle: "@davidfits", followers: "890K", growth: "+12%" },
                        { name: "Aria Santos", handle: "@ariafashion", followers: "2.1M", growth: "+8%" },
                      ].map((creator, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{creator.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{creator.name}</p>
                              <p className="text-xs text-gray-600">{creator.followers}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary" className="text-xs text-green-600">
                              {creator.growth}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Style Challenges */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <span className="font-semibold">Weekly Challenges</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { name: "Monochrome Monday", participants: "12.3K", prize: "$500 shopping credit" },
                        { name: "Sustainable Style", participants: "8.7K", prize: "Featured on homepage" },
                        { name: "Vintage Vibes", participants: "15.2K", prize: "Brand collaboration" },
                      ].map((challenge, i) => (
                        <div key={i} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">{challenge.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {challenge.participants}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">Prize: {challenge.prize}</p>
                          <Button size="sm" variant="outline" className="w-full">
                            Join Challenge
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Hashtags */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <Zap className="h-5 w-5 text-blue-500" />
                        <span className="font-semibold">Trending Now</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "#CopenhageFashionWeek",
                          "#SustainableLuxury", 
                          "#VintageGucci",
                          "#StreetStyleNYC",
                          "#MinimalistChic",
                          "#ColorBlocking"
                        ].map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs cursor-pointer hover:bg-gray-100">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trending" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <Card key={i} className="group cursor-pointer hover:shadow-lg transition-shadow">
                    <div className="aspect-[3/4] bg-gray-100 rounded-t-lg relative overflow-hidden">
                      <div className="absolute top-3 left-3 z-10">
                        <Badge className="bg-red-500 text-white">
                          <Flame className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      </div>
                      <div className="absolute bottom-3 right-3 z-10">
                        <Button size="sm" variant="secondary">
                          <Heart className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">@username</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Viral outfit inspiration</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>2.1M views</span>
                        <span>6h ago</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="challenges" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Sustainable Style Challenge",
                    description: "Show how you style second-hand and eco-friendly pieces",
                    prize: "$1000 sustainable fashion voucher",
                    participants: "25.6K",
                    timeLeft: "3 days",
                    image: "/api/placeholder/400/200"
                  },
                  {
                    title: "Monochrome Mastery",
                    description: "Create stunning single-color outfits that make a statement",
                    prize: "Featured in our magazine + $500",
                    participants: "18.3K",
                    timeLeft: "1 week",
                    image: "/api/placeholder/400/200"
                  },
                  {
                    title: "Vintage Revival",
                    description: "Bring vintage pieces into modern styling",
                    prize: "Collaboration with top vintage brand",
                    participants: "31.2K",
                    timeLeft: "5 days",
                    image: "/api/placeholder/400/200"
                  },
                  {
                    title: "Accessory Spotlight",
                    description: "Show how accessories can transform any outfit",
                    prize: "$750 accessory shopping spree",
                    participants: "12.8K",
                    timeLeft: "2 weeks",
                    image: "/api/placeholder/400/200"
                  }
                ].map((challenge, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-[2/1] bg-gray-100" />
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{challenge.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {challenge.participants} participants
                          </Badge>
                        </div>
                        <Badge variant="secondary">
                          {challenge.timeLeft} left
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-4">{challenge.description}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Prize:</p>
                          <p className="text-sm text-gray-600">{challenge.prize}</p>
                        </div>
                        <Button>Join Challenge</Button>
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