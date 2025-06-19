import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Video,
  Calendar,
  Clock,
  Users,
  MessageCircle,
  Heart,
  Share2,
  Star,
  Camera,
  Mic,
  MicOff,
  VideoOff,
  Phone,
  Settings,
  UserPlus,
  Gift,
  Award
} from "lucide-react";

export default function LiveStyleSessions() {
  const [activeSession, setActiveSession] = useState(null);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);

  const liveSessions = [
    {
      id: 1,
      title: "Spring Fashion Trends 2024",
      stylist: "Isabella Rodriguez",
      stylistImage: "/api/placeholder/60/60",
      rating: 4.9,
      experience: "12 years",
      currentViewers: 247,
      maxViewers: 500,
      status: "live",
      duration: "45 min",
      startTime: "2:00 PM EST",
      category: "Trends",
      price: 25,
      description: "Discover the latest spring trends and how to incorporate them into your wardrobe",
      thumbnail: "/api/placeholder/400/225",
      features: ["Q&A Session", "Style Tips", "Trend Analysis", "Shopping Guide"],
      topics: ["Color Trends", "Silhouettes", "Accessories", "Seasonal Styling"]
    },
    {
      id: 2,
      title: "Personal Styling Consultation",
      stylist: "Sofia Andersson",
      stylistImage: "/api/placeholder/60/60",
      rating: 4.8,
      experience: "8 years",
      currentViewers: 89,
      maxViewers: 100,
      status: "live",
      duration: "60 min",
      startTime: "3:30 PM EST",
      category: "Consultation",
      price: 75,
      description: "One-on-one styling session with personalized advice and wardrobe planning",
      thumbnail: "/api/placeholder/400/225",
      features: ["Personal Consultation", "Wardrobe Audit", "Style Recommendations", "Shopping List"],
      topics: ["Body Type Analysis", "Color Palette", "Wardrobe Essentials", "Budget Styling"]
    },
    {
      id: 3,
      title: "Sustainable Fashion Workshop",
      stylist: "Marcus Chen",
      stylistImage: "/api/placeholder/60/60",
      rating: 4.7,
      experience: "10 years",
      currentViewers: 156,
      maxViewers: 300,
      status: "starting-soon",
      duration: "90 min",
      startTime: "5:00 PM EST",
      category: "Workshop",
      price: 40,
      description: "Learn about sustainable fashion practices and building an eco-conscious wardrobe",
      thumbnail: "/api/placeholder/400/225",
      features: ["Interactive Workshop", "Sustainability Tips", "Brand Recommendations", "DIY Projects"],
      topics: ["Ethical Brands", "Capsule Wardrobe", "Clothing Care", "Upcycling"]
    }
  ];

  const upcomingSessions = [
    {
      id: 4,
      title: "Wedding Guest Style Guide",
      stylist: "Emma Thompson",
      date: "Tomorrow",
      time: "2:00 PM EST",
      price: 30,
      attendees: 145
    },
    {
      id: 5,
      title: "Professional Wardrobe Essentials",
      stylist: "David Kim",
      date: "March 18",
      time: "1:00 PM EST",
      price: 35,
      attendees: 89
    },
    {
      id: 6,
      title: "Vintage Fashion Styling",
      stylist: "Luna Martinez",
      date: "March 20",
      time: "4:00 PM EST",
      price: 45,
      attendees: 67
    }
  ];

  const sessionChat = [
    {
      id: 1,
      user: "FashionLover123",
      message: "Love the color combinations you're showing!",
      timestamp: "2:15 PM",
      type: "message"
    },
    {
      id: 2,
      user: "StyleSeeker",
      message: "Where can I find that blazer you mentioned?",
      timestamp: "2:16 PM",
      type: "question"
    },
    {
      id: 3,
      user: "Isabella Rodriguez",
      message: "The blazer is from Zara's new collection! Link in the chat.",
      timestamp: "2:17 PM",
      type: "stylist-response"
    },
    {
      id: 4,
      user: "TrendWatcher",
      message: "Can you show outfit ideas for petite figures?",
      timestamp: "2:18 PM",
      type: "question"
    }
  ];

  const joinSession = (sessionId) => {
    const session = liveSessions.find(s => s.id === sessionId);
    setActiveSession(session);
  };

  const leaveSession = () => {
    setActiveSession(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {!activeSession ? (
          <>
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Live Style Sessions</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Join real-time styling advice sessions with expert fashion professionals. Get personalized recommendations and answers to your style questions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <Tabs defaultValue="live" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="live">Live Now</TabsTrigger>
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="recordings">Recordings</TabsTrigger>
                  </TabsList>

                  <TabsContent value="live" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {liveSessions.map((session) => (
                        <Card key={session.id} className="overflow-hidden">
                          <div className="relative">
                            <img
                              src={session.thumbnail}
                              alt={session.title}
                              className="w-full h-48 object-cover"
                            />
                            <div className="absolute top-2 left-2">
                              <Badge className={`${
                                session.status === 'live' ? 'bg-red-600 animate-pulse' : 
                                session.status === 'starting-soon' ? 'bg-orange-600' : 'bg-gray-600'
                              } text-white`}>
                                {session.status === 'live' ? 'LIVE' : 
                                 session.status === 'starting-soon' ? 'STARTING SOON' : 'UPCOMING'}
                              </Badge>
                            </div>
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-black/80 text-white">
                                {session.currentViewers}/{session.maxViewers}
                              </Badge>
                            </div>
                            <div className="absolute bottom-2 left-2">
                              <Badge variant="outline" className="bg-white/90">
                                ${session.price}
                              </Badge>
                            </div>
                          </div>

                          <CardContent className="p-6">
                            <div className="flex items-start space-x-4 mb-4">
                              <img
                                src={session.stylistImage}
                                alt={session.stylist}
                                className="w-12 h-12 rounded-full"
                              />
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-1">{session.title}</h3>
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                  <span>{session.stylist}</span>
                                  <div className="flex items-center">
                                    <Star className="h-3 w-3 text-yellow-500 mr-1" />
                                    {session.rating}
                                  </div>
                                  <span>•</span>
                                  <span>{session.experience}</span>
                                </div>
                              </div>
                            </div>

                            <p className="text-sm text-gray-600 mb-4">{session.description}</p>

                            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-2 text-gray-500" />
                                {session.duration}
                              </div>
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                                {session.startTime}
                              </div>
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-2 text-gray-500" />
                                {session.currentViewers} watching
                              </div>
                              <div className="flex items-center">
                                <Badge variant="outline" className="text-xs">
                                  {session.category}
                                </Badge>
                              </div>
                            </div>

                            <div className="mb-4">
                              <div className="flex flex-wrap gap-1">
                                {session.topics.slice(0, 3).map((topic, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="flex space-x-2">
                              <Button 
                                className="flex-1"
                                onClick={() => joinSession(session.id)}
                                disabled={session.status === 'upcoming'}
                              >
                                <Video className="h-4 w-4 mr-2" />
                                {session.status === 'live' ? 'Join Live' : 
                                 session.status === 'starting-soon' ? 'Join Session' : 'Schedule'}
                              </Button>
                              <Button variant="outline" size="sm">
                                <Heart className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="upcoming" className="space-y-4">
                    {upcomingSessions.map((session) => (
                      <Card key={session.id}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-lg mb-1">{session.title}</h3>
                              <div className="text-sm text-gray-600 space-y-1">
                                <div>with {session.stylist}</div>
                                <div className="flex items-center space-x-4">
                                  <span>{session.date} at {session.time}</span>
                                  <span>•</span>
                                  <span>{session.attendees} registered</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-bold text-green-600 mb-2">${session.price}</div>
                              <Button>
                                <Calendar className="h-4 w-4 mr-2" />
                                Reserve Spot
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="recordings" className="space-y-4">
                    <div className="text-center py-8">
                      <Video className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium mb-2">Session Recordings</h3>
                      <p className="text-gray-600 mb-4">Access recordings of past styling sessions</p>
                      <Button>Browse Recordings</Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Featured Stylists */}
                <Card>
                  <CardHeader>
                    <CardTitle>Featured Stylists</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {['Isabella Rodriguez', 'Sofia Andersson', 'Marcus Chen'].map((stylist, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <img
                          src={`/api/placeholder/40/40`}
                          alt={stylist}
                          className="w-10 h-10 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{stylist}</div>
                          <div className="flex items-center text-xs text-gray-600">
                            <Star className="h-3 w-3 text-yellow-500 mr-1" />
                            4.9 • Online now
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Session
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Gift className="h-4 w-4 mr-2" />
                      Gift Session
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Award className="h-4 w-4 mr-2" />
                      Become Stylist
                    </Button>
                  </CardContent>
                </Card>

                {/* Session Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active Sessions</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Live Viewers</span>
                      <span className="font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Expert Stylists</span>
                      <span className="font-medium">156</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Sessions Today</span>
                      <span className="font-medium">89</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </>
        ) : (
          /* Live Session Interface */
          <div className="h-screen flex flex-col">
            {/* Session Header */}
            <div className="bg-white border-b p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button variant="outline" onClick={leaveSession}>
                    <Phone className="h-4 w-4 mr-2" />
                    Leave
                  </Button>
                  <div>
                    <h2 className="font-semibold">{activeSession.title}</h2>
                    <div className="text-sm text-gray-600">
                      with {activeSession.stylist} • {activeSession.currentViewers} viewers
                    </div>
                  </div>
                </div>
                <Badge className="bg-red-600 text-white animate-pulse">LIVE</Badge>
              </div>
            </div>

            {/* Main Session Area */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 bg-black">
              {/* Video Area */}
              <div className="lg:col-span-3 relative flex items-center justify-center">
                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Video className="h-24 w-24 mx-auto mb-4 opacity-50" />
                    <p className="text-xl mb-2">Live Styling Session</p>
                    <p className="text-gray-400">Video stream would appear here</p>
                  </div>
                </div>
                
                {/* Video Controls */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex items-center space-x-2 bg-black/50 rounded-lg p-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className="text-white hover:bg-white/20"
                    >
                      {isAudioOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className="text-white hover:bg-white/20"
                    >
                      {isVideoOn ? <Camera className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Chat Sidebar */}
              <div className="lg:col-span-1 bg-white flex flex-col">
                <div className="p-4 border-b">
                  <h3 className="font-medium">Session Chat</h3>
                  <div className="text-sm text-gray-600">{sessionChat.length} messages</div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {sessionChat.map((chat) => (
                    <div key={chat.id} className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs font-medium ${
                          chat.type === 'stylist-response' ? 'text-purple-600' : 'text-gray-700'
                        }`}>
                          {chat.user}
                        </span>
                        <span className="text-xs text-gray-500">{chat.timestamp}</span>
                      </div>
                      <p className="text-sm">{chat.message}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Ask a question..."
                      className="flex-1 px-3 py-2 border rounded-md text-sm"
                    />
                    <Button size="sm">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}