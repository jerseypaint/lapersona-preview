import { useState } from "react";
import { useAppMode } from "@/contexts/AppModeContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Verified, Heart, MessageCircle, Bell, BellOff,
  Coins, ShoppingBag, Users, Award, Star, Eye,
  Gift, Crown, Play, Clock, Calendar, Share2,
  DollarSign, Video, Image, Coffee, Headphones,
  Lock, Globe, UserCheck, Send, Bookmark, Wallet
} from "lucide-react";

// Mock creator data from subscriber perspective
const creatorData = {
  username: "fashionista_alex",
  displayName: "Alexandra Chen",
  bio: "Fashion content creator, stylist, and entrepreneur ✨ Sharing daily outfit inspiration & style tips 💕 New videos every Tuesday & Friday!",
  profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b647?w=400&h=400&fit=crop&crop=face",
  coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
  isVerified: true,
  category: "Fashion & Style",
  followerCount: 847263,
  followingCount: 892,
  postCount: 2847,
  isFollowing: true,
  isNotificationsOn: true,
  memberSince: "March 2022",
  lastActive: "2 hours ago",
  tokenPrice: 0.0234,
  tokenSymbol: "ALEX",
  vipPrice: 9.99,
  avgVideoLength: "8:45",
  totalWatchTime: "2.3M hours"
};

const mockPosts = [
  {
    id: "1",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=300&fit=crop",
    title: "Spring Wardrobe Essentials Haul",
    duration: "12:34",
    views: 45672,
    likes: 8934,
    timeAgo: "3 hours ago",
    isNew: true,
    isVipOnly: false
  },
  {
    id: "2", 
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=300&fit=crop",
    title: "Styling Tips for Petite Women",
    duration: "9:18",
    views: 67234,
    likes: 12456,
    timeAgo: "1 day ago",
    isNew: false,
    isVipOnly: false
  },
  {
    id: "3",
    type: "video", 
    thumbnail: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=300&fit=crop",
    title: "VIP EXCLUSIVE: Behind the Scenes",
    duration: "15:22",
    views: 23451,
    likes: 7892,
    timeAgo: "2 days ago",
    isNew: false,
    isVipOnly: true
  },
  {
    id: "4",
    type: "livestream",
    thumbnail: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=300&fit=crop",
    title: "LIVE: Styling Session Q&A",
    duration: "LIVE",
    views: 2847,
    likes: 892,
    timeAgo: "streaming now",
    isNew: true,
    isVipOnly: false
  }
];

const shopItems = [
  {
    id: "1",
    name: "Style Guide eBook",
    price: 19.99,
    image: "📚",
    description: "Complete guide to building a capsule wardrobe"
  },
  {
    id: "2", 
    name: "Signature Collection Tee",
    price: 29.99,
    image: "👕",
    description: "Limited edition creator merchandise"
  },
  {
    id: "3",
    name: "Personal Styling Session",
    price: 199.99,
    image: "✨",
    description: "One-on-one virtual styling consultation"
  },
  {
    id: "4",
    name: "Monthly Style Box",
    price: 89.99,
    image: "📦",
    description: "Curated fashion pieces delivered monthly"
  }
];

