import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  User,
  Ruler,
  Target,
  Camera,
  CheckCircle,
  TrendingUp,
  Star,
  ShirtIcon,
  Scissors,
  Palette,
  Eye,
  Heart
} from "lucide-react";

export default function BodyTypeAnalysis() {
  const [currentStep, setCurrentStep] = useState(1);
  const [measurements, setMeasurements] = useState({
    height: "",
    bust: "",
    waist: "",
    hips: "",
    shoulders: "",
    weight: ""
  });
  const [bodyType, setBodyType] = useState(null);

  const bodyTypes = {
    hourglass: {
      name: "Hourglass",
      description: "Balanced bust and hips with a defined waist",
      characteristics: [
        "Bust and hips are approximately the same width",
        "Waist is clearly defined and narrower",
        "Curves are balanced and proportional"
      ],
      recommendations: {
        emphasize: ["Waist", "Natural curves", "Balanced proportions"],
        styles: [
          "Wrap dresses and tops",
          "Belted jackets and coats",
          "High-waisted bottoms",
          "Fitted clothing that follows your curves"
        ],
        avoid: [
          "Baggy, shapeless clothing",
          "Drop-waist dresses",
          "Oversized tops without definition"
        ]
      }
    },
    pear: {
      name: "Pear/Triangle",
      description: "Hips wider than bust with a defined waist",
      characteristics: [
        "Hips are wider than bust and shoulders",
        "Waist is well-defined",
        "Lower body is fuller than upper body"
      ],
      recommendations: {
        emphasize: ["Shoulders", "Upper body", "Waist"],
        styles: [
          "Boat neck and off-shoulder tops",
          "Statement sleeves and details on top",
          "A-line skirts and dresses",
          "Straight-leg or bootcut pants"
        ],
        avoid: [
          "Tight-fitting bottoms",
          "Hip pockets",
          "Skinny jeans without balance on top"
        ]
      }
    },
    apple: {
      name: "Apple/Inverted Triangle",
      description: "Broader shoulders and bust with narrower hips",
      characteristics: [
        "Shoulders and bust are wider than hips",
        "Waist may be less defined",
        "Upper body is fuller than lower body"
      ],
      recommendations: {
        emphasize: ["Legs", "Lower body", "Vertical lines"],
        styles: [
          "V-neck and scoop neck tops",
          "Empire waist dresses",
          "Straight-leg or wide-leg pants",
          "A-line or flared skirts"
        ],
        avoid: [
          "Tight tops",
          "Horizontal stripes on top",
          "Bulky upper body layers"
        ]
      }
    },
    rectangle: {
      name: "Rectangle/Athletic",
      description: "Shoulders, waist, and hips are similar in width",
      characteristics: [
        "Bust, waist, and hips are approximately the same width",
        "Athletic or straight build",
        "Less defined waist"
      ],
      recommendations: {
        emphasize: ["Curves", "Waist definition", "Feminine details"],
        styles: [
          "Belted dresses and tops",
          "Peplum and ruffled details",
          "Layered clothing",
          "Curved hemlines and patterns"
        ],
        avoid: [
          "Straight, boxy cuts",
          "Shapeless clothing",
          "Minimal styling"
        ]
      }
    }
  };

  const fitRecommendations = [
    {
      category: "Dresses",
      items: [
        {
          name: "Wrap Dress",
          bodyTypes: ["hourglass", "pear"],
          reason: "Emphasizes waist and creates balanced proportions",
          image: "/api/placeholder/200/250",
          brands: ["Diane von Furstenberg", "J.Crew", "Reformation"]
        },
        {
          name: "A-Line Dress",
          bodyTypes: ["pear", "apple"],
          reason: "Skims hips and creates flattering silhouette",
          image: "/api/placeholder/200/250",
          brands: ["Kate Spade", "Anthropologie", "Everlane"]
        },
        {
          name: "Fit & Flare Dress",
          bodyTypes: ["rectangle", "pear"],
          reason: "Creates curves and defines waist",
          image: "/api/placeholder/200/250",
          brands: ["Ted Baker", "Banana Republic", "COS"]
        }
      ]
    },
    {
      category: "Tops",
      items: [
        {
          name: "Peplum Blouse",
          bodyTypes: ["rectangle", "apple"],
          reason: "Adds curves and defines waist",
          image: "/api/placeholder/200/200",
          brands: ["Theory", "Equipment", "Madewell"]
        },
        {
          name: "V-Neck Sweater",
          bodyTypes: ["apple", "hourglass"],
          reason: "Elongates neckline and flatters bust",
          image: "/api/placeholder/200/200",
          brands: ["Everlane", "Uniqlo", "Jenni Kayne"]
        },
        {
          name: "Off-Shoulder Top",
          bodyTypes: ["pear", "rectangle"],
          reason: "Broadens shoulders and balances proportions",
          image: "/api/placeholder/200/200",
          brands: ["Reformation", "Zara", "& Other Stories"]
        }
      ]
    }
  ];

  const personalShopper = {
    name: "Sarah Chen",
    title: "Personal Styling Expert",
    experience: "8 years",
    specialties: ["Body type optimization", "Professional wardrobe", "Color analysis"],
    rating: 4.9,
    consultations: 2847,
    bio: "Specialized in helping clients discover their most flattering styles through scientific body analysis and personal preference integration."
  };

  const handleMeasurementChange = (key, value) => {
    setMeasurements(prev => ({ ...prev, [key]: value }));
  };

  const analyzeBodyType = () => {
    const { bust, waist, hips, shoulders } = measurements;
    if (!bust || !waist || !hips) return;

    const bustNum = parseFloat(bust);
    const waistNum = parseFloat(waist);
    const hipsNum = parseFloat(hips);
    const shouldersNum = parseFloat(shoulders) || bustNum;

    const bustHipDiff = Math.abs(bustNum - hipsNum);
    const waistBustDiff = bustNum - waistNum;
    const waistHipDiff = hipsNum - waistNum;

    if (bustHipDiff <= 1 && waistBustDiff >= 9 && waistHipDiff >= 10) {
      setBodyType('hourglass');
    } else if (hipsNum > bustNum && waistHipDiff >= 7) {
      setBodyType('pear');
    } else if (bustNum > hipsNum || shouldersNum > hipsNum) {
      setBodyType('apple');
    } else {
      setBodyType('rectangle');
    }
    setCurrentStep(3);
  };

  const currentBodyType = bodyType ? bodyTypes[bodyType] : null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Body Type Analysis</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized fit recommendations based on your unique body measurements and proportions using advanced styling algorithms.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {currentStep > step ? <CheckCircle className="h-5 w-5" /> : step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 ${
                    currentStep > step ? 'bg-black' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4">
            <div className="text-sm text-gray-600 text-center">
              {currentStep === 1 && "Take Measurements"}
              {currentStep === 2 && "Analyze Body Type"}
              {currentStep === 3 && "Get Recommendations"}
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Ruler className="h-5 w-5 mr-2" />
                  Body Measurements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Enter Your Measurements</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Height (inches)</label>
                        <Input
                          value={measurements.height}
                          onChange={(e) => handleMeasurementChange('height', e.target.value)}
                          placeholder="e.g., 65"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Bust/Chest (inches)</label>
                        <Input
                          value={measurements.bust}
                          onChange={(e) => handleMeasurementChange('bust', e.target.value)}
                          placeholder="e.g., 36"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Waist (inches)</label>
                        <Input
                          value={measurements.waist}
                          onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                          placeholder="e.g., 28"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Hips (inches)</label>
                        <Input
                          value={measurements.hips}
                          onChange={(e) => handleMeasurementChange('hips', e.target.value)}
                          placeholder="e.g., 38"
                          type="number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Shoulders (inches)</label>
                        <Input
                          value={measurements.shoulders}
                          onChange={(e) => handleMeasurementChange('shoulders', e.target.value)}
                          placeholder="e.g., 36 (optional)"
                          type="number"
                        />
                      </div>
                    </div>
                    <Button 
                      className="w-full mt-6"
                      onClick={() => setCurrentStep(2)}
                      disabled={!measurements.bust || !measurements.waist || !measurements.hips}
                    >
                      Continue to Analysis
                    </Button>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Measurement Guide</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium mb-2">How to Measure</h4>
                        <ul className="text-sm space-y-2">
                          <li><strong>Bust/Chest:</strong> Around the fullest part</li>
                          <li><strong>Waist:</strong> At the narrowest point</li>
                          <li><strong>Hips:</strong> Around the fullest part</li>
                          <li><strong>Shoulders:</strong> From shoulder point to shoulder point</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-yellow-50 rounded-lg">
                        <h4 className="font-medium mb-2">Tips for Accuracy</h4>
                        <ul className="text-sm space-y-2">
                          <li>• Use a flexible measuring tape</li>
                          <li>• Measure over form-fitting clothing</li>
                          <li>• Keep tape parallel to the floor</li>
                          <li>• Don't pull tape too tight</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Body Type Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-4">Analyzing Your Measurements</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-md mx-auto">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{measurements.bust}"</div>
                        <div className="text-sm text-gray-600">Bust</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{measurements.waist}"</div>
                        <div className="text-sm text-gray-600">Waist</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{measurements.hips}"</div>
                        <div className="text-sm text-gray-600">Hips</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">{measurements.height}"</div>
                        <div className="text-sm text-gray-600">Height</div>
                      </div>
                    </div>
                  </div>
                  <Button onClick={analyzeBodyType} size="lg">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Analyze Body Type
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && currentBodyType && (
            <div className="space-y-6">
              {/* Body Type Result */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Your Body Type: {currentBodyType.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-lg mb-4">{currentBodyType.description}</p>
                      <h4 className="font-semibold mb-2">Characteristics:</h4>
                      <ul className="space-y-1">
                        {currentBodyType.characteristics.map((char, index) => (
                          <li key={index} className="text-sm flex items-start">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {char}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">What to Emphasize:</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {currentBodyType.recommendations.emphasize.map((item, index) => (
                          <Badge key={index} className="bg-green-100 text-green-700">
                            {item}
                          </Badge>
                        ))}
                      </div>
                      <h4 className="font-semibold mb-2">Recommended Styles:</h4>
                      <ul className="space-y-1">
                        {currentBodyType.recommendations.styles.slice(0, 3).map((style, index) => (
                          <li key={index} className="text-sm flex items-start">
                            <Star className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                            {style}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personalized Recommendations */}
              <Tabs defaultValue="clothing" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="clothing">Clothing</TabsTrigger>
                  <TabsTrigger value="styling">Styling Tips</TabsTrigger>
                  <TabsTrigger value="shopping">Shopping Guide</TabsTrigger>
                </TabsList>

                <TabsContent value="clothing" className="space-y-6">
                  {fitRecommendations.map((category) => (
                    <Card key={category.category}>
                      <CardHeader>
                        <CardTitle>{category.category} Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {category.items
                            .filter(item => item.bodyTypes.includes(bodyType))
                            .map((item, index) => (
                              <Card key={index} className="overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-48 object-cover"
                                />
                                <CardContent className="p-4">
                                  <h4 className="font-medium mb-2">{item.name}</h4>
                                  <p className="text-sm text-gray-600 mb-3">{item.reason}</p>
                                  <div className="space-y-2">
                                    <div className="text-xs font-medium">Recommended Brands:</div>
                                    <div className="flex flex-wrap gap-1">
                                      {item.brands.map((brand, brandIndex) => (
                                        <Badge key={brandIndex} variant="outline" className="text-xs">
                                          {brand}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="styling" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Eye className="h-5 w-5 mr-2" />
                          Do's for {currentBodyType.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {currentBodyType.recommendations.styles.map((style, index) => (
                            <li key={index} className="text-sm flex items-start">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              {style}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Scissors className="h-5 w-5 mr-2" />
                          Avoid for {currentBodyType.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {currentBodyType.recommendations.avoid.map((avoid, index) => (
                            <li key={index} className="text-sm flex items-start">
                              <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                              </span>
                              {avoid}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="shopping" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Personal Styling Consultation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                              <User className="h-8 w-8 text-gray-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{personalShopper.name}</h4>
                              <p className="text-sm text-gray-600">{personalShopper.title}</p>
                              <div className="flex items-center text-sm">
                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                {personalShopper.rating} • {personalShopper.consultations} consultations
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-4">{personalShopper.bio}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {personalShopper.specialties.map((specialty, index) => (
                              <Badge key={index} variant="outline">{specialty}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <Button className="w-full">
                            <Heart className="h-4 w-4 mr-2" />
                            Book Personal Consultation
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Camera className="h-4 w-4 mr-2" />
                            Virtual Fitting Session
                          </Button>
                          <div className="text-center text-sm text-gray-600">
                            Starting from $89/session
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}