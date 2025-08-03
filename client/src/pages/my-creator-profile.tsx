import { useState } from "react";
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
  DollarSign, Zap, Crown, Shield, Rocket, Trophy, Send,
  Coffee, Shirt, Watch, Headphones, Palette, Package
} from "lucide-react";
import { motion } from "framer-motion";

export default function MyCreatorProfile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("posts");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [createType, setCreateType] = useState("");

  // Mock profile data
  const profile = {
    username: "@yourhandle",
    displayName: "Your Creator Profile",
    bio: "Fashion creator, style innovator, and trendsetter. 🌟 Building the future of fashion on Ultra.",
    profileImage: "/api/placeholder/150/150",
    coverImage: "/api/placeholder/1200/400",
    isVerified: true,
    followerCount: 125432,
    followingCount: 892,
    postCount: 342,
    tokenSymbol: "STYLE",
    walletAddress: "0x1234...5678",
    balance: "12,345 STYLE",
    marketCap: "$2.4M",
    holders: 8932,
    joinedAt: "2024"
  };

  const posts = [
    {
      id: 1,
      type: "photo",
      content: "New collection dropping soon! Get ready for sustainable luxury 🌿✨",
      media: ["/api/placeholder/400/400"],
      likes: 12453,
      comments: 342,
      shares: 89,
      saves: 567,
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      type: "video",
      content: "Behind the scenes of our latest photoshoot 📸",
      media: ["/api/placeholder/400/600"],
      likes: 8932,
      comments: 156,
      shares: 45,
      saves: 234,
      timestamp: "5 hours ago"
    }
  ];

  const products = [
    { id: 1, name: "Signature Hoodie", price: "$89", image: "/api/placeholder/200/200", sales: 234 },
    { id: 2, name: "Limited Edition Tee", price: "$49", image: "/api/placeholder/200/200", sales: 567 },
    { id: 3, name: "Designer Bag", price: "$299", image: "/api/placeholder/200/200", sales: 89 },
    { id: 4, name: "Exclusive NFT", price: "0.5 ETH", image: "/api/placeholder/200/200", sales: 45 }
  ];

  const nfts = [
    { id: 1, name: "Genesis Collection #001", price: "2.5 ETH", image: "/api/placeholder/300/300", rarity: "Legendary" },
    { id: 2, name: "Fashion Week Pass", price: "1.0 ETH", image: "/api/placeholder/300/300", rarity: "Epic" },
    { id: 3, name: "VIP Access Token", price: "0.8 ETH", image: "/api/placeholder/300/300", rarity: "Rare" }
  ];

  const fundraisers = [
    { id: 1, title: "Sustainable Fashion Fund", goal: "$50,000", raised: "$32,450", progress: 65, backers: 234 },
    { id: 2, title: "Fashion Tech Innovation", goal: "$100,000", raised: "$78,900", progress: 79, backers: 456 }
  ];

  const challenges = [
    { id: 1, title: "Style Challenge #WeekendVibes", participants: 3421, prize: "$1,000", deadline: "3 days" },
    { id: 2, title: "Eco Fashion Contest", participants: 1892, prize: "$2,500", deadline: "1 week" }
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Cover Image */}
      <div className="relative h-80 bg-gradient-to-br from-gray-800 via-gray-700 to-black">
        <div className="absolute bottom-4 right-4">
          <Button className="bg-white/90 text-black hover:bg-white">
            <Camera className="h-4 w-4 mr-2" />
            Change Cover
          </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-xl p-6 shadow-2xl border border-gray-200">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-black">
                <AvatarImage src={profile.profileImage} />
                <AvatarFallback className="bg-black text-white">YP</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-black text-white hover:bg-gray-800">
                <Camera className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{profile.displayName}</h1>
                <Verified className="h-6 w-6 text-black fill-current" />
                <Badge className="bg-black text-white">{profile.tokenSymbol} Creator</Badge>
              </div>
              <p className="text-gray-600 mb-4">{profile.username}</p>
              <p className="text-lg mb-4">{profile.bio}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <span className="font-bold">{profile.followerCount.toLocaleString()}</span>
                  <span className="text-gray-600 ml-1">Followers</span>
                </div>
                <div>
                  <span className="font-bold">{profile.followingCount.toLocaleString()}</span>
                  <span className="text-gray-600 ml-1">Following</span>
                </div>
                <div>
                  <span className="font-bold">{profile.postCount}</span>
                  <span className="text-gray-600 ml-1">Posts</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button className="bg-black hover:bg-gray-800 text-white">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>

          {/* Creator Token & Wallet Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <Card className="bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Creator Token</span>
                  <Coins className="h-5 w-5 text-black" />
                </div>
                <p className="text-2xl font-bold text-black">{profile.tokenSymbol}</p>
                <p className="text-sm text-gray-600">Market Cap: {profile.marketCap}</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Wallet Balance</span>
                  <Wallet className="h-5 w-5 text-black" />
                </div>
                <p className="text-2xl font-bold text-black">{profile.balance}</p>
                <p className="text-sm text-gray-600">{profile.holders} holders</p>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Earnings</span>
                  <DollarSign className="h-5 w-5 text-black" />
                </div>
                <p className="text-2xl font-bold text-black">$48,234</p>
                <p className="text-sm text-gray-600">+12.5% this month</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mt-8">
          <TabsList className="bg-gray-100 border-2 border-black w-full justify-start overflow-x-auto">
            <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white">Posts</TabsTrigger>
            <TabsTrigger value="shop" className="data-[state=active]:bg-black data-[state=active]:text-white">Shop</TabsTrigger>
            <TabsTrigger value="nfts" className="data-[state=active]:bg-black data-[state=active]:text-white">NFTs</TabsTrigger>
            <TabsTrigger value="tokens" className="data-[state=active]:bg-black data-[state=active]:text-white">Tokens</TabsTrigger>
            <TabsTrigger value="fundraisers" className="data-[state=active]:bg-black data-[state=active]:text-white">Fundraisers</TabsTrigger>
            <TabsTrigger value="challenges" className="data-[state=active]:bg-black data-[state=active]:text-white">Challenges</TabsTrigger>
            <TabsTrigger value="chat" className="data-[state=active]:bg-black data-[state=active]:text-white">Chat Rooms</TabsTrigger>
            <TabsTrigger value="rewards" className="data-[state=active]:bg-black data-[state=active]:text-white">Rewards</TabsTrigger>
            <TabsTrigger value="charity" className="data-[state=active]:bg-black data-[state=active]:text-white">Charity</TabsTrigger>
          </TabsList>

          {/* Posts Tab */}
          <TabsContent value="posts" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Posts</h2>
              <Button onClick={() => { setCreateType("post"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create Post
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Card key={post.id} className="bg-white border-2 border-black">
                  <CardContent className="p-0">
                    <img src={post.media[0]} alt="Post" className="w-full h-64 object-cover rounded-t-lg" />
                    <div className="p-4">
                      <p className="mb-3">{post.content}</p>
                      <div className="flex items-center justify-between text-gray-600">
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1 hover:text-black cursor-pointer">
                            <Heart className="h-4 w-4" />
                            {post.likes.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1 hover:text-black cursor-pointer">
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </span>
                          <span className="flex items-center gap-1 hover:text-black cursor-pointer">
                            <Share2 className="h-4 w-4" />
                            {post.shares}
                          </span>
                        </div>
                        <span className="text-sm">{post.timestamp}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Shop Tab */}
          <TabsContent value="shop" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Shop</h2>
              <Button onClick={() => { setCreateType("product"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="bg-white border-2 border-black hover:border-gray-600 transition-colors">
                  <CardContent className="p-4">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-black">{product.price}</span>
                      <span className="text-sm text-gray-600">{product.sales} sold</span>
                    </div>
                    <Button className="w-full mt-4 bg-black hover:bg-gray-800 text-white">
                      Edit Product
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* NFTs Tab */}
          <TabsContent value="nfts" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your NFT Collection</h2>
              <Button onClick={() => { setCreateType("nft"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create NFT
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nfts.map((nft) => (
                <Card key={nft.id} className="bg-white border-2 border-black overflow-hidden">
                  <div className="relative">
                    <img src={nft.image} alt={nft.name} className="w-full h-64 object-cover" />
                    <Badge className={`absolute top-4 right-4 ${
                      nft.rarity === "Legendary" ? "bg-yellow-600" :
                      nft.rarity === "Epic" ? "bg-purple-600" : "bg-blue-600"
                    }`}>
                      {nft.rarity}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{nft.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-black">{nft.price}</span>
                      <Button size="sm" className="bg-black hover:bg-gray-800 text-white">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tokens Tab */}
          <TabsContent value="tokens" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Coins className="h-5 w-5 text-black" />
                    Your Creator Token
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Token Symbol</span>
                      <span className="font-bold text-xl">{profile.tokenSymbol}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Current Price</span>
                      <span className="font-bold text-green-600">$0.42</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Market Cap</span>
                      <span className="font-bold">{profile.marketCap}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total Holders</span>
                      <span className="font-bold">{profile.holders.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">24h Volume</span>
                      <span className="font-bold">$124,345</span>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-black" />
                    Token Rewards Program
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-100 rounded-lg border-2 border-black">
                      <h4 className="font-semibold mb-2">Holder Benefits</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Exclusive content access</li>
                        <li>• Early product drops</li>
                        <li>• VIP chat room access</li>
                        <li>• Voting rights on decisions</li>
                      </ul>
                    </div>
                    <Button className="w-full bg-black hover:bg-gray-800 text-white">
                      <Settings className="h-4 w-4 mr-2" />
                      Manage Rewards
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Fundraisers Tab */}
          <TabsContent value="fundraisers" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Fundraisers</h2>
              <Button onClick={() => { setCreateType("fundraiser"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Start Fundraiser
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fundraisers.map((fundraiser) => (
                <Card key={fundraiser.id} className="bg-white border-2 border-black">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">{fundraiser.title}</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Raised</span>
                        <span className="font-bold text-green-600">{fundraiser.raised}</span>
                      </div>
                      <Progress value={fundraiser.progress} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Goal: {fundraiser.goal}</span>
                        <span className="text-gray-600">{fundraiser.backers} backers</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button className="flex-1 bg-black hover:bg-gray-800 text-white">
                        View Details
                      </Button>
                      <Button variant="outline" className="flex-1 border-black text-black hover:bg-gray-100">
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Challenges</h2>
              <Button onClick={() => { setCreateType("challenge"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Launch Challenge
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((challenge) => (
                <Card key={challenge.id} className="bg-white border-2 border-black">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{challenge.title}</h3>
                        <p className="text-gray-600 mt-1">Prize Pool: {challenge.prize}</p>
                      </div>
                      <Trophy className="h-8 w-8 text-yellow-500" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-600" />
                        <span className="text-sm">{challenge.participants.toLocaleString()} participants</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-600" />
                        <span className="text-sm">Ends in {challenge.deadline}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-black hover:bg-gray-800 text-white">
                      View Submissions
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Chat Rooms Tab */}
          <TabsContent value="chat" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Chat Rooms</h2>
              <Button onClick={() => { setCreateType("chatroom"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create Room
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">VIP Lounge</h3>
                    <Badge className="bg-yellow-600">Premium</Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Exclusive chat for token holders</p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      234 members
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      89 online
                    </span>
                  </div>
                  <Button className="w-full bg-black hover:bg-gray-800 text-white">
                    Enter Room
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Fashion Talk</h3>
                    <Badge className="bg-blue-600">Public</Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Open discussion about fashion trends</p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      1.2k members
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      342 online
                    </span>
                  </div>
                  <Button className="w-full bg-black hover:bg-gray-800 text-white">
                    Enter Room
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Style Q&A</h3>
                    <Badge className="bg-green-600">Live</Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">Weekly live styling sessions</p>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      567 members
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      Live now!
                    </span>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Join Live
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Gift className="h-8 w-8 text-black" />
                    <Badge>Active</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Follower Milestone Rewards</h3>
                  <p className="text-gray-600 text-sm mb-4">Unlock exclusive content at follower milestones</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>10K followers</span>
                      <span className="text-green-600">✓ Unlocked</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>50K followers</span>
                      <span className="text-green-600">✓ Unlocked</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>100K followers</span>
                      <span className="text-green-600">✓ Unlocked</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>250K followers</span>
                      <Progress value={50} className="w-20 h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Coins className="h-8 w-8 text-black" />
                    <Badge>Active</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Token Holder Benefits</h3>
                  <p className="text-gray-600 text-sm mb-4">Special perks for STYLE token holders</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-600" />
                      <span>Early access to drops</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span>VIP chat access</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-purple-600" />
                      <span>Exclusive NFT airdrops</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-orange-600" />
                      <span>Governance voting rights</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Trophy className="h-8 w-8 text-black" />
                    <Badge>Active</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Challenge Winners</h3>
                  <p className="text-gray-600 text-sm mb-4">Rewards for challenge participants</p>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Style Challenge #23</span>
                        <span className="text-green-600 font-bold">$500</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">1st Place Winner</p>
                    </div>
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Eco Fashion Week</span>
                        <span className="text-blue-600 font-bold">$250</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">2nd Place Winner</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Charity Tab */}
          <TabsContent value="charity" className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Charity Initiatives</h2>
              <Button onClick={() => { setCreateType("charity"); setShowCreateDialog(true); }} className="bg-black hover:bg-gray-800 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Start Campaign
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Heart className="h-8 w-8 text-red-600" />
                    <div>
                      <h3 className="font-semibold text-lg">Fashion for Good</h3>
                      <p className="text-sm text-gray-600">Supporting sustainable fashion education</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Raised</span>
                      <span className="font-bold text-green-600">$15,234</span>
                    </div>
                    <Progress value={76} className="h-3" />
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Goal: $20,000</span>
                      <span className="text-gray-600">234 donors</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-red-600 hover:bg-red-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Donate Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-black">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Globe className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-lg">Clean Ocean Initiative</h3>
                      <p className="text-sm text-gray-600">Removing plastic from fashion supply chain</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Raised</span>
                      <span className="font-bold text-green-600">$8,456</span>
                    </div>
                    <Progress value={42} className="h-3" />
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Goal: $20,000</span>
                      <span className="text-gray-600">156 donors</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    <Heart className="h-4 w-4 mr-2" />
                    Donate Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Create Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="bg-white text-black border-2 border-black max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {createType === "post" && "Create New Post"}
              {createType === "product" && "Add New Product"}
              {createType === "nft" && "Create NFT"}
              {createType === "fundraiser" && "Start Fundraiser"}
              {createType === "challenge" && "Launch Challenge"}
              {createType === "chatroom" && "Create Chat Room"}
              {createType === "charity" && "Start Charity Campaign"}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-6 space-y-4">
            {createType === "post" && (
              <>
                <div>
                  <Label>Post Type</Label>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" className="flex-1">
                      <Image className="h-4 w-4 mr-2" />
                      Photo
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Video className="h-4 w-4 mr-2" />
                      Video
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Text
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>Content</Label>
                  <Textarea
                    placeholder="Share your thoughts..."
                    className="bg-white border-2 border-black text-black mt-2"
                    rows={4}
                  />
                </div>
              </>
            )}

            {createType === "product" && (
              <>
                <div>
                  <Label>Product Name</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="Enter product name" />
                </div>
                <div>
                  <Label>Price</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="$0.00" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea className="bg-white border-2 border-black text-black mt-2" placeholder="Describe your product..." rows={3} />
                </div>
              </>
            )}

            {createType === "nft" && (
              <>
                <div>
                  <Label>NFT Name</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="Enter NFT name" />
                </div>
                <div>
                  <Label>Price (ETH)</Label>
                  <Input className="bg-white border-2 border-black text-black mt-2" placeholder="0.00 ETH" />
                </div>
                <div>
                  <Label>Rarity</Label>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" className="flex-1">Common</Button>
                    <Button variant="outline" className="flex-1">Rare</Button>
                    <Button variant="outline" className="flex-1">Epic</Button>
                    <Button variant="outline" className="flex-1">Legendary</Button>
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)} className="border-2 border-black">
                Cancel
              </Button>
              <Button className="bg-black hover:bg-gray-800 text-white">
                Create
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}