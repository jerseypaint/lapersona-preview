import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, Lock, CheckCircle, AlertTriangle, Scan, 
  Globe, Database, Key, Award, Zap, FileText, Users
} from "lucide-react";
import Header from "@/components/header";

export default function BlockchainAuth() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [verificationCode, setVerificationCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const verifyItemMutation = useMutation({
    mutationFn: async (code: string) => {
      setIsVerifying(true);
      // Simulate blockchain verification
      await new Promise(resolve => setTimeout(resolve, 3000));
      return {
        authentic: true,
        blockchainId: "0x1a2b3c4d5e6f7g8h9i0j",
        brand: "Hermès",
        model: "Birkin 30",
        serialNumber: "H-BK-30-2024-001",
        manufacturingDate: "2024-01-15",
        retailPrice: "$15,000",
        currentValue: "$18,500",
        ownership: [
          { owner: "Hermès Boutique Paris", date: "2024-01-15", type: "Manufacturing" },
          { owner: "Sarah Johnson", date: "2024-02-01", type: "Purchase" },
          { owner: "Current Owner", date: "2024-06-15", type: "Transfer" }
        ],
        certifications: ["Hermès Certificate", "LVMH Authenticity", "Blockchain Verified"],
        smartContract: "0xHermesAuth2024",
        verificationScore: 98
      };
    },
    onSuccess: (data) => {
      setVerificationResult(data);
      setIsVerifying(false);
      toast({
        title: "Blockchain verification complete",
        description: data.authentic ? "Item authenticated successfully" : "Authentication failed",
      });
    },
    onError: () => {
      setIsVerifying(false);
      toast({
        title: "Verification failed",
        description: "Unable to connect to blockchain network",
        variant: "destructive",
      });
    },
  });

  const handleVerification = () => {
    if (verificationCode.length >= 8) {
      verifyItemMutation.mutate(verificationCode);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Blockchain Authentication</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Revolutionary blockchain technology that provides immutable proof of authenticity for luxury fashion items
            </p>
          </div>

          <Tabs defaultValue="verify" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="verify">Verify Item</TabsTrigger>
              <TabsTrigger value="register">Register Item</TabsTrigger>
              <TabsTrigger value="network">Network Status</TabsTrigger>
            </TabsList>

            <TabsContent value="verify" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Verification Interface */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="h-5 w-5" />
                      <span>Item Verification</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Authentication Code or NFC Tag
                      </label>
                      <div className="flex space-x-3">
                        <Input
                          placeholder="Enter 8-digit code or scan NFC"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                          className="flex-1"
                        />
                        <Button variant="outline" size="icon">
                          <Scan className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <Button 
                      onClick={handleVerification}
                      disabled={isVerifying || verificationCode.length < 8}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                    >
                      {isVerifying ? "Verifying on Blockchain..." : "Verify Authenticity"}
                    </Button>

                    {isVerifying && (
                      <div className="space-y-3">
                        <div className="text-center text-sm text-gray-600">
                          Connecting to blockchain network...
                        </div>
                        <Progress value={66} className="w-full" />
                        <div className="grid grid-cols-3 gap-2 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span>Network Connected</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            <span>Smart Contract</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                            <span>Verifying...</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium text-blue-900">Secure Verification</p>
                          <p className="text-blue-700">
                            Our blockchain uses military-grade encryption and is powered by a global network of validators
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Verification Result */}
                {verificationResult && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Verification Result</span>
                        {verificationResult.authentic ? (
                          <Badge className="bg-green-500 text-white">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            AUTHENTIC
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            COUNTERFEIT
                          </Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Brand:</span>
                          <p className="text-gray-600">{verificationResult.brand}</p>
                        </div>
                        <div>
                          <span className="font-medium">Model:</span>
                          <p className="text-gray-600">{verificationResult.model}</p>
                        </div>
                        <div>
                          <span className="font-medium">Serial Number:</span>
                          <p className="text-gray-600 font-mono text-xs">{verificationResult.serialNumber}</p>
                        </div>
                        <div>
                          <span className="font-medium">Manufacturing:</span>
                          <p className="text-gray-600">{verificationResult.manufacturingDate}</p>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">Verification Score</span>
                          <span className="text-lg font-bold text-green-600">
                            {verificationResult.verificationScore}%
                          </span>
                        </div>
                        <Progress value={verificationResult.verificationScore} className="w-full" />
                      </div>

                      <div className="space-y-2">
                        <span className="font-medium">Certifications:</span>
                        <div className="flex flex-wrap gap-2">
                          {verificationResult.certifications.map((cert, i) => (
                            <Badge key={i} variant="outline" className="text-green-700 border-green-300">
                              <Award className="h-3 w-3 mr-1" />
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm space-y-1">
                          <div className="flex justify-between">
                            <span>Retail Price:</span>
                            <span className="font-medium">{verificationResult.retailPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Current Value:</span>
                            <span className="font-medium text-green-600">{verificationResult.currentValue}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Blockchain ID:</span>
                            <span className="font-mono text-xs">{verificationResult.blockchainId}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Ownership History */}
              {verificationResult && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5" />
                      <span>Ownership History</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {verificationResult.ownership.map((record, i) => (
                        <div key={i} className="flex items-center space-x-4 p-3 border rounded-lg">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">{i + 1}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{record.owner}</p>
                            <p className="text-sm text-gray-600">{record.type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{record.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="register" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Key className="h-5 w-5" />
                    <span>Register New Item</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Brand</label>
                      <Input placeholder="e.g., Hermès, Chanel, Louis Vuitton" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Model</label>
                      <Input placeholder="e.g., Birkin 30, 2.55, Neverfull" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Serial Number</label>
                      <Input placeholder="Item's unique serial number" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Purchase Price</label>
                      <Input placeholder="$15,000" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Proof of Purchase</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p className="text-gray-600 mb-4">Upload receipt, certificate, or proof of purchase</p>
                      <Button variant="outline">Choose Files</Button>
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-yellow-900">Registration Fee</p>
                        <p className="text-yellow-700">
                          Blockchain registration costs 0.001 ETH (~$2.50) to create an immutable record
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                    Register on Blockchain
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="network" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Globe className="h-5 w-5" />
                      <span>Network Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Network:</span>
                        <Badge className="bg-green-500 text-white">Online</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Block Height:</span>
                        <span className="font-mono">2,847,392</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Gas Price:</span>
                        <span>12 gwei</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Response Time:</span>
                        <span className="text-green-600">&lt; 1s</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Database className="h-5 w-5" />
                      <span>Verified Items</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">847,392</div>
                        <p className="text-sm text-gray-600">Total Items</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-bold">12,847</div>
                          <p className="text-gray-600">This Month</p>
                        </div>
                        <div className="text-center">
                          <div className="font-bold">98.9%</div>
                          <p className="text-gray-600">Authentic</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>Global Network</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">127</div>
                        <p className="text-sm text-gray-600">Validator Nodes</p>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Americas:</span>
                          <span>45 nodes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Europe:</span>
                          <span>52 nodes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Asia-Pacific:</span>
                          <span>30 nodes</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Blockchain Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { action: "Item Verified", item: "Chanel 2.55", time: "2 minutes ago", status: "authentic" },
                      { action: "New Registration", item: "Hermès Birkin 35", time: "5 minutes ago", status: "pending" },
                      { action: "Ownership Transfer", item: "Louis Vuitton Neverfull", time: "12 minutes ago", status: "completed" },
                      { action: "Item Verified", item: "Gucci Dionysus", time: "18 minutes ago", status: "authentic" },
                      { action: "Counterfeit Detected", item: "Fake Rolex", time: "25 minutes ago", status: "rejected" }
                    ].map((activity, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Zap className="h-4 w-4 text-blue-500" />
                          <div>
                            <p className="font-medium text-sm">{activity.action}</p>
                            <p className="text-xs text-gray-600">{activity.item}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={activity.status === "authentic" || activity.status === "completed" ? "default" : 
                                   activity.status === "pending" ? "secondary" : "destructive"}
                            className="text-xs"
                          >
                            {activity.status}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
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