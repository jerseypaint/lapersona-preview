import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Cloud,
  CloudRain,
  Sun,
  Snow,
  Wind,
  Thermometer,
  MapPin,
  Calendar,
  Clock,
  Shirt,
  Zap,
  Eye,
  Droplets,
  Umbrella,
  Snowflake
} from "lucide-react";

export default function WeatherStyling() {
  const [location, setLocation] = useState("New York, NY");
  const [selectedDay, setSelectedDay] = useState(0);

  const weatherData = {
    current: {
      temperature: 72,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 8,
      uvIndex: 6,
      precipitation: 10,
      icon: "partly-cloudy"
    },
    forecast: [
      {
        day: "Today",
        date: "March 15",
        high: 75,
        low: 58,
        condition: "Partly Cloudy",
        precipitation: 10,
        wind: 8,
        humidity: 65,
        icon: "partly-cloudy"
      },
      {
        day: "Tomorrow",
        date: "March 16",
        high: 68,
        low: 52,
        condition: "Rainy",
        precipitation: 80,
        wind: 12,
        humidity: 85,
        icon: "rainy"
      },
      {
        day: "Sunday",
        date: "March 17",
        high: 62,
        low: 45,
        condition: "Cloudy",
        precipitation: 20,
        wind: 15,
        humidity: 70,
        icon: "cloudy"
      },
      {
        day: "Monday",
        date: "March 18",
        high: 78,
        low: 60,
        condition: "Sunny",
        precipitation: 0,
        wind: 5,
        humidity: 45,
        icon: "sunny"
      }
    ]
  };

  const outfitRecommendations = {
    today: {
      primary: {
        name: "Smart Casual Spring Look",
        description: "Perfect for mild spring weather with potential temperature changes",
        items: [
          {
            type: "Top",
            item: "Lightweight Cotton Sweater",
            brand: "Everlane",
            color: "Navy",
            reason: "Breathable yet warm for 72°F",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Bottom",
            item: "Chino Pants",
            brand: "J.Crew",
            color: "Khaki",
            reason: "Versatile for changing temps",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Outerwear",
            item: "Denim Jacket",
            brand: "Levi's",
            color: "Classic Blue",
            reason: "Easy to remove if it warms up",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Footwear",
            item: "White Sneakers",
            brand: "Adidas",
            color: "White",
            reason: "Comfortable for all-day wear",
            image: "/api/placeholder/200/200"
          }
        ],
        accessories: ["Sunglasses", "Light Scarf"],
        weatherNotes: [
          "UV Index 6: Wear sunglasses",
          "10% rain chance: No umbrella needed",
          "Moderate humidity: Choose breathable fabrics"
        ]
      },
      alternatives: [
        {
          name: "Business Casual",
          description: "Professional look adapted for weather",
          keyPieces: ["Blazer", "Dress Shirt", "Trousers", "Loafers"]
        },
        {
          name: "Athleisure",
          description: "Sporty comfort for active day",
          keyPieces: ["Hoodie", "Joggers", "Running Shoes", "Baseball Cap"]
        }
      ]
    },
    tomorrow: {
      primary: {
        name: "Rainy Day Essentials",
        description: "Stylish protection against 80% chance of rain",
        items: [
          {
            type: "Top",
            item: "Merino Wool Sweater",
            brand: "Uniqlo",
            color: "Charcoal",
            reason: "Warm and quick-drying",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Bottom",
            item: "Water-Resistant Jeans",
            brand: "Outlier",
            color: "Dark Indigo",
            reason: "Protection against light rain",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Outerwear",
            item: "Waterproof Trench Coat",
            brand: "Rains",
            color: "Black",
            reason: "Full rain protection",
            image: "/api/placeholder/200/200"
          },
          {
            type: "Footwear",
            item: "Waterproof Boots",
            brand: "Blundstone",
            color: "Brown",
            reason: "Dry feet all day",
            image: "/api/placeholder/200/200"
          }
        ],
        accessories: ["Umbrella", "Waterproof Bag", "Rain Hat"],
        weatherNotes: [
          "80% rain chance: Umbrella essential",
          "High humidity: Avoid heavy fabrics",
          "12mph winds: Secure accessories"
        ]
      }
    }
  };

  const styleAlerts = [
    {
      type: "weather",
      priority: "high",
      message: "Rain expected tomorrow - prepare waterproof outerwear",
      icon: CloudRain
    },
    {
      type: "uv",
      priority: "medium",
      message: "UV Index 6 today - wear sunglasses and SPF",
      icon: Sun
    },
    {
      type: "temperature",
      priority: "low",
      message: "15°F temperature drop expected - layer up",
      icon: Thermometer
    }
  ];

  const currentOutfit = outfitRecommendations[selectedDay === 0 ? 'today' : 'tomorrow'];
  const currentWeather = selectedDay === 0 ? weatherData.current : weatherData.forecast[selectedDay];

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'rainy': return <CloudRain className="h-8 w-8 text-blue-500" />;
      case 'cloudy': return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'partly cloudy': return <Cloud className="h-8 w-8 text-gray-400" />;
      case 'snowy': return <Snow className="h-8 w-8 text-blue-200" />;
      default: return <Sun className="h-8 w-8 text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Weather-Integrated Styling</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get AI-powered outfit suggestions perfectly matched to your local weather conditions and daily activities.
          </p>
        </div>

        {/* Location Input */}
        <div className="max-w-md mx-auto mb-8">
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-gray-400" />
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
              className="flex-1"
            />
            <Button>Update</Button>
          </div>
        </div>

        {/* Weather Alerts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {styleAlerts.map((alert, index) => (
            <Card key={index} className={`border-l-4 ${
              alert.priority === 'high' ? 'border-l-red-500' :
              alert.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'
            }`}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <alert.icon className={`h-5 w-5 ${
                    alert.priority === 'high' ? 'text-red-500' :
                    alert.priority === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                  }`} />
                  <p className="text-sm font-medium">{alert.message}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Weather Forecast Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Thermometer className="h-5 w-5 mr-2" />
                  Weather Forecast
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {weatherData.forecast.map((day, index) => (
                  <button
                    key={index}
                    className={`w-full p-3 rounded-lg border transition-colors ${
                      selectedDay === index
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDay(index)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{day.day}</span>
                      {getWeatherIcon(day.condition)}
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>{day.date}</div>
                      <div className="flex justify-between">
                        <span>{day.high}°/{day.low}°</span>
                        <span>{day.precipitation}%</span>
                      </div>
                      <div>{day.condition}</div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Current Conditions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Current Conditions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Temperature</span>
                  <span className="font-medium">{weatherData.current.temperature}°F</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Humidity</span>
                  <span className="font-medium">{weatherData.current.humidity}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Wind Speed</span>
                  <span className="font-medium">{weatherData.current.windSpeed} mph</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">UV Index</span>
                  <span className="font-medium">{weatherData.current.uvIndex}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Rain Chance</span>
                  <span className="font-medium">{weatherData.current.precipitation}%</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Outfit Recommendations */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Shirt className="h-5 w-5 mr-2" />
                    Outfit Recommendation - {weatherData.forecast[selectedDay].day}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    {getWeatherIcon(weatherData.forecast[selectedDay].condition)}
                    <span className="text-lg font-medium">
                      {weatherData.forecast[selectedDay].high}°F
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">{currentOutfit.primary.name}</h3>
                  <p className="text-gray-600 mb-4">{currentOutfit.primary.description}</p>
                  
                  {/* Weather-specific notes */}
                  <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <h4 className="font-medium mb-2 flex items-center">
                      <Eye className="h-4 w-4 mr-2" />
                      Weather Considerations
                    </h4>
                    <ul className="space-y-1">
                      {currentOutfit.primary.weatherNotes.map((note, index) => (
                        <li key={index} className="text-sm text-blue-700">• {note}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Main Outfit Items */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {currentOutfit.primary.items.map((item, index) => (
                      <Card key={index} className="overflow-hidden">
                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.item}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-white text-black text-xs">
                              {item.type}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h4 className="font-medium text-sm mb-1">{item.item}</h4>
                          <p className="text-xs text-gray-600 mb-2">{item.brand} - {item.color}</p>
                          <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                            {item.reason}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Accessories */}
                  <div className="mb-6">
                    <h4 className="font-medium mb-3">Recommended Accessories</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentOutfit.primary.accessories.map((accessory, index) => (
                        <Badge key={index} variant="outline" className="text-sm">
                          {accessory}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Alternative Styles */}
                  {currentOutfit.alternatives && (
                    <div>
                      <h4 className="font-medium mb-3">Alternative Styles</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentOutfit.alternatives.map((alt, index) => (
                          <Card key={index} className="p-4">
                            <h5 className="font-medium mb-2">{alt.name}</h5>
                            <p className="text-sm text-gray-600 mb-3">{alt.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {alt.keyPieces.map((piece, pieceIndex) => (
                                <Badge key={pieceIndex} variant="outline" className="text-xs">
                                  {piece}
                                </Badge>
                              ))}
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Weather-Specific Tips */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Smart Styling Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Droplets className="h-4 w-4 mr-2 text-blue-500" />
                      Humidity Management
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Choose breathable fabrics like cotton and linen</li>
                      <li>• Avoid heavy synthetics</li>
                      <li>• Consider moisture-wicking materials</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Wind className="h-4 w-4 mr-2 text-gray-500" />
                      Wind Protection
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Secure loose accessories</li>
                      <li>• Choose fitted outer layers</li>
                      <li>• Avoid flowing fabrics in high winds</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Sun className="h-4 w-4 mr-2 text-yellow-500" />
                      UV Protection
                    </h4>
                    <ul className="text-sm space-y-1 text-gray-600">
                      <li>• Wear sunglasses for UV 3+</li>
                      <li>• Consider long sleeves for UV 6+</li>
                      <li>• Don't forget sunscreen</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}