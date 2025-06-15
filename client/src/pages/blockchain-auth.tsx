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
  Shield, Scan, CheckCircle, AlertTriangle, Link,
  History, Users, Crown, Award, Star, Lock,
  Globe, Camera, QrCode, Fingerprint, Eye,
  TrendingUp, BarChart3, Clock, MapPin, Package
} from "lucide-react";
import Header from "@/components/header";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function BlockchainAuth() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [verificationMode, setVerificationMode] = useState("scan");
  const [itemCode, setItemCode] = useState("");
  const [verificationResult, setVerificationResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Blockchain Authentication Data
  const blockchainData = {
    networkStats: {
      totalItems: 2847650,
      verifiedToday: 12470,
      authenticityRate: 94.7,
      blockchainNetwork: "Ethereum",
      gasEfficiency: "Optimized Layer 2",
      transactionSpeed: "< 3 seconds"
    },
    recentVerifications: [
      {
        id: "verify_001",
        item: "Chanel Classic Flap Bag",
        result: "Authentic",
        confidence: 99.2,
        verifiedAt: "2 minutes ago",
        tokenId: "0x1a2b3c4d5e6f",
        blockNumber: 18847291
      },
      {
        id: "verify_002",
        item: "Louis Vuitton Neverfull MM",
        result: "Authentic",
        confidence: 97.8,
        verifiedAt: "15 minutes ago",
        tokenId: "0x9f8e7d6c5b4a",
        blockNumber: 18847285
      },
      {
        id: "verify_003",
        item: "Hermès Birkin 35",
        result: "Counterfeit",
        confidence: 98.9,
        verifiedAt: "1 hour ago",
        tokenId: null,
        blockNumber: null,
        warning: "Multiple authentication failures detected"
      }
    ],
    authenticationResult: {
      itemDetails: {
        brand: "Chanel",
        model: "Classic Flap Bag Medium",
        serialNumber: "28749156",
        year: "2023",
        season: "Fall/Winter",
        retailPrice: "$8,800",
        currentValue: "$9,200",
        colorway: "Black Caviar Leather with Gold Hardware"
      },
      verification: {
        status: "Authentic",
        confidence: 99.2,
        verifiedAt: new Date().toISOString(),
        verificationId: "auth_2024_001847",
        blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890",
        blockNumber: 18847291,
        gasUsed: "0.0012 ETH",
        network: "Ethereum"
      },
      provenance: {
        origin: {
          manufacturer: "Chanel S.A.",
          factory: "Verneuil-en-Halatte, France",
          productionDate: "2023-09-15",
          qualityGrade: "A+",
          materials: {
            leather: "Authentic Caviar Leather from French tanneries",
            hardware: "24k Gold-plated brass",
            lining: "Lambskin leather",
            authentication: "RFID chip embedded"
          }
        },
        supplyChain: [
          {
            stage: "Production",
            location: "Verneuil-en-Halatte, France",
            date: "2023-09-15",
            entity: "Chanel Manufacturing",
            verified: true,
            blockHash: "0x1a2b3c4d..."
          },
          {
            stage: "Quality Control",
            location: "Paris, France",
            date: "2023-09-18",
            entity: "Chanel QC Department",
            verified: true,
            blockHash: "0x2b3c4d5e..."
          },
          {
            stage: "Distribution",
            location: "Chanel Boutique NYC",
            date: "2023-10-02",
            entity: "Chanel Inc.",
            verified: true,
            blockHash: "0x3c4d5e6f..."
          },
          {
            stage: "First Sale",
            location: "New York, NY",
            date: "2023-10-15",
            entity: "Original Customer",
            verified: true,
            blockHash: "0x4d5e6f7g..."
          },
          {
            stage: "Resale",
            location: "Beverly Hills, CA",
            date: "2024-01-10",
            entity: "Luxury Consignment",
            verified: true,
            blockHash: "0x5e6f7g8h..."
          }
        ],
        ownership: [
          {
            owner: "Original Customer",
            period: "2023-10-15 to 2024-01-10",
            verified: true,
            source: "Chanel Boutique Purchase"
          },
          {
            owner: "Current Owner",
            period: "2024-01-10 to Present",
            verified: true,
            source: "Luxury Consignment Purchase"
          }
        ]
      },
      authenticity: {
        score: 99.2,
        factors: [
          { factor: "Serial Number", match: 100, weight: 25 },
          { factor: "Hardware Quality", match: 99, weight: 20 },
          { factor: "Leather Authenticity", match: 98, weight: 20 },
          { factor: "Stitching Pattern", match: 100, weight: 15 },
          { factor: "Logo Placement", match: 99, weight: 10 },
          { factor: "Date Code", match: 100, weight: 10 }
        ],
        riskFactors: [],
        recommendations: [
          "Maintain in dust bag when not in use",
          "Regular conditioning recommended for leather",
          "Keep proof of authenticity for resale value"
        ]
      },
      market: {
        retailPrice: "$8,800",
        currentMarketValue: "$9,200",
        appreciation: "+4.5%",
        marketTrend: "Stable with slight upward trend",
        liquidity: "High - Premium luxury item",
        investmentGrade: "A+",
        comparablesSold: 247,
        averageSaleTime: "14 days"
      }
    },
    counterfeitAlert: {
      detected: false,
      similarCounterfeits: 0,
      reportedFakes: 156,
      commonSigns: [
        "Incorrect serial number format",
        "Poor quality hardware",
        "Uneven stitching",
        "Wrong font on authenticity cards",
        "Misaligned logo placement"
      ]
    },
    technologyFeatures: {
      blockchainVerification: {
        network: "Ethereum with Layer 2 scaling",
        smartContracts: "ERC-721 compliant",
        gasOptimization: "95% reduction vs mainnet",
        immutableRecords: "Tamper-proof provenance",
        crossChainSupport: ["Ethereum", "Polygon", "Binance Smart Chain"]
      },
      aiAuthentication: {
        accuracy: 99.2,
        modelsUsed: "Computer Vision + Deep Learning",
        trainingData: "2.8M authentic items",
        updateFrequency: "Real-time learning",
        brandsCovered: 147,
        detectionMethods: ["Visual analysis", "Material composition", "Hardware verification"]
      },
      biometricSecurity: {
        fingerprint: "Unique item fingerprinting",
        microscopicAnalysis: "Sub-millimeter detail capture",
        spectralAnalysis: "Material composition verification",
        holographicMarkers: "Hidden security features"
      }
    },
    marketplace: {
      authenticationRequests: 12470,
      successRate: 94.7,
      averageTime: "2.3 seconds",
      topBrands: [
        { brand: "Chanel", verifications: 3240, success: 96.8 },
        { brand: "Louis Vuitton", verifications: 2890, success: 94.2 },
        { brand: "Hermès", verifications: 2156, success: 98.1 },
        { brand: "Gucci", verifications: 1847, success: 92.6 },
        { brand: "Prada", verifications: 1234, success: 93.8 }
      ],
      globalStats: {
        totalValue: "$2.4B",
        itemsProtected: 847650,
        counterfeitsDetected: 45230,
        savingsForConsumers: "$234M"
      }
    }
  };

  // Perform verification
  const performVerification = async (code?: string) => {
    setIsVerifying(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      setVerificationResult(blockchainData.authenticationResult);
      toast({
        title: "Verification Complete!",
        description: `Item authenticated with ${blockchainData.authenticationResult.verification.confidence}% confidence`,
      });
    } catch (error) {
      toast({
        title: "Verification failed",
        description: "Unable to verify item. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  // Verification mutation
  const verifyItemMutation = useMutation({
    mutationFn: async (verificationData: any) => {
      return apiRequest("POST", "/api/blockchain/verify", verificationData);
    },
    onSuccess: (data) => {
      setVerificationResult(data);
      toast({
        title: "Verification Complete!",
        description: `Authentication status: ${data.verification.status}`,
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to verify items",
          variant: "destructive",
        });
        setTimeout(() => window.location.href = "/api/login", 500);
        return;
      }
      toast({
        title: "Verification failed",
        description: "Unable to verify item. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mr-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Blockchain Authentication</h1>
                <p className="text-xl text-gray-600">Verify luxury item authenticity with immutable blockchain records</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <Badge className="bg-purple-100 text-purple-800 px-4 py-2">
                <Shield className="h-4 w-4 mr-2" />
                {blockchainData.networkStats.authenticityRate}% Accuracy
              </Badge>
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                <Globe className="h-4 w-4 mr-2" />
                {blockchainData.networkStats.totalItems.toLocaleString()} Items Protected
              </Badge>
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                {blockchainData.networkStats.verifiedToday.toLocaleString()} Verified Today
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="verify" className="space-y-8">
            <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
              <TabsTrigger value="verify">Verify Item</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
              <TabsTrigger value="provenance">Provenance</TabsTrigger>
              <TabsTrigger value="technology">Technology</TabsTrigger>
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
            </TabsList>

            <TabsContent value="verify" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Verification Interface */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Scan className="h-5 w-5" />
                      <span>Item Verification</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Verification Methods */}
                      <div className="grid grid-cols-3 gap-4">
                        <Button
                          variant={verificationMode === "scan" ? "default" : "outline"}
                          onClick={() => setVerificationMode("scan")}
                          className="flex flex-col space-y-2 h-auto py-4"
                        >
                          <QrCode className="h-6 w-6" />
                          <span>QR/NFC Scan</span>
                        </Button>
                        <Button
                          variant={verificationMode === "serial" ? "default" : "outline"}
                          onClick={() => setVerificationMode("serial")}
                          className="flex flex-col space-y-2 h-auto py-4"
                        >
                          <Fingerprint className="h-6 w-6" />
                          <span>Serial Number</span>
                        </Button>
                        <Button
                          variant={verificationMode === "photo" ? "default" : "outline"}
                          onClick={() => setVerificationMode("photo")}
                          className="flex flex-col space-y-2 h-auto py-4"
                        >
                          <Camera className="h-6 w-6" />
                          <span>Photo Analysis</span>
                        </Button>
                      </div>

                      {/* Input Area */}
                      <div className="space-y-4">
                        {verificationMode === "scan" && (
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                            <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-lg font-medium mb-2">Scan QR Code or NFC Tag</p>
                            <p className="text-gray-600 mb-4">Position your device near the item's authentication tag</p>
                            <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                              <Scan className="h-4 w-4 mr-2" />
                              Start Scanning
                            </Button>
                          </div>
                        )}

                        {verificationMode === "serial" && (
                          <div className="space-y-4">
                            <Input
                              placeholder="Enter item serial number..."
                              value={itemCode}
                              onChange={(e) => setItemCode(e.target.value)}
                            />
                            <Button 
                              className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
                              onClick={() => performVerification(itemCode)}
                              disabled={isVerifying || !itemCode}
                            >
                              {isVerifying ? (
                                <>
                                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                  Verifying...
                                </>
                              ) : (
                                <>
                                  <Shield className="h-4 w-4 mr-2" />
                                  Verify Authenticity
                                </>
                              )}
                            </Button>
                          </div>
                        )}

                        {verificationMode === "photo" && (
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                            <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-lg font-medium mb-2">Upload Item Photos</p>
                            <p className="text-gray-600 mb-4">Upload clear photos of the item for AI analysis</p>
                            <Button variant="outline" className="mr-2">
                              <Camera className="h-4 w-4 mr-2" />
                              Take Photos
                            </Button>
                            <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                              Upload Images
                            </Button>
                          </div>
                        )}
                      </div>

                      {/* Quick Verification Options */}
                      <div className="space-y-3">
                        <h3 className="font-medium">Quick Verification</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {["Chanel Bag", "LV Wallet", "Hermès Scarf", "Gucci Belt"].map((item, i) => (
                            <Button
                              key={i}
                              variant="outline"
                              size="sm"
                              onClick={() => performVerification(`demo_${i}`)}
                            >
                              Demo: {item}
                            </Button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Verifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Verifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {blockchainData.recentVerifications.map((verification, index) => (
                        <div key={verification.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{verification.item}</h4>
                            <div className="flex items-center space-x-2">
                              {verification.result === "Authentic" ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="h-4 w-4 text-red-600" />
                              )}
                              <Badge className={`${
                                verification.result === "Authentic" 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {verification.result}
                              </Badge>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <div className="text-gray-600">Confidence</div>
                              <div className="font-bold">{verification.confidence}%</div>
                            </div>
                            <div>
                              <div className="text-gray-600">Block #</div>
                              <div className="font-bold">
                                {verification.blockNumber || "N/A"}
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 mt-2">{verification.verifiedAt}</div>
                          {verification.warning && (
                            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                              ⚠️ {verification.warning}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {verificationResult ? (
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Authentication Status */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        {verificationResult.verification.status === "Authentic" ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-red-600" />
                        )}
                        <span>Authentication Status</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-6">
                        <div className={`text-5xl font-bold mb-2 ${
                          verificationResult.verification.status === "Authentic" 
                            ? "text-green-600" 
                            : "text-red-600"
                        }`}>
                          {verificationResult.verification.confidence}%
                        </div>
                        <div className="text-gray-600">Confidence Score</div>
                        <Badge className={`mt-2 ${
                          verificationResult.verification.status === "Authentic"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                          {verificationResult.verification.status}
                        </Badge>
                      </div>

                      <div className="space-y-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="text-sm text-gray-600">Verification ID</div>
                          <div className="font-mono text-sm">{verificationResult.verification.verificationId}</div>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <div className="text-sm text-gray-600">Blockchain Hash</div>
                          <div className="font-mono text-xs break-all">{verificationResult.verification.blockchainHash}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Block Number</div>
                            <div className="font-bold">{verificationResult.verification.blockNumber}</div>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm text-gray-600">Gas Used</div>
                            <div className="font-bold">{verificationResult.verification.gasUsed}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Item Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Package className="h-5 w-5" />
                        <span>Item Details</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(verificationResult.itemDetails).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <span className="font-bold text-right">{value}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Authenticity Factors */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BarChart3 className="h-5 w-5" />
                        <span>Authenticity Analysis</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {verificationResult.authenticity.factors.map((factor, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="font-medium">{factor.factor}</span>
                              <span className="text-sm text-gray-600">{factor.match}%</span>
                            </div>
                            <Progress value={factor.match} />
                            <div className="text-xs text-gray-500">Weight: {factor.weight}%</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Market Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Market Information</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-sm text-gray-600">Current Value</div>
                            <div className="text-2xl font-bold text-green-600">
                              {verificationResult.market.currentMarketValue}
                            </div>
                          </div>
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-sm text-gray-600">Appreciation</div>
                            <div className="text-2xl font-bold text-blue-600">
                              {verificationResult.market.appreciation}
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span>Investment Grade</span>
                            <Badge className="bg-purple-100 text-purple-800">
                              {verificationResult.market.investmentGrade}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Liquidity</span>
                            <span className="font-medium">{verificationResult.market.liquidity}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Avg. Sale Time</span>
                            <span className="font-medium">{verificationResult.market.averageSaleTime}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Shield className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No verification results yet</h3>
                    <p className="text-gray-600 mb-4">Verify an item to see detailed authentication results</p>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
                      <Scan className="h-4 w-4 mr-2" />
                      Start Verification
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="provenance" className="space-y-6">
              {verificationResult?.provenance ? (
                <div className="space-y-6">
                  {/* Supply Chain */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Link className="h-5 w-5" />
                        <span>Supply Chain History</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {verificationResult.provenance.supplyChain.map((stage, index) => (
                          <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              stage.verified ? "bg-green-100" : "bg-gray-100"
                            }`}>
                              {stage.verified ? (
                                <CheckCircle className="h-6 w-6 text-green-600" />
                              ) : (
                                <Clock className="h-6 w-6 text-gray-600" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="font-bold">{stage.stage}</div>
                              <div className="text-sm text-gray-600">{stage.entity}</div>
                              <div className="text-xs text-gray-500">{stage.location} • {stage.date}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-500">Block Hash</div>
                              <div className="font-mono text-xs">{stage.blockHash}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Origin Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5" />
                        <span>Origin & Manufacturing</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="text-sm text-gray-600">Manufacturer</div>
                            <div className="font-bold">{verificationResult.provenance.origin.manufacturer}</div>
                          </div>
                          <div className="p-3 bg-green-50 rounded-lg">
                            <div className="text-sm text-gray-600">Factory Location</div>
                            <div className="font-bold">{verificationResult.provenance.origin.factory}</div>
                          </div>
                          <div className="p-3 bg-purple-50 rounded-lg">
                            <div className="text-sm text-gray-600">Production Date</div>
                            <div className="font-bold">{verificationResult.provenance.origin.productionDate}</div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-3">Materials</h4>
                          <div className="space-y-3">
                            {Object.entries(verificationResult.provenance.origin.materials).map(([material, details]) => (
                              <div key={material} className="p-3 border rounded-lg">
                                <div className="font-medium capitalize">{material.replace(/_/g, ' ')}</div>
                                <div className="text-sm text-gray-600">{details}</div>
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
                    <History className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Provenance data unavailable</h3>
                    <p className="text-gray-600">Verify an item to see its complete supply chain history</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="technology" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(blockchainData.technologyFeatures).map(([tech, details]) => (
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
                            <span className="font-bold text-purple-600 text-right">
                              {Array.isArray(value) ? value.join(", ") : value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="marketplace" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Global Protection</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {blockchainData.marketplace.globalStats.totalValue}
                    </div>
                    <div className="text-sm text-gray-600">Total Value Protected</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Items Protected</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {blockchainData.marketplace.globalStats.itemsProtected.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Authenticated Items</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Consumer Savings</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {blockchainData.marketplace.globalStats.savingsForConsumers}
                    </div>
                    <div className="text-sm text-gray-600">Counterfeit Prevention</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Top Verified Brands</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blockchainData.marketplace.topBrands.map((brand, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <div className="font-bold">{brand.brand}</div>
                            <div className="text-sm text-gray-600">{brand.verifications.toLocaleString()} verifications</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-600">{brand.success}%</div>
                          <div className="text-xs text-gray-500">Success Rate</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}