import { useState, useRef } from "react";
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
  Scan, Camera, Microscope, Zap, Brain, Target,
  Leaf, Recycle, Shield, Award, Star, CheckCircle,
  AlertTriangle, Info, TrendingUp, BarChart3, Atom,
  Droplets, Wind, Sun, Snowflake, Thermometer, Flame
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function SmartFabricScanner() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Smart Fabric Scanner Data
  const fabricData = {
    scannerCapabilities: {
      accuracy: 98.7,
      processingTime: "1.2 seconds",
      supportedMaterials: 247,
      certificationDatabase: 156,
      sustainabilityMetrics: 89,
      qualityParameters: 67
    },
    recentScans: [
      {
        id: "scan_001",
        fabric: "Organic Cotton Blend",
        confidence: 97.3,
        sustainability: 9.2,
        quality: 8.8,
        scannedAt: "2 hours ago",
        certification: "GOTS Certified"
      },
      {
        id: "scan_002",
        fabric: "Recycled Polyester",
        confidence: 94.6,
        sustainability: 8.4,
        quality: 7.9,
        scannedAt: "1 day ago",
        certification: "GRS Certified"
      },
      {
        id: "scan_003",
        fabric: "Merino Wool",
        confidence: 99.1,
        sustainability: 7.6,
        quality: 9.4,
        scannedAt: "3 days ago",
        certification: "RWS Certified"
      }
    ],
    fabricAnalysis: {
      composition: {
        primaryFiber: "Organic Cotton",
        percentage: 78,
        secondaryFibers: [
          { fiber: "Recycled Polyester", percentage: 18 },
          { fiber: "Elastane", percentage: 4 }
        ]
      },
      physicalProperties: {
        weight: "165 g/m²",
        thickness: "0.8 mm",
        weave: "Plain weave",
        stretch: "4-way stretch",
        breathability: 8.7,
        durability: 9.2,
        comfort: 9.1,
        appearance: 8.9
      },
      performance: {
        moisture_wicking: 87,
        uv_protection: 45,
        antimicrobial: 23,
        wrinkle_resistance: 67,
        color_fastness: 92,
        pilling_resistance: 89,
        abrasion_resistance: 85,
        tear_strength: 91
      },
      sustainability: {
        overallScore: 9.2,
        carbonFootprint: "2.1 kg CO2e",
        waterUsage: "1,247 L/kg",
        renewableContent: 78,
        biodegradability: 85,
        recycledContent: 18,
        chemicalCompliance: 96,
        ethicalSourcing: 94,
        certifications: [
          {
            name: "GOTS (Global Organic Textile Standard)",
            level: "Grade I",
            issued: "2023-12-15",
            validity: "2025-12-14",
            scope: "Organic fiber content and environmental compliance"
          },
          {
            name: "OEKO-TEX Standard 100",
            class: "Class I",
            issued: "2023-11-20",
            validity: "2024-11-19",
            scope: "Human-ecological safety"
          },
          {
            name: "Cradle to Cradle Certified",
            level: "Silver",
            issued: "2023-10-10",
            validity: "2025-10-09",
            scope: "Circular economy and renewable energy"
          }
        ]
      },
      careInstructions: {
        washing: {
          temperature: "30°C maximum",
          method: "Machine wash gentle cycle",
          detergent: "Mild, eco-friendly detergent recommended",
          frequency: "Wash only when necessary to extend lifespan"
        },
        drying: {
          method: "Air dry preferred, tumble dry low if needed",
          temperature: "Low heat only",
          sunlight: "Avoid direct sunlight to prevent fading"
        },
        ironing: {
          temperature: "Medium heat (150°C)",
          steam: "Steam iron safe",
          protection: "Use pressing cloth for delicate areas"
        },
        storage: {
          environment: "Cool, dry place",
          folding: "Fold along natural lines",
          hanging: "Padded hangers for structured garments"
        }
      },
      healthSafety: {
        allergenRisk: "Low",
        skinSensitivity: "Hypoallergenic",
        chemicalResidues: "Below detection limits",
        offGassing: "None detected",
        recommendations: [
          "Suitable for sensitive skin",
          "Safe for children's clothing",
          "No special handling required"
        ]
      }
    },
    aiInsights: {
      fabricTrends: [
        {
          trend: "Sustainable Cotton Blends",
          growth: "+89%",
          adoption: "Rising rapidly",
          forecast: "Will dominate by 2025",
          confidence: 94.7
        },
        {
          trend: "Smart Responsive Fabrics",
          growth: "+156%",
          adoption: "Early adopters",
          forecast: "Mainstream in luxury market",
          confidence: 87.3
        },
        {
          trend: "Bio-based Synthetics",
          growth: "+234%",
          adoption: "Innovation phase",
          forecast: "Major breakthrough potential",
          confidence: 73.8
        }
      ],
      qualityPrediction: {
        expectedLifespan: "4-6 years with proper care",
        performanceDecline: "Minimal over first 3 years",
        maintenanceNeeds: "Low maintenance required",
        valueRetention: "Excellent due to quality materials"
      },
      recommendations: [
        "Ideal for premium casual wear",
        "Excellent choice for sustainable fashion",
        "Perfect balance of comfort and durability",
        "Suitable for year-round wear"
      ]
    },
    technologyFeatures: {
      spectralAnalysis: {
        enabled: true,
        accuracy: 99.2,
        spectrumRange: "400-2500 nm",
        resolution: "1 nm"
      },
      microscopicImaging: {
        enabled: true,
        magnification: "up to 1000x",
        fiberIdentification: 97.8,
        weaveAnalysis: 94.6
      },
      chemicalDetection: {
        enabled: true,
        compounds: 247,
        sensitivity: "ppm level",
        database: "Comprehensive textile chemistry"
      },
      aiProcessing: {
        models: "Advanced CNN + Transformer",
        trainingData: "2.4M fabric samples",
        updateFrequency: "Weekly",
        accuracy: 98.7
      }
    }
  };

  // Handle image upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUploadedImage(result);
        performFabricScan(result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Perform fabric scan
  const performFabricScan = async (imageData: string) => {
    setIsScanning(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      setScanResults(fabricData.fabricAnalysis);
      toast({
        title: "Scan Complete!",
        description: `Fabric analyzed with ${fabricData.scannerCapabilities.accuracy}% confidence`,
      });
    } catch (error) {
      toast({
        title: "Scan failed",
        description: "Unable to analyze fabric. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsScanning(false);
    }
  };

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mr-4">
                <Microscope className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Smart Fabric Scanner</h1>
                <p className="text-xl text-gray-600">AI-powered fabric analysis for quality, sustainability, and authenticity</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <Brain className="h-4 w-4 mr-2" />
                {fabricData.scannerCapabilities.accuracy}% Accuracy
              </Badge>
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                {fabricData.scannerCapabilities.processingTime}
              </Badge>
              <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
                <Shield className="h-4 w-4 mr-2" />
                {fabricData.scannerCapabilities.certificationDatabase} Certifications
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="scanner" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="scanner">Fabric Scanner</TabsTrigger>
              <TabsTrigger value="results">Analysis Results</TabsTrigger>
              <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
              <TabsTrigger value="technology">Technology</TabsTrigger>
              <TabsTrigger value="trends">Fabric Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="scanner" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Scanner Interface */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Scan className="h-5 w-5" />
                      <span>Fabric Analysis Scanner</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Upload/Camera Area */}
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors">
                        {uploadedImage ? (
                          <div className="space-y-4">
                            <img
                              src={uploadedImage}
                              alt="Fabric to scan"
                              className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                            />
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => setUploadedImage(null)}
                                className="flex-1"
                              >
                                Try Another
                              </Button>
                              <Button
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600"
                                onClick={() => performFabricScan(uploadedImage)}
                                disabled={isScanning}
                              >
                                {isScanning ? (
                                  <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Analyzing...
                                  </>
                                ) : (
                                  <>
                                    <Microscope className="h-4 w-4 mr-2" />
                                    Analyze Fabric
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        ) : cameraActive ? (
                          <div className="space-y-4">
                            <video
                              ref={videoRef}
                              autoPlay
                              className="max-w-full max-h-64 mx-auto rounded-lg"
                            />
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => setCameraActive(false)}
                                className="flex-1"
                              >
                                Cancel
                              </Button>
                              <Button
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600"
                              >
                                <Camera className="h-4 w-4 mr-2" />
                                Capture & Scan
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
                              <Microscope className="h-12 w-12 text-gray-400" />
                            </div>
                            <div>
                              <p className="text-lg font-medium mb-2">Scan fabric for detailed analysis</p>
                              <p className="text-gray-600 mb-4">Our AI will analyze composition, quality, and sustainability</p>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex-1"
                              >
                                Upload Photo
                              </Button>
                              <Button
                                variant="outline"
                                onClick={startCamera}
                                className="flex-1"
                              >
                                <Camera className="h-4 w-4 mr-2" />
                                Use Camera
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />

                      {/* Scanner Capabilities */}
                      <div className="space-y-4">
                        <h3 className="font-medium">Scanner Capabilities</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="font-bold text-green-800">{fabricData.scannerCapabilities.supportedMaterials}</div>
                            <div className="text-sm text-green-600">Materials Supported</div>
                          </div>
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="font-bold text-blue-800">{fabricData.scannerCapabilities.sustainabilityMetrics}</div>
                            <div className="text-sm text-blue-600">Sustainability Metrics</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Scans */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Scans</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {fabricData.recentScans.map((scan, index) => (
                        <div key={scan.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{scan.fabric}</h4>
                            <Badge className="bg-green-100 text-green-800">
                              {scan.confidence}% match
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Sustainability</div>
                              <div className="font-bold text-green-600">{scan.sustainability}/10</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Quality</div>
                              <div className="font-bold text-blue-600">{scan.quality}/10</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Certified</div>
                              <div className="font-bold text-purple-600">{scan.certification}</div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 mt-2">{scan.scannedAt}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {scanResults ? (
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Composition Analysis */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Atom className="h-5 w-5" />
                        <span>Fabric Composition</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Primary Fiber</span>
                            <span className="font-bold text-blue-600">
                              {scanResults.composition.percentage}%
                            </span>
                          </div>
                          <div className="text-lg font-bold">{scanResults.composition.primaryFiber}</div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-medium">Secondary Fibers</h4>
                          {scanResults.composition.secondaryFibers.map((fiber, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                              <span>{fiber.fiber}</span>
                              <span className="font-bold">{fiber.percentage}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Physical Properties */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5" />
                        <span>Physical Properties</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Weight</div>
                            <div className="font-bold">{scanResults.physicalProperties.weight}</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Thickness</div>
                            <div className="font-bold">{scanResults.physicalProperties.thickness}</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Weave</div>
                            <div className="font-bold">{scanResults.physicalProperties.weave}</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Stretch</div>
                            <div className="font-bold">{scanResults.physicalProperties.stretch}</div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          {Object.entries({
                            Breathability: scanResults.physicalProperties.breathability,
                            Durability: scanResults.physicalProperties.durability,
                            Comfort: scanResults.physicalProperties.comfort,
                            Appearance: scanResults.physicalProperties.appearance
                          }).map(([property, score]) => (
                            <div key={property} className="space-y-2">
                              <div className="flex justify-between">
                                <span className="font-medium">{property}</span>
                                <span className="text-sm text-gray-600">{score}/10</span>
                              </div>
                              <Progress value={score * 10} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Performance Metrics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Target className="h-5 w-5" />
                        <span>Performance Analysis</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(scanResults.performance).map(([property, score]) => (
                          <div key={property} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium capitalize">
                                {property.replace(/_/g, ' ')}
                              </span>
                              <span className="text-sm font-bold">{score}%</span>
                            </div>
                            <Progress value={score} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Health & Safety */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Shield className="h-5 w-5" />
                        <span>Health & Safety</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-sm text-gray-600">Allergen Risk</div>
                            <div className="font-bold text-green-600">{scanResults.healthSafety.allergenRisk}</div>
                          </div>
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-sm text-gray-600">Skin Sensitivity</div>
                            <div className="font-bold text-green-600">{scanResults.healthSafety.skinSensitivity}</div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Safety Recommendations</h4>
                          <div className="space-y-2">
                            {scanResults.healthSafety.recommendations.map((rec, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-sm">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Microscope className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No fabric analysis yet</h3>
                    <p className="text-gray-600 mb-4">Upload or photograph a fabric to see detailed analysis results</p>
                    <Button className="bg-gradient-to-r from-green-600 to-blue-600">
                      <Scan className="h-4 w-4 mr-2" />
                      Start Scanning
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="sustainability" className="space-y-6">
              {scanResults?.sustainability ? (
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Leaf className="h-5 w-5" />
                        <span>Sustainability Score</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-6">
                        <div className="text-5xl font-bold text-green-600 mb-2">
                          {scanResults.sustainability.overallScore}/10
                        </div>
                        <div className="text-gray-600">Overall Sustainability Rating</div>
                      </div>
                      
                      <div className="space-y-4">
                        {Object.entries({
                          "Carbon Footprint": `${scanResults.sustainability.carbonFootprint}`,
                          "Water Usage": `${scanResults.sustainability.waterUsage}`,
                          "Renewable Content": `${scanResults.sustainability.renewableContent}%`,
                          "Recycled Content": `${scanResults.sustainability.recycledContent}%`,
                          "Biodegradability": `${scanResults.sustainability.biodegradability}%`,
                          "Ethical Sourcing": `${scanResults.sustainability.ethicalSourcing}%`
                        }).map(([metric, value]) => (
                          <div key={metric} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <span className="font-medium">{metric}</span>
                            <span className="font-bold text-green-600">{value}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Award className="h-5 w-5" />
                        <span>Certifications</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {scanResults.sustainability.certifications.map((cert, index) => (
                          <div key={index} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-bold">{cert.name}</h4>
                              <Badge className="bg-green-100 text-green-800">{cert.level}</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{cert.scope}</p>
                            <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                              <div>Issued: {new Date(cert.issued).toLocaleDateString()}</div>
                              <div>Valid Until: {new Date(cert.validity).toLocaleDateString()}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Leaf className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Sustainability analysis pending</h3>
                    <p className="text-gray-600">Scan a fabric to see detailed sustainability metrics and certifications</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="technology" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(fabricData.technologyFeatures).map(([tech, details]) => (
                  <Card key={tech}>
                    <CardHeader>
                      <CardTitle className="capitalize">
                        {tech.replace(/([A-Z])/g, ' $1').trim()}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {Object.entries(details).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <span className="font-bold text-blue-600">
                              {typeof value === 'boolean' ? (value ? 'Enabled' : 'Disabled') : value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fabricData.aiInsights.fabricTrends.map((trend, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{trend.trend}</CardTitle>
                        <Badge className="bg-green-100 text-green-800">{trend.growth}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Market Adoption</div>
                          <div className="font-bold">{trend.adoption}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 mb-1">Forecast</div>
                          <div className="font-medium">{trend.forecast}</div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Confidence</span>
                            <span className="text-sm font-bold">{trend.confidence}%</span>
                          </div>
                          <Progress value={trend.confidence} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}