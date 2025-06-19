import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Camera, 
  Play, 
  Calendar, 
  MapPin, 
  Users, 
  Heart, 
  Share2, 
  Download,
  Star,
  Filter,
  Search,
  BookOpen,
  Video,
  Award,
  Zap,
  Globe,
  Bell,
  Eye,
  Clock,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  ChevronRight,
  Grid3X3,
  List
} from "lucide-react";

export default function FashionAuthority() {
  const [selectedShow, setSelectedShow] = useState("chanel-fw24");
  const [viewMode, setViewMode] = useState("runway");
  const [filterLocation, setFilterLocation] = useState("all");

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
      highlights: ["Tweed Renaissance", "Bold Accessories", "Monochrome Palette"],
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
      highlights: ["Medusa Motifs", "Vibrant Colors", "Goddess Silhouettes"],
      reviewScore: 4.5,
      venue: "Via Gesù",
      season: "Spring/Summer 2024"
    },
    {
      id: "dior-couture24",
      designer: "Dior",
      collection: "Haute Couture Spring 2024",
      location: "Paris",
      date: "2024-01-22",
      time: "15:00 CET",
      status: "completed",
      looks: 34,
      reviews: 15,
      views: "3.2M",
      thumbnail: "/api/placeholder/400/500",
      highlights: ["Artisanal Excellence", "Floral Embroidery", "Classic Elegance"],
      reviewScore: 4.9,
      venue: "Musée Rodin",
      season: "Spring 2024"
    }
  ];

  const runwayLooks = [
    {
      id: 1,
      lookNumber: "Look 1",
      designer: "Chanel",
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
      designer: "Chanel",
      description: "White silk blouse with pearl buttons, black leather pants",
      image: "/api/placeholder/300/450",
      tags: ["Silk", "Modern", "Leather"],
      price: "$4,200",
      availability: "Available",
      likes: 892,
      shares: 45
    },
    {
      id: 3,
      lookNumber: "Look 3",
      designer: "Chanel",
      description: "Quilted handbag with chain strap, matching shoes",
      image: "/api/placeholder/300/450",
      tags: ["Quilted", "Iconic", "Accessories"],
      price: "$6,800",
      availability: "Waitlist",
      likes: 2156,
      shares: 134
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
    },
    {
      id: 2,
      reviewer: "Suzy Menkes",
      title: "International Fashion Critic",
      review: "The collection strikes the perfect balance between heritage and innovation.",
      rating: 4.5,
      timestamp: "3 hours ago",
      verified: true
    }
  ];

  const streetStylePhotos = [
    {
      id: 1,
      photographer: "Tommy Ton",
      location: "Outside Grand Palais",
      subject: "Fashion Editor",
      outfit: "Vintage Chanel jacket, modern accessories",
      image: "/api/placeholder/250/350",
      likes: 567,
      featured: true
    },
    {
      id: 2,
      photographer: "Scott Schuman",
      location: "Tuileries Garden",
      subject: "Street Style Icon",
      outfit: "Layered textures, bold accessories",
      image: "/api/placeholder/250/350",
      likes: 432,
      featured: false
    }
  ];

  const currentShow = fashionShows.find(show => show.id === selectedShow);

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
            <Button size="sm" variant="outline" className="bg-white text-red-600 border-white hover:bg-gray-100">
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
          <Card className="lg:col-span-2">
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
                      <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="runway">Runway</TabsTrigger>
                        <TabsTrigger value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger value="backstage">Backstage</TabsTrigger>
                        <TabsTrigger value="street-style">Street Style</TabsTrigger>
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
                            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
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

                      <TabsContent value="backstage" className="space-y-6">
                        <h3 className="text-lg font-semibold">Behind the Scenes</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="overflow-hidden">
                            <img src="/api/placeholder/400/300" alt="Backstage" className="w-full h-48 object-cover" />
                            <CardContent className="p-4">
                              <h4 className="font-semibold mb-2">Hair & Makeup</h4>
                              <p className="text-sm text-gray-600">Exclusive backstage access to the beauty team creating the show's signature look.</p>
                            </CardContent>
                          </Card>
                          <Card className="overflow-hidden">
                            <img src="/api/placeholder/400/300" alt="Final preparations" className="w-full h-48 object-cover" />
                            <CardContent className="p-4">
                              <h4 className="font-semibold mb-2">Final Preparations</h4>
                              <p className="text-sm text-gray-600">Models getting final fittings and adjustments before the show begins.</p>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="street-style" className="space-y-6">
                        <h3 className="text-lg font-semibold">Street Style Gallery</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {streetStylePhotos.map((photo) => (
                            <Card key={photo.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                              <div className="relative">
                                <img
                                  src={photo.image}
                                  alt={photo.subject}
                                  className="w-full h-64 object-cover"
                                />
                                {photo.featured && (
                                  <div className="absolute top-2 left-2">
                                    <Badge className="bg-yellow-500 text-white text-xs">
                                      Featured
                                    </Badge>
                                  </div>
                                )}
                                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                                  <Heart className="h-3 w-3 inline mr-1" />
                                  {photo.likes}
                                </div>
                              </div>
                              <CardContent className="p-3">
                                <p className="text-sm font-medium mb-1">{photo.subject}</p>
                                <p className="text-xs text-gray-600 mb-2">{photo.outfit}</p>
                                <div className="flex items-center justify-between text-xs text-gray-500">
                                  <span>by {photo.photographer}</span>
                                  <span>{photo.location}</span>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="details" className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold mb-4">Collection Details</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-3">Key Highlights</h4>
                              <div className="space-y-2">
                                {currentShow.highlights.map((highlight, index) => (
                                  <div key={index} className="flex items-center">
                                    <Zap className="h-4 w-4 mr-2 text-yellow-500" />
                                    <span className="text-sm">{highlight}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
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

          {/* Sidebar */}
          <Card className="lg:col-span-1">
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
    </div>
  );
}