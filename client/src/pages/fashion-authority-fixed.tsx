import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Play, 
  Calendar, 
  MapPin, 
  Users, 
  Heart, 
  Share2, 
  Star,
  Filter,
  Bell,
  Eye,
  Clock,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  Grid3X3,
  List,
  Award,
  Maximize,
  Volume2,
  Settings,
  Camera,
  Mic,
  Monitor,
  Smartphone,
  Tablet,
  Info,
  Download
} from "lucide-react";

export default function FashionAuthority() {
  const [selectedShow, setSelectedShow] = useState("chanel-fw24");
  const [viewMode, setViewMode] = useState("grid");
  const [filterLocation, setFilterLocation] = useState("all");
  const [watchLiveOpen, setWatchLiveOpen] = useState(false);
  const [streamQuality, setStreamQuality] = useState("1080p");
  const [streamDevice, setStreamDevice] = useState("desktop");
  const [streamAudio, setStreamAudio] = useState("original");
  const { toast } = useToast();

  const fashionShows = [
    {
      id: "chanel-fw24",
      designer: "Chanel",
      collection: "Fall/Winter 2024",
      location: "Paris",
      date: "2024-03-05",
      time: "14:00 CET",
      status: "live",
      looks: 47,
      reviews: 8,
      views: "2.4M",
      thumbnail: "/api/placeholder/400/500",
      reviewScore: 4.7,
      venue: "Grand Palais",
      season: "Fall/Winter 2024"
    },
    {
      id: "versace-ss24",
      designer: "Versace",
      collection: "Spring/Summer 2024",
      location: "Milan",
      date: "2024-02-28",
      time: "18:30 CET",
      status: "completed",
      looks: 52,
      reviews: 12,
      views: "1.8M",
      thumbnail: "/api/placeholder/400/500",
      reviewScore: 4.5,
      venue: "Via Gesù",
      season: "Spring/Summer 2024"
    }
  ];

  const runwayLooks = [
    {
      id: 1,
      lookNumber: "Look 1",
      description: "Black tweed jacket with gold chain details, pleated skirt",
      image: "/api/placeholder/300/450",
      tags: ["Tweed", "Classic", "Accessories"],
      price: "$8,500",
      availability: "Made to Order",
      likes: 1247,
      shares: 89
    },
    {
      id: 2,
      lookNumber: "Look 2", 
      description: "White silk blouse with pearl buttons, black leather pants",
      image: "/api/placeholder/300/450",
      tags: ["Silk", "Modern", "Leather"],
      price: "$4,200",
      availability: "Available",
      likes: 892,
      shares: 45
    }
  ];

  const editorReviews = [
    {
      id: 1,
      reviewer: "Anna Wintour",
      title: "Editor-in-Chief, Vogue",
      review: "A masterful return to the codes that made Chanel legendary, reimagined for the modern woman.",
      rating: 5,
      timestamp: "2 hours ago",
      verified: true
    }
  ];

  const currentShow = fashionShows.find(show => show.id === selectedShow);

  const handleWatchLive = () => {
    setWatchLiveOpen(true);
  };

  const startLiveStream = () => {
    toast({
      title: "Live Stream Started!",
      description: `Now watching Chanel Fall/Winter 2024 in ${streamQuality} quality`,
    });
    setWatchLiveOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Fashion Authority</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The ultimate fashion runway platform with exclusive access to global fashion weeks, expert reviews, and comprehensive coverage.
          </p>
        </div>

        {/* Live Status Bar */}
        <div className="bg-red-600 text-white p-3 rounded-lg mb-6 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span className="font-medium">LIVE NOW: Chanel Fall/Winter 2024 - Paris Fashion Week</span>
            <Button 
              size="sm" 
              variant="outline" 
              className="bg-white text-red-600 border-white hover:bg-gray-100"
              onClick={handleWatchLive}
            >
              <Play className="h-4 w-4 mr-2" />
              Watch Live
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Show Selector */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Fashion Shows</span>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Bell className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Location Filter */}
                <div>
                  <select 
                    className="w-full p-2 border rounded-md text-sm"
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                  >
                    <option value="all">All Locations</option>
                    <option value="paris">Paris</option>
                    <option value="milan">Milan</option>
                    <option value="new-york">New York</option>
                    <option value="london">London</option>
                  </select>
                </div>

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
                        alt={show.collection}
                        className="w-full h-32 object-cover rounded-md"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge className={`text-xs ${
                          show.status === 'live' ? 'bg-red-600' : 'bg-gray-600'
                        }`}>
                          {show.status === 'live' ? 'LIVE' : 'RECORDED'}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                        {show.looks} looks
                      </div>
                    </div>
                    
                    <h4 className="font-semibold text-sm mb-1">{show.designer}</h4>
                    <p className="text-xs text-gray-600 mb-2">{show.collection}</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {show.location}
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {show.views}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 mr-1 text-yellow-500" />
                        {show.reviewScore}
                      </div>
                      <span className="text-gray-500">{show.reviews} reviews</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                {currentShow && (
                  <>
                    {/* Show Header */}
                    <div className="relative">
                      <img 
                        src={currentShow.thumbnail} 
                        alt={currentShow.collection}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h2 className="text-2xl font-bold text-white mb-1">{currentShow.designer}</h2>
                            <p className="text-white/90">{currentShow.collection}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                              <Heart className="h-4 w-4 mr-2" />
                              Save
                            </Button>
                            <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                              <Share2 className="h-4 w-4 mr-2" />
                              Share
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-white/80">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {currentShow.date}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {currentShow.venue}, {currentShow.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {currentShow.time}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="p-6">
                      <Tabs defaultValue="runway" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="runway">Runway</TabsTrigger>
                          <TabsTrigger value="reviews">Reviews</TabsTrigger>
                          <TabsTrigger value="details">Details</TabsTrigger>
                        </TabsList>

                        <TabsContent value="runway" className="space-y-6">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold">Runway Looks ({currentShow.looks})</h3>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                              >
                                {viewMode === "grid" ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
                              </Button>
                            </div>
                          </div>

                          <div className={`grid gap-4 ${
                            viewMode === "grid" 
                              ? "grid-cols-1 md:grid-cols-2" 
                              : "grid-cols-1"
                          }`}>
                            {runwayLooks.map((look) => (
                              <Card key={look.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative">
                                  <img
                                    src={look.image}
                                    alt={look.lookNumber}
                                    className={`w-full object-cover ${
                                      viewMode === "grid" ? "h-64" : "h-48"
                                    }`}
                                  />
                                  <div className="absolute top-2 left-2">
                                    <Badge className="bg-black text-white text-xs">
                                      {look.lookNumber}
                                    </Badge>
                                  </div>
                                  <div className="absolute top-2 right-2 flex space-x-1">
                                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                                      <Heart className="h-4 w-4" />
                                    </Button>
                                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                                      <Share2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                                <CardContent className="p-4">
                                  <p className="text-sm mb-3">{look.description}</p>
                                  <div className="flex flex-wrap gap-1 mb-3">
                                    {look.tags.map((tag) => (
                                      <Badge key={tag} variant="outline" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                  <div className="flex items-center justify-between text-sm mb-3">
                                    <span className="font-semibold">{look.price}</span>
                                    <Badge variant="outline" className="text-xs">
                                      {look.availability}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <div className="flex items-center">
                                      <ThumbsUp className="h-3 w-3 mr-1" />
                                      {look.likes}
                                    </div>
                                    <div className="flex items-center">
                                      <Share2 className="h-3 w-3 mr-1" />
                                      {look.shares}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </TabsContent>

                        <TabsContent value="reviews" className="space-y-6">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold">Expert Reviews</h3>
                            <div className="flex items-center">
                              <Star className="h-5 w-5 text-yellow-500 mr-1" />
                              <span className="font-semibold">{currentShow.reviewScore}/5</span>
                              <span className="text-sm text-gray-600 ml-2">({currentShow.reviews} reviews)</span>
                            </div>
                          </div>

                          {editorReviews.map((review) => (
                            <Card key={review.id} className="p-4">
                              <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                  <Award className="h-6 w-6 text-gray-600" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <div>
                                      <h4 className="font-semibold">{review.reviewer}</h4>
                                      <p className="text-sm text-gray-600">{review.title}</p>
                                    </div>
                                    <div className="flex items-center">
                                      {review.verified && (
                                        <Badge className="bg-blue-100 text-blue-700 text-xs mr-2">
                                          Verified
                                        </Badge>
                                      )}
                                      <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                          <Star key={i} className={`h-4 w-4 ${
                                            i < Math.floor(review.rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                          }`} />
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                  <p className="text-gray-700 mb-2">{review.review}</p>
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>{review.timestamp}</span>
                                    <div className="flex items-center space-x-3">
                                      <button className="flex items-center hover:text-gray-700">
                                        <ThumbsUp className="h-3 w-3 mr-1" />
                                        Helpful
                                      </button>
                                      <button className="flex items-center hover:text-gray-700">
                                        <MessageCircle className="h-3 w-3 mr-1" />
                                        Reply
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </TabsContent>

                        <TabsContent value="details" className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold mb-4">Collection Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-medium mb-3">Show Statistics</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between">
                                    <span>Total Looks:</span>
                                    <span className="font-medium">{currentShow.looks}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Views:</span>
                                    <span className="font-medium">{currentShow.views}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Reviews:</span>
                                    <span className="font-medium">{currentShow.reviews}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Rating:</span>
                                    <span className="font-medium">{currentShow.reviewScore}/5</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Trending Now
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-b pb-4">
                  <h4 className="font-medium mb-2">Most Viewed Today</h4>
                  <div className="space-y-2">
                    {['Dior Couture Spring', 'Versace Medusa Collection', 'Chanel Tweed Revival'].map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{item}</span>
                        <Badge variant="outline" className="text-xs">
                          #{index + 1}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-b pb-4">
                  <h4 className="font-medium mb-2">Upcoming Shows</h4>
                  <div className="space-y-2">
                    {[
                      { designer: 'Hermès', date: 'Tomorrow, 3:00 PM' },
                      { designer: 'Saint Laurent', date: 'Mar 8, 7:00 PM' },
                      { designer: 'Bottega Veneta', date: 'Mar 10, 2:00 PM' }
                    ].map((show, index) => (
                      <div key={index} className="text-sm">
                        <div className="font-medium">{show.designer}</div>
                        <div className="text-gray-600">{show.date}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Push Notifications</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>Live show alerts</span>
                    </label>
                    <label className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>New reviews</span>
                    </label>
                    <label className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded" />
                      <span>Street style updates</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Watch Live Modal */}
        <Dialog open={watchLiveOpen} onOpenChange={setWatchLiveOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-black text-2xl flex items-center">
                <Play className="h-6 w-6 mr-3" />
                Watch Live: Chanel Fall/Winter 2024 - Paris Fashion Week
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Live Stream Preview */}
              <div className="relative bg-black rounded-lg overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Live Stream Preview</h3>
                    <p className="text-gray-300">Click "Start Live Stream" to begin watching</p>
                  </div>
                </div>
                
                {/* Live Indicator */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  LIVE
                </div>
                
                {/* Viewer Count */}
                <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  2.4M viewers
                </div>
                
                {/* Stream Controls Preview */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button size="sm" variant="secondary" className="bg-black/70 text-white border-white/30">
                    <Maximize className="h-4 w-4 mr-2" />
                    Fullscreen
                  </Button>
                </div>
              </div>

              {/* Stream Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Video Quality */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Video Quality</Label>
                  <Select value={streamQuality} onValueChange={setStreamQuality}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4k">4K Ultra HD (2160p)</SelectItem>
                      <SelectItem value="1080p">Full HD (1080p)</SelectItem>
                      <SelectItem value="720p">HD (720p)</SelectItem>
                      <SelectItem value="480p">SD (480p)</SelectItem>
                      <SelectItem value="auto">Auto (Adaptive)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Higher quality requires better internet connection</p>
                </div>

                {/* Device Optimization */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Device Type</Label>
                  <Select value={streamDevice} onValueChange={setStreamDevice}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select device" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="desktop">
                        <div className="flex items-center">
                          <Monitor className="h-4 w-4 mr-2" />
                          Desktop/Laptop
                        </div>
                      </SelectItem>
                      <SelectItem value="tablet">
                        <div className="flex items-center">
                          <Tablet className="h-4 w-4 mr-2" />
                          Tablet
                        </div>
                      </SelectItem>
                      <SelectItem value="mobile">
                        <div className="flex items-center">
                          <Smartphone className="h-4 w-4 mr-2" />
                          Mobile Phone
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Optimizes stream for your device type</p>
                </div>

                {/* Audio Settings */}
                <div className="space-y-3">
                  <Label className="text-black font-bold text-lg">Audio Track</Label>
                  <Select value={streamAudio} onValueChange={setStreamAudio}>
                    <SelectTrigger className="border-black">
                      <SelectValue placeholder="Select audio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="original">Original Runway Audio</SelectItem>
                      <SelectItem value="commentary">Expert Commentary</SelectItem>
                      <SelectItem value="music-only">Music Only</SelectItem>
                      <SelectItem value="ambient">Ambient Sound</SelectItem>
                      <SelectItem value="silent">Silent/Muted</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-600">Choose your preferred audio experience</p>
                </div>
              </div>

              {/* Stream Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Live Show Details */}
                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Info className="h-5 w-5 mr-2" />
                    Live Show Details
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Designer:</span>
                      <span className="font-medium text-black">Chanel</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Collection:</span>
                      <span className="font-medium text-black">Fall/Winter 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="font-medium text-black">Grand Palais, Paris</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Looks:</span>
                      <span className="font-medium text-black">47 pieces</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-black">~25 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Language:</span>
                      <span className="font-medium text-black">French/English</span>
                    </div>
                  </div>
                </div>

                {/* Streaming Features */}
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-black mb-3 flex items-center">
                    <Camera className="h-5 w-5 mr-2" />
                    Premium Streaming Features
                  </h4>
                  <ul className="text-sm text-black space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Multiple camera angles available
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Real-time look identification
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Instant replay and slow motion
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Behind-the-scenes backstage access
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Live fashion expert commentary
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Interactive shopping links
                    </li>
                  </ul>
                </div>
              </div>

              {/* Stream Analytics */}
              <div className="p-6 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-black mb-3 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Live Stream Analytics
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">2.4M</div>
                    <div className="text-sm text-black">Live Viewers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">89</div>
                    <div className="text-sm text-black">Countries</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">4.8</div>
                    <div className="text-sm text-black">Avg Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600 mb-1">12K</div>
                    <div className="text-sm text-black">Live Comments</div>
                  </div>
                </div>
              </div>

              {/* Viewing Options */}
              <div className="space-y-4">
                <Label className="text-black font-bold text-lg">Additional Viewing Options</Label>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Enable Live Chat</div>
                      <div className="text-sm text-gray-600">Join the conversation with other viewers</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Picture-in-Picture Mode</div>
                      <div className="text-sm text-gray-600">Continue watching while browsing</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Auto-Record Stream</div>
                      <div className="text-sm text-gray-600">Save to your personal collection</div>
                    </div>
                    <input type="checkbox" className="h-4 w-4" />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-black">Real-time Notifications</div>
                      <div className="text-sm text-gray-600">Get alerts for key moments and looks</div>
                    </div>
                    <input type="checkbox" defaultChecked className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Technical Requirements */}
              <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-bold text-black mb-3">Recommended Technical Requirements</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-black mb-1">For 4K Streaming:</div>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Internet: 25+ Mbps download speed</li>
                      <li>• Browser: Chrome/Safari latest version</li>
                      <li>• RAM: 8GB+ recommended</li>
                    </ul>
                  </div>
                  <div>
                    <div className="font-medium text-black mb-1">For HD Streaming:</div>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Internet: 5+ Mbps download speed</li>
                      <li>• Any modern browser</li>
                      <li>• RAM: 4GB+ recommended</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <Button 
                  className="flex-1 bg-red-600 text-white hover:bg-red-700"
                  onClick={startLiveStream}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Live Stream in {streamQuality}
                </Button>
                <Button 
                  variant="outline" 
                  className="border-black text-black"
                  onClick={() => setWatchLiveOpen(false)}
                >
                  Cancel
                </Button>
                <Button variant="outline" className="border-black text-black">
                  <Download className="h-4 w-4 mr-2" />
                  Test Connection
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">LIVE</div>
                  <div className="text-gray-600">Stream Status</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">0 Delay</div>
                  <div className="text-gray-600">Ultra Low Latency</div>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <div className="font-bold text-black text-lg">Free</div>
                  <div className="text-gray-600">Premium Access</div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}