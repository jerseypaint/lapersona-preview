import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Shield, 
  Key, 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  Copy, 
  QrCode,
  RefreshCw,
  Lock,
  Unlock,
  Users,
  Globe
} from "lucide-react";

export default function BlockchainAuth() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [authStatus, setAuthStatus] = useState("disconnected");

  const mockWalletAddress = "0x742d35Cc6Ab71c9c";
  const mockTransactionHash = "0x8f4e2d1a3b5c7e9f2d4a6c8e1b3d5f7a9c2e4f6d8a";

  const blockchainFeatures = [
    {
      title: "Secure Authentication",
      description: "Verify your identity using blockchain technology",
      icon: Shield,
      status: "active"
    },
    {
      title: "Digital Ownership",
      description: "Prove ownership of your fashion NFTs and collectibles",
      icon: Key,
      status: "coming-soon"
    },
    {
      title: "Decentralized Identity",
      description: "Own and control your fashion profile data",
      icon: Users,
      status: "active"
    },
    {
      title: "Global Verification",
      description: "Authenticate across the entire fashion ecosystem",
      icon: Globe,
      status: "active"
    }
  ];

  const authMethods = [
    {
      name: "MetaMask",
      description: "Connect with MetaMask wallet",
      icon: "🦊",
      popular: true
    },
    {
      name: "WalletConnect",
      description: "Connect with WalletConnect protocol",
      icon: "🔗",
      popular: false
    },
    {
      name: "Coinbase Wallet",
      description: "Connect with Coinbase Wallet",
      icon: "🔵",
      popular: true
    },
    {
      name: "Hardware Wallet",
      description: "Connect with Ledger or Trezor",
      icon: "🔒",
      popular: false
    }
  ];

  const handleConnect = (method: string) => {
    setAuthStatus("connecting");
    setTimeout(() => {
      setIsConnected(true);
      setWalletAddress(mockWalletAddress);
      setAuthStatus("connected");
    }, 2000);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress("");
    setAuthStatus("disconnected");
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blockchain Authentication</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure your fashion profile with blockchain technology. Connect your wallet to authenticate and access premium features.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Connection Status */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Connection Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!isConnected ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Lock className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Not Connected</h3>
                    <p className="text-gray-600 mb-4">Connect your wallet to start using blockchain authentication</p>
                    <Badge variant="outline" className="text-red-600 border-red-200">
                      Disconnected
                    </Badge>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Unlock className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Successfully Connected</h3>
                    <p className="text-gray-600 mb-4">Your wallet is connected and authenticated</p>
                    <Badge className="bg-green-100 text-green-700 mb-4">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Connected
                    </Badge>
                    
                    <div className="bg-gray-50 rounded-lg p-4 mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Wallet Address:</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(walletAddress)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="font-mono text-sm bg-white p-2 rounded border">
                        {walletAddress}...{walletAddress.slice(-8)}
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      onClick={handleDisconnect}
                      className="mt-4"
                    >
                      Disconnect Wallet
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Authentication Methods */}
            {!isConnected && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wallet className="h-5 w-5 mr-2" />
                    Connect Wallet
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {authMethods.map((method) => (
                      <Card 
                        key={method.name} 
                        className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-black"
                        onClick={() => handleConnect(method.name)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">{method.icon}</div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold">{method.name}</h3>
                                {method.popular && (
                                  <Badge variant="outline" className="text-xs">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {authStatus === "connecting" && (
                    <div className="text-center mt-6 p-4 bg-blue-50 rounded-lg">
                      <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2" />
                      <p className="text-sm text-blue-600">Connecting to wallet...</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Features & Benefits */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Blockchain Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {blockchainFeatures.map((feature) => (
                  <div key={feature.title} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      feature.status === "active" ? "bg-green-100" : "bg-gray-100"
                    }`}>
                      <feature.icon className={`h-4 w-4 ${
                        feature.status === "active" ? "text-green-600" : "text-gray-400"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{feature.title}</h4>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                      <Badge 
                        variant="outline" 
                        className={`text-xs mt-2 ${
                          feature.status === "active" 
                            ? "text-green-600 border-green-200" 
                            : "text-gray-500 border-gray-200"
                        }`}
                      >
                        {feature.status === "active" ? "Active" : "Coming Soon"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium text-sm">End-to-End Encryption</div>
                    <div className="text-xs text-gray-600">All data is encrypted</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium text-sm">No Private Key Storage</div>
                    <div className="text-xs text-gray-600">Keys remain in your wallet</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium text-sm">Decentralized Verification</div>
                    <div className="text-xs text-gray-600">Verified on blockchain</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Premium Features */}
        {isConnected && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Premium Features Unlocked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Key className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">NFT Collections</h3>
                  <p className="text-sm text-gray-600">Access exclusive fashion NFT marketplace</p>
                </div>
                
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">VIP Community</h3>
                  <p className="text-sm text-gray-600">Join exclusive fashion communities</p>
                </div>
                
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Global Access</h3>
                  <p className="text-sm text-gray-600">Access international fashion events</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}