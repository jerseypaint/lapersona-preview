import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Play, 
  Calendar, 
  MapPin, 
  Users, 
  Heart, 
  Share2, 
  Clock,
  Star,
  Video,
  Camera,
  Mic,
  Settings,
  Download,
  Bookmark,
  Filter
} from "lucide-react";

export default function LiveFashionShows() {
  const [selectedShow, setSelectedShow] = useState("paris-fw-2024");
  const [viewMode, setViewMode] = useState("live");

  const fashionShows = [
    {
      id: "paris-fw-2024",
      title: "Paris Fashion Week 2024",
      designer: "Chanel",
      location: "Grand Palais, Paris",
      date: "2024-03-05",
      time: "14:00 CET",
      status: "live",
      viewers: 125000,
      duration: "45 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Haute Couture",
      season: "Fall/Winter 2024"
    },
    {
      id: "milan-ss-2024",
      title: "Milan Fashion Week Spring/Summer",
      designer: "Versace",
      location: "Via Gesù, Milan",
      date: "2024-03-08",
      time: "16:30 CET",
      status: "upcoming",
      viewers: 89000,
      duration: "40 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Ready-to-Wear",
      season: "Spring/Summer 2024"
    },
    {
      id: "nyfw-2024",
      title: "New York Fashion Week",
      designer: "Marc Jacobs",
      location: "Spring Studios, NYC",
      date: "2024-02-28",
      time: "19:00 EST",
      status: "recorded",
      viewers: 67000,
      duration: "35 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Contemporary",
      season: "Fall/Winter 2024"
    },
    {
      id: "london-aw-2024",
      title: "London Fashion Week Autumn/Winter",
      designer: "Burberry",
      location: "Somerset House, London",
      date: "2024-03-12",
      time: "18:00 GMT",
      status: "upcoming",
      viewers: 95000,
      duration: "50 min",
      thumbnail: "/api/placeholder/400/300",
      category: "Luxury",
      season: "Autumn/Winter 2024"
    }
  ];

  const currentShow = fashionShows.find(show => show.id === selectedShow);

  const upcomingShows = fashionShows.filter(show => show.status === "upcoming");
  const liveShows = fashionShows.filter(show => show.status === "live");
  const recordedShows = fashionShows.filter(show => show.status === "recorded");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live": return "bg-red-100 text-red-700";
      case "upcoming": return "bg-blue-100 text-blue-700";
      case "recorded": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "live": return <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>;
      case "upcoming": return <Clock className="h-3 w-3" />;
      case "recorded": return <Video className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Live Fashion Shows</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch the latest fashion shows from Paris, Milan, New York, and London. Experience runway fashion in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Show List */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Fashion Shows</span>
                <Button variant="ghost" size="sm">
                  <Filter className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {fashionShows.map((show) => (
                <div
                  key={show.id}
                  className={`cursor-pointer rounded-lg p-3 border transition-all ${
                    selectedShow === show.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedShow(show.id)}
                >
                  <div className="relative mb-2">
                    <img
                      src={show.thumbnail}
                      alt={show.title}
                      className="w-full h-24 object-cover rounded-md"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className={`text-xs flex items-center gap-1 ${getStatusColor(show.status)}`}>
                        {getStatusIcon(show.status)}
                        {show.status.toUpperCase()}
                      </Badge>
                    </div>
                    {show.status === "recorded" && (
                      <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                        {show.duration}
                      </div>
                    )}
                  </div>
                  
                  <h4 className="font-medium text-sm mb-1">{show.designer}</h4>
                  <p className="text-xs text-gray-600 mb-2">{show.category}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center">
                      <Users className="h-3 w-3 mr-1" />
                      {show.viewers.toLocaleString()}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(show.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Player */}
          <Card className="lg:col-span-2">
            <CardContent className="p-0">
              {/* Video Player */}
              <div className="relative bg-black rounded-t-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="h-10 w-10 ml-1" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{currentShow?.designer}</h3>
                    <p className="text-white/80">{currentShow?.title}</p>
                  </div>
                </div>
                
                {/* Live Indicator */}
                {currentShow?.status === "live" && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-600 text-white animate-pulse">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      LIVE
                    </Badge>
                  </div>
                )}
                
                {/* Viewer Count */}
                <div className="absolute top-4 right-4 bg-black/80 text-white text-sm px-3 py-1 rounded-full">
                  <Users className="h-4 w-4 mr-1 inline" />
                  {currentShow?.viewers.toLocaleString()}
                </div>
                
                {/* Controls */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="bg-black/50 text-white hover:bg-black/70">
                    <Camera className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="bg-black/50 text-white hover:bg-black/70">
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="bg-black/50 text-white hover:bg-black/70">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Show Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{currentShow?.title}</h2>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {currentShow?.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {currentShow?.date} at {currentShow?.time}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {currentShow?.duration}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Heart className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">{currentShow?.category}</Badge>
                  <Badge variant="outline">{currentShow?.season}</Badge>
                  <Badge variant="outline">{currentShow?.designer}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sidebar Info */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Show Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="live" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="live">Live</TabsTrigger>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="recorded">Recorded</TabsTrigger>
                </TabsList>

                <TabsContent value="live" className="space-y-3">
                  {liveShows.length > 0 ? (
                    liveShows.map((show) => (
                      <div key={show.id} className="p-3 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{show.designer}</h4>
                          <Badge className="bg-red-100 text-red-700 text-xs">LIVE</Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">{show.location}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <Users className="h-3 w-3 mr-1" />
                          {show.viewers.toLocaleString()} watching
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">No live shows currently</p>
                  )}
                </TabsContent>

                <TabsContent value="upcoming" className="space-y-3">
                  {upcomingShows.map((show) => (
                    <div key={show.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{show.designer}</h4>
                        <Badge className="bg-blue-100 text-blue-700 text-xs">UPCOMING</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{show.location}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {show.date} at {show.time}
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="recorded" className="space-y-3">
                  {recordedShows.map((show) => (
                    <div key={show.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{show.designer}</h4>
                        <Badge variant="outline" className="text-xs">RECORDED</Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{show.location}</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="h-3 w-3 mr-1" />
                        {show.duration}
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Featured Collections */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Featured Collections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Haute Couture"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold mb-2">Haute Couture</h3>
                  <p className="text-sm text-gray-600 mb-3">Exclusive designer collections from Paris Fashion Week</p>
                  <Button variant="outline" size="sm">View Collection</Button>
                </div>
                
                <div className="text-center">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Ready-to-Wear"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold mb-2">Ready-to-Wear</h3>
                  <p className="text-sm text-gray-600 mb-3">Contemporary fashion from Milan and New York</p>
                  <Button variant="outline" size="sm">View Collection</Button>
                </div>
                
                <div className="text-center">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Emerging Designers"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold mb-2">Emerging Designers</h3>
                  <p className="text-sm text-gray-600 mb-3">Discover new talent from fashion weeks worldwide</p>
                  <Button variant="outline" size="sm">View Collection</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}