import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Upload,
  Camera,
  Search,
  ShoppingCart,
  Heart,
  Share2,
  Target,
  Zap,
  TrendingUp,
  MapPin,
  Clock,
  Eye,
  Star,
  Filter
} from "lucide-react";

export default function StreetStyleScanner() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [scanResults, setScanResults] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        simulateScan();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScanResults({
        confidence: 94,
        items: [
          {
            id: 1,
            type: "Jacket",
            description: "Oversized Blazer",
            confidence: 96,
            coordinates: { x: 120, y: 80, width: 180, height: 220 },
            similarItems: [
              {
                id: 1,
                name: "Oversized Double-Breasted Blazer",
                brand: "Zara",
                price: 89.99,
                similarity: 92,
                image: "/api/placeholder/200/250",
                availability: "In Stock",
                colors: ["Black", "Navy", "Beige"]
              },
              {
                id: 2,
                name: "Relaxed Fit Blazer",
                brand: "H&M",
                price: 49.99,
                similarity: 88,
                image: "/api/placeholder/200/250",
                availability: "Limited Stock",
                colors: ["Black", "Gray"]
              },
              {
                id: 3,
                name: "Power Blazer",
                brand: "Mango",
                price: 79.99,
                similarity: 85,
                image: "/api/placeholder/200/250",
                availability: "In Stock",
                colors: ["Black", "White", "Camel"]
              }
            ]
          },
          {
            id: 2,
            type: "Jeans",
            description: "High-Waisted Straight Leg Jeans",
            confidence: 89,
            coordinates: { x: 110, y: 300, width: 160, height: 280 },
            similarItems: [
              {
                id: 1,
                name: "High Rise Straight Jeans",
                brand: "Levi's",
                price: 98.00,
                similarity: 94,
                image: "/api/placeholder/200/250",
                availability: "In Stock",
                colors: ["Blue", "Black", "White"]
              },
              {
                id: 2,
                name: "Mom Jeans",
                brand: "Urban Outfitters",
                price: 69.00,
                similarity: 87,
                image: "/api/placeholder/200/250",
                availability: "In Stock",
                colors: ["Light Blue", "Dark Blue"]
              }
            ]
          },
          {
            id: 3,
            type: "Shoes",
            description: "White Sneakers",
            confidence: 92,
            coordinates: { x: 130, y: 580, width: 120, height: 80 },
            similarItems: [
              {
                id: 1,
                name: "Stan Smith Sneakers",
                brand: "Adidas",
                price: 85.00,
                similarity: 96,
                image: "/api/placeholder/200/200",
                availability: "In Stock",
                colors: ["White/Green", "White/Blue"]
              },
              {
                id: 2,
                name: "Air Force 1",
                brand: "Nike",
                price: 90.00,
                similarity: 91,
                image: "/api/placeholder/200/200",
                availability: "In Stock",
                colors: ["White", "Black"]
              }
            ]
          }
        ],
        style: {
          aesthetic: "Minimalist Chic",
          season: "Spring/Fall",
          occasion: "Casual Professional",
          priceRange: "$200-400",
          tags: ["Minimalist", "Professional", "Timeless", "Versatile"]
        },
        location: "SoHo, NYC",
        date: "2024-03-15"
      });
      setIsScanning(false);
    }, 2000);
  };

  const trendingStyles = [
    {
      id: 1,
      title: "Oversized Blazer Trend",
      location: "Milan Fashion Week",
      uploads: 1247,
      engagement: "89%",
      image: "/api/placeholder/150/200",
      tags: ["Blazer", "Oversized", "Professional"]
    },
    {
      id: 2,
      title: "Y2K Revival",
      location: "Tokyo Street Style",
      uploads: 892,
      engagement: "76%",
      image: "/api/placeholder/150/200",
      tags: ["Y2K", "Metallic", "Futuristic"]
    },
    {
      id: 3,
      title: "Cottagecore Aesthetic",
      location: "London Streets",
      uploads: 634,
      engagement: "82%",
      image: "/api/placeholder/150/200",
      tags: ["Floral", "Vintage", "Romantic"]
    }
  ];

  const recentScans = [
    {
      id: 1,
      image: "/api/placeholder/100/120",
      location: "Paris",
      items: 4,
      matches: 12,
      date: "2 hours ago"
    },
    {
      id: 2,
      image: "/api/placeholder/100/120",
      location: "NYC",
      items: 3,
      matches: 8,
      date: "5 hours ago"
    },
    {
      id: 3,
      image: "/api/placeholder/100/120",
      location: "Tokyo",
      items: 5,
      matches: 15,
      date: "1 day ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Street Style Scanner</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload any fashion photo to instantly identify clothing items and find similar pieces you can buy. AI-powered fashion recognition at your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Upload Section */}
          <div className="lg:col-span-3">
            {!uploadedImage ? (
              <Card className="mb-6">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12">
                      <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium mb-2">Upload a Fashion Photo</h3>
                      <p className="text-gray-600 mb-6">
                        Drag and drop an image or click to browse. We'll identify all fashion items and find similar pieces for you to shop.
                      </p>
                      <div className="flex justify-center space-x-4">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                          <Button>
                            <Upload className="h-4 w-4 mr-2" />
                            Choose Image
                          </Button>
                        </label>
                        <Button variant="outline">
                          <Camera className="h-4 w-4 mr-2" />
                          Take Photo
                        </Button>
                      </div>
                      <div className="mt-6 text-sm text-gray-500">
                        Supported formats: JPG, PNG, WEBP • Max size: 10MB
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Uploaded Image Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Style Analysis</span>
                      {isScanning && (
                        <Badge className="bg-blue-100 text-blue-700 animate-pulse">
                          Scanning...
                        </Badge>
                      )}
                      {scanResults && (
                        <Badge className="bg-green-100 text-green-700">
                          {scanResults.confidence}% Confidence
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <div className="relative">
                          <img
                            src={uploadedImage}
                            alt="Uploaded fashion"
                            className="w-full h-96 object-cover rounded-lg"
                          />
                          {scanResults && (
                            <div className="absolute inset-0">
                              {scanResults.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="absolute border-2 border-blue-500 bg-blue-500/20"
                                  style={{
                                    left: `${(item.coordinates.x / 400) * 100}%`,
                                    top: `${(item.coordinates.y / 600) * 100}%`,
                                    width: `${(item.coordinates.width / 400) * 100}%`,
                                    height: `${(item.coordinates.height / 600) * 100}%`,
                                  }}
                                >
                                  <div className="absolute -top-6 left-0 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                                    {item.type}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <Button 
                          variant="outline" 
                          className="w-full mt-4"
                          onClick={() => {
                            setUploadedImage(null);
                            setScanResults(null);
                          }}
                        >
                          Upload New Image
                        </Button>
                      </div>

                      {scanResults && (
                        <div className="space-y-4">
                          <div>
                            <h3 className="font-semibold mb-3">Style Profile</h3>
                            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Aesthetic:</span>
                                <span className="font-medium">{scanResults.style.aesthetic}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Season:</span>
                                <span className="font-medium">{scanResults.style.season}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Occasion:</span>
                                <span className="font-medium">{scanResults.style.occasion}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Price Range:</span>
                                <span className="font-medium">{scanResults.style.priceRange}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-3">Style Tags</h3>
                            <div className="flex flex-wrap gap-2">
                              {scanResults.style.tags.map((tag, index) => (
                                <Badge key={index} variant="outline">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="font-semibold mb-3">Detected Items</h3>
                            <div className="space-y-2">
                              {scanResults.items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 bg-white rounded border">
                                  <div>
                                    <span className="font-medium">{item.description}</span>
                                    <div className="text-sm text-gray-600">
                                      {item.confidence}% confidence • {item.similarItems.length} similar items
                                    </div>
                                  </div>
                                  <Target className="h-5 w-5 text-blue-500" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Shopping Results */}
                {scanResults && (
                  <Tabs defaultValue="all" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="all">All Items</TabsTrigger>
                      <TabsTrigger value="jacket">Jacket</TabsTrigger>
                      <TabsTrigger value="jeans">Jeans</TabsTrigger>
                      <TabsTrigger value="shoes">Shoes</TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="space-y-6">
                      {scanResults.items.map((item) => (
                        <Card key={item.id}>
                          <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                              <span>{item.description}</span>
                              <Badge>{item.similarItems.length} matches</Badge>
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {item.similarItems.map((similar) => (
                                <Card key={similar.id} className="overflow-hidden">
                                  <div className="relative">
                                    <img
                                      src={similar.image}
                                      alt={similar.name}
                                      className="w-full h-48 object-cover"
                                    />
                                    <div className="absolute top-2 right-2 flex space-x-1">
                                      <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                                        <Heart className="h-4 w-4" />
                                      </Button>
                                      <Button variant="secondary" size="sm" className="h-8 w-8 p-0">
                                        <Share2 className="h-4 w-4" />
                                      </Button>
                                    </div>
                                    <div className="absolute top-2 left-2">
                                      <Badge className="bg-green-600 text-white">
                                        {similar.similarity}% match
                                      </Badge>
                                    </div>
                                  </div>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-1">{similar.name}</h4>
                                    <p className="text-sm text-gray-600 mb-2">{similar.brand}</p>
                                    <div className="flex items-center justify-between mb-3">
                                      <span className="text-lg font-bold">${similar.price}</span>
                                      <Badge 
                                        variant="outline"
                                        className={similar.availability === 'In Stock' ? 'text-green-600' : 'text-yellow-600'}
                                      >
                                        {similar.availability}
                                      </Badge>
                                    </div>
                                    <div className="flex flex-wrap gap-1 mb-3">
                                      {similar.colors.map((color, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">
                                          {color}
                                        </Badge>
                                      ))}
                                    </div>
                                    <Button className="w-full">
                                      <ShoppingCart className="h-4 w-4 mr-2" />
                                      Shop Now
                                    </Button>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </TabsContent>
                  </Tabs>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Trending Styles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Trending Styles
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingStyles.map((trend) => (
                  <div key={trend.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex space-x-3">
                      <img
                        src={trend.image}
                        alt={trend.title}
                        className="w-16 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm mb-1">{trend.title}</h4>
                        <div className="text-xs text-gray-600 space-y-1">
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {trend.location}
                          </div>
                          <div>{trend.uploads} uploads</div>
                          <div>{trend.engagement} engagement</div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {trend.tags.slice(0, 2).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Scans */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Recent Scans
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentScans.map((scan) => (
                  <div key={scan.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                    <img
                      src={scan.image}
                      alt="Recent scan"
                      className="w-12 h-14 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{scan.location}</div>
                      <div className="text-xs text-gray-600">
                        {scan.items} items • {scan.matches} matches
                      </div>
                      <div className="text-xs text-gray-500">{scan.date}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Scanner Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Scanner Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Items Scanned Today</span>
                  <span className="font-medium">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Average Accuracy</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Shopping Matches</span>
                  <span className="font-medium">15.6K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="font-medium">89.1%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}