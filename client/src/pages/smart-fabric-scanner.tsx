import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Scan, Microscope, Shield, Award, Leaf, Droplets, 
  Thermometer, Wind, Sun, Sparkles, CheckCircle, AlertTriangle
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function SmartFabricScanner() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);
  const [scanProgress, setScanProgress] = useState(0);

  const fabricScanMutation = useMutation({
    mutationFn: async (scanData: any) => {
      setIsScanning(true);
      setScanProgress(0);
      
      // Simulate progressive scanning
      const progressSteps = [20, 40, 60, 80, 100];
      for (const step of progressSteps) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setScanProgress(step);
      }

      return mockScanResults;
    },
    onSuccess: (data) => {
      setScanResults(data);
      setIsScanning(false);
      toast({
        title: "Fabric analysis complete!",
        description: "Advanced material properties detected and verified.",
      });
    },
    onError: (error) => {
      setIsScanning(false);
      setScanProgress(0);
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Scan failed",
        description: "Unable to analyze fabric. Please try again.",
        variant: "destructive",
      });
    },
  });

  const mockScanResults = {
    fabricType: "100% Mulberry Silk",
    threadCount: 600,
    weavePattern: "Twill",
    authenticity: {
      score: 98,
      verified: true,
      blockchain: "0x1a2b3c4d...verified",
      brand: "Hermès"
    },
    sustainability: {
      score: 85,
      certifications: ["GOTS", "OEKO-TEX", "Cradle to Cradle"],
      carbonFootprint: "Low",
      recyclability: "High"
    },
    performance: {
      durability: 95,
      breathability: 88,
      moistureWicking: 72,
      uvProtection: 45,
      wrinkleResistance: 60
    },
    careInstructions: {
      washing: "Dry clean only",
      temperature: "Cool iron (110°C)",
      drying: "Hang dry, avoid direct sunlight",
      storage: "Store in breathable garment bag"
    },
    marketValue: {
      estimatedPrice: "$2,400",
      priceRange: "$2,000 - $2,800",
      appreciation: "+12% per year",
      resaleValue: "Excellent"
    }
  };

  const startScan = () => {
    fabricScanMutation.mutate({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Smart Fabric Scanner</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Revolutionary nano-scanning technology that analyzes fabric composition, authenticity, and performance at the molecular level.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Scanner Interface */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scan className="h-5 w-5" />
                  <span>Quantum Fabric Analyzer</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Scanner Display */}
                  <div className="aspect-square bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {!isScanning && !scanResults ? (
                        <div className="text-center text-white">
                          <Microscope className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg mb-2">Ready to Scan</p>
                          <p className="text-sm opacity-75">Place fabric sample on scanner</p>
                        </div>
                      ) : isScanning ? (
                        <div className="text-center text-white">
                          <div className="relative mb-6">
                            <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                            <Sparkles className="h-8 w-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                          </div>
                          <p className="text-lg mb-2">Scanning Fabric...</p>
                          <Progress value={scanProgress} className="w-64 mx-auto mb-2" />
                          <p className="text-sm opacity-75">
                            {scanProgress < 30 ? "Analyzing fiber structure..." :
                             scanProgress < 60 ? "Detecting material composition..." :
                             scanProgress < 90 ? "Verifying authenticity..." :
                             "Generating performance report..."}
                          </p>
                        </div>
                      ) : (
                        <div className="text-center text-white">
                          <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-400" />
                          <p className="text-lg mb-2">Scan Complete</p>
                          <p className="text-sm opacity-75">Analysis successful</p>
                        </div>
                      )}
                    </div>

                    {/* Scanning Grid Effect */}
                    {isScanning && (
                      <div className="absolute inset-0 opacity-30">
                        <div className="grid grid-cols-8 h-full">
                          {[...Array(64)].map((_, i) => (
                            <div
                              key={i}
                              className="border border-blue-400 animate-pulse"
                              style={{ animationDelay: `${i * 50}ms` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Controls */}
                  <div className="space-y-4">
                    <Button 
                      onClick={startScan}
                      disabled={isScanning}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isScanning ? "Scanning..." : "Start Quantum Scan"}
                    </Button>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs text-gray-600">
                      <div className="text-center">
                        <Shield className="h-4 w-4 mx-auto mb-1" />
                        <span>Authenticity</span>
                      </div>
                      <div className="text-center">
                        <Leaf className="h-4 w-4 mx-auto mb-1" />
                        <span>Sustainability</span>
                      </div>
                      <div className="text-center">
                        <Award className="h-4 w-4 mx-auto mb-1" />
                        <span>Quality</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {scanResults && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Fabric Composition</span>
                      <Badge variant="secondary">{scanResults.fabricType}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Thread Count:</span>
                        <p className="text-gray-600">{scanResults.threadCount}</p>
                      </div>
                      <div>
                        <span className="font-medium">Weave Pattern:</span>
                        <p className="text-gray-600">{scanResults.weavePattern}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-5 w-5" />
                      <span>Authenticity Verification</span>
                      {scanResults.authenticity.verified && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Authenticity Score</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={scanResults.authenticity.score} className="w-20" />
                        <span className="font-bold text-green-600">{scanResults.authenticity.score}%</span>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Brand:</span>
                        <span className="font-medium">{scanResults.authenticity.brand}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Blockchain ID:</span>
                        <span className="font-mono text-xs">{scanResults.authenticity.blockchain}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Leaf className="h-5 w-5" />
                      <span>Sustainability Report</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Eco Score</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={scanResults.sustainability.score} className="w-20" />
                        <span className="font-bold text-green-600">{scanResults.sustainability.score}%</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {scanResults.sustainability.certifications.map((cert, i) => (
                        <Badge key={i} variant="outline" className="text-green-700 border-green-300">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Performance Metrics */}
          {scanResults && (
            <div className="mt-8">
              <Tabs defaultValue="performance" className="space-y-6">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="care">Care Guide</TabsTrigger>
                  <TabsTrigger value="value">Market Value</TabsTrigger>
                </TabsList>

                <TabsContent value="performance" className="space-y-6">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { icon: Shield, label: "Durability", value: scanResults.performance.durability, color: "blue" },
                      { icon: Wind, label: "Breathability", value: scanResults.performance.breathability, color: "cyan" },
                      { icon: Droplets, label: "Moisture Wicking", value: scanResults.performance.moistureWicking, color: "indigo" },
                      { icon: Sun, label: "UV Protection", value: scanResults.performance.uvProtection, color: "yellow" },
                      { icon: Sparkles, label: "Wrinkle Resistance", value: scanResults.performance.wrinkleResistance, color: "purple" }
                    ].map((metric, i) => {
                      const IconComponent = metric.icon;
                      return (
                        <Card key={i}>
                          <CardContent className="p-6 text-center">
                            <IconComponent className={`h-8 w-8 mx-auto mb-3 text-${metric.color}-500`} />
                            <p className="font-medium mb-2">{metric.label}</p>
                            <div className="space-y-2">
                              <Progress value={metric.value} className="w-full" />
                              <span className="text-lg font-bold">{metric.value}%</span>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>

                <TabsContent value="care" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(scanResults.careInstructions).map(([key, value], i) => (
                      <Card key={i}>
                        <CardHeader>
                          <CardTitle className="capitalize text-lg">{key.replace(/([A-Z])/g, ' $1')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600">{value}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="value" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Current Market Value</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="text-3xl font-bold text-green-600">
                            {scanResults.marketValue.estimatedPrice}
                          </div>
                          <div className="text-sm text-gray-600">
                            Range: {scanResults.marketValue.priceRange}
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">Annual Appreciation:</span>
                            <Badge className="bg-green-100 text-green-800">
                              {scanResults.marketValue.appreciation}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Investment Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span>Resale Value:</span>
                            <span className="font-medium">{scanResults.marketValue.resaleValue}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rarity Score:</span>
                            <Badge variant="outline">Very High</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Collectibility:</span>
                            <Badge className="bg-purple-100 text-purple-800">Premium</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}