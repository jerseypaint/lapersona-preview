import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Heart, 
  Globe, 
  Users, 
  TrendingUp, 
  Leaf, 
  Recycle,
  Handshake,
  Zap,
  Target,
  Award,
  Share2,
  Calendar,
  MapPin,
  ChevronRight,
  CheckCircle,
  Percent,
  DollarSign,
  ArrowUp
} from "lucide-react";

export default function SocialImpactFashion() {
  const [selectedCause, setSelectedCause] = useState("sustainability");

  const socialCauses = [
    {
      id: "sustainability",
      title: "Sustainable Fashion",
      description: "Support eco-friendly brands and reduce fashion's environmental impact",
      icon: Leaf,
      color: "bg-green-100 text-green-700",
      participants: "1.2M",
      impact: "45% carbon reduction",
      trending: "+67%"
    },
    {
      id: "fair-trade",
      title: "Fair Trade Movement",
      description: "Promote ethical labor practices and fair wages",
      icon: Handshake,
      color: "bg-blue-100 text-blue-700",
      participants: "890K",
      impact: "2.1M workers supported",
      trending: "+23%"
    },
    {
      id: "body-positivity",
      title: "Body Positivity",
      description: "Celebrate diverse body types and inclusive sizing",
      icon: Heart,
      color: "bg-pink-100 text-pink-700",
      participants: "2.3M",
      impact: "78% size inclusivity",
      trending: "+89%"
    },
    {
      id: "cultural-preservation",
      title: "Cultural Heritage",
      description: "Preserve traditional crafts and cultural fashion",
      icon: Globe,
      color: "bg-purple-100 text-purple-700",
      participants: "456K",
      impact: "127 artisans supported",
      trending: "+34%"
    },
    {
      id: "upcycling",
      title: "Circular Fashion",
      description: "Promote clothing recycling and upcycling initiatives",
      icon: Recycle,
      color: "bg-orange-100 text-orange-700",
      participants: "678K",
      impact: "3.2M items saved",
      trending: "+156%"
    }
  ];

  const impactfulBrands = [
    {
      id: 1,
      name: "Patagonia",
      cause: "Environmental Conservation",
      impact: "1% for the Planet member",
      rating: 4.8,
      certifications: ["B-Corp", "Fair Trade", "Organic"],
      projects: 47,
      thumbnail: "/api/placeholder/100/100"
    },
    {
      id: 2,
      name: "Reformation",
      cause: "Sustainable Production",
      impact: "75% eco-friendly materials",
      rating: 4.6,
      certifications: ["Climate Neutral", "Sustainable"],
      projects: 23,
      thumbnail: "/api/placeholder/100/100"
    },
    {
      id: 3,
      name: "Everlane",
      cause: "Radical Transparency",
      impact: "100% factory transparency",
      rating: 4.5,
      certifications: ["Ethical", "Transparent"],
      projects: 31,
      thumbnail: "/api/placeholder/100/100"
    }
  ];

  const userImpactStats = {
    totalPurchases: 47,
    sustainableChoices: 34,
    carbonSaved: "2.3 tons",
    artisansSupported: 12,
    charitiesDonated: 5,
    impactScore: 85
  };

  const activeCampaigns = [
    {
      id: 1,
      title: "Fashion Revolution Week",
      organizer: "Fashion Revolution",
      startDate: "2024-04-22",
      endDate: "2024-04-28",
      participants: "5.2M",
      goal: "Transparency in fashion supply chains",
      progress: 73,
      hashtag: "#WhoMadeMyClothes"
    },
    {
      id: 2,
      title: "Circular Fashion Challenge",
      organizer: "Ellen MacArthur Foundation",
      startDate: "2024-03-15",
      endDate: "2024-06-15",
      participants: "1.8M",
      goal: "Reduce fashion waste by 50%",
      progress: 41,
      hashtag: "#CircularFashion"
    },
    {
      id: 3,
      title: "Artisan Support Initiative",
      organizer: "Nest",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      participants: "890K",
      goal: "Support 10,000 artisans globally",
      progress: 67,
      hashtag: "#ArtisanMade"
    }
  ];

  const currentCause = socialCauses.find(cause => cause.id === selectedCause);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Social Impact Fashion</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Make fashion choices that create positive change. Track your impact, support causes, and join movements that matter.
          </p>
        </div>

        {/* Personal Impact Dashboard */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Your Impact Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{userImpactStats.sustainableChoices}</div>
                <div className="text-xs text-gray-600">Sustainable Purchases</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{userImpactStats.carbonSaved}</div>
                <div className="text-xs text-gray-600">CO₂ Saved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{userImpactStats.artisansSupported}</div>
                <div className="text-xs text-gray-600">Artisans Supported</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{userImpactStats.charitiesDonated}</div>
                <div className="text-xs text-gray-600">Charities Donated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{userImpactStats.impactScore}/100</div>
                <div className="text-xs text-gray-600">Impact Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{userImpactStats.totalPurchases}</div>
                <div className="text-xs text-gray-600">Total Purchases</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Social Causes */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2" />
                Social Causes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {socialCauses.map((cause) => (
                <div
                  key={cause.id}
                  className={`cursor-pointer p-3 rounded-lg border transition-all ${
                    selectedCause === cause.id 
                      ? 'border-black bg-gray-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedCause(cause.id)}
                >
                  <div className="flex items-center mb-2">
                    <cause.icon className="h-4 w-4 mr-2" />
                    <Badge className={`${cause.color} text-xs`}>
                      {cause.trending}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-sm mb-1">{cause.title}</h4>
                  <p className="text-xs text-gray-600 mb-2">{cause.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{cause.participants} supporters</span>
                    <span className="font-medium text-green-600">{cause.impact}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Content */}
          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              {currentCause && (
                <>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{currentCause.title}</h2>
                      <p className="text-gray-600 mb-4">{currentCause.description}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {currentCause.participants} participants
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          {currentCause.trending} growth
                        </div>
                        <div className="flex items-center">
                          <Target className="h-4 w-4 mr-1" />
                          {currentCause.impact}
                        </div>
                      </div>
                    </div>
                    <Badge className={`${currentCause.color} text-lg px-3 py-1`}>
                      <currentCause.icon className="h-4 w-4 mr-1" />
                      Active
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 mb-6">
                    <Button className="bg-black text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Support Cause
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Impact
                    </Button>
                    <Button variant="outline">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Donate
                    </Button>
                  </div>

                  {/* Impact Metrics */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
                    <h3 className="font-semibold mb-4">Real-Time Impact</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {selectedCause === "sustainability" ? "2.4M" : "890K"}
                        </div>
                        <div className="text-sm text-gray-600">Items Saved</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {selectedCause === "sustainability" ? "67%" : "34%"}
                        </div>
                        <div className="text-sm text-gray-600">Impact Increase</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {selectedCause === "sustainability" ? "$12.3M" : "$5.7M"}
                        </div>
                        <div className="text-sm text-gray-600">Funds Raised</div>
                      </div>
                    </div>
                  </div>

                  {/* Featured Brands */}
                  <div>
                    <h3 className="font-semibold mb-3">Featured Impactful Brands</h3>
                    <div className="space-y-3">
                      {impactfulBrands.map((brand) => (
                        <div key={brand.id} className="flex items-center p-3 bg-white rounded-lg border hover:shadow-md transition-shadow">
                          <img 
                            src={brand.thumbnail} 
                            alt={brand.name}
                            className="w-12 h-12 rounded-lg mr-3"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-medium">{brand.name}</h4>
                              <div className="flex items-center">
                                <div className="flex items-center mr-2">
                                  {[...Array(5)].map((_, i) => (
                                    <div key={i} className={`w-3 h-3 ${i < Math.floor(brand.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                                      ⭐
                                    </div>
                                  ))}
                                </div>
                                <span className="text-sm text-gray-600">{brand.rating}</span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{brand.cause} • {brand.impact}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-1">
                                {brand.certifications.map((cert, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {cert}
                                  </Badge>
                                ))}
                              </div>
                              <span className="text-xs text-gray-500">{brand.projects} projects</span>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-gray-400 ml-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Active Campaigns */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                Active Campaigns
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-sm mb-2">{campaign.title}</h4>
                  <p className="text-xs text-gray-600 mb-2">{campaign.organizer}</p>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-xs">
                      <span>Progress</span>
                      <span className="font-medium">{campaign.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all" 
                        style={{ width: `${campaign.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 mb-3">
                    <div className="flex items-center mb-1">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center mb-1">
                      <Users className="h-3 w-3 mr-1" />
                      {campaign.participants} participants
                    </div>
                    <div className="font-medium text-blue-600">{campaign.hashtag}</div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Join Campaign
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Impact Timeline */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Your Impact Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "2024-03-15", action: "Purchased sustainable jeans from Reformation", impact: "Saved 15kg CO₂", type: "purchase" },
                { date: "2024-03-10", action: "Donated $25 to Fashion Revolution", impact: "Supported transparency initiative", type: "donation" },
                { date: "2024-03-05", action: "Shared body positivity campaign", impact: "Reached 1,200 people", type: "advocacy" },
                { date: "2024-02-28", action: "Bought fair trade accessories", impact: "Supported 3 artisans", type: "purchase" },
                { date: "2024-02-20", action: "Upcycled old clothing items", impact: "Prevented 2kg waste", type: "action" }
              ].map((event, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      event.type === 'purchase' ? 'bg-green-100 text-green-600' :
                      event.type === 'donation' ? 'bg-blue-100 text-blue-600' :
                      event.type === 'advocacy' ? 'bg-purple-100 text-purple-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {event.type === 'purchase' ? <CheckCircle className="h-4 w-4" /> :
                       event.type === 'donation' ? <DollarSign className="h-4 w-4" /> :
                       event.type === 'advocacy' ? <Share2 className="h-4 w-4" /> :
                       <Recycle className="h-4 w-4" />}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{event.action}</p>
                      <span className="text-xs text-gray-500">{event.date}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{event.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}