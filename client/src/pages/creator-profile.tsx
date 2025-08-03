import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, ChevronRight, Plus, Edit, Camera, Video, Image,
  Gift, Sparkles, TrendingUp, Star, Eye, Lock, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy
} from "lucide-react";
import { motion } from "framer-motion";

interface CreatorProfile {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  bio: string;
  profileImage: string;
  coverImage?: string;
  category: string;
  isVerified: boolean;
  followerCount: number;
  followingCount: number;
  postCount: number;
  tokenSymbol?: string;
  walletAddress?: string;
  website?: string;
  socialLinks?: any;
  joinedAt: string;
}

interface CreatorPost {
  id: string;
  creatorId: string;
  type: "photo" | "video" | "text";
  content: string;
  media?: string[];
  likeCount: number;
  commentCount: number;
  shareCount: number;
  saveCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
}

interface CreatorToken {
  id: string;
  creatorId: string;
  name: string;
  symbol: string;
  totalSupply: number;
  priceUsd: number;
  marketCap: number;
  holdersCount: number;
  tradingVolume24h: number;
  priceChange24h: number;
}

export default function CreatorProfilePage() {
  const { username } = useParams();
  const [, setLocation] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({ type: "text", content: "", media: [] });
  
  // Fetch creator profile
  const { data: profile, isLoading: profileLoading } = useQuery<CreatorProfile | null>({
    queryKey: ["/api/creators/profile", username],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/creators/profile/${username}`);
      return response as CreatorProfile;
    },
    enabled: !!username
  });
  
  // Fetch creator posts
  const { data: posts = [] } = useQuery<CreatorPost[]>({
    queryKey: ["/api/creators/posts", username],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/creators/profile/${username}/posts`);
      return response as CreatorPost[];
    },
    enabled: !!username
  });
  
  // Fetch creator token
  const { data: token } = useQuery<CreatorToken | null>({
    queryKey: ["/api/creators/token", username],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/creators/profile/${username}/token`);
      return response as CreatorToken;
    },
    enabled: !!username
  });
  
  // Follow/unfollow mutation
  const followMutation = useMutation({
    mutationFn: (creatorId: string) => 
      apiRequest("POST", `/api/creators/follow/${creatorId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/creators/profile", username] });
      toast({ title: "Success", description: "Follow status updated" });
    }
  });
  
  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: (post: any) => 
      apiRequest("POST", "/api/creators/posts", post),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/creators/posts", username] });
      setShowCreatePost(false);
      setNewPost({ type: "text", content: "", media: [] });
      toast({ title: "Success", description: "Post created successfully" });
    }
  });
  
  // Post interaction mutation
  const interactionMutation = useMutation({
    mutationFn: ({ postId, type }: { postId: string; type: string }) => 
      apiRequest("POST", `/api/creators/posts/${postId}/interact`, { type }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/creators/posts", username] });
    }
  });
  
  const isOwnProfile = (user as any)?.id === profile?.userId;
  
  if (profileLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white"></div>
      </div>
    );
  }
  
  if (!profile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Creator not found</h2>
          <Button onClick={() => setLocation("/")} className="bg-white text-black hover:bg-gray-100">
            Go Home
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-black">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 bg-gradient-to-br from-purple-900 via-purple-600 to-pink-600">
        {profile.coverImage && (
          <img 
            src={profile.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover opacity-80"
          />
        )}
        {isOwnProfile && (
          <Button 
            size="sm"
            className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/70"
          >
            <Camera className="h-4 w-4 mr-2" />
            Edit Cover
          </Button>
        )}
      </div>
      
      {/* Profile Header */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-gray-900 rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-black">
                <AvatarImage src={profile.profileImage} />
                <AvatarFallback>{profile.displayName[0]}</AvatarFallback>
              </Avatar>
              {profile.isVerified && (
                <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1">
                  <Verified className="h-6 w-6 text-white" />
                </div>
              )}
            </div>
            
            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{profile.displayName}</h1>
                {profile.isVerified && (
                  <Badge className="bg-blue-500 text-white">Verified</Badge>
                )}
                <Badge className="bg-purple-500 text-white">{profile.category}</Badge>
              </div>
              
              <p className="text-gray-400 mb-4">@{profile.username}</p>
              <p className="text-white mb-4">{profile.bio}</p>
              
              {/* Stats */}
              <div className="flex items-center gap-6 mb-4">
                <div>
                  <div className="text-2xl font-bold text-white">{profile.followerCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Followers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{profile.followingCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Following</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{profile.postCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Posts</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {isOwnProfile ? (
                  <>
                    <Button 
                      onClick={() => setLocation("/creator/dashboard")}
                      className="bg-white text-black hover:bg-gray-100"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button 
                      onClick={() => setShowCreatePost(true)}
                      className="bg-purple-600 text-white hover:bg-purple-700"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Post
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={() => followMutation.mutate(profile.id)}
                      className="bg-purple-600 text-white hover:bg-purple-700"
                      disabled={followMutation.isPending}
                    >
                      {followMutation.isPending ? "Loading..." : "Follow"}
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black"
                    >
                      <Gift className="h-4 w-4 mr-2" />
                      Send Gift
                    </Button>
                  </>
                )}
                <Button 
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            {/* Token Info (if exists) */}
            {token && (
              <Card className="bg-black border-purple-500 text-white w-full md:w-64">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Coins className="h-5 w-5 text-purple-400" />
                    Creator Token
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">${token.symbol}</span>
                      <span className="font-bold">${token.priceUsd.toFixed(4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">24h</span>
                      <span className={token.priceChange24h >= 0 ? "text-green-400" : "text-red-400"}>
                        {token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Holders</span>
                      <span>{token.holdersCount.toLocaleString()}</span>
                    </div>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-3">
                      <Wallet className="h-4 w-4 mr-2" />
                      Buy Token
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        
        {/* Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="bg-gray-900 text-white border-gray-800 mb-6">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="shop">Shop</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="fundraisers">Fundraisers</TabsTrigger>
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="chat">Chat Rooms</TabsTrigger>
          </TabsList>
          
          {/* Posts Tab */}
          <TabsContent value="posts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {posts.map((post: CreatorPost) => (
                <Card key={post.id} className="bg-gray-900 border-gray-800 overflow-hidden">
                  {post.media && post.media.length > 0 && (
                    <div className="aspect-square relative">
                      <img 
                        src={post.media[0]} 
                        alt="Post" 
                        className="w-full h-full object-cover"
                      />
                      {post.type === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Video className="h-12 w-12 text-white" />
                        </div>
                      )}
                    </div>
                  )}
                  <CardContent className="p-4">
                    <p className="text-white mb-3 line-clamp-3">{post.content}</p>
                    <div className="flex items-center justify-between text-gray-400">
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => interactionMutation.mutate({ postId: post.id, type: "like" })}
                          className={`flex items-center gap-1 hover:text-red-400 transition-colors ${
                            post.isLiked ? "text-red-400" : ""
                          }`}
                        >
                          <Heart className={`h-5 w-5 ${post.isLiked ? "fill-current" : ""}`} />
                          <span>{post.likeCount}</span>
                        </button>
                        <button 
                          className="flex items-center gap-1 hover:text-blue-400 transition-colors"
                        >
                          <MessageCircle className="h-5 w-5" />
                          <span>{post.commentCount}</span>
                        </button>
                      </div>
                      <button 
                        onClick={() => interactionMutation.mutate({ postId: post.id, type: "save" })}
                        className={`hover:text-purple-400 transition-colors ${
                          post.isSaved ? "text-purple-400" : ""
                        }`}
                      >
                        <Gift className={`h-5 w-5 ${post.isSaved ? "fill-current" : ""}`} />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          {/* Shop Tab */}
          <TabsContent value="shop">
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Shop Coming Soon</h3>
              <p className="text-gray-400">Creator shops will be available soon</p>
            </div>
          </TabsContent>
          
          {/* Other tabs similar placeholder content */}
          <TabsContent value="rewards">
            <div className="text-center py-12">
              <Award className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Rewards Coming Soon</h3>
              <p className="text-gray-400">Creator rewards will be available soon</p>
            </div>
          </TabsContent>
          
          <TabsContent value="fundraisers">
            <div className="text-center py-12">
              <Target className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Fundraisers Coming Soon</h3>
              <p className="text-gray-400">Creator fundraisers will be available soon</p>
            </div>
          </TabsContent>
          
          <TabsContent value="challenges">
            <div className="text-center py-12">
              <Trophy className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Challenges Coming Soon</h3>
              <p className="text-gray-400">Creator challenges will be available soon</p>
            </div>
          </TabsContent>
          
          <TabsContent value="chat">
            <div className="text-center py-12">
              <MessageCircle className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Chat Rooms Coming Soon</h3>
              <p className="text-gray-400">Creator chat rooms will be available soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Create Post Dialog */}
      <Dialog open={showCreatePost} onOpenChange={setShowCreatePost}>
        <DialogContent className="bg-gray-900 text-white border-gray-800">
          <DialogHeader>
            <DialogTitle>Create New Post</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label>Post Type</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  variant={newPost.type === "text" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewPost({ ...newPost, type: "text" })}
                  className={newPost.type === "text" ? "bg-purple-600" : ""}
                >
                  Text
                </Button>
                <Button
                  variant={newPost.type === "photo" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewPost({ ...newPost, type: "photo" })}
                  className={newPost.type === "photo" ? "bg-purple-600" : ""}
                >
                  <Image className="h-4 w-4 mr-1" />
                  Photo
                </Button>
                <Button
                  variant={newPost.type === "video" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewPost({ ...newPost, type: "video" })}
                  className={newPost.type === "video" ? "bg-purple-600" : ""}
                >
                  <Video className="h-4 w-4 mr-1" />
                  Video
                </Button>
              </div>
            </div>
            
            <div>
              <Label>Content</Label>
              <Textarea
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                placeholder="What's on your mind?"
                className="bg-black border-gray-700 text-white mt-2"
                rows={4}
              />
            </div>
            
            {(newPost.type === "photo" || newPost.type === "video") && (
              <div>
                <Label>Upload Media</Label>
                <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center mt-2">
                  <Camera className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-400">Click to upload or drag and drop</p>
                </div>
              </div>
            )}
            
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCreatePost(false)}
                className="border-gray-700 text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={() => createPostMutation.mutate(newPost)}
                disabled={!newPost.content || createPostMutation.isPending}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {createPostMutation.isPending ? "Creating..." : "Create Post"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}