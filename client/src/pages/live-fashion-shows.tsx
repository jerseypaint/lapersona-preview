import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  Play, Pause, Volume2, VolumeX, Maximize, Settings,
  Users, MessageSquare, Heart, Share2, Eye, Star,
  Calendar, Clock, MapPin, Camera, Video, Mic,
  Gift, Crown, Trophy, Fire, Zap, ShoppingBag,
  TrendingUp, Globe, Headphones, Smartphone, Monitor
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function LiveFashionShows() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentShow, setCurrentShow] = useState("paris_fw_2024");
  const [chatMessage, setChatMessage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewerCount, setViewerCount] = useState(24750);
  const [selectedQuality, setSelectedQuality] = useState("1080p");

  // Live update viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 50) - 25);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Live Fashion Shows Data
  const showsData = {
    featuredShow: {
      id: "paris_fw_2024",
      title: "Paris Fashion Week 2024 - Chanel Haute Couture",
      designer: "Virginie Viard",
      brand: "Chanel",
      status: "live",
      viewers: 247890,
      duration: "45 minutes",
      startTime: "2024-01-15T20:00:00Z",
      location: "Grand Palais, Paris",
      description: "Experience the latest Chanel Haute Couture collection in stunning 4K with immersive 360° views",
      tags: ["Haute Couture", "Paris Fashion Week", "Luxury", "French Fashion"],
      streamQuality: ["4K", "1080p", "720p", "480p"],
      languages: ["English", "French", "Japanese", "Mandarin"],
      vrSupported: true,
      interactiveFeatures: ["Shop the Look", "Virtual Front Row", "Backstage Access"],
      sponsors: ["L'Oréal", "Moët & Chandon", "BMW"],
      socialStats: {
        likes: 45670,
        shares: 12890,
        comments: 8950
      }
    },
    liveShows: [
      {
        id: "milan_ss_2024",
        title: "Milan Spring/Summer 2024 - Versace",
        designer: "Donatella Versace",
        brand: "Versace",
        status: "live",
        viewers: 189340,
        thumbnail: "/api/placeholder/400/300",
        startTime: "2024-01-15T18:30:00Z",
        timeRemaining: "12 minutes",
        category: "Ready-to-Wear",
        featured: true
      },
      {
        id: "london_aw_2024",
        title: "London Autumn/Winter 2024 - Burberry",
        designer: "Daniel Lee",
        brand: "Burberry",
        status: "starting_soon",
        viewers: 0,
        thumbnail: "/api/placeholder/400/300",
        startTime: "2024-01-15T21:00:00Z",
        timeRemaining: "45 minutes",
        category: "Ready-to-Wear",
        featured: false
      },
      {
        id: "ny_resort_2024",
        title: "New York Resort 2024 - Marc Jacobs",
        designer: "Marc Jacobs",
        brand: "Marc Jacobs",
        status: "live",
        viewers: 156780,
        thumbnail: "/api/placeholder/400/300",
        startTime: "2024-01-15T19:15:00Z",
        timeRemaining: "8 minutes",
        category: "Resort",
        featured: false
      }
    ],
    upcomingShows: [
      {
        id: "tokyo_fw_2024",
        title: "Tokyo Fashion Week 2024 - Issey Miyake",
        designer: "Satoshi Kondo",
        brand: "Issey Miyake",
        scheduledTime: "2024-01-16T10:00:00Z",
        location: "Tokyo, Japan",
        category: "Ready-to-Wear",
        estimatedViewers: 180000,
        reminderSet: false
      },
      {
        id: "couture_week_2024",
        title: "Haute Couture Week - Dior",
        designer: "Maria Grazia Chiuri",
        brand: "Dior",
        scheduledTime: "2024-01-17T15:30:00Z",
        location: "Paris, France",
        category: "Haute Couture",
        estimatedViewers: 320000,
        reminderSet: true
      },
      {
        id: "sustainable_fashion_2024",
        title: "Sustainable Fashion Summit - Stella McCartney",
        designer: "Stella McCartney",
        brand: "Stella McCartney",
        scheduledTime: "2024-01-18T14:00:00Z",
        location: "London, UK",
        category: "Sustainable Fashion",
        estimatedViewers: 145000,
        reminderSet: false
      }
    ],
    recentShows: [
      {
        id: "gucci_cruise_2024",
        title: "Gucci Cruise 2024",
        designer: "Sabato De Sarno",
        views: 2450000,
        date: "2024-01-10",
        duration: "38 minutes",
        rating: 4.8,
        highlights: ["Opening Look", "Signature Pieces", "Finale Walk"]
      },
      {
        id: "prada_fw_2024",
        title: "Prada Fall/Winter 2024",
        designer: "Miuccia Prada",
        views: 1890000,
        date: "2024-01-08",
        duration: "42 minutes",
        rating: 4.9,
        highlights: ["Minimalist Collection", "Tech Integration", "Sustainable Materials"]
      }
    ],
    chatFeed: [
      {
        id: "msg_001",
        user: "@fashion_lover_nyc",
        message: "That opening look is absolutely stunning! 😍",
        timestamp: "2 minutes ago",
        verified: false,
        likes: 45
      },
      {
        id: "msg_002",
        user: "@style_expert",
        message: "The fabric detailing on that dress is incredible - classic Chanel craftsmanship",
        timestamp: "3 minutes ago",
        verified: true,
        likes: 127
      },
      {
        id: "msg_003",
        user: "@fashionweek_insider",
        message: "Anyone know where I can get that black jacket? Need it for my collection!",
        timestamp: "4 minutes ago",
        verified: false,
        likes: 23
      },
      {
        id: "msg_004",
        user: "@haute_couture_fan",
        message: "This is why Chanel remains the pinnacle of luxury fashion ✨",
        timestamp: "5 minutes ago",
        verified: false,
        likes: 89
      }
    ],
    vrExperience: {
      available: true,
      features: [
        "360° Runway Views",
        "Virtual Front Row Seats",
        "Backstage Access",
        "Designer Commentary",
        "Interactive Product Catalog",
        "Social Viewing Rooms"
      ],
      requirements: ["VR Headset", "High-speed Internet", "VR App"],
      supportedDevices: ["Oculus Quest", "HTC Vive", "PlayStation VR", "Mobile VR"]
    },
    interactiveShop: {
      featuredLooks: [
        {
          lookNumber: 15,
          name: "Classic Chanel Tweed Suit",
          price: "$8,400",
          availability: "Pre-order",
          deliveryTime: "8-12 weeks",
          customization: true,
          materials: ["Wool Tweed", "Silk Lining", "Gold Hardware"]
        },
        {
          lookNumber: 23,
          name: "Embellished Evening Gown",
          price: "$15,200",
          availability: "Made to Order",
          deliveryTime: "12-16 weeks",
          customization: true,
          materials: ["Silk Chiffon", "Hand Beading", "Feather Details"]
        },
        {
          lookNumber: 31,
          name: "Quilted Leather Handbag",
          price: "$4,900",
          availability: "Available Now",
          deliveryTime: "2-4 weeks",
          customization: false,
          materials: ["Lambskin Leather", "Chain Strap", "Gold Hardware"]
        }
      ]
    },
    socialFeatures: {
      reactions: {
        love: 45670,
        fire: 23450,
        star: 18920,
        crown: 12340,
        clap: 34560
      },
      trending: [
        "#ChanelCouture2024",
        "#ParisFashionWeek",
        "#HauteCouture",
        "#LivingLuxury",
        "#FashionSense"
      ]
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Send chat message
  const sendChatMessage = () => {
    if (chatMessage.trim()) {
      // Add to chat feed logic here
      setChatMessage("");
      toast({
        title: "Message sent!",
        description: "Your message has been added to the live chat",
      });
    }
  };

  // Set reminder mutation
  const setReminderMutation = useMutation({
    mutationFn: async (showData: any) => {
      return apiRequest("POST", "/api/live-shows/reminder", showData);
    },
    onSuccess: () => {
      toast({
        title: "Reminder Set!",
        description: "You'll be notified when the show starts",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to set reminders",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
    },
  });

  // Shop look mutation
  const shopLookMutation = useMutation({
    mutationFn: async (lookData: any) => {
      return apiRequest("POST", "/api/live-shows/shop-look", lookData);
    },
    onSuccess: () => {
      toast({
        title: "Added to Cart!",
        description: "The item has been added to your shopping cart",
      });
    },
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="live" className="space-y-8">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 bg-gray-800">
              <TabsTrigger value="live">Live Shows</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="archive">Archive</TabsTrigger>
              <TabsTrigger value="vr">VR Experience</TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="space-y-8">
              {/* Main Live Stream */}
              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardContent className="p-0">
                      <div className="relative aspect-video bg-black rounded-t-lg overflow-hidden">
                        <video
                          ref={videoRef}
                          className="w-full h-full object-cover"
                          poster="/api/placeholder/1280/720"
                        />
                        
                        {/* Live Badge */}
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-600 text-white px-3 py-1 animate-pulse">
                            <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                            LIVE
                          </Badge>
                        </div>
                        
                        {/* Viewer Count */}
                        <div className="absolute top-4 right-4 bg-black bg-opacity-60 px-3 py-1 rounded-full">
                          <div className="flex items-center space-x-2 text-white">
                            <Eye className="h-4 w-4" />
                            <span>{viewerCount.toLocaleString()} watching</span>
                          </div>
                        </div>
                        
                        {/* Video Controls */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={togglePlay}
                                className="text-white hover:bg-white hover:bg-opacity-20"
                              >
                                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                              </Button>
                              
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setIsMuted(!isMuted)}
                                  className="text-white hover:bg-white hover:bg-opacity-20"
                                >
                                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                                </Button>
                                <div className="w-20 h-1 bg-gray-600 rounded-full">
                                  <div className="h-full bg-white rounded-full" style={{ width: `${volume}%` }}></div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                                <SelectTrigger className="w-20 h-8 bg-transparent border-gray-600 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {showsData.featuredShow.streamQuality.map((quality) => (
                                    <SelectItem key={quality} value={quality}>{quality}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white hover:bg-white hover:bg-opacity-20"
                              >
                                <Settings className="h-5 w-5" />
                              </Button>
                              
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsFullscreen(!isFullscreen)}
                                className="text-white hover:bg-white hover:bg-opacity-20"
                              >
                                <Maximize className="h-5 w-5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h1 className="text-2xl font-bold mb-2">{showsData.featuredShow.title}</h1>
                            <div className="flex items-center space-x-4 text-gray-400">
                              <span>by {showsData.featuredShow.designer}</span>
                              <span>•</span>
                              <span>{showsData.featuredShow.location}</span>
                              <span>•</span>
                              <span>{showsData.featuredShow.duration}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-purple-600">{showsData.featuredShow.brand}</Badge>
                            {showsData.featuredShow.vrSupported && (
                              <Badge className="bg-blue-600">VR Available</Badge>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-gray-300 mb-4">{showsData.featuredShow.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-6">
                          {showsData.featuredShow.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="border-gray-600 text-gray-300">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            {Object.entries(showsData.socialFeatures.reactions).map(([reaction, count]) => (
                              <Button key={reaction} variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                <span className="mr-2">
                                  {reaction === 'love' ? '❤️' : 
                                   reaction === 'fire' ? '🔥' :
                                   reaction === 'star' ? '⭐' :
                                   reaction === 'crown' ? '👑' : '👏'}
                                </span>
                                {count.toLocaleString()}
                              </Button>
                            ))}
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" className="border-gray-600">
                              <Share2 className="h-4 w-4 mr-2" />
                              Share
                            </Button>
                            <Button className="bg-purple-600 hover:bg-purple-700">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Shop the Show
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Live Chat & Social */}
                <div className="space-y-6">
                  <Card className="bg-gray-900 border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="h-5 w-5" />
                        <span>Live Chat</span>
                        <Badge className="bg-green-600 ml-auto">
                          {showsData.featuredShow.socialStats.comments.toLocaleString()}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
                        {showsData.chatFeed.map((message) => (
                          <div key={message.id} className="p-3 bg-gray-800 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center space-x-2">
                                <span className="font-medium text-purple-400">{message.user}</span>
                                {message.verified && (
                                  <Badge className="bg-blue-600 text-xs">✓</Badge>
                                )}
                              </div>
                              <div className="flex items-center space-x-1 text-gray-400 text-xs">
                                <Heart className="h-3 w-3" />
                                <span>{message.likes}</span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-300">{message.message}</p>
                            <div className="text-xs text-gray-500 mt-1">{message.timestamp}</div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Join the conversation..."
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          className="bg-gray-800 border-gray-600 text-white"
                          onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                        />
                        <Button onClick={sendChatMessage} className="bg-purple-600">
                          Send
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gray-900 border-gray-700">
                    <CardHeader>
                      <CardTitle>Shop the Look</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {showsData.interactiveShop.featuredLooks.slice(0, 2).map((look, index) => (
                          <div key={index} className="p-3 bg-gray-800 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <div className="font-medium">Look #{look.lookNumber}</div>
                                <div className="text-sm text-gray-400">{look.name}</div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-purple-400">{look.price}</div>
                                <div className="text-xs text-gray-500">{look.availability}</div>
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              className="w-full bg-purple-600 hover:bg-purple-700"
                              onClick={() => shopLookMutation.mutate({ lookId: look.lookNumber })}
                            >
                              <ShoppingBag className="h-3 w-3 mr-2" />
                              Shop Now
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              
              {/* Other Live Shows */}
              <div>
                <h2 className="text-xl font-bold mb-6">Other Live Shows</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {showsData.liveShows.map((show) => (
                    <Card key={show.id} className="bg-gray-900 border-gray-700 hover:border-purple-500 transition-colors cursor-pointer">
                      <div className="relative">
                        <div className="aspect-video bg-gray-700 rounded-t-lg overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                            {show.title.split(' - ')[1]}
                          </div>
                        </div>
                        <div className="absolute top-2 left-2">
                          <Badge className={`${
                            show.status === 'live' ? 'bg-red-600 animate-pulse' : 'bg-yellow-600'
                          }`}>
                            {show.status === 'live' ? 'LIVE' : 'STARTING SOON'}
                          </Badge>
                        </div>
                        {show.status === 'live' && (
                          <div className="absolute top-2 right-2 bg-black bg-opacity-60 px-2 py-1 rounded text-xs">
                            <Eye className="h-3 w-3 inline mr-1" />
                            {show.viewers.toLocaleString()}
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold mb-2">{show.title}</h3>
                        <div className="text-sm text-gray-400 mb-2">by {show.designer}</div>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="border-gray-600">
                            {show.category}
                          </Badge>
                          <span className="text-xs text-gray-500">{show.timeRemaining}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Upcoming Shows</h2>
                <div className="space-y-4">
                  {showsData.upcomingShows.map((show) => (
                    <Card key={show.id} className="bg-gray-900 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-bold mb-2">{show.title}</h3>
                            <div className="flex items-center space-x-4 text-gray-400">
                              <span>by {show.designer}</span>
                              <span>•</span>
                              <span>{show.location}</span>
                              <span>•</span>
                              <span>{new Date(show.scheduledTime).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-purple-400 mb-2">
                              {show.estimatedViewers.toLocaleString()}
                            </div>
                            <div className="text-sm text-gray-500">expected viewers</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <Badge variant="outline" className="border-gray-600">
                            {show.category}
                          </Badge>
                          <Button
                            variant={show.reminderSet ? "default" : "outline"}
                            className={show.reminderSet ? "bg-green-600" : "border-gray-600"}
                            onClick={() => setReminderMutation.mutate({ showId: show.id })}
                          >
                            <Calendar className="h-4 w-4 mr-2" />
                            {show.reminderSet ? "Reminder Set" : "Set Reminder"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="archive" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6">Recent Shows</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {showsData.recentShows.map((show) => (
                    <Card key={show.id} className="bg-gray-900 border-gray-700">
                      <div className="aspect-video bg-gray-700 rounded-t-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                          {show.title}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold mb-2">{show.title}</h3>
                        <div className="text-sm text-gray-400 mb-2">by {show.designer}</div>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-400">
                            <span>{show.views.toLocaleString()} views</span>
                            <span>•</span>
                            <span>{show.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-500 mr-1" />
                            <span>{show.rating}</span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="text-sm text-gray-400 mb-2">Highlights:</div>
                          <div className="flex flex-wrap gap-1">
                            {show.highlights.map((highlight, i) => (
                              <Badge key={i} variant="outline" className="border-gray-600 text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <Button className="w-full bg-purple-600 hover:bg-purple-700">
                          <Play className="h-4 w-4 mr-2" />
                          Watch Replay
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="vr" className="space-y-6">
              <Card className="bg-gray-900 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Headphones className="h-6 w-6" />
                    <span>Virtual Reality Experience</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-bold mb-4">Immersive Fashion Shows</h3>
                      <p className="text-gray-300 mb-6">
                        Experience fashion shows like never before with our VR platform. Get front-row seats, 
                        explore backstage areas, and interact with the collection in 3D space.
                      </p>
                      
                      <div className="space-y-4">
                        {showsData.vrExperience.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-bold mb-4">Supported Devices</h3>
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {showsData.vrExperience.supportedDevices.map((device, index) => (
                          <div key={index} className="p-3 bg-gray-800 rounded-lg text-center">
                            <Smartphone className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                            <div className="text-sm">{device}</div>
                          </div>
                        ))}
                      </div>
                      
                      <Button className="w-full bg-purple-600 hover:bg-purple-700">
                        <Download className="h-4 w-4 mr-2" />
                        Download VR App
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}