export default function SubscriberCreatorProfile() {
  const [selectedTab, setSelectedTab] = useState("videos");
  const [isFollowing, setIsFollowing] = useState(creatorData.isFollowing);
  const [notificationsOn, setNotificationsOn] = useState(creatorData.isNotificationsOn);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleNotifications = () => {
    setNotificationsOn(!notificationsOn);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 bg-gray-200">
        <img 
          src={creatorData.coverImage} 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      {/* Creator Profile Header */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white border-2 border-blue-200 rounded-lg p-6 mb-6 shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
                <AvatarImage src={creatorData.profileImage} />
                <AvatarFallback>{creatorData.displayName[0]}</AvatarFallback>
              </Avatar>
              {creatorData.isVerified && (
                <div className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2">
                  <Verified className="h-6 w-6 text-white" />
                </div>
              )}
            </div>
            
            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-black">{creatorData.displayName}</h1>
                    {creatorData.isVerified && (
                      <Badge className="bg-blue-600 text-white">Verified Creator</Badge>
                    )}
                    <Badge className="bg-black text-white">{creatorData.category}</Badge>
                  </div>
                  
                  <p className="text-gray-600 mb-2">@{creatorData.username}</p>
                  <p className="text-black mb-4 max-w-2xl">{creatorData.bio}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span>📍 Member since {creatorData.memberSince}</span>
                    <span>🟢 Active {creatorData.lastActive}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 min-w-48">
                  <Button 
                    onClick={handleFollow}
                    className={`w-full font-medium ${
                      isFollowing 
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <UserCheck className="h-4 w-4 mr-2" />
                        Following
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4 mr-2" />
                        Follow
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    onClick={handleNotifications}
                    variant="outline"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    {notificationsOn ? (
                      <>
                        <Bell className="h-4 w-4 mr-2" />
                        Notifications On
                      </>
                    ) : (
                      <>
                        <BellOff className="h-4 w-4 mr-2" />
                        Turn On Notifications
                      </>
                    )}
                  </Button>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                    <Button 
                      variant="outline"
                      className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Creator Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{creatorData.followerCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Subscribers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{creatorData.postCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Videos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{creatorData.avgVideoLength}</div>
                  <div className="text-sm text-gray-600">Avg Video Length</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{creatorData.totalWatchTime}</div>
                  <div className="text-sm text-gray-600">Total Watch Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Token Widget */}
        <div className="mb-6">
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Coins className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Creator Token: ${creatorData.tokenSymbol}</h3>
                    <p className="text-purple-100">Current Price: ${creatorData.tokenPrice} (+5.7% today)</p>
                    <p className="text-purple-100 text-sm">Support Alexandra by buying her creator tokens</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button className="bg-white text-purple-600 hover:bg-purple-50 font-bold">
                    <Wallet className="h-4 w-4 mr-2" />
                    Buy Tokens
                  </Button>
                  <Button className="bg-purple-400 text-white hover:bg-purple-300 font-bold">
                    <Crown className="h-4 w-4 mr-2" />
                    VIP ${creatorData.vipPrice}/mo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="bg-white border-2 border-blue-200 mb-6">
            <TabsTrigger value="videos">Latest Videos</TabsTrigger>
            <TabsTrigger value="live">Live & Exclusive</TabsTrigger>
            <TabsTrigger value="shop">Creator Shop</TabsTrigger>
            <TabsTrigger value="community">Community</TabsTrigger>
            <TabsTrigger value="support">Support Creator</TabsTrigger>
          </TabsList>
          
          {/* Videos Tab */}
          <TabsContent value="videos">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockPosts.map((post) => (
                <Card key={post.id} className="bg-white border-2 border-blue-200 overflow-hidden hover:shadow-lg transition-all hover:border-blue-400">
                  <div className="relative aspect-video">
                    <img 
                      src={post.thumbnail} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Video overlay */}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                    
                    {/* Duration badge */}
                    <Badge className="absolute bottom-2 right-2 bg-black/80 text-white">
                      {post.duration}
                    </Badge>
                    
                    {/* Status badges */}
                    <div className="absolute top-2 left-2 space-y-1">
                      {post.isNew && (
                        <Badge className="bg-red-500 text-white block">NEW</Badge>
                      )}
                      {post.isVipOnly && (
                        <Badge className="bg-purple-600 text-white flex items-center gap-1">
                          <Crown className="h-3 w-3" />
                          VIP
                        </Badge>
                      )}
                      {post.type === "livestream" && (
                        <Badge className="bg-red-500 text-white animate-pulse">LIVE</Badge>
                      )}
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className="font-bold text-black mb-2 line-clamp-2">{post.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {post.views.toLocaleString()} views
                      </span>
                      <span>{post.timeAgo}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors">
                          <Heart className="h-4 w-4" />
                          <span className="text-sm">{post.likes.toLocaleString()}</span>
                        </button>
                        <button className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition-colors">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-sm">Comment</span>
                        </button>
                        <button className="flex items-center gap-1 text-gray-600 hover:text-purple-600 transition-colors">
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                      <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                        Watch
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Live Tab */}
          <TabsContent value="live">
            <div className="space-y-6">
              {/* Live Stream */}
              <Card className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center animate-pulse">
                      <span className="text-red-500 font-bold text-lg">LIVE</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Live Styling Session</h2>
                      <p className="text-red-100">Alexandra is styling outfits with viewers right now!</p>
                      <p className="text-red-100 text-sm">2,847 viewers • Started 23 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button className="bg-white text-red-500 hover:bg-red-50 font-bold">
                      🎥 Join Live Stream
                    </Button>
                    <Button className="bg-red-400 text-white hover:bg-red-300 font-bold">
                      💝 Send Virtual Gift
                    </Button>
                    <Button className="bg-purple-600 text-white hover:bg-purple-700 font-bold">
                      💬 Live Chat
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* VIP Exclusive Content */}
              <Card className="bg-white border-2 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-purple-600 flex items-center gap-2">
                    <Crown className="h-5 w-5" />
                    VIP Exclusive Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h3 className="font-bold text-purple-700 mb-2">Behind the Scenes: Photoshoot</h3>
                      <p className="text-sm text-gray-600 mb-3">Exclusive footage from Alexandra's latest brand collaboration photoshoot</p>
                      <Button className="bg-purple-600 text-white hover:bg-purple-700">
                        <Crown className="h-4 w-4 mr-2" />
                        Upgrade to VIP to Watch
                      </Button>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h3 className="font-bold text-purple-700 mb-2">Personal Styling Q&A</h3>
                      <p className="text-sm text-gray-600 mb-3">Private session where Alexandra answers your personal styling questions</p>
                      <Button className="bg-purple-600 text-white hover:bg-purple-700">
                        <Crown className="h-4 w-4 mr-2" />
                        Become VIP Member
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Shop Tab */}
          <TabsContent value="shop">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shopItems.map((item) => (
                <Card key={item.id} className="bg-white border-2 border-blue-200">
                  <CardContent className="p-4">
                    <div className="text-4xl text-center mb-4">{item.image}</div>
                    <h3 className="font-bold text-black mb-2">{item.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                    <div className="text-xl font-bold text-blue-600 mb-4">${item.price}</div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-600">Community Chat</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="font-medium text-blue-700">Sarah_Style_123</div>
                      <div className="text-sm text-gray-600">Alexandra's styling tips changed my whole wardrobe! 💕</div>
                      <div className="text-xs text-gray-500 mt-1">2 minutes ago</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="font-medium text-purple-700">FashionFan_Emma</div>
                      <div className="text-sm text-gray-600">Can't wait for the next live session! 🔥</div>
                      <div className="text-xs text-gray-500 mt-1">5 minutes ago</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="font-medium text-green-700">StyleLover_Mia</div>
                      <div className="text-sm text-gray-600">Just bought her eBook - it's amazing! 📚</div>
                      <div className="text-xs text-gray-500 mt-1">8 minutes ago</div>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Join Community Chat (89 online)
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-600">Watch Party</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg mb-4">
                    <h3 className="font-bold text-purple-700 mb-2">Fashion Week Highlights</h3>
                    <p className="text-sm text-gray-600 mb-3">Watch together as Alexandra reacts to the latest runway shows</p>
                    <div className="flex items-center gap-2 text-sm text-purple-600 mb-4">
                      <Users className="h-4 w-4" />
                      <span>34 subscribers watching together</span>
                    </div>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      🍿 Join Watch Party
                    </Button>
                  </div>
                  <div className="text-center text-gray-600">
                    <Calendar className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Next watch party: Friday 8PM EST</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Send Tip */}
              <Card className="bg-gradient-to-br from-green-100 to-emerald-100 border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-600 flex items-center gap-2">
                    <Gift className="h-5 w-5" />
                    Send Tip
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">Show your appreciation with a tip</p>
                    <div className="grid grid-cols-3 gap-2">
                      <Button className="bg-green-600 text-white hover:bg-green-700">$5</Button>
                      <Button className="bg-green-600 text-white hover:bg-green-700">$10</Button>
                      <Button className="bg-green-600 text-white hover:bg-green-700">$25</Button>
                    </div>
                    <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                      <Heart className="h-4 w-4 mr-2" />
                      Send Custom Tip
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Creator Tokens */}
              <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-2 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-purple-600 flex items-center gap-2">
                    <Coins className="h-5 w-5" />
                    Creator Tokens
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">${creatorData.tokenPrice}</div>
                      <div className="text-sm text-gray-600">per {creatorData.tokenSymbol} token</div>
                      <div className="text-xs text-green-600">↗ +5.7% today</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded text-center">
                      <div className="text-sm text-gray-600">You own: <span className="font-bold">0 tokens</span></div>
                    </div>
                    <Button className="w-full bg-purple-600 text-white hover:bg-purple-700">
                      <Coins className="h-4 w-4 mr-2" />
                      Buy Tokens
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* VIP Membership */}
              <Card className="bg-gradient-to-br from-blue-100 to-cyan-100 border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-600 flex items-center gap-2">
                    <Crown className="h-5 w-5" />
                    VIP Membership
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">${creatorData.vipPrice}</div>
                      <div className="text-sm text-gray-600">per month</div>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>Exclusive VIP content</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-blue-500" />
                        <span>Priority chat responses</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-purple-500" />
                        <span>Monthly 1:1 styling call</span>
                      </div>
                    </div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      <Crown className="h-4 w-4 mr-2" />
                      Upgrade to VIP
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}