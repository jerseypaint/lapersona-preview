import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Star,
  Heart,
  Share2,
  Search,
  Filter,
  MapPin,
  Crown,
  Sparkles,
  TrendingUp,
  BookOpen
} from "lucide-react";

export default function FashionHistoryTimeline() {
  const [selectedDecade, setSelectedDecade] = useState("1920s");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const decades = [
    { id: "1900s", name: "1900s", era: "Belle Époque" },
    { id: "1910s", name: "1910s", era: "Pre-War Era" },
    { id: "1920s", name: "1920s", era: "Jazz Age" },
    { id: "1930s", name: "1930s", era: "Great Depression" },
    { id: "1940s", name: "1940s", era: "War & Recovery" },
    { id: "1950s", name: "1950s", era: "Post-War Boom" },
    { id: "1960s", name: "1960s", era: "Cultural Revolution" },
    { id: "1970s", name: "1970s", era: "Disco & Rebellion" },
    { id: "1980s", name: "1980s", era: "Power & Excess" },
    { id: "1990s", name: "1990s", era: "Grunge & Minimalism" },
    { id: "2000s", name: "2000s", era: "Digital Age" },
    { id: "2010s", name: "2010s", era: "Social Media Era" }
  ];

  const fashionHistory = {
    "1920s": {
      era: "Jazz Age",
      description: "The Roaring Twenties brought dramatic changes to women's fashion, with shorter hemlines, dropped waists, and a more androgynous silhouette reflecting women's newfound freedom.",
      keyTrends: [
        {
          name: "Drop-Waist Dresses",
          description: "Revolutionary silhouette that abandoned the corseted waist for comfort and movement",
          image: "/api/placeholder/300/400",
          influence: "High",
          designers: ["Coco Chanel", "Jean Patou"],
          socialImpact: "Reflected women's liberation and independence"
        },
        {
          name: "Bobbed Hair",
          description: "Short, sleek hairstyles that complemented the modern aesthetic",
          image: "/api/placeholder/300/400",
          influence: "Revolutionary",
          designers: ["Louise Brooks", "Josephine Baker"],
          socialImpact: "Symbol of female empowerment and rebellion"
        },
        {
          name: "Cloche Hats",
          description: "Bell-shaped hats worn low over the eyes, perfect for the bob hairstyle",
          image: "/api/placeholder/300/400",
          influence: "High",
          designers: ["Caroline Reboux", "Suzanne Talbot"],
          socialImpact: "Practical fashion for the working woman"
        }
      ],
      iconicMoments: [
        {
          year: "1926",
          event: "Coco Chanel's Little Black Dress",
          description: "Vogue called it 'Chanel's Ford' - a simple, elegant dress that would become a wardrobe staple",
          image: "/api/placeholder/400/300",
          significance: "Created the template for timeless elegance"
        },
        {
          year: "1925",
          event: "Art Deco Influence",
          description: "Geometric patterns and beading from Art Deco movement influenced evening wear",
          image: "/api/placeholder/400/300",
          significance: "Merged fashion with contemporary art movements"
        }
      ],
      celebrities: [
        {
          name: "Louise Brooks",
          role: "Actress & Style Icon",
          image: "/api/placeholder/200/250",
          signature: "Sharp bob haircut and dark kohl-rimmed eyes",
          influence: "Defined the modern flapper look"
        },
        {
          name: "Josephine Baker",
          role: "Performer & Fashion Icon",
          image: "/api/placeholder/200/250",
          signature: "Exotic costumes and slicked-down hair",
          influence: "Brought African-American style to European fashion"
        }
      ],
      culturalContext: {
        society: "Post-WWI optimism, women's suffrage, jazz music, prohibition",
        economy: "Economic prosperity and consumerism",
        technology: "Mass production, radio, automobiles",
        globalEvents: "Women gain voting rights, rise of Hollywood"
      }
    },
    "1960s": {
      era: "Cultural Revolution",
      description: "The swinging sixties revolutionized fashion with mini skirts, bold patterns, and youth-driven trends that challenged traditional dress codes.",
      keyTrends: [
        {
          name: "Mini Skirts",
          description: "Hemlines rose to shocking new heights, challenging social conventions",
          image: "/api/placeholder/300/400",
          influence: "Revolutionary",
          designers: ["Mary Quant", "André Courrèges"],
          socialImpact: "Symbol of sexual liberation and youth rebellion"
        },
        {
          name: "Mod Fashion",
          description: "Clean lines, geometric patterns, and A-line silhouettes",
          image: "/api/placeholder/300/400",
          influence: "High",
          designers: ["Mary Quant", "Pierre Cardin"],
          socialImpact: "Represented optimism and modernization"
        },
        {
          name: "Space Age Designs",
          description: "Futuristic materials and silhouettes inspired by space exploration",
          image: "/api/placeholder/300/400",
          influence: "High",
          designers: ["André Courrèges", "Pierre Cardin", "Paco Rabanne"],
          socialImpact: "Reflected technological optimism"
        }
      ],
      iconicMoments: [
        {
          year: "1965",
          event: "Mary Quant's Mini Skirt",
          description: "Popularized the mini skirt on London's King's Road, shocking conservative society",
          image: "/api/placeholder/400/300",
          significance: "Redefined acceptable hemlines forever"
        },
        {
          year: "1966",
          event: "Twiggy's Rise",
          description: "16-year-old model became the face of 1960s fashion with her pixie cut and thin frame",
          image: "/api/placeholder/400/300",
          significance: "Changed beauty standards and modeling industry"
        }
      ],
      celebrities: [
        {
          name: "Twiggy",
          role: "Model & Icon",
          image: "/api/placeholder/200/250",
          signature: "Pixie haircut, false eyelashes, ultra-thin frame",
          influence: "Redefined beauty standards for the decade"
        },
        {
          name: "Brigitte Bardot",
          role: "Actress & Style Icon",
          image: "/api/placeholder/200/250",
          signature: "Tousled hair, gingham, and effortless French style",
          influence: "Popularized casual, sexy French girl aesthetic"
        }
      ],
      culturalContext: {
        society: "Youth rebellion, sexual revolution, civil rights movement",
        economy: "Post-war prosperity, consumer boom",
        technology: "Television, space race, new synthetic materials",
        globalEvents: "Moon landing, Woodstock, Beatles phenomenon"
      }
    }
  };

  const categories = [
    { id: "all", name: "All Fashion" },
    { id: "womens", name: "Women's Fashion" },
    { id: "mens", name: "Men's Fashion" },
    { id: "accessories", name: "Accessories" },
    { id: "designers", name: "Iconic Designers" },
    { id: "moments", name: "Cultural Moments" }
  ];

  const currentData = fashionHistory[selectedDecade];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Fashion History Timeline</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore fashion trends through the decades and discover how social, cultural, and technological changes shaped the way we dress.
          </p>
        </div>

        {/* Timeline Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-6">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="mx-8">
              <h2 className="text-2xl font-bold text-center">{selectedDecade}</h2>
              <p className="text-center text-gray-600">{currentData?.era}</p>
            </div>
            <Button variant="ghost" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex justify-center overflow-x-auto pb-4">
            <div className="flex space-x-2">
              {decades.map((decade) => (
                <Button
                  key={decade.id}
                  variant={selectedDecade === decade.id ? "default" : "outline"}
                  onClick={() => setSelectedDecade(decade.id)}
                  className="whitespace-nowrap"
                >
                  {decade.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                size="sm"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {currentData && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="trends" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="trends">Key Trends</TabsTrigger>
                  <TabsTrigger value="moments">Iconic Moments</TabsTrigger>
                  <TabsTrigger value="icons">Style Icons</TabsTrigger>
                  <TabsTrigger value="context">Cultural Context</TabsTrigger>
                </TabsList>

                <TabsContent value="trends" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Fashion Trends of the {selectedDecade}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-6">{currentData.description}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {currentData.keyTrends.map((trend, index) => (
                          <Card key={index} className="overflow-hidden">
                            <div className="relative">
                              <img
                                src={trend.image}
                                alt={trend.name}
                                className="w-full h-64 object-cover"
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
                                <Badge className={
                                  trend.influence === 'Revolutionary' ? 'bg-red-600' :
                                  trend.influence === 'High' ? 'bg-orange-600' : 'bg-blue-600'
                                }>
                                  {trend.influence} Impact
                                </Badge>
                              </div>
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-lg mb-2">{trend.name}</h3>
                              <p className="text-sm text-gray-600 mb-3">{trend.description}</p>
                              
                              <div className="space-y-2 mb-4">
                                <div>
                                  <span className="text-xs font-medium text-gray-500">Key Designers:</span>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {trend.designers.map((designer, idx) => (
                                      <Badge key={idx} variant="outline" className="text-xs">
                                        {designer}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-xs font-medium text-gray-500">Social Impact:</span>
                                  <p className="text-xs text-gray-600 mt-1">{trend.socialImpact}</p>
                                </div>
                              </div>
                              
                              <Button variant="outline" className="w-full text-xs">
                                <BookOpen className="h-3 w-3 mr-2" />
                                Learn More
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="moments" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {currentData.iconicMoments.map((moment, index) => (
                      <Card key={index} className="overflow-hidden">
                        <div className="relative">
                          <img
                            src={moment.image}
                            alt={moment.event}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-purple-600 text-white">
                              {moment.year}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h3 className="font-semibold text-xl mb-2">{moment.event}</h3>
                          <p className="text-gray-600 mb-4">{moment.description}</p>
                          <div className="p-3 bg-yellow-50 rounded-lg">
                            <div className="flex items-center mb-2">
                              <Sparkles className="h-4 w-4 text-yellow-600 mr-2" />
                              <span className="font-medium text-sm text-yellow-800">Historical Significance</span>
                            </div>
                            <p className="text-sm text-yellow-700">{moment.significance}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="icons" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {currentData.celebrities.map((celebrity, index) => (
                      <Card key={index} className="overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <img
                              src={celebrity.image}
                              alt={celebrity.name}
                              className="w-24 h-30 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold text-xl mb-1">{celebrity.name}</h3>
                              <p className="text-sm text-gray-600 mb-3">{celebrity.role}</p>
                              
                              <div className="space-y-2">
                                <div>
                                  <span className="text-sm font-medium text-gray-500">Signature Style:</span>
                                  <p className="text-sm text-gray-700">{celebrity.signature}</p>
                                </div>
                                <div>
                                  <span className="text-sm font-medium text-gray-500">Fashion Influence:</span>
                                  <p className="text-sm text-gray-700">{celebrity.influence}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center mt-4">
                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                <span className="text-sm font-medium">Style Icon</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="context" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Cultural Context of the {selectedDecade}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Crown className="h-5 w-5 mr-2 text-blue-600" />
                              Society & Culture
                            </h4>
                            <p className="text-sm text-blue-700">{currentData.culturalContext.society}</p>
                          </div>
                          <div className="p-4 bg-green-50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                              Economic Climate
                            </h4>
                            <p className="text-sm text-green-700">{currentData.culturalContext.economy}</p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Sparkles className="h-5 w-5 mr-2 text-purple-600" />
                              Technology & Innovation
                            </h4>
                            <p className="text-sm text-purple-700">{currentData.culturalContext.technology}</p>
                          </div>
                          <div className="p-4 bg-orange-50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <MapPin className="h-5 w-5 mr-2 text-orange-600" />
                              Global Events
                            </h4>
                            <p className="text-sm text-orange-700">{currentData.culturalContext.globalEvents}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Facts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Quick Facts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Era:</span>
                    <span className="font-medium">{currentData.era}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Key Trends:</span>
                    <span className="font-medium">{currentData.keyTrends.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Iconic Moments:</span>
                    <span className="font-medium">{currentData.iconicMoments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Style Icons:</span>
                    <span className="font-medium">{currentData.celebrities.length}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Fashion Museums */}
              <Card>
                <CardHeader>
                  <CardTitle>Related Exhibitions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="border-b pb-3 last:border-b-0">
                    <h4 className="font-medium text-sm">Metropolitan Museum of Art</h4>
                    <p className="text-xs text-gray-600">Fashion in the {selectedDecade}</p>
                    <div className="text-xs text-blue-600 mt-1">Virtual Tour Available</div>
                  </div>
                  <div className="border-b pb-3 last:border-b-0">
                    <h4 className="font-medium text-sm">Victoria & Albert Museum</h4>
                    <p className="text-xs text-gray-600">Fashion Gallery Collection</p>
                    <div className="text-xs text-blue-600 mt-1">Online Archive</div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Fashion Institute of Design</h4>
                    <p className="text-xs text-gray-600">Historical Fashion Database</p>
                    <div className="text-xs text-blue-600 mt-1">Digital Collection</div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline Navigation */}
              <Card>
                <CardHeader>
                  <CardTitle>Jump to Era</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {decades.slice(0, 6).map((decade) => (
                    <button
                      key={decade.id}
                      className={`w-full text-left p-2 rounded text-sm transition-colors ${
                        selectedDecade === decade.id
                          ? 'bg-black text-white'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setSelectedDecade(decade.id)}
                    >
                      <div className="font-medium">{decade.name}</div>
                      <div className="text-xs opacity-75">{decade.era}</div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}