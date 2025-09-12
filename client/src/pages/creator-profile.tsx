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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  User, Verified, Settings, Share2, Heart, MessageCircle, 
  Coins, Wallet, ShoppingBag, Calendar, Users, Award,
  Target, ChevronRight, Plus, Edit, Camera, Video, Image,
  Gift, Sparkles, TrendingUp, Star, Eye, Lock, Globe,
  DollarSign, Zap, Crown, Shield, Rocket, Trophy,
  Radio, Mic, MicOff, Monitor, MonitorSpeaker, Play, Send,
  HelpCircle, Tag, Paperclip, Smile, GraduationCap, Leaf
} from "lucide-react";
import NFTGallery from "@/components/nft-gallery";
import { motion } from "framer-motion";
import pyerMossImage from "@assets/PYER+MOSS_1756481615707.webp";
import personaMagazineImage from "@assets/persona-magazine.png";
import kerbyMagazineCover from "@assets/Surface_155_Cover_KJR_Craig-Mcdean_00-2000x2719_1756497735282.jpg";
import fashionRunwayImage from "@assets/fashion-runway-post.webp";
import fashionRunwayImage2 from "@assets/fashion-runway-post-2.webp";
import fashionRunwayImage3 from "@assets/fashion-runway-post-3.webp";
import pyerMossCouture2 from "@assets/pyer-moss-couture-2.png";
// Import the actual PYER MOSS images provided by user
import bubble01Sneaker from "@assets/bubble-01-sneaker.png";
import drop2Image from "@assets/drop2-pyer-moss.png";
import usomadFilmImage from "@assets/usomad-film.png";
// import personaVarsityJacket from "@assets/e80efec5-4294-4d5a-9988-5a84cf8b4bbe_1757023125458.JPG";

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
  const [showGoLive, setShowGoLive] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [liveViewers, setLiveViewers] = useState(0);
  const [streamTitle, setStreamTitle] = useState("");
  const [streamDescription, setStreamDescription] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [showTokenPurchase, setShowTokenPurchase] = useState(false);
  const [tokenAmount, setTokenAmount] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [purchaseStep, setPurchaseStep] = useState("amount"); // amount, payment, confirm, success
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [giftAmount, setGiftAmount] = useState(1);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCreateFundraiser, setShowCreateFundraiser] = useState(false);
  const [fundraiserStep, setFundraiserStep] = useState("basic"); // basic, details, media, preview, success
  const [messageText, setMessageText] = useState("");
  const [messageType, setMessageType] = useState("direct"); // direct, public
  const [messageSent, setMessageSent] = useState(false);
  const [subscriptionStep, setSubscriptionStep] = useState("plan"); // plan, payment, confirm, success
  const [selectedPlan, setSelectedPlan] = useState("premium");
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
    email: "",
    billingAddress: ""
  });
  const [fundraiserData, setFundraiserData] = useState({
    title: "",
    category: "",
    description: "",
    goal: "",
    duration: "",
    story: "",
    benefits: [""],
    media: [],
    visibility: "public"
  });
  
  // Fetch creator profile from backend
  const { data: profile, isLoading: profileLoading, error: profileError } = useQuery({
    queryKey: [`/api/creators/profile/${username}`],
    enabled: !!username,
  });

  // Map the database fields to the frontend interface
  const mappedProfile: CreatorProfile | undefined = profile && typeof profile === 'object' && Object.keys(profile).length > 0 ? {
    id: (profile as any).id || '',
    userId: (profile as any).userId || (profile as any).user_id || '',
    username: (profile as any).username || username || '',
    displayName: (profile as any).displayName || (profile as any).display_name || username || '',
    bio: (profile as any).bio || '',
    profileImage: (profile as any).profileImageUrl || (profile as any).profile_image_url || (profile as any).profileImage || '',
    coverImage: (profile as any).coverImageUrl || (profile as any).cover_image_url || (profile as any).coverImage || '',
    category: "Fashion Designer",
    isVerified: (profile as any).isVerified || (profile as any).is_verified || false,
    followerCount: (profile as any).followersCount || (profile as any).followers_count || (profile as any).followerCount || 0,
    followingCount: (profile as any).followingCount || (profile as any).following_count || 892,
    postCount: (profile as any).postsCount || (profile as any).posts_count || (profile as any).postCount || 0,
    tokenSymbol: (profile as any).tokenSymbol || (profile as any).token_symbol || '',
    walletAddress: (profile as any).walletAddress || (profile as any).wallet_address || '',
    website: (profile as any).website || '',
    socialLinks: (profile as any).socialLinks || {},
    joinedAt: (profile as any).createdAt || (profile as any).created_at || (profile as any).joinedAt || new Date().toISOString()
  } : undefined;
  
  // Fetch creator posts
  const { data: postsData = [], isLoading: postsLoading } = useQuery({
    queryKey: [`/api/creators/profile/${username}/posts`],
    enabled: !!username && selectedTab === "posts",
  });

  // Map the database posts to the frontend interface
  const posts: CreatorPost[] = Array.isArray(postsData) ? postsData.map((post: any) => ({
    id: post?.id || '',
    creatorId: post?.creatorId || post?.creator_id || '',
    type: (post?.type as "photo" | "video" | "text") || "text",
    content: (post?.title || '') + (post?.description ? `\n\n${post.description}` : ""),
    media: post?.mediaUrls || post?.media_urls || [],
    likeCount: post?.likesCount || post?.likes_count || 0,
    commentCount: post?.commentsCount || post?.comments_count || 0,
    shareCount: post?.sharesCount || post?.shares_count || 0,
    saveCount: post?.savesCount || post?.saves_count || 0,
    isLiked: post?.isLiked || false,
    isSaved: post?.isSaved || false,
    createdAt: post?.createdAt || post?.created_at || new Date().toISOString()
  })) : [];

  // Real fashion posts with actual images
  const samplePosts: CreatorPost[] = [
    {
      id: "sample-1",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: '"BUBBLE 01" SNEAKER - Revolutionary footwear design featuring our signature bubble sole technology. Available now exclusively on PERSONA.',
      media: [bubble01Sneaker],
      likeCount: 12847,
      commentCount: 892,
      shareCount: 2341,
      saveCount: 5678,
      isLiked: false,
      isSaved: false,
      createdAt: "2024-08-28T14:30:00Z"
    },
    {
      id: "sample-2",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "DROP 2 deepens the PYER MOSS universe with refined runway-inspired silhouettes and couture-level craftsmanship. Sculptural handbags, women's heels, and precision tailoring.",
      media: [drop2Image],
      likeCount: 18392,
      commentCount: 1287,
      shareCount: 4195,
      saveCount: 789,
      isLiked: true,
      isSaved: false,
      createdAt: "2024-08-29T12:00:00Z"
    },
    {
      id: "sample-3",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: '"USOMAD" FILM - This is a film about YOU. An experimental chronicle of life, unraveling, and rebirth. Exploring themes of fame, authenticity, mental health, and identity.',
      media: [usomadFilmImage],
      likeCount: 24893,
      commentCount: 2094,
      shareCount: 5467,
      saveCount: 1245,
      isLiked: false,
      isSaved: true,
      createdAt: "2024-08-29T16:08:00Z"
    },
    {
      id: "sample-4",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "Fashion is more than clothing; it's a revolution. The new PYER MOSS collection speaks truth to power. ✊ #Fashion #Culture #PyerMoss",
      media: [pyerMossImage],
      likeCount: 9847,
      commentCount: 1023,
      shareCount: 567,
      saveCount: 2341,
      isLiked: true,
      isSaved: false,
      createdAt: "2024-08-30T10:15:00Z"
    },
    {
      id: "sample-5",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "Behind the scenes at PERSONA Magazine shoot. Celebrating Black excellence in fashion. 📸 @personamag #Editorial #Fashion",
      media: [personaMagazineImage],
      likeCount: 6234,
      commentCount: 445,
      shareCount: 289,
      saveCount: 1567,
      isLiked: false,
      isSaved: true,
      createdAt: "2024-08-30T14:20:00Z"
    },
    {
      id: "sample-6",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "Couture meets streetwear. The boundaries no longer exist. This is the future we've been building. 🌍 #Couture #Streetwear",
      media: [fashionRunwayImage],
      likeCount: 12456,
      commentCount: 892,
      shareCount: 734,
      saveCount: 3892,
      isLiked: true,
      isSaved: true,
      createdAt: "2024-08-31T09:00:00Z"
    },
    {
      id: "sample-7",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "Art direction for the new campaign. Fashion is storytelling. Every piece has a narrative. 🎨 #ArtDirection #Campaign",
      media: [fashionRunwayImage2],
      likeCount: 4567,
      commentCount: 234,
      shareCount: 178,
      saveCount: 892,
      isLiked: false,
      isSaved: false,
      createdAt: "2024-08-31T16:45:00Z"
    },
    {
      id: "sample-8",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "The runway is a stage for revolution. Fashion Week 2024 was just the beginning. Stay tuned for what's next. 🚀 #NYFW #Revolution",
      media: [fashionRunwayImage3],
      likeCount: 15234,
      commentCount: 1456,
      shareCount: 892,
      saveCount: 4567,
      isLiked: true,
      isSaved: false,
      createdAt: "2024-09-01T11:30:00Z"
    },
    {
      id: "sample-9",
      creatorId: mappedProfile?.id || "creator-123",
      type: "photo",
      content: "Couture Collection 2 - Where luxury meets purpose. Every stitch tells a story of resilience. 💫 #Couture #PyerMoss",
      media: [pyerMossCouture2],
      likeCount: 8923,
      commentCount: 678,
      shareCount: 456,
      saveCount: 2345,
      isLiked: false,
      isSaved: true,
      createdAt: "2024-09-02T13:15:00Z"
    }
  ];
  
  // Always show the first 3 PYER MOSS posts (BUBBLE 01, DROP 2, USOMAD), then any additional posts
  const pyerMossPosts = samplePosts.slice(0, 3); // First 3 posts with the actual PYER MOSS images
  const additionalPosts = posts.length > 0 ? posts : samplePosts.slice(3);
  const displayPosts = [...pyerMossPosts, ...additionalPosts];
  
  // Fetch creator token from backend
  const { data: tokenData } = useQuery({
    queryKey: [`/api/creators/profile/${username}/token`],
    enabled: !!username && selectedTab === "token",
  });

  // Map token data to the frontend interface or use sample data
  const sampleToken: CreatorToken = {
    id: "token-peace",
    creatorId: mappedProfile?.id || "creator-123",
    name: "PEACE Token",
    symbol: "PEACE",
    totalSupply: 1000000,
    priceUsd: 4.89,
    marketCap: 4890000,
    holdersCount: 12847,
    tradingVolume24h: 234567,
    priceChange24h: 18.7
  };
  
  const token: CreatorToken = tokenData && typeof tokenData === 'object' && Object.keys(tokenData).length > 0 ? {
    id: (tokenData as any)?.id || '',
    creatorId: (tokenData as any)?.creatorId || (tokenData as any)?.creator_id || '',
    name: (tokenData as any)?.name || '',
    symbol: (tokenData as any)?.symbol || '',
    totalSupply: (tokenData as any)?.totalSupply || (tokenData as any)?.total_supply || 1000000,
    priceUsd: (tokenData as any)?.priceUsd || (tokenData as any)?.price_usd || 2.45,
    marketCap: (tokenData as any)?.marketCap || (tokenData as any)?.market_cap || 2450000,
    holdersCount: (tokenData as any)?.holdersCount || (tokenData as any)?.holders_count || 8934,
    tradingVolume24h: (tokenData as any)?.tradingVolume24h || (tokenData as any)?.trading_volume_24h || 125000,
    priceChange24h: (tokenData as any)?.priceChange24h || (tokenData as any)?.price_change_24h || 12.7
  } : sampleToken;
  
  // Check if user is following this creator
  const { data: followStatus } = useQuery({
    queryKey: [`/api/creators/follow/${mappedProfile?.id}/status`],
    enabled: !!mappedProfile?.id && isAuthenticated,
  });

  const isFollowing = followStatus && typeof followStatus === 'object' ? (followStatus as any)?.following || false : false;

  // Follow/unfollow mutation
  const followMutation = useMutation({
    mutationFn: async () => {
      if (!mappedProfile?.id) throw new Error("No profile ID");
      return apiRequest("POST", `/api/creators/follow/${mappedProfile.id}`);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [`/api/creators/follow/${mappedProfile?.id}/status`] });
      queryClient.invalidateQueries({ queryKey: [`/api/creators/profile/${username}`] });
      const isFollowingNow = data && typeof data === 'object' ? (data as any)?.following || false : false;
      toast({
        title: isFollowingNow ? "Following creator" : "Unfollowed creator",
        description: isFollowingNow 
          ? `You are now following ${mappedProfile?.displayName}` 
          : `You have unfollowed ${mappedProfile?.displayName}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update follow status. Please sign in.",
        variant: "destructive",
      });
    },
  });
  
  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      return apiRequest("POST", "/api/creators/posts", postData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/creators/profile/${username}/posts`] });
      setShowCreatePost(false);
      setNewPost({ type: "text", content: "", media: [] });
      toast({
        title: "Post created",
        description: "Your post has been published successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create post",
        variant: "destructive",
      });
    },
  });
  
  // Post interaction mutation (like, comment, share, save)
  const interactionMutation = useMutation({
    mutationFn: async ({ postId, type, comment }: { postId: string; type: string; comment?: string }) => {
      return apiRequest("POST", `/api/creators/posts/${postId}/interact`, { type, comment });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/creators/profile/${username}/posts`] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Please sign in to interact with posts",
        variant: "destructive",
      });
    },
  });

  // Live streaming mutations
  const startLiveMutation = useMutation({
    mutationFn: async (streamData: { title: string; description: string }) => {
      const response = await apiRequest("POST", `/api/creators/live/start`, streamData);
      return response;
    },
    onSuccess: () => {
      setIsLive(true);
      setLiveViewers(Math.floor(Math.random() * 50) + 1);
      setShowGoLive(false);
      toast({ title: "Live stream started!" });
    },
    onError: () => {
      toast({ title: "Failed to start live stream", variant: "destructive" });
    }
  });

  const endLiveMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/creators/live/end`);
      return response;
    },
    onSuccess: () => {
      setIsLive(false);
      setLiveViewers(0);
      toast({ title: "Live stream ended" });
    },
    onError: () => {
      toast({ title: "Failed to end live stream", variant: "destructive" });
    }
  });
  
  const isOwnProfile = false; // Viewing as subscriber/follower
  
  if (profileLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-white"></div>
      </div>
    );
  }
  
  if (!profile) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black mb-2">Creator not found</h2>
          <Button onClick={() => setLocation("/")} className="bg-black text-white">
            Go Home
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-white">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 bg-black border-b border-black">
        <img 
          src={pyerMossCouture2} 
          alt="PYER MOSS COUTURE 2" 
          className="w-full h-full object-contain object-center"
          style={{ backgroundColor: '#000' }}
        />
        
        {isOwnProfile && (
          <Button 
            size="sm"
            className="absolute top-4 right-4 bg-black/70 text-white hover:bg-black/90 border border-white"
          >
            <Camera className="h-4 w-4 mr-2" />
            Edit Cover
          </Button>
        )}
      </div>
      
      {/* Profile Header */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white border border-black p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-black rounded-lg">
                <AvatarImage src={kerbyMagazineCover} />
                <AvatarFallback>{mappedProfile?.displayName?.[0] || 'K'}</AvatarFallback>
              </Avatar>
              {mappedProfile?.isVerified && (
                <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1">
                  <Verified className="h-6 w-6 text-white" />
                </div>
              )}
            </div>
            
            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-black">{mappedProfile?.displayName || 'Creator'}</h1>
                {mappedProfile?.isVerified && (
                  <Badge className="bg-black text-white">Verified</Badge>
                )}
                <Badge className="bg-black text-white">{mappedProfile?.category || 'Fashion Designer'}</Badge>
              </div>
              
              <p className="text-gray-600 mb-4">@{mappedProfile?.username || username}</p>
              <p className="text-black mb-4">{mappedProfile?.bio || 'Creator bio'}</p>
              
              {/* Stats */}
              <div className="flex items-center gap-6 mb-4">
                <div>
                  <div className="text-2xl font-bold text-black">{(mappedProfile?.followerCount || 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Followers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black">{(mappedProfile?.followingCount || 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Following</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black">{(mappedProfile?.postCount || 0).toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Posts</div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-black">
                {isOwnProfile ? (
                  <>
                    <Button 
                      onClick={() => setLocation("/creator/dashboard")}
                      className="bg-black text-white hover:bg-gray-800"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button 
                      onClick={() => setShowCreatePost(true)}
                      className="bg-black text-white hover:bg-gray-800"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Post
                    </Button>
                    <Button 
                      onClick={() => isLive ? endLiveMutation.mutate() : setShowGoLive(true)}
                      className={isLive ? "bg-red-600 text-white" : "bg-black text-white hover:bg-gray-800"}
                      disabled={startLiveMutation.isPending || endLiveMutation.isPending}
                    >
                      <Radio className="h-4 w-4 mr-2" />
                      {isLive ? "End Live" : "Go Live"}
                    </Button>
                    {isLive && (
                      <div className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded-full text-sm">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span>LIVE</span>
                        <Eye className="h-4 w-4" />
                        <span>{liveViewers.toLocaleString()}</span>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <Button 
                      onClick={() => followMutation.mutate()}
                      className="bg-black text-white hover:bg-gray-800"
                      disabled={followMutation.isPending}
                    >
                      {followMutation.isPending ? "Loading..." : (isFollowing ? "Unfollow" : "Follow")}
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-black text-black hover:bg-black hover:text-white px-6 py-2 h-auto"
                      onClick={() => setShowMessageModal(true)}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      <div className="flex flex-col items-start">
                        <span className="font-medium">Message</span>
                        <span className="text-xs text-gray-500">Send direct message</span>
                      </div>
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-black text-black hover:bg-black hover:text-white px-6 py-2 h-auto"
                      onClick={() => setShowGiftModal(true)}
                    >
                      <Gift className="h-4 w-4 mr-2" />
                      <div className="flex flex-col items-start">
                        <span className="font-medium">Send Gift</span>
                        <span className="text-xs text-gray-500">Support with tokens</span>
                      </div>
                    </Button>
                    <Button 
                      className="bg-black text-white hover:bg-gray-800 px-6 py-2 h-auto"
                      onClick={() => setShowSubscriptionModal(true)}
                    >
                      <Star className="h-4 w-4 mr-2" />
                      <div className="flex flex-col items-start">
                        <span className="font-medium">Subscribe</span>
                        <span className="text-xs text-gray-300">Premium access</span>
                      </div>
                    </Button>
                  </>
                )}
                <Button 
                  variant="outline"
                  className="border-black text-black hover:bg-black hover:text-white px-6 py-2 h-auto"
                  onClick={() => setShowShareModal(true)}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Share</span>
                    <span className="text-xs text-gray-500">Share profile</span>
                  </div>
                </Button>
              </div>
            </div>
            
            {/* Creator Token - Always Show */}
            <Card className="bg-white border-black text-black w-full md:w-64">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Coins className="h-5 w-5 text-black" />
                  Creator Token
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{token.symbol}</span>
                    <span className="font-bold">${token.priceUsd.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">24h Change</span>
                    <span className={token.priceChange24h >= 0 ? "text-green-600" : "text-red-600"}>
                      {token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Market Cap</span>
                    <span className="font-semibold">${(token.marketCap / 1000000).toFixed(2)}M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Holders</span>
                    <span>{token.holdersCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">24h Volume</span>
                    <span>${(token.tradingVolume24h / 1000).toFixed(0)}K</span>
                  </div>
                  <Button 
                    className="w-full bg-black text-white mt-3"
                    onClick={() => setShowTokenPurchase(true)}
                  >
                    <Wallet className="h-4 w-4 mr-2" />
                    Buy {token.symbol} Token
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full border-black text-black mt-2"
                    onClick={() => setShowTokenPurchase(true)}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Chart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="bg-white border-2 border-black mb-6 text-black">
            <TabsTrigger value="posts" className="font-bold">POSTS</TabsTrigger>
            <TabsTrigger value="revenue" className="font-bold">REVENUE</TabsTrigger>
            <TabsTrigger value="shop" className="font-bold">SHOP</TabsTrigger>
            <TabsTrigger value="fundraisers" className="font-bold">CHARITY</TabsTrigger>
            <TabsTrigger value="challenges" className="font-bold">CHALLENGES</TabsTrigger>
            <TabsTrigger value="chat" className="font-bold">CHAT</TabsTrigger>
            <TabsTrigger value="live" className="font-bold">LIVE</TabsTrigger>
            <TabsTrigger value="nft" className="font-bold">NFTS</TabsTrigger>
          </TabsList>
          
          {/* Posts Tab */}
          <TabsContent value="posts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayPosts.map((post: CreatorPost) => (
                <Card key={post.id} className="bg-white border-2 border-black overflow-hidden hover:shadow-xl transition-shadow">
                  {post.media && post.media.length > 0 && (
                    <div className="aspect-square relative bg-black">
                      <img 
                        src={post.media[0]} 
                        alt="Fashion Post" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to a fashion image if the original fails
                          e.currentTarget.src = pyerMossImage;
                        }}
                      />
                      {post.type === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play className="h-12 w-12 text-white" />
                        </div>
                      )}
                      {post.isLiked && (
                        <div className="absolute top-2 right-2 bg-red-600 rounded-full p-2">
                          <Heart className="h-4 w-4 text-white fill-current" />
                        </div>
                      )}
                    </div>
                  )}
                  <CardContent className="p-4">
                    <p className="text-black font-medium mb-3 line-clamp-2">{post.content}</p>
                    <div className="flex items-center justify-between text-gray-700">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => interactionMutation.mutate({ postId: post.id, type: "like" })}
                          className={`flex items-center gap-1 transition-colors ${
                            post.isLiked ? "text-red-600" : "text-gray-600 hover:text-red-600"
                          }`}
                        >
                          <Heart className={`h-5 w-5 ${post.isLiked ? "fill-current" : ""}`} />
                          <span className="font-semibold">{post.likeCount.toLocaleString()}</span>
                        </button>
                        <button 
                          className="flex items-center gap-1 text-gray-600 hover:text-black transition-colors"
                        >
                          <MessageCircle className="h-5 w-5" />
                          <span className="font-semibold">{post.commentCount.toLocaleString()}</span>
                        </button>
                        <button 
                          className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          <Share2 className="h-5 w-5" />
                          <span className="font-semibold">{post.shareCount.toLocaleString()}</span>
                        </button>
                      </div>
                      <button 
                        onClick={() => interactionMutation.mutate({ postId: post.id, type: "save" })}
                        className={`transition-colors ${
                          post.isSaved ? "text-black" : "text-gray-600 hover:text-black"
                        }`}
                      >
                        <Sparkles className={`h-5 w-5 ${post.isSaved ? "fill-current" : ""}`} />
                      </button>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="text-xs text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Load More Button */}
            <div className="mt-8 text-center">
              <Button 
                className="bg-black text-white hover:bg-gray-800 px-8 py-3"
                onClick={() => toast({ title: "Loading more posts..." })}
              >
                <Plus className="h-5 w-5 mr-2" />
                Load More Posts
              </Button>
            </div>
          </TabsContent>
          
          {/* Revenue Tab - Creator Token & Monetization */}
          <TabsContent value="revenue">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Token Overview */}
              <Card className="lg:col-span-2 bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Coins className="h-7 w-7" />
                    {token.symbol} Token Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Token Price</div>
                      <div className="text-2xl font-bold text-black">${token.priceUsd.toFixed(2)}</div>
                      <div className={`text-sm ${token.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {token.priceChange24h >= 0 ? '↑' : '↓'} {Math.abs(token.priceChange24h).toFixed(2)}%
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Market Cap</div>
                      <div className="text-2xl font-bold text-black">${(token.marketCap / 1000000).toFixed(2)}M</div>
                      <div className="text-sm text-gray-500">Fully Diluted</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Total Holders</div>
                      <div className="text-2xl font-bold text-black">{token.holdersCount.toLocaleString()}</div>
                      <div className="text-sm text-green-600">+234 today</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">24h Volume</div>
                      <div className="text-2xl font-bold text-black">${(token.tradingVolume24h / 1000).toFixed(0)}K</div>
                      <div className="text-sm text-gray-500">892 trades</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Your Balance</div>
                      <div className="text-2xl font-bold text-black">4,892</div>
                      <div className="text-sm text-gray-500">≈ ${(4892 * token.priceUsd).toFixed(2)}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="text-sm text-gray-600 mb-1">Total Supply</div>
                      <div className="text-2xl font-bold text-black">{(token.totalSupply / 1000000).toFixed(1)}M</div>
                      <div className="text-sm text-gray-500">Fixed supply</div>
                    </div>
                  </div>
                  
                  {/* Token Actions */}
                  <div className="flex gap-4">
                    <Button 
                      className="flex-1 bg-green-600 text-white hover:bg-green-700"
                      onClick={() => setShowTokenPurchase(true)}
                    >
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Buy {token.symbol}
                    </Button>
                    <Button 
                      className="flex-1 bg-red-600 text-white hover:bg-red-700"
                      onClick={() => setShowTokenPurchase(true)}
                    >
                      <DollarSign className="h-5 w-5 mr-2" />
                      Sell {token.symbol}
                    </Button>
                    <Button 
                      variant="outline"
                      className="flex-1 border-black text-black hover:bg-gray-100"
                    >
                      <Share2 className="h-5 w-5 mr-2" />
                      Transfer
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Token Benefits */}
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-6 w-6 text-yellow-600" />
                    Token Holder Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-black">Exclusive Access</div>
                        <div className="text-sm text-gray-600">Early access to drops & collections</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Zap className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-black">Voting Rights</div>
                        <div className="text-sm text-gray-600">Participate in creative decisions</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Gift className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-black">Rewards Program</div>
                        <div className="text-sm text-gray-600">Earn rewards for holding</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-black">Community Access</div>
                        <div className="text-sm text-gray-600">Exclusive Discord & events</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Trophy className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-black">NFT Airdrops</div>
                        <div className="text-sm text-gray-600">Receive exclusive NFTs</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Additional Revenue Streams */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-600" />
                    Subscriptions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-black mb-2">2,847</div>
                  <div className="text-sm text-gray-600 mb-4">Premium Subscribers</div>
                  <div className="text-lg font-semibold text-green-600">$14,235/mo</div>
                  <div className="text-sm text-gray-500">Recurring Revenue</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-blue-600" />
                    Shop Sales
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-black mb-2">892</div>
                  <div className="text-sm text-gray-600 mb-4">Items Sold</div>
                  <div className="text-lg font-semibold text-green-600">$67,892</div>
                  <div className="text-sm text-gray-500">Total Revenue</div>
                </CardContent>
              </Card>
              
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Gift className="h-5 w-5 text-purple-600" />
                    Tips & Gifts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-black mb-2">478</div>
                  <div className="text-sm text-gray-600 mb-4">Total Tips</div>
                  <div className="text-lg font-semibold text-green-600">$8,923</div>
                  <div className="text-sm text-gray-500">This Month</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Shop Tab */}
          <TabsContent value="shop">
            <div className="space-y-6">
              {/* Shop Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Kerby's Shop</h3>
                    <Badge className="bg-black text-white">24 Items</Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Revenue: <span className="font-semibold text-black">$12,847</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  Curated fashion pieces personally selected by Kerby Jean-Raymond. From luxury accessories to vintage finds.
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">24</div>
                    <div className="text-sm text-gray-600">Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">1,247</div>
                    <div className="text-sm text-gray-600">Sales</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">4.8★</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                </div>
              </div>
              
              {/* Shop Categories */}
              <div className="bg-white border border-black p-6">
                <h4 className="text-lg font-semibold text-black mb-4">Shop by Category</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="border-black text-black p-4 h-auto flex flex-col gap-2">
                    <Crown className="h-6 w-6" />
                    <span className="text-sm">Luxury</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black p-4 h-auto flex flex-col gap-2">
                    <Sparkles className="h-6 w-6" />
                    <span className="text-sm">Vintage</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black p-4 h-auto flex flex-col gap-2">
                    <Star className="h-6 w-6" />
                    <span className="text-sm">Accessories</span>
                  </Button>
                  <Button variant="outline" className="border-black text-black p-4 h-auto flex flex-col gap-2">
                    <Heart className="h-6 w-6" />
                    <span className="text-sm">Featured</span>
                  </Button>
                </div>
              </div>
              
              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Product 1 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                      BESTSELLER
                    </div>
                    <div className="absolute top-2 right-2 bg-black text-white px-2 py-1 rounded text-xs font-medium">
                      -20%
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">Authentic 1990s quilted leather handbag</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$1,280</span>
                        <span className="text-sm text-gray-500 line-through">$1,600</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.9</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                {/* Product 2 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
                      NEW
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">Limited edition print by emerging artist</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$285</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.7</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                {/* Product 3 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">Hand-crafted 18k gold plated jewelry</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$145</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.6</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                {/* Product 4 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium">
                      LIMITED
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">1980s authentic Levi's oversized fit</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$198</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.8</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                {/* Product 5 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">Italian crafted with UV protection</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$320</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.5</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                
                {/* Product 6 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-white relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-black">Pyer Moss</div>
                        <div className="text-sm text-black">Collection</div>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded text-xs font-medium">
                      HOT
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Pyer Moss</h4>
                    <p className="text-sm text-gray-600 mb-3">Swiss made automatic movement</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-black">$2,450</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm text-gray-600">4.9</span>
                      </div>
                    </div>
                    <Button className="w-full bg-black text-white">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Load More */}
              <div className="text-center">
                <Button variant="outline" className="border-black text-black">
                  Load More Products
                </Button>
              </div>
            </div>
          </TabsContent>
          
          
          <TabsContent value="fundraisers">
            <div className="space-y-6">
              {/* Fundraisers Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Target className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Fashion for Good</h3>
                    <Badge className="bg-green-600 text-white">5 Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Raised: <span className="font-semibold text-black">$47,328</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  Supporting meaningful causes through fashion. Join Kerby's community in making a positive impact worldwide.
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">5</div>
                    <div className="text-sm text-gray-600">Active Campaigns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">1,893</div>
                    <div className="text-sm text-gray-600">Contributors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">$47.3K</div>
                    <div className="text-sm text-gray-600">Total Raised</div>
                  </div>
                </div>
              </div>
              
              {/* Featured Fundraiser */}
              <div className="bg-white border border-black">
                <div className="p-6 border-b border-black bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                        <Heart className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-black">Fashion Emergency Relief Fund</h4>
                        <p className="text-sm text-gray-600">Supporting fashion workers affected by natural disasters</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                        URGENT
                      </div>
                      <div className="text-lg font-bold text-black">$25,000 Goal</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">$18,450</div>
                      <div className="text-sm text-gray-600">Raised</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">567</div>
                      <div className="text-sm text-gray-600">Donors</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">12</div>
                      <div className="text-sm text-gray-600">Days Left</div>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div className="bg-red-600 h-3 rounded-full" style={{width: '74%'}}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button className="bg-black text-white">
                        <Heart className="h-4 w-4 mr-2" />
                        Donate Now
                      </Button>
                      <Button variant="outline" className="border-black text-black">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Campaign
                      </Button>
                    </div>
                    <div className="text-sm text-gray-600">
                      74% of goal reached
                    </div>
                  </div>
                </div>
                
                {/* Campaign Details */}
                <div className="p-6">
                  <h5 className="font-semibold text-black mb-3">How Your Donation Helps:</h5>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>$50 provides emergency clothing supplies for one worker</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>$100 covers temporary housing assistance for displaced families</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>$250 funds job training and placement programs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>$500 supports small fashion business recovery grants</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Active Fundraisers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Fundraiser 1 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Fashion Education Fund</h4>
                        <p className="text-sm text-gray-600">Scholarships for aspiring designers</p>
                      </div>
                      <Badge className="bg-blue-600 text-white">EDUCATION</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-black">$8,750</div>
                      <div className="text-sm text-gray-600">of $15,000</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '58%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>287 donors</span>
                      <span>25 days left</span>
                    </div>
                    
                    <div className="text-xs text-gray-600 mb-3">
                      Supporting 12 students with fashion school tuition and supplies
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-blue-600 text-white">
                      <GraduationCap className="h-4 w-4 mr-2" />
                      Support Education
                    </Button>
                  </div>
                </div>
                
                {/* Fundraiser 2 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <Leaf className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Sustainable Fashion Initiative</h4>
                        <p className="text-sm text-gray-600">Supporting eco-friendly practices</p>
                      </div>
                      <Badge className="bg-green-600 text-white">ECO</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-black">$12,340</div>
                      <div className="text-sm text-gray-600">of $20,000</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '62%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>456 donors</span>
                      <span>18 days left</span>
                    </div>
                    
                    <div className="text-xs text-gray-600 mb-3">
                      Funding recycling programs and sustainable material research
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-green-600 text-white">
                      <Leaf className="h-4 w-4 mr-2" />
                      Go Green
                    </Button>
                  </div>
                </div>
                
                {/* Fundraiser 3 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Women in Fashion</h4>
                        <p className="text-sm text-gray-600">Empowering female entrepreneurs</p>
                      </div>
                      <Badge className="bg-purple-600 text-white">EMPOWERMENT</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-black">$6,890</div>
                      <div className="text-sm text-gray-600">of $10,000</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '69%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>203 donors</span>
                      <span>30 days left</span>
                    </div>
                    
                    <div className="text-xs text-gray-600 mb-3">
                      Providing microloans and mentorship for women-owned fashion businesses
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-purple-600 text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Empower Women
                    </Button>
                  </div>
                </div>
                
                {/* Fundraiser 4 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                        <Globe className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Global Fashion Relief</h4>
                        <p className="text-sm text-gray-600">Supporting communities worldwide</p>
                      </div>
                      <Badge className="bg-orange-600 text-white">GLOBAL</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-black">$3,450</div>
                      <div className="text-sm text-gray-600">of $8,000</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-orange-600 h-2 rounded-full" style={{width: '43%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span>128 donors</span>
                      <span>22 days left</span>
                    </div>
                    
                    <div className="text-xs text-gray-600 mb-3">
                      Providing clothing and resources to underserved communities globally
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-orange-600 text-white">
                      <Globe className="h-4 w-4 mr-2" />
                      Help Globally
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Top Donors */}
              <div className="bg-white border border-black p-6">
                <h4 className="text-lg font-semibold text-black mb-4">Top Contributors This Month</h4>
                
                <div className="space-y-4">
                  {/* Donor 1 */}
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-gold-50 to-yellow-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      1
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">Anonymous Supporter</span>
                        <Badge className="bg-yellow-600 text-white text-xs">PLATINUM</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Donated to 4 campaigns • $5,000 total</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-600">$5,000</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                  
                  {/* Donor 2 */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      2
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      F
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">Fashion_Lover_NYC</span>
                        <Badge className="bg-gray-400 text-white text-xs">GOLD</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Donated to 3 campaigns • $2,500 total</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-600">$2,500</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                  
                  {/* Donor 3 */}
                  <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      3
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      S
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">StyleSupporter</span>
                        <Badge className="bg-orange-600 text-white text-xs">SILVER</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Donated to 2 campaigns • $1,200 total</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">$1,200</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline" className="border-black text-black">
                    View All Donors
                  </Button>
                </div>
              </div>
              
              {/* Impact Report */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-6 w-6 text-black" />
                  <h4 className="text-lg font-semibold text-black">Impact Report</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-white rounded-lg border border-black">
                    <div className="text-2xl font-bold text-black mb-2">47</div>
                    <div className="text-sm text-black">Students Supported</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-black">
                    <div className="text-2xl font-bold text-black mb-2">1,250</div>
                    <div className="text-sm text-black">Trees Planted</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg border border-black">
                    <div className="text-2xl font-bold text-black mb-2">89</div>
                    <div className="text-sm text-black">Women Empowered</div>
                  </div>
                </div>
              </div>
              
              {/* Start Fundraiser */}
              <div className="bg-white border border-black p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-black mb-2">Start Your Own Fundraiser</h4>
                  <p className="text-gray-600 mb-4">
                    Create a campaign to support causes you care about
                  </p>
                  <Button 
                    className="bg-black text-white"
                    onClick={() => setShowCreateFundraiser(true)}
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Create Fundraiser
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="challenges">
            <div className="space-y-6">
              {/* Challenges & Rewards Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Challenges & Rewards</h3>
                    <Badge className="bg-orange-600 text-white">7 Active</Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Prize Pool: <span className="font-semibold text-black">$18,500</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  Join exclusive fashion challenges created by Kerby Jean-Raymond. Test your style skills, earn rewards, and win amazing prizes!
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">7</div>
                    <div className="text-sm text-gray-600">Active Challenges</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">1,247</div>
                    <div className="text-sm text-gray-600">Participants</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">$18.5K</div>
                    <div className="text-sm text-gray-600">Prize Pool</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">2,847</div>
                    <div className="text-sm text-gray-600">Rewards Earned</div>
                  </div>
                </div>
              </div>
              
              {/* Featured Challenge */}
              <div className="bg-white border border-black">
                <div className="p-6 border-b border-black bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div>
                        <h4 className="text-xl font-bold text-black">Winter Style Challenge</h4>
                        <p className="text-sm text-gray-600">Create the perfect winter outfit under $500</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                        FEATURED
                      </div>
                      <div className="text-lg font-bold text-black">$5,000 Prize</div>
                    </div>
                  </div>
                  
                  {/* Featured Challenge Reward Breakdown */}
                  <div className="bg-white border border-black rounded-lg p-4 mb-4">
                    <h5 className="font-semibold text-black mb-3 text-center">💰 FEATURED CHALLENGE REWARDS 💰</h5>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      <div className="text-center bg-white border border-black rounded-lg p-3">
                        <div className="text-lg font-bold text-black">$2,500</div>
                        <div className="text-xs text-black font-medium">🥇 1st Place</div>
                        <div className="text-xs text-gray-600">+ Featured Story</div>
                      </div>
                      <div className="text-center bg-white border border-black rounded-lg p-3">
                        <div className="text-lg font-bold text-black">$1,500</div>
                        <div className="text-xs text-black font-medium">🥈 2nd Place</div>
                        <div className="text-xs text-gray-600">+ Spotlight</div>
                      </div>
                      <div className="text-center bg-white border border-black rounded-lg p-3">
                        <div className="text-lg font-bold text-black">$800</div>
                        <div className="text-xs text-black font-medium">🥉 3rd Place</div>
                        <div className="text-xs text-gray-600">+ Profile Badge</div>
                      </div>
                      <div className="text-center bg-white border border-black rounded-lg p-3">
                        <div className="text-lg font-bold text-black">$150</div>
                        <div className="text-xs text-black font-medium">🏆 Top 10</div>
                        <div className="text-xs text-gray-600">Each (7 winners)</div>
                      </div>
                      <div className="text-center bg-white border border-black rounded-lg p-3">
                        <div className="text-lg font-bold text-black">$50</div>
                        <div className="text-xs text-black font-medium">⭐ Participation</div>
                        <div className="text-xs text-gray-600">All entrants</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">347</div>
                      <div className="text-sm text-gray-600">Participants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">6</div>
                      <div className="text-sm text-gray-600">Days Left</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">4.8★</div>
                      <div className="text-sm text-gray-600">Avg Rating</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button className="bg-black text-white">
                        <Trophy className="h-4 w-4 mr-2" />
                        Join Challenge
                      </Button>
                      <Button variant="outline" className="border-black text-black">
                        <Eye className="h-4 w-4 mr-2" />
                        View Entries
                      </Button>
                    </div>
                    <div className="text-sm text-gray-600">
                      Entry fee: <span className="font-semibold text-black">$25</span>
                    </div>
                  </div>
                </div>
                
                {/* Challenge Rules */}
                <div className="p-6">
                  <h5 className="font-semibold text-black mb-3">Challenge Rules:</h5>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Create a complete winter outfit with total cost under $500</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Include at least 5 pieces: outerwear, top, bottom, shoes, and accessory</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Submit high-quality photos showing the complete look</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Judging based on creativity, style, and budget management</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Rewards & Achievements Section */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Award className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Your Rewards & Achievements</h3>
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Earned: <span className="font-semibold text-black">$2,847</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Reward 1 */}
                  <div className="bg-gray-50 border border-black rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center">
                        <Crown className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Challenge Winner</h4>
                        <p className="text-sm text-gray-600">Winter Style Challenge</p>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-yellow-600">$1,500</div>
                    <div className="text-xs text-gray-600">Earned 3 days ago</div>
                  </div>
                  
                  {/* Reward 2 */}
                  <div className="bg-gray-50 border border-black rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Star className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Top Participant</h4>
                        <p className="text-sm text-gray-600">Vintage Revival</p>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-blue-600">$750</div>
                    <div className="text-xs text-gray-600">Earned 1 week ago</div>
                  </div>
                  
                  {/* Reward 3 */}
                  <div className="bg-gray-50 border border-black rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Eco Champion</h4>
                        <p className="text-sm text-gray-600">Sustainable Fashion</p>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-green-600">$597</div>
                    <div className="text-xs text-gray-600">Earned 2 weeks ago</div>
                  </div>
                </div>
                
                {/* Achievement Badges */}
                <div className="mt-6">
                  <h4 className="font-semibold text-black mb-3">Achievement Badges</h4>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2 bg-yellow-100 border border-yellow-300 rounded-full px-3 py-1">
                      <Trophy className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-700">Champion</span>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-100 border border-blue-300 rounded-full px-3 py-1">
                      <Users className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-700">Community Favorite</span>
                    </div>
                    <div className="flex items-center gap-2 bg-green-100 border border-green-300 rounded-full px-3 py-1">
                      <Leaf className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700">Eco Warrior</span>
                    </div>
                    <div className="flex items-center gap-2 bg-purple-100 border border-purple-300 rounded-full px-3 py-1">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-700">Style Innovator</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Active Challenges Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Challenge 1 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Vintage Revival</h4>
                        <p className="text-sm text-gray-600">Style modern looks with vintage pieces</p>
                      </div>
                      <Badge className="bg-blue-600 text-white">NEW</Badge>
                    </div>
                    
                    {/* Reward Structure */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <div className="text-center mb-2">
                        <div className="text-2xl font-bold text-blue-600">$2,500</div>
                        <div className="text-xs text-blue-700 font-medium">TOTAL PRIZE POOL</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="font-bold text-black">$1,500</div>
                          <div className="text-gray-600">1st Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$700</div>
                          <div className="text-gray-600">2nd Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$300</div>
                          <div className="text-gray-600">3rd Place</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-gray-600">156 entries</div>
                      <div className="text-sm text-gray-600">Winners: Top 3</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>9 days left</span>
                      <span>Entry: $15</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-blue-600 text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                </div>
                
                {/* Challenge 2 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <Rocket className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Sustainable Fashion</h4>
                        <p className="text-sm text-gray-600">Eco-friendly outfit challenge</p>
                      </div>
                      <Badge className="bg-green-600 text-white">ECO</Badge>
                    </div>
                    
                    {/* Reward Structure */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                      <div className="text-center mb-2">
                        <div className="text-2xl font-bold text-green-600">$3,000</div>
                        <div className="text-xs text-green-700 font-medium">ECO PRIZE POOL</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="font-bold text-black">$1,800</div>
                          <div className="text-gray-600">1st Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$800</div>
                          <div className="text-gray-600">2nd Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$400</div>
                          <div className="text-gray-600">3rd Place</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-gray-600">89 entries</div>
                      <div className="text-sm text-gray-600">Winners: Top 3</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '45%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>12 days left</span>
                      <span>Entry: $20</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-green-600 text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                </div>
                
                {/* Challenge 3 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Color Pop Challenge</h4>
                        <p className="text-sm text-gray-600">Bold colors, maximum impact</p>
                      </div>
                      <Badge className="bg-red-600 text-white">HOT</Badge>
                    </div>
                    
                    {/* Reward Structure */}
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                      <div className="text-center mb-2">
                        <div className="text-2xl font-bold text-red-600">$1,800</div>
                        <div className="text-xs text-red-700 font-medium">HOT PRIZE POOL</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="font-bold text-black">$1,000</div>
                          <div className="text-gray-600">1st Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$500</div>
                          <div className="text-gray-600">2nd Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$300</div>
                          <div className="text-gray-600">3rd Place</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-gray-600">234 entries</div>
                      <div className="text-sm text-gray-600">Winners: Top 3</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-red-600 h-2 rounded-full" style={{width: '80%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>4 days left</span>
                      <span>Entry: $10</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-red-600 text-white">
                      <Star className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                </div>
                
                {/* Challenge 4 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center">
                        <Crown className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-black">Luxury on a Budget</h4>
                        <p className="text-sm text-gray-600">High-end looks for less</p>
                      </div>
                      <Badge className="bg-yellow-600 text-black">LUXURY</Badge>
                    </div>
                    
                    {/* Reward Structure */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                      <div className="text-center mb-2">
                        <div className="text-2xl font-bold text-yellow-600">$4,200</div>
                        <div className="text-xs text-yellow-700 font-medium">LUXURY PRIZE POOL</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center">
                          <div className="font-bold text-black">$2,500</div>
                          <div className="text-gray-600">1st Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$1,200</div>
                          <div className="text-gray-600">2nd Place</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-black">$500</div>
                          <div className="text-gray-600">3rd Place</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm text-gray-600">67 entries</div>
                      <div className="text-sm text-gray-600">Winners: Top 3</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{width: '35%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>15 days left</span>
                      <span>Entry: $30</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <Button className="w-full bg-yellow-600 text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Join Challenge
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Leaderboard */}
              <div className="bg-white border border-black p-6">
                <h4 className="text-lg font-semibold text-black mb-4">Top Challengers This Month</h4>
                
                <div className="space-y-4">
                  {/* Winner 1 */}
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      1
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">Alex_Fashionista</span>
                        <Badge className="bg-yellow-600 text-white text-xs">CHAMPION</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Won 3 challenges • $7,500 earned</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-yellow-600">2,450 pts</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                  
                  {/* Winner 2 */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      2
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      M
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">Maya_Style</span>
                        <Badge className="bg-gray-400 text-white text-xs">RUNNER-UP</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Won 2 challenges • $4,300 earned</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-600">1,890 pts</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                  
                  {/* Winner 3 */}
                  <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg border border-black">
                    <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      3
                    </div>
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      R
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-black">Ryan_Vintage</span>
                        <Badge className="bg-orange-600 text-white text-xs">BRONZE</Badge>
                      </div>
                      <p className="text-sm text-gray-600">Won 1 challenge • $2,500 earned</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">1,234 pts</div>
                      <div className="text-sm text-gray-600">This month</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline" className="border-black text-black">
                    View Full Leaderboard
                  </Button>
                </div>
              </div>
              
              {/* Create Challenge */}
              <div className="bg-white border border-black p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-black mb-2">Create Your Own Challenge</h4>
                  <p className="text-gray-600 mb-4">
                    VIP members can create custom challenges for the community
                  </p>
                  <Button className="bg-black text-white">
                    <Crown className="h-4 w-4 mr-2" />
                    Create Challenge
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="chat">
            <div className="space-y-6">
              {/* Chat Rooms Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Chat Rooms</h3>
                    <Badge className="bg-green-600 text-white">89 Online</Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    Total Members: <span className="font-semibold text-black">2,847</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">
                  Connect with fellow fashion enthusiasts in Sophia's exclusive community spaces.
                </p>
                
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">89</div>
                    <div className="text-sm text-gray-600">Active Now</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">2,847</div>
                    <div className="text-sm text-gray-600">Total Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">15.2K</div>
                    <div className="text-sm text-gray-600">Messages Today</div>
                  </div>
                </div>
              </div>
              
              {/* Main Chat Room */}
              <div className="bg-white border border-black">
                <div className="p-6 border-b border-black">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-black">General Fashion Chat</h4>
                        <p className="text-sm text-gray-600">89 members active • Last message 2m ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-black">Live</span>
                    </div>
                  </div>
                </div>
                
                {/* Chat Messages */}
                <div className="p-6 h-80 overflow-y-auto bg-gray-50">
                  <div className="space-y-4">
                    {/* Message 1 */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                        S
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-black">Sophia Chen</span>
                          <Badge className="bg-purple-600 text-white text-xs">CREATOR</Badge>
                          <span className="text-xs text-gray-500">5m ago</span>
                        </div>
                        <div className="bg-white border border-black rounded-lg p-3">
                          <p className="text-black">Just dropped some styling tips in my latest post! What's everyone's go-to accessory for winter? 💫</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Message 2 */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                        E
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-black">Emma_Style</span>
                          <Badge className="bg-blue-600 text-white text-xs">VIP</Badge>
                          <span className="text-xs text-gray-500">4m ago</span>
                        </div>
                        <div className="bg-white border border-black rounded-lg p-3">
                          <p className="text-black">@Sophia Chen Definitely scarves! They're so versatile and add instant sophistication ✨</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <button className="flex items-center gap-1 hover:text-black">
                            <Heart className="h-3 w-3" />
                            <span>12</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-black">
                            <MessageCircle className="h-3 w-3" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Message 3 */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                        J
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-black">Jake_NYC</span>
                          <span className="text-xs text-gray-500">3m ago</span>
                        </div>
                        <div className="bg-white border border-black rounded-lg p-3">
                          <p className="text-black">Statement watches for me! They complete any outfit 🕐</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <button className="flex items-center gap-1 hover:text-black">
                            <Heart className="h-3 w-3" />
                            <span>8</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-black">
                            <MessageCircle className="h-3 w-3" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Message 4 */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                        L
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-black">Luna_Fashion</span>
                          <Badge className="bg-gold text-black text-xs">GOLD</Badge>
                          <span className="text-xs text-gray-500">2m ago</span>
                        </div>
                        <div className="bg-white border border-black rounded-lg p-3">
                          <p className="text-black">Has anyone tried the vintage pieces from Sophia's shop? The quality looks amazing! 👌</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <button className="flex items-center gap-1 hover:text-black">
                            <Heart className="h-3 w-3" />
                            <span>15</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-black">
                            <MessageCircle className="h-3 w-3" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Message 5 */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                        M
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-black">Maya_Vintage</span>
                          <span className="text-xs text-gray-500">1m ago</span>
                        </div>
                        <div className="bg-white border border-black rounded-lg p-3">
                          <p className="text-black">@Luna_Fashion Yes! I got the Chanel bag - it's authentic and in perfect condition. Worth every penny! 💎</p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <button className="flex items-center gap-1 hover:text-black">
                            <Heart className="h-3 w-3" />
                            <span>9</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-black">
                            <MessageCircle className="h-3 w-3" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Chat Input */}
                <div className="p-6 border-t border-black">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold">
                      Y
                    </div>
                    <div className="flex-1 flex gap-2">
                      <Input
                        placeholder="Share your thoughts with the community..."
                        className="flex-1 bg-white border-black text-black"
                      />
                      <Button className="bg-black text-white px-6">
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                    <Button variant="ghost" size="sm" className="text-gray-500 p-1">
                      <Paperclip className="h-4 w-4 mr-1" />
                      Attach
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 p-1">
                      <Image className="h-4 w-4 mr-1" />
                      Photo
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-500 p-1">
                      <Smile className="h-4 w-4 mr-1" />
                      Emoji
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Other Chat Rooms */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* VIP Chat */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black bg-gradient-to-r from-purple-50 to-pink-50">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                        <Crown className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">VIP Members Only</h4>
                        <p className="text-xs text-gray-600">23 members • Private</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-purple-700 font-medium">Exclusive Access</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm text-gray-600 mb-3">
                      Last message: "Early access to new collections! 🎉"
                    </div>
                    <Button className="w-full bg-purple-600 text-white">
                      <Lock className="h-4 w-4 mr-2" />
                      Join VIP Chat
                    </Button>
                  </div>
                </div>
                
                {/* Style Questions */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <HelpCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Style Q&A</h4>
                        <p className="text-xs text-gray-600">156 members • 34 active</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-green-700 font-medium">Very Active</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm text-gray-600 mb-3">
                      Last message: "How do I style oversized blazers?"
                    </div>
                    <Button className="w-full bg-blue-600 text-white">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Join Discussion
                    </Button>
                  </div>
                </div>
                
                {/* Outfit Sharing */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <Camera className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Daily Outfits</h4>
                        <p className="text-xs text-gray-600">298 members • 67 active</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-green-700 font-medium">Active</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm text-gray-600 mb-3">
                      Last message: "Today's OOTD - thoughts? 📸"
                    </div>
                    <Button className="w-full bg-green-600 text-white">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Outfit
                    </Button>
                  </div>
                </div>
                
                {/* Shopping Deals */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="p-4 border-b border-black">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-black">Shopping & Deals</h4>
                        <p className="text-xs text-gray-600">412 members • 45 active</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm text-orange-700 font-medium">Hot Deals</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm text-gray-600 mb-3">
                      Last message: "50% off designer bags at..."
                    </div>
                    <Button className="w-full bg-orange-600 text-white">
                      <Tag className="h-4 w-4 mr-2" />
                      Find Deals
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Chat Guidelines */}
              <div className="bg-white border border-black p-6">
                <h4 className="text-lg font-semibold text-black mb-4">Community Guidelines</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <Heart className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-black mb-1">Be Respectful</h5>
                      <p className="text-gray-600">Treat all community members with kindness and respect.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <Shield className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-black mb-1">Stay On Topic</h5>
                      <p className="text-gray-600">Keep discussions related to fashion and style.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-black mb-1">Share Quality Content</h5>
                      <p className="text-gray-600">Post meaningful contributions to inspire others.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="watch-party">
            <div className="space-y-6">
              {/* Watch Party Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Play className="h-6 w-6 text-black" />
                    <h3 className="text-xl font-bold text-black">Watch Party</h3>
                    <div className="bg-red-600 text-white px-2 py-1 rounded-full text-sm font-medium">
                      LIVE
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Eye className="h-5 w-5" />
                    <span>347 watching</span>
                  </div>
                </div>
                
                <div className="bg-black aspect-video rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center text-white">
                    <Play className="h-16 w-16 mx-auto mb-4 opacity-80" />
                    <h4 className="text-lg font-semibold mb-2">Fashion Week Runway Show</h4>
                    <p className="text-gray-300">Live from Paris Fashion Week</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button className="bg-black text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Join Party
                    </Button>
                    <Button variant="outline" className="border-black text-black">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="border-black">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="border-black">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Live Chat */}
              <div className="bg-white border border-black p-6">
                <h4 className="text-lg font-semibold text-black mb-4">Live Chat</h4>
                <div className="bg-gray-50 border border-black rounded-lg p-4 h-64 overflow-y-auto mb-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-sm font-bold">
                        M
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-black">Maya_Style</span>
                          <span className="text-xs text-gray-500">2m ago</span>
                        </div>
                        <p className="text-black">This collection is absolutely stunning! 🔥</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-sm font-bold">
                        A
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-black">Alex_Fashion</span>
                          <span className="text-xs text-gray-500">1m ago</span>
                        </div>
                        <p className="text-black">Where can I buy that dress?!</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-sm font-bold">
                        R
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-black">Rachel_NYC</span>
                          <span className="text-xs text-gray-500">30s ago</span>
                        </div>
                        <p className="text-black">The model in the red gown is perfection ✨</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Input
                    placeholder="Join the conversation..."
                    className="flex-1 bg-white border-black text-black"
                  />
                  <Button className="bg-black text-white">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="live">
            <div className="space-y-6">
              {/* Currently Live Section */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-black">Live Now</h3>
                  <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>LIVE</span>
                  </div>
                </div>
                
                <div className="bg-black aspect-video rounded-lg relative overflow-hidden mb-4">
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <Play className="h-20 w-20 mx-auto mb-4 opacity-80" />
                      <h4 className="text-xl font-bold mb-2">Fashion Styling Session</h4>
                      <p className="text-gray-300">Creating summer looks with vintage pieces</p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-2 py-1 rounded text-sm font-medium">
                    LIVE
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    <Eye className="h-4 w-4" />
                    <span>1,247</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button className="bg-red-600 text-white">
                      <Play className="h-4 w-4 mr-2" />
                      Join Live
                    </Button>
                    <Button variant="outline" className="border-black text-black">
                      <Heart className="h-4 w-4 mr-2" />
                      Like
                    </Button>
                    <Button 
                      className="bg-green-600 text-white"
                      onClick={() => setShowGiftModal(true)}
                    >
                      <Gift className="h-4 w-4 mr-2" />
                      Send Gift
                    </Button>
                    <Button variant="outline" className="border-black text-black">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                  <div className="text-sm text-gray-600">
                    Started 45 minutes ago
                  </div>
                </div>
              </div>
              
              {/* Past Live Sessions */}
              <div className="bg-white border border-black p-6">
                <h3 className="text-xl font-bold text-black mb-6">Past Live Sessions</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Past Live 1 */}
                  <div className="border border-black rounded-lg overflow-hidden">
                    <div className="bg-gray-900 aspect-video relative">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <Play className="h-12 w-12 opacity-80" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        2:34:15
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-black mb-2">Paris Fashion Week Highlights</h4>
                      <p className="text-sm text-gray-600 mb-3">Reviewing the best looks from today's runway shows</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>2 days ago</span>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            5.2K
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            842
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Past Live 2 */}
                  <div className="border border-black rounded-lg overflow-hidden">
                    <div className="bg-gray-900 aspect-video relative">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <Play className="h-12 w-12 opacity-80" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        1:45:32
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-black mb-2">Wardrobe Essentials Q&A</h4>
                      <p className="text-sm text-gray-600 mb-3">Answering your questions about building a capsule wardrobe</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>1 week ago</span>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            3.8K
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            624
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Past Live 3 */}
                  <div className="border border-black rounded-lg overflow-hidden">
                    <div className="bg-gray-900 aspect-video relative">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <Play className="h-12 w-12 opacity-80" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        3:12:45
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-black mb-2">Vintage Thrift Haul</h4>
                      <p className="text-sm text-gray-600 mb-3">Shopping for unique vintage pieces in NYC</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>2 weeks ago</span>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            7.1K
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            1.2K
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Past Live 4 */}
                  <div className="border border-black rounded-lg overflow-hidden">
                    <div className="bg-gray-900 aspect-video relative">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <Play className="h-12 w-12 opacity-80" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        0:58:23
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-black mb-2">Designer Collaboration BTS</h4>
                      <p className="text-sm text-gray-600 mb-3">Behind the scenes of my collaboration with emerging designers</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>3 weeks ago</span>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            4.6K
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            892
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <Button variant="outline" className="border-black text-black">
                    Load More Sessions
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="nft">
            <div className="space-y-6">
              {/* NFT Collection Header */}
              <div className="bg-white border border-black p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-black">NFT Collection</h3>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">
                  Exclusive fashion NFTs created by {mappedProfile?.displayName}. Each piece represents a unique moment in fashion history.
                </p>
                
                {/* Integrated NFT Gallery Component */}
                <NFTGallery 
                  ownerAddress={mappedProfile?.walletAddress || "0x0000000000000000000000000000000000000000"}
                  contractAddress="0x0000000000000000000000000000000000000000"
                  itemsPerRow={3}
                  showFilters={true}
                  variant="grid"
                />
                
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">17</div>
                    <div className="text-sm text-gray-600">Created</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">892</div>
                    <div className="text-sm text-gray-600">Owners</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-black">12.7K</div>
                    <div className="text-sm text-gray-600">Volume</div>
                  </div>
                </div>
              </div>
              
              {/* NFT Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* NFT 1 - Featured */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-purple-600 text-white px-2 py-1 rounded text-xs font-medium">
                      RARE
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Haute Couture #001</h4>
                    <p className="text-sm text-gray-600 mb-3">First piece in the exclusive collection</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.25 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* NFT 2 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      LIMITED
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Vintage Vision #007</h4>
                    <p className="text-sm text-gray-600 mb-3">Celebrating 1960s fashion era</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.18 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* NFT 3 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
                      COMMON
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Street Style #012</h4>
                    <p className="text-sm text-gray-600 mb-3">Urban fashion inspiration</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.08 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* NFT 4 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-orange-600 text-white px-2 py-1 rounded text-xs font-medium">
                      EPIC
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Future Fashion #003</h4>
                    <p className="text-sm text-gray-600 mb-3">Sci-fi inspired couture</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.42 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* NFT 5 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-pink-600 text-white px-2 py-1 rounded text-xs font-medium">
                      RARE
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Romance Collection #005</h4>
                    <p className="text-sm text-gray-600 mb-3">Elegant evening wear concept</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.33 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* NFT 6 */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-square bg-black relative">
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">PYER MOSS</div>
                        <div className="text-lg font-bold text-white">PFW 2026</div>
                        <div className="text-lg font-bold text-white">NFT PASS</div>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-yellow-600 text-white px-2 py-1 rounded text-xs font-medium">
                      LIMITED
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-black mb-1">Avant-Garde #009</h4>
                    <p className="text-sm text-gray-600 mb-3">Experimental fashion art</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-black">0.15 ETH</span>
                      <Button size="sm" className="bg-black text-white">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Load More */}
              <div className="text-center">
                <Button variant="outline" className="border-black text-black">
                  Load More NFTs
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Create Post Dialog */}
      <Dialog open={showCreatePost} onOpenChange={setShowCreatePost}>
        <DialogContent className="bg-white text-black border-black">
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
                  className={newPost.type === "text" ? "bg-black text-white" : "border-black"}
                >
                  Text
                </Button>
                <Button
                  variant={newPost.type === "photo" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewPost({ ...newPost, type: "photo" })}
                  className={newPost.type === "photo" ? "bg-black text-white" : "border-black"}
                >
                  <Image className="h-4 w-4 mr-1" />
                  Photo
                </Button>
                <Button
                  variant={newPost.type === "video" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setNewPost({ ...newPost, type: "video" })}
                  className={newPost.type === "video" ? "bg-black text-white" : "border-black"}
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
                className="bg-white border-black text-black mt-2"
                rows={4}
              />
            </div>
            
            {(newPost.type === "photo" || newPost.type === "video") && (
              <div>
                <Label>Upload Media</Label>
                <div className="border-2 border-dashed border-black rounded-lg p-8 text-center mt-2">
                  <Camera className="h-12 w-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-600">Click to upload or drag and drop</p>
                </div>
              </div>
            )}
            
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCreatePost(false)}
                className="border-black text-black"
              >
                Cancel
              </Button>
              <Button
                onClick={() => createPostMutation.mutate(newPost)}
                disabled={!newPost.content || createPostMutation.isPending}
                className="bg-black text-white"
              >
                {createPostMutation.isPending ? "Creating..." : "Create Post"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Go Live Dialog */}
      <Dialog open={showGoLive} onOpenChange={setShowGoLive}>
        <DialogContent className="bg-white text-black border-black">
          <DialogHeader>
            <DialogTitle>Start Live Stream</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label>Stream Title</Label>
              <Input
                value={streamTitle}
                onChange={(e) => setStreamTitle(e.target.value)}
                placeholder="What's your stream about?"
                className="bg-white border-black text-black mt-2"
              />
            </div>
            
            <div>
              <Label>Description (Optional)</Label>
              <Textarea
                value={streamDescription}
                onChange={(e) => setStreamDescription(e.target.value)}
                placeholder="Tell your audience what to expect..."
                className="bg-white border-black text-black mt-2"
                rows={3}
              />
            </div>

            {/* Stream Settings */}
            <div className="flex items-center justify-between p-4 border border-black rounded-lg">
              <div className="flex items-center gap-3">
                <Monitor className="h-5 w-5 text-black" />
                <span className="text-black">Camera & Audio</span>
              </div>
              <Button
                onClick={() => setIsMuted(!isMuted)}
                variant="outline"
                size="sm"
                className={`border-black ${isMuted ? 'bg-red-100' : 'bg-green-100'}`}
              >
                {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isMuted ? 'Muted' : 'Unmuted'}
              </Button>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowGoLive(false)}
                className="border-black text-black"
              >
                Cancel
              </Button>
              <Button
                onClick={() => startLiveMutation.mutate({ title: streamTitle, description: streamDescription })}
                disabled={!streamTitle || startLiveMutation.isPending}
                className="bg-red-600 text-white"
              >
                {startLiveMutation.isPending ? "Starting..." : "Go Live"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="bg-white border-t border-black mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <h3 className="text-lg font-bold text-black mb-4">FashionSense</h3>
              <p className="text-gray-600 text-sm">
                The ultimate fashion marketplace connecting creators and style enthusiasts worldwide.
              </p>
            </div>
            
            {/* Platform */}
            <div>
              <h4 className="font-semibold text-black mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black">Creators</a></li>
                <li><a href="#" className="hover:text-black">Marketplace</a></li>
                <li><a href="#" className="hover:text-black">Live Streaming</a></li>
                <li><a href="#" className="hover:text-black">Watch Parties</a></li>
              </ul>
            </div>
            
            {/* Community */}
            <div>
              <h4 className="font-semibold text-black mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black">Chat Rooms</a></li>
                <li><a href="#" className="hover:text-black">Challenges</a></li>
                <li><a href="#" className="hover:text-black">Rewards</a></li>
                <li><a href="#" className="hover:text-black">Fundraisers</a></li>
              </ul>
            </div>
            
            {/* Support */}
            <div>
              <h4 className="font-semibold text-black mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-black">Help Center</a></li>
                <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-black">Terms of Service</a></li>
                <li><a href="#" className="hover:text-black">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-black mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600">
              © 2024 FashionSense. All rights reserved.
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-black">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-600 hover:text-black">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-600 hover:text-black">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.599 2.282-.744 2.840-.282 1.073-1.048 2.413-1.54 3.177C9.602 23.812 10.794 24.029 12.017 24.029c6.624 0 11.99-5.367 11.99-11.986C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Token Purchase Modal */}
      <Dialog open={showTokenPurchase} onOpenChange={setShowTokenPurchase}>
        <DialogContent className="max-w-lg bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-black">
              Buy {token?.symbol} Tokens
            </DialogTitle>
          </DialogHeader>
          
          {purchaseStep === "amount" && (
            <div className="space-y-6">
              {/* Token Info */}
              <div className="bg-gray-50 border border-black p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                    <Coins className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{token?.name}</h4>
                    <p className="text-sm text-gray-600">{token?.symbol}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-lg font-bold text-black">${token?.priceUsd.toFixed(4)}</div>
                    <div className={`text-sm ${token?.priceChange24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {token?.priceChange24h >= 0 ? '+' : ''}{token?.priceChange24h.toFixed(2)}%
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-sm font-medium text-black">${(token?.marketCap / 1000).toFixed(1)}K</div>
                    <div className="text-xs text-gray-600">Market Cap</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-black">{token?.holdersCount.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Holders</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-black">${(token?.tradingVolume24h / 1000).toFixed(1)}K</div>
                    <div className="text-xs text-gray-600">24h Volume</div>
                  </div>
                </div>
              </div>
              
              {/* Amount Selection */}
              <div className="space-y-4">
                <div>
                  <Label className="text-black font-medium">Amount to Purchase</Label>
                  <div className="flex items-center gap-3 mt-2">
                    <Input
                      type="number"
                      value={tokenAmount}
                      onChange={(e) => setTokenAmount(Number(e.target.value))}
                      min="1"
                      className="flex-1 border-black"
                      placeholder="Enter amount"
                    />
                    <span className="text-gray-600 font-medium">{token?.symbol}</span>
                  </div>
                </div>
                
                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-4 gap-2">
                  {[10, 50, 100, 500].map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      className="border-black text-black"
                      onClick={() => setTokenAmount(amount)}
                    >
                      {amount}
                    </Button>
                  ))}
                </div>
                
                {/* Purchase Summary */}
                <div className="bg-gray-50 border border-black p-4">
                  <h5 className="font-medium text-black mb-3">Purchase Summary</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{tokenAmount} {token?.symbol} tokens</span>
                      <span className="text-black font-medium">${(tokenAmount * token?.priceUsd).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transaction fee (2%)</span>
                      <span className="text-black font-medium">${(tokenAmount * token?.priceUsd * 0.02).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-2 flex justify-between font-bold">
                      <span className="text-black">Total</span>
                      <span className="text-black">${(tokenAmount * token?.priceUsd * 1.02).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-black text-white"
                  onClick={() => setPurchaseStep("payment")}
                  disabled={tokenAmount < 1}
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}
          
          {purchaseStep === "payment" && (
            <div className="space-y-6">
              {/* Payment Methods */}
              <div>
                <Label className="text-black font-medium mb-3 block">Payment Method</Label>
                <div className="grid grid-cols-1 gap-3">
                  <div 
                    className={`border-2 p-4 rounded-lg cursor-pointer ${
                      paymentMethod === "card" ? "border-black bg-gray-50" : "border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-black">Credit/Debit Card</div>
                        <div className="text-sm text-gray-600">Visa, Mastercard, American Express</div>
                      </div>
                    </div>
                  </div>
                  
                  <div 
                    className={`border-2 p-4 rounded-lg cursor-pointer ${
                      paymentMethod === "crypto" ? "border-black bg-gray-50" : "border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("crypto")}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                        <Coins className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-black">Cryptocurrency</div>
                        <div className="text-sm text-gray-600">BTC, ETH, USDC</div>
                      </div>
                    </div>
                  </div>
                  
                  <div 
                    className={`border-2 p-4 rounded-lg cursor-pointer ${
                      paymentMethod === "wallet" ? "border-black bg-gray-50" : "border-gray-300"
                    }`}
                    onClick={() => setPaymentMethod("wallet")}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <Wallet className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-black">Platform Wallet</div>
                        <div className="text-sm text-gray-600">Current balance: $247.83</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Payment Form */}
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div>
                    <Label className="text-black">Card Number</Label>
                    <Input className="border-black" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black">Expiry Date</Label>
                      <Input className="border-black" placeholder="MM/YY" />
                    </div>
                    <div>
                      <Label className="text-black">CVV</Label>
                      <Input className="border-black" placeholder="123" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-black">Cardholder Name</Label>
                    <Input className="border-black" placeholder="John Doe" />
                  </div>
                </div>
              )}
              
              {paymentMethod === "crypto" && (
                <div className="space-y-4">
                  <div className="bg-gray-50 border border-black p-4">
                    <h5 className="font-medium text-black mb-2">Crypto Payment Instructions</h5>
                    <p className="text-sm text-gray-600 mb-3">
                      Send the exact amount to the wallet address below. Your tokens will be credited after 3 confirmations.
                    </p>
                    <div className="bg-white border border-gray-300 p-3 rounded">
                      <div className="text-xs text-gray-600 mb-1">Wallet Address (USDC)</div>
                      <div className="font-mono text-sm text-black">0x742d35Cc6634C0532925a3b8D404fD6c4798bC9e</div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setPurchaseStep("amount")}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => setPurchaseStep("confirm")}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}
          
          {purchaseStep === "confirm" && (
            <div className="space-y-6">
              {/* Order Confirmation */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-4">Order Confirmation</h5>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Token</span>
                    <span className="text-black font-medium">{token?.name} ({token?.symbol})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount</span>
                    <span className="text-black font-medium">{tokenAmount} tokens</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price per token</span>
                    <span className="text-black font-medium">${token?.priceUsd.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-black font-medium">${(tokenAmount * token?.priceUsd).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction fee</span>
                    <span className="text-black font-medium">${(tokenAmount * token?.priceUsd * 0.02).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-3 flex justify-between font-bold">
                    <span className="text-black">Total</span>
                    <span className="text-black">${(tokenAmount * token?.priceUsd * 1.02).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Payment method</span>
                    <span className="text-black font-medium capitalize">{paymentMethod}</span>
                  </div>
                  {paymentMethod === "card" && (
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-600">Card ending in</span>
                      <span className="text-black font-medium">3456</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Terms and Conditions */}
              <div className="bg-yellow-50 border border-yellow-300 p-4">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-yellow-800 font-medium mb-1">Important Notice</p>
                    <p className="text-yellow-700">
                      Token purchases are final and non-refundable. Token values may fluctuate. 
                      Please review our Terms of Service before purchasing.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setPurchaseStep("payment")}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => {
                    setPurchaseStep("success");
                    // Here you would integrate with actual payment processing
                    toast({
                      title: "Purchase Successful!",
                      description: `Successfully purchased ${tokenAmount} ${token?.symbol} tokens`,
                    });
                  }}
                >
                  Confirm Purchase
                </Button>
              </div>
            </div>
          )}
          
          {purchaseStep === "success" && (
            <div className="space-y-6 text-center">
              {/* Success Animation */}
              <div className="flex items-center justify-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center">
                  <Trophy className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Purchase Successful!</h3>
                <p className="text-gray-600">
                  You've successfully purchased {tokenAmount} {token?.symbol} tokens
                </p>
              </div>
              
              {/* Transaction Details */}
              <div className="bg-gray-50 border border-black p-4 text-left">
                <h5 className="font-medium text-black mb-3">Transaction Details</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID</span>
                    <span className="text-black font-mono">TX-{Date.now().toString().slice(-8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="text-black">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <span className="text-green-600 font-medium">Completed</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Your new balance</span>
                    <span className="text-black font-medium">{tokenAmount} {token?.symbol}</span>
                  </div>
                </div>
              </div>
              
              {/* Next Steps */}
              <div className="bg-blue-50 border border-blue-300 p-4">
                <h5 className="font-medium text-blue-900 mb-2">What's Next?</h5>
                <ul className="text-sm text-blue-800 space-y-1 text-left">
                  <li>• View your tokens in your wallet</li>
                  <li>• Participate in creator governance</li>
                  <li>• Access exclusive creator content</li>
                  <li>• Trade or sell your tokens anytime</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <Button 
                  className="w-full bg-black text-white"
                  onClick={() => {
                    setShowTokenPurchase(false);
                    setPurchaseStep("amount");
                    setTokenAmount(1);
                  }}
                >
                  View My Tokens
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-black text-black"
                  onClick={() => {
                    setShowTokenPurchase(false);
                    setPurchaseStep("amount");
                    setTokenAmount(1);
                  }}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Fundraiser Modal */}
      <Dialog open={showCreateFundraiser} onOpenChange={setShowCreateFundraiser}>
        <DialogContent className="max-w-2xl bg-white border-black max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-black">
              Create New Fundraiser
            </DialogTitle>
          </DialogHeader>
          
          {fundraiserStep === "basic" && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Basic Information</h5>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-black font-medium">Campaign Title *</Label>
                    <Input
                      value={fundraiserData.title}
                      onChange={(e) => setFundraiserData({...fundraiserData, title: e.target.value})}
                      className="border-black mt-1"
                      placeholder="Enter a compelling title for your fundraiser"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-black font-medium">Category *</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {[
                        { id: "education", label: "Education", icon: "🎓" },
                        { id: "environment", label: "Environment", icon: "🌱" },
                        { id: "humanitarian", label: "Humanitarian", icon: "❤️" },
                        { id: "social", label: "Social Impact", icon: "🤝" },
                        { id: "health", label: "Health & Wellness", icon: "🏥" },
                        { id: "arts", label: "Arts & Culture", icon: "🎨" }
                      ].map((category) => (
                        <div
                          key={category.id}
                          className={`border-2 p-3 rounded-lg cursor-pointer ${
                            fundraiserData.category === category.id 
                              ? "border-black bg-gray-100" 
                              : "border-gray-300"
                          }`}
                          onClick={() => setFundraiserData({...fundraiserData, category: category.id})}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{category.icon}</span>
                            <span className="text-sm font-medium text-black">{category.label}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-black font-medium">Short Description *</Label>
                    <Textarea
                      value={fundraiserData.description}
                      onChange={(e) => setFundraiserData({...fundraiserData, description: e.target.value})}
                      className="border-black mt-1"
                      placeholder="Briefly describe your cause and what you're raising funds for"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
              
              {/* Financial Goals */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Financial Goals</h5>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-black font-medium">Funding Goal *</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-black">$</span>
                      <Input
                        type="number"
                        value={fundraiserData.goal}
                        onChange={(e) => setFundraiserData({...fundraiserData, goal: e.target.value})}
                        className="border-black"
                        placeholder="25000"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-black font-medium">Campaign Duration *</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input
                        type="number"
                        value={fundraiserData.duration}
                        onChange={(e) => setFundraiserData({...fundraiserData, duration: e.target.value})}
                        className="border-black"
                        placeholder="30"
                      />
                      <span className="text-black text-sm">days</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 border border-blue-300 rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">Suggested Goals</span>
                  </div>
                  <div className="text-xs text-blue-800 space-y-1">
                    <p>• Education: $5,000 - $25,000 per scholarship</p>
                    <p>• Environment: $10,000 - $50,000 for projects</p>
                    <p>• Emergency Relief: $15,000 - $100,000</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setShowCreateFundraiser(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => setFundraiserStep("details")}
                  disabled={!fundraiserData.title || !fundraiserData.category || !fundraiserData.description || !fundraiserData.goal}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}
          
          {fundraiserStep === "details" && (
            <div className="space-y-6">
              {/* Campaign Story */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Campaign Story</h5>
                
                <div>
                  <Label className="text-black font-medium">Full Story *</Label>
                  <Textarea
                    value={fundraiserData.story}
                    onChange={(e) => setFundraiserData({...fundraiserData, story: e.target.value})}
                    className="border-black mt-1"
                    placeholder="Tell your story in detail. Explain the cause, why it matters, and how the funds will be used. Be personal and compelling."
                    rows={6}
                  />
                  <div className="text-xs text-gray-600 mt-1">
                    {fundraiserData.story.length}/1000 characters recommended
                  </div>
                </div>
              </div>
              
              {/* Impact & Benefits */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Impact & Benefits</h5>
                
                <div>
                  <Label className="text-black font-medium">How will donations help? *</Label>
                  <div className="space-y-3 mt-2">
                    {fundraiserData.benefits.map((benefit, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={benefit}
                          onChange={(e) => {
                            const newBenefits = [...fundraiserData.benefits];
                            newBenefits[index] = e.target.value;
                            setFundraiserData({...fundraiserData, benefits: newBenefits});
                          }}
                          className="border-black"
                          placeholder={`Impact point ${index + 1} (e.g., $100 provides school supplies for one student)`}
                        />
                        {fundraiserData.benefits.length > 1 && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-300 text-red-600"
                            onClick={() => {
                              const newBenefits = fundraiserData.benefits.filter((_, i) => i !== index);
                              setFundraiserData({...fundraiserData, benefits: newBenefits});
                            }}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    
                    {fundraiserData.benefits.length < 5 && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-black text-black"
                        onClick={() => {
                          setFundraiserData({
                            ...fundraiserData, 
                            benefits: [...fundraiserData.benefits, ""]
                          });
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Impact Point
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Visibility Settings */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Campaign Settings</h5>
                
                <div>
                  <Label className="text-black font-medium">Visibility</Label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <div
                      className={`border-2 p-3 rounded-lg cursor-pointer ${
                        fundraiserData.visibility === "public" 
                          ? "border-black bg-gray-100" 
                          : "border-gray-300"
                      }`}
                      onClick={() => setFundraiserData({...fundraiserData, visibility: "public"})}
                    >
                      <div className="flex items-center gap-2">
                        <Globe className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-medium text-black">Public</div>
                          <div className="text-xs text-gray-600">Anyone can find and donate</div>
                        </div>
                      </div>
                    </div>
                    
                    <div
                      className={`border-2 p-3 rounded-lg cursor-pointer ${
                        fundraiserData.visibility === "followers" 
                          ? "border-black bg-gray-100" 
                          : "border-gray-300"
                      }`}
                      onClick={() => setFundraiserData({...fundraiserData, visibility: "followers"})}
                    >
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-medium text-black">Followers Only</div>
                          <div className="text-xs text-gray-600">Only your followers can see</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setFundraiserStep("basic")}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => setFundraiserStep("media")}
                  disabled={!fundraiserData.story || fundraiserData.benefits.every(b => !b.trim())}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}
          
          {fundraiserStep === "media" && (
            <div className="space-y-6">
              {/* Media Upload */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Campaign Media</h5>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Image className="h-8 w-8 text-gray-500" />
                  </div>
                  <h6 className="font-medium text-black mb-2">Upload Campaign Images</h6>
                  <p className="text-sm text-gray-600 mb-4">
                    Add compelling photos that tell your story. High-quality images increase donations by 30%.
                  </p>
                  <Button variant="outline" className="border-black text-black">
                    <Camera className="h-4 w-4 mr-2" />
                    Upload Images
                  </Button>
                </div>
                
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-300 rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-900">Image Tips</span>
                  </div>
                  <div className="text-xs text-yellow-800 space-y-1">
                    <p>• Use high-resolution images (at least 1200x800px)</p>
                    <p>• Show people or impact when possible</p>
                    <p>• Keep images relevant to your cause</p>
                    <p>• Include 3-5 images for best results</p>
                  </div>
                </div>
              </div>
              
              {/* Video Upload */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Campaign Video (Optional)</h5>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Video className="h-8 w-8 text-gray-500" />
                  </div>
                  <h6 className="font-medium text-black mb-2">Add a Personal Video</h6>
                  <p className="text-sm text-gray-600 mb-4">
                    Videos receive 2x more donations. Share your passion and connect with supporters.
                  </p>
                  <Button variant="outline" className="border-black text-black">
                    <Video className="h-4 w-4 mr-2" />
                    Upload Video
                  </Button>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setFundraiserStep("details")}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => setFundraiserStep("preview")}
                >
                  Preview Campaign
                </Button>
              </div>
            </div>
          )}
          
          {fundraiserStep === "preview" && (
            <div className="space-y-6">
              {/* Campaign Preview */}
              <div className="bg-gray-50 border border-black p-4">
                <h5 className="font-medium text-black mb-3">Campaign Preview</h5>
                
                {/* Preview Card */}
                <div className="bg-white border border-black rounded-lg overflow-hidden">
                  <div className="aspect-video bg-gray-100 flex items-center justify-center">
                    <div className="text-center">
                      <Image className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Campaign Image</p>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={`${
                        fundraiserData.category === "education" ? "bg-blue-600" :
                        fundraiserData.category === "environment" ? "bg-green-600" :
                        fundraiserData.category === "humanitarian" ? "bg-red-600" :
                        fundraiserData.category === "social" ? "bg-purple-600" :
                        fundraiserData.category === "health" ? "bg-orange-600" :
                        "bg-pink-600"
                      } text-white`}>
                        {fundraiserData.category.toUpperCase()}
                      </Badge>
                      <Badge className={`${
                        fundraiserData.visibility === "public" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                      }`}>
                        {fundraiserData.visibility === "public" ? "PUBLIC" : "FOLLOWERS ONLY"}
                      </Badge>
                    </div>
                    
                    <h4 className="font-bold text-black mb-2">{fundraiserData.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{fundraiserData.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-lg font-bold text-black">${Number(fundraiserData.goal).toLocaleString()}</div>
                      <div className="text-sm text-gray-600">{fundraiserData.duration} days</div>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div className="bg-black h-2 rounded-full" style={{width: '0%'}}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>0 donors</span>
                      <span>$0 raised</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Terms and Guidelines */}
              <div className="bg-yellow-50 border border-yellow-300 p-4">
                <div className="flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-yellow-800 font-medium mb-2">Campaign Guidelines</p>
                    <ul className="text-yellow-700 space-y-1 text-xs">
                      <li>• All fundraisers are reviewed within 24 hours</li>
                      <li>• Platform fee is 2.5% + payment processing</li>
                      <li>• Funds are released after campaign completion</li>
                      <li>• You can edit your campaign anytime before launch</li>
                      <li>• Campaigns must comply with community guidelines</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setFundraiserStep("media")}
                >
                  Back
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => {
                    setFundraiserStep("success");
                    toast({
                      title: "Fundraiser Created!",
                      description: "Your campaign has been submitted for review and will be live within 24 hours.",
                    });
                  }}
                >
                  Launch Campaign
                </Button>
              </div>
            </div>
          )}
          
          {fundraiserStep === "success" && (
            <div className="space-y-6 text-center">
              {/* Success Animation */}
              <div className="flex items-center justify-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center">
                  <Target className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-black mb-2">Campaign Created Successfully!</h3>
                <p className="text-gray-600">
                  Your fundraiser "{fundraiserData.title}" has been submitted for review
                </p>
              </div>
              
              {/* Campaign Summary */}
              <div className="bg-gray-50 border border-black p-4 text-left">
                <h5 className="font-medium text-black mb-3">Campaign Summary</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Title</span>
                    <span className="text-black font-medium">{fundraiserData.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Goal</span>
                    <span className="text-black font-medium">${Number(fundraiserData.goal).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="text-black font-medium">{fundraiserData.duration} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category</span>
                    <span className="text-black font-medium capitalize">{fundraiserData.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Visibility</span>
                    <span className="text-black font-medium capitalize">{fundraiserData.visibility}</span>
                  </div>
                </div>
              </div>
              
              {/* Next Steps */}
              <div className="bg-blue-50 border border-blue-300 p-4">
                <h5 className="font-medium text-blue-900 mb-2">What Happens Next?</h5>
                <ul className="text-sm text-blue-800 space-y-1 text-left">
                  <li>• Our team will review your campaign within 24 hours</li>
                  <li>• You'll receive an email confirmation once approved</li>
                  <li>• Start sharing with your followers to build momentum</li>
                  <li>• Track progress through your creator dashboard</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <Button 
                  className="w-full bg-black text-white"
                  onClick={() => {
                    setShowCreateFundraiser(false);
                    setFundraiserStep("basic");
                    setFundraiserData({
                      title: "",
                      category: "",
                      description: "",
                      goal: "",
                      duration: "",
                      story: "",
                      benefits: [""],
                      media: [],
                      visibility: "public"
                    });
                  }}
                >
                  View My Campaigns
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-black text-black"
                  onClick={() => {
                    setShowCreateFundraiser(false);
                    setFundraiserStep("basic");
                    setFundraiserData({
                      title: "",
                      category: "",
                      description: "",
                      goal: "",
                      duration: "",
                      story: "",
                      benefits: [""],
                      media: [],
                      visibility: "public"
                    });
                  }}
                >
                  Create Another Campaign
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Gift Modal */}
      <Dialog open={showGiftModal} onOpenChange={setShowGiftModal}>
        <DialogContent className="max-w-md bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-black">Send Gift to {mappedProfile?.displayName}</DialogTitle>
            <DialogDescription className="text-gray-600">
              Show your appreciation during the live stream
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Gift Options */}
            <div className="grid grid-cols-3 gap-3">
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'rose' ? 'border-pink-500 bg-pink-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('rose')}
              >
                <div className="text-2xl mb-2">🌹</div>
                <div className="font-semibold text-black">Rose</div>
                <div className="text-sm text-gray-600">$5</div>
              </div>
              
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'heart' ? 'border-red-500 bg-red-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('heart')}
              >
                <div className="text-2xl mb-2">💝</div>
                <div className="font-semibold text-black">Heart</div>
                <div className="text-sm text-gray-600">$10</div>
              </div>
              
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'crown' ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('crown')}
              >
                <div className="text-2xl mb-2">👑</div>
                <div className="font-semibold text-black">Crown</div>
                <div className="text-sm text-gray-600">$25</div>
              </div>
              
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'diamond' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('diamond')}
              >
                <div className="text-2xl mb-2">💎</div>
                <div className="font-semibold text-black">Diamond</div>
                <div className="text-sm text-gray-600">$50</div>
              </div>
              
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'rocket' ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('rocket')}
              >
                <div className="text-2xl mb-2">🚀</div>
                <div className="font-semibold text-black">Rocket</div>
                <div className="text-sm text-gray-600">$100</div>
              </div>
              
              <div 
                className={`p-4 border-2 rounded-lg cursor-pointer text-center transition-colors ${
                  selectedGift === 'star' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedGift('star')}
              >
                <div className="text-2xl mb-2">⭐</div>
                <div className="font-semibold text-black">Star</div>
                <div className="text-sm text-gray-600">$250</div>
              </div>
            </div>
            
            {/* Gift Amount */}
            {selectedGift && (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-black">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-black"
                    onClick={() => setGiftAmount(Math.max(1, giftAmount - 1))}
                  >
                    -
                  </Button>
                  <span className="px-4 py-2 border border-black rounded text-center min-w-[60px]">
                    {giftAmount}
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-black"
                    onClick={() => setGiftAmount(giftAmount + 1)}
                  >
                    +
                  </Button>
                </div>
                
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-lg font-bold text-black">
                    Total: ${(() => {
                      const prices: Record<string, number> = { rose: 5, heart: 10, crown: 25, diamond: 50, rocket: 100, star: 250 };
                      return (prices[selectedGift as string] || 0) * giftAmount;
                    })()}
                  </span>
                </div>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 border-black text-black"
                onClick={() => {
                  setShowGiftModal(false);
                  setSelectedGift(null);
                  setGiftAmount(1);
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-green-600 text-white"
                disabled={!selectedGift}
                onClick={() => {
                  // Handle gift sending logic here
                  setShowGiftModal(false);
                  setSelectedGift(null);
                  setGiftAmount(1);
                }}
              >
                Send Gift
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Message Modal */}
      <Dialog open={showMessageModal} onOpenChange={setShowMessageModal}>
        <DialogContent className="max-w-md bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-black">Message {mappedProfile?.displayName}</DialogTitle>
            <DialogDescription className="text-gray-600">
              Send a direct message to connect with this creator
            </DialogDescription>
          </DialogHeader>
          
          {!messageSent ? (
            <div className="space-y-6">
              {/* Message Type Selection */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-black">
                  Message Type
                </label>
                <div className="flex gap-2">
                  <Button
                    variant={messageType === "direct" ? "default" : "outline"}
                    size="sm"
                    className={messageType === "direct" ? "bg-black text-white" : "border-black text-black"}
                    onClick={() => setMessageType("direct")}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Direct Message
                  </Button>
                  <Button
                    variant={messageType === "public" ? "default" : "outline"}
                    size="sm"
                    className={messageType === "public" ? "bg-black text-white" : "border-black text-black"}
                    onClick={() => setMessageType("public")}
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Public Comment
                  </Button>
                </div>
              </div>

              {/* Quick Message Templates */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-black">
                  Quick Templates
                </label>
                <div className="grid grid-cols-1 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-gray-700 text-left justify-start h-auto py-2"
                    onClick={() => setMessageText("Hi! I love your work and would love to collaborate on a project. Let's connect!")}
                  >
                    💼 Collaboration Inquiry
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-gray-700 text-left justify-start h-auto py-2"
                    onClick={() => setMessageText("Your latest collection is absolutely stunning! Can you tell me more about your design process?")}
                  >
                    ✨ Design Compliment
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-gray-700 text-left justify-start h-auto py-2"
                    onClick={() => setMessageText("I'm interested in purchasing some pieces from your collection. Do you have any upcoming drops planned?")}
                  >
                    🛍️ Purchase Inquiry
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-gray-700 text-left justify-start h-auto py-2"
                    onClick={() => setMessageText("I'd love to feature your work in our publication. Would you be interested in an interview?")}
                  >
                    📰 Media Request
                  </Button>
                </div>
              </div>
              
              {/* Message Input */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-black">
                  Your Message
                </label>
                <Textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={messageType === "direct" 
                    ? "Write your direct message here..." 
                    : "Write your public comment here..."
                  }
                  className="min-h-[100px] border-black focus:border-black"
                  maxLength={500}
                />
                <div className="text-xs text-gray-500 text-right">
                  {messageText.length}/500 characters
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 border border-blue-300 p-3 rounded-lg">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-xs text-blue-800">
                    {messageType === "direct" ? (
                      <p><strong>Private Message:</strong> Only you and {mappedProfile?.displayName} will see this message. Messages are encrypted for privacy.</p>
                    ) : (
                      <p><strong>Public Comment:</strong> This message will be visible to other followers and may appear on {mappedProfile?.displayName}'s public feed.</p>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => {
                    setShowMessageModal(false);
                    setMessageText("");
                    setMessageType("direct");
                    setMessageSent(false);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  disabled={!messageText.trim()}
                  onClick={() => {
                    // Handle message sending logic here
                    setMessageSent(true);
                  }}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          ) : (
            /* Success State */
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-black">Message Sent!</h3>
                <p className="text-gray-600">
                  {messageType === "direct" 
                    ? `Your private message has been sent to ${mappedProfile?.displayName}. They'll be notified and can respond directly.`
                    : `Your public comment has been posted to ${mappedProfile?.displayName}'s feed. Other followers can now see and interact with it.`
                  }
                </p>
              </div>

              {/* Additional Actions */}
              <div className="space-y-3">
                <Button 
                  className="w-full bg-black text-white"
                  onClick={() => {
                    setShowMessageModal(false);
                    setMessageText("");
                    setMessageType("direct");
                    setMessageSent(false);
                  }}
                >
                  Done
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-black text-black"
                  onClick={() => {
                    setMessageText("");
                    setMessageSent(false);
                  }}
                >
                  Send Another Message
                </Button>
              </div>

              {/* Follow-up Suggestions */}
              <div className="bg-gray-50 border border-gray-300 p-3 rounded-lg text-left">
                <h4 className="font-medium text-black mb-2">What's Next?</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Turn on notifications to get updates from {mappedProfile?.displayName}</li>
                  <li>• Follow their other social media accounts</li>
                  <li>• Check out their shop for exclusive pieces</li>
                  <li>• Join their live streams and watch parties</li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Subscription Modal */}
      <Dialog open={showSubscriptionModal} onOpenChange={setShowSubscriptionModal}>
        <DialogContent className="max-w-lg bg-white border-black max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-black">Subscribe to {mappedProfile?.displayName}</DialogTitle>
            <DialogDescription className="text-gray-600">
              {subscriptionStep === "plan" && "Choose your subscription plan"}
              {subscriptionStep === "payment" && "Enter your payment information"}
              {subscriptionStep === "confirm" && "Confirm your subscription"}
              {subscriptionStep === "success" && "Welcome to premium access!"}
            </DialogDescription>
          </DialogHeader>
          
          {subscriptionStep === "plan" && (
            <div className="space-y-6">
              {/* Plan Selection */}
              <div className="space-y-4">
                {/* Premium Plan */}
                <div 
                  className={`border-2 ${selectedPlan === "premium" ? "border-black bg-gray-50" : "border-gray-300"} bg-white p-4 rounded-lg cursor-pointer transition-colors`}
                  onClick={() => setSelectedPlan("premium")}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-black" />
                      <h4 className="font-bold text-black">Premium Access</h4>
                      {selectedPlan === "premium" && (
                        <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-black">$9.99</div>
                      <div className="text-sm text-gray-600">/month</div>
                    </div>
                  </div>
                  
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Exclusive behind-the-scenes content</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Early access to new collections</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Direct messaging with creator</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>Subscriber-only live streams</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-2"></div>
                      <span>20% discount on all shop items</span>
                    </li>
                  </ul>
                </div>

                {/* VIP Plan */}
                <div 
                  className={`border-2 ${selectedPlan === "vip" ? "border-black bg-gray-50" : "border-gray-300"} bg-white p-4 rounded-lg cursor-pointer transition-colors`}
                  onClick={() => setSelectedPlan("vip")}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-yellow-600" />
                      <h4 className="font-bold text-black">VIP Access</h4>
                      <Badge className="bg-yellow-600 text-white text-xs">POPULAR</Badge>
                      {selectedPlan === "vip" && (
                        <div className="w-4 h-4 bg-black rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-black">$19.99</div>
                      <div className="text-sm text-gray-600">/month</div>
                    </div>
                  </div>
                  
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2"></div>
                      <span>Everything in Premium Access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2"></div>
                      <span>1-on-1 monthly video calls</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2"></div>
                      <span>Personalized styling advice</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2"></div>
                      <span>Exclusive VIP events access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2"></div>
                      <span>40% discount on all shop items</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Benefits Summary */}
              <div className="bg-blue-50 border border-blue-300 p-4 rounded-lg">
                <h5 className="font-medium text-blue-900 mb-2">Why Subscribe?</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Get closer to your favorite creator</li>
                  <li>• Support independent fashion designers</li>
                  <li>• Access exclusive content not available anywhere else</li>
                  <li>• Cancel anytime - no long-term commitment</li>
                </ul>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => {
                    setShowSubscriptionModal(false);
                    setSubscriptionStep("plan");
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => setSubscriptionStep("payment")}
                >
                  <ChevronRight className="h-4 w-4 mr-2" />
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {subscriptionStep === "payment" && (
            <div className="space-y-6">
              {/* Selected Plan Summary */}
              <div className="bg-gray-50 border border-black p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {selectedPlan === "premium" ? (
                      <Star className="h-5 w-5 text-black" />
                    ) : (
                      <Crown className="h-5 w-5 text-yellow-600" />
                    )}
                    <span className="font-medium text-black">
                      {selectedPlan === "premium" ? "Premium Access" : "VIP Access"}
                    </span>
                  </div>
                  <span className="font-bold text-black">
                    ${selectedPlan === "premium" ? "9.99" : "19.99"}/month
                  </span>
                </div>
              </div>

              {/* Payment Form */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label className="text-black">Full Name</Label>
                    <Input
                      value={paymentData.name}
                      onChange={(e) => setPaymentData({ ...paymentData, name: e.target.value })}
                      placeholder="John Doe"
                      className="border-black focus:border-black"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-black">Email Address</Label>
                    <Input
                      type="email"
                      value={paymentData.email}
                      onChange={(e) => setPaymentData({ ...paymentData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="border-black focus:border-black"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-black">Card Number</Label>
                    <Input
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                      placeholder="1234 5678 9012 3456"
                      className="border-black focus:border-black"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-black">Expiry Date</Label>
                      <Input
                        value={paymentData.expiryDate}
                        onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                        placeholder="MM/YY"
                        className="border-black focus:border-black"
                      />
                    </div>
                    <div>
                      <Label className="text-black">CVV</Label>
                      <Input
                        value={paymentData.cvv}
                        onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                        placeholder="123"
                        className="border-black focus:border-black"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Notice */}
              <div className="bg-green-50 border border-green-300 p-3 rounded-lg">
                <div className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-green-600 mt-0.5" />
                  <div className="text-xs text-green-800">
                    <p><strong>Secure Payment:</strong> Your payment information is encrypted and secure. We use industry-standard SSL encryption.</p>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setSubscriptionStep("plan")}
                >
                  <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                  Back to Plans
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  disabled={!paymentData.name || !paymentData.email || !paymentData.cardNumber}
                  onClick={() => setSubscriptionStep("confirm")}
                >
                  <ChevronRight className="h-4 w-4 mr-2" />
                  Review Order
                </Button>
              </div>
            </div>
          )}

          {subscriptionStep === "confirm" && (
            <div className="space-y-6">
              {/* Order Summary */}
              <div className="bg-gray-50 border border-black p-4 rounded-lg">
                <h4 className="font-medium text-black mb-3">Order Summary</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Plan</span>
                    <span className="text-black font-medium">
                      {selectedPlan === "premium" ? "Premium Access" : "VIP Access"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Billing</span>
                    <span className="text-black font-medium">Monthly</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Price</span>
                    <span className="text-black font-medium">
                      ${selectedPlan === "premium" ? "9.99" : "19.99"}/month
                    </span>
                  </div>
                  <div className="border-t border-gray-300 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">Total</span>
                      <span className="font-bold text-black text-lg">
                        ${selectedPlan === "premium" ? "9.99" : "19.99"}/month
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="bg-gray-50 border border-black p-4 rounded-lg">
                <h4 className="font-medium text-black mb-3">Billing Information</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-600">Name: <span className="text-black">{paymentData.name}</span></p>
                  <p className="text-gray-600">Email: <span className="text-black">{paymentData.email}</span></p>
                  <p className="text-gray-600">Card: <span className="text-black">****{paymentData.cardNumber.slice(-4)}</span></p>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="bg-yellow-50 border border-yellow-300 p-3 rounded-lg">
                <div className="text-xs text-yellow-800">
                  <p className="mb-2"><strong>Subscription Terms:</strong></p>
                  <ul className="space-y-1">
                    <li>• Your subscription will automatically renew monthly</li>
                    <li>• You can cancel anytime from your account settings</li>
                    <li>• No refunds for partial months</li>
                    <li>• Access expires immediately upon cancellation</li>
                  </ul>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-black text-black"
                  onClick={() => setSubscriptionStep("payment")}
                >
                  <ChevronRight className="h-4 w-4 mr-2 rotate-180" />
                  Edit Payment
                </Button>
                <Button 
                  className="flex-1 bg-black text-white"
                  onClick={() => {
                    // Process payment here
                    setSubscriptionStep("success");
                  }}
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Subscribe Now
                </Button>
              </div>
            </div>
          )}

          {subscriptionStep === "success" && (
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Crown className="h-8 w-8 text-green-600" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-black">Welcome to {selectedPlan === "premium" ? "Premium" : "VIP"}!</h3>
                <p className="text-gray-600">
                  Your subscription to {mappedProfile?.displayName} is now active. You now have access to exclusive content and perks.
                </p>
              </div>

              {/* Next Steps */}
              <div className="bg-gray-50 border border-gray-300 p-4 rounded-lg text-left">
                <h4 className="font-medium text-black mb-3">What's Next?</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Check your email for subscription confirmation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Explore exclusive subscriber-only content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Join upcoming subscriber-only live streams</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Enjoy your subscriber discount in the shop</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  className="w-full bg-black text-white"
                  onClick={() => {
                    setShowSubscriptionModal(false);
                    setSubscriptionStep("plan");
                    setPaymentData({
                      cardNumber: "",
                      expiryDate: "",
                      cvv: "",
                      name: "",
                      email: "",
                      billingAddress: ""
                    });
                  }}
                >
                  Explore Premium Content
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-black text-black"
                  onClick={() => {
                    setShowSubscriptionModal(false);
                    setSelectedTab("posts");
                  }}
                >
                  View Subscriber Feed
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Share Modal */}
      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent className="max-w-md bg-white border-black">
          <DialogHeader>
            <DialogTitle className="text-black">Share {mappedProfile?.displayName}'s Profile</DialogTitle>
            <DialogDescription className="text-gray-600">
              Help others discover this amazing creator
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Share Options */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="border-black text-black p-4 h-auto flex flex-col gap-2"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast({ title: "Link copied!", description: "Profile link copied to clipboard" });
                }}
              >
                <div className="text-2xl">🔗</div>
                <span className="text-sm">Copy Link</span>
              </Button>
              
              <Button
                variant="outline"
                className="border-black text-black p-4 h-auto flex flex-col gap-2"
                onClick={() => {
                  const shareData = {
                    title: `Check out ${mappedProfile?.displayName} on FashionSense`,
                    text: `${mappedProfile?.displayName} - ${mappedProfile?.bio}`,
                    url: window.location.href
                  };
                  if (navigator.share) {
                    navigator.share(shareData);
                  }
                }}
              >
                <div className="text-2xl">📱</div>
                <span className="text-sm">Share</span>
              </Button>
              
              <Button
                variant="outline"
                className="border-black text-black p-4 h-auto flex flex-col gap-2"
                onClick={() => {
                  window.open(`https://twitter.com/intent/tweet?text=Check out ${mappedProfile?.displayName} on FashionSense&url=${encodeURIComponent(window.location.href)}`, '_blank');
                }}
              >
                <div className="text-2xl">𝕏</div>
                <span className="text-sm">X</span>
              </Button>
              
              <Button
                variant="outline"
                className="border-black text-black p-4 h-auto flex flex-col gap-2"
                onClick={() => {
                  window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
                }}
              >
                <div className="text-2xl">f</div>
                <span className="text-sm">Facebook</span>
              </Button>
            </div>
            
            {/* Quick Actions */}
            <div className="space-y-3">
              <Button 
                variant="outline"
                className="w-full border-black text-black"
                onClick={() => {
                  // Generate QR code or similar
                }}
              >
                Generate QR Code
              </Button>
            </div>
            
            <Button 
              className="w-full bg-black text-white"
              onClick={() => setShowShareModal(false)}
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}