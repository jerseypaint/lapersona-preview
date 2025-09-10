import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ExternalLink, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";

export default function ApiKeyCollection() {
  const { toast } = useToast();
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({});
  const [apiKeys, setApiKeys] = useState({
    shopstyle: "",
    cj_api: "",
    farfetch: "",
    ssense: "",
    mrporter: "",
    netaporter: "",
    vestiaire: "",
    realreal: "",
    rebag: "",
    entrupy: "",
    instagram: ""
  });

  const handleInputChange = (key: string, value: string) => {
    setApiKeys(prev => ({ ...prev, [key]: value }));
  };

  const copyToClipboard = async (key: string) => {
    const value = apiKeys[key as keyof typeof apiKeys];
    if (!value) {
      toast({
        title: "Nothing to copy",
        description: "Please enter an API key first",
        variant: "destructive"
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      toast({
        title: "Copied!",
        description: "API key copied to clipboard"
      });
      
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Failed to copy to clipboard",
        variant: "destructive"
      });
    }
  };

  const apiConfigs = [
    {
      title: "1. ShopStyle Collective API",
      description: "Access to 14M+ products from 1,400+ luxury retailers",
      link: "https://www.shopstyle.com/action/apiSignupPage",
      fields: [
        { key: "shopstyle", label: "SHOPSTYLE_API_KEY", placeholder: "Enter your ShopStyle API Key here..." }
      ]
    },
    {
      title: "2. CJ Affiliate (Commission Junction)",
      description: "Luxury brand partnerships - Nordstrom, Saks, Net-a-Porter",
      link: "https://signup.cj.com/",
      fields: [
        { key: "cj_api", label: "CJ_API_KEY", placeholder: "Enter your CJ Affiliate API Key here..." }
      ]
    },
    {
      title: "3. FARFETCH API",
      description: "3,500+ luxury brands and boutiques worldwide",
      link: "https://www.farfetch.com/uk/affiliate-programme",
      fields: [
        { key: "farfetch", label: "FARFETCH_API_KEY", placeholder: "Enter your FARFETCH API Key here..." }
      ]
    },
    {
      title: "4. SSENSE API",
      description: "High-end designer fashion inventory",
      link: "https://www.ssense.com/en-us/men",
      fields: [
        { key: "ssense", label: "SSENSE_API_KEY", placeholder: "Enter your SSENSE API Key here..." }
      ]
    },
    {
      title: "5. MR PORTER API",
      description: "Men's luxury fashion catalog from Net-a-Porter Group",
      link: "https://www.mrporter.com/en-us/",
      fields: [
        { key: "mrporter", label: "MRPORTER_API_KEY", placeholder: "Enter your MR PORTER API Key here..." }
      ]
    },
    {
      title: "6. NET-A-PORTER API", 
      description: "Women's luxury fashion inventory",
      link: "https://www.net-a-porter.com/en-us/",
      fields: [
        { key: "netaporter", label: "NETAPORTER_API_KEY", placeholder: "Enter your NET-A-PORTER API Key here..." }
      ]
    },
    {
      title: "7. Vestiaire Collective API",
      description: "Pre-owned luxury authentication and marketplace",
      link: "https://www.vestiairecollective.com/",
      fields: [
        { key: "vestiaire", label: "VESTIAIRE_API_KEY", placeholder: "Enter your Vestiaire Collective API Key here..." }
      ]
    },
    {
      title: "8. The RealReal API",
      description: "Authenticated luxury consignment marketplace",
      link: "https://www.therealreal.com/",
      fields: [
        { key: "realreal", label: "REALREAL_API_KEY", placeholder: "Enter your RealReal API Key here..." }
      ]
    },
    {
      title: "9. Rebag API",
      description: "Luxury handbag pricing and authentication",
      link: "https://rebag.com/",
      fields: [
        { key: "rebag", label: "REBAG_API_KEY", placeholder: "Enter your Rebag API Key here..." }
      ]
    },
    {
      title: "10. Entrupy Authentication API",
      description: "AI-powered luxury goods authentication service",
      link: "https://www.entrupy.com/business",
      fields: [
        { key: "entrupy", label: "ENTRUPY_API_KEY", placeholder: "Enter your Entrupy API Key here..." }
      ]
    },
    {
      title: "11. Instagram Basic Display API",
      description: "Free - Social proof and user-generated content",
      link: "https://developers.facebook.com/docs/instagram-basic-display-api/getting-started",
      fields: [
        { key: "instagram", label: "INSTAGRAM_ACCESS_TOKEN", placeholder: "Enter your Instagram Access Token here..." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">🏆 Luxury Marketplace API Collection</h1>
          <p className="text-gray-300">Phase 2: Get API keys for luxury brand partnerships and 14M+ premium products</p>
        </div>

        <div className="space-y-6">
          {apiConfigs.map((config, index) => (
            <Card key={index} className="bg-gray-900 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white text-xl">{config.title}</CardTitle>
                    <p className="text-gray-400 text-sm mt-1">{config.description}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white text-black hover:bg-gray-100"
                    onClick={() => window.open(config.link, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Get API Key
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {config.fields.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <Label htmlFor={field.key} className="text-white">
                      {field.label}:
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id={field.key}
                        type="text"
                        placeholder={field.placeholder}
                        value={apiKeys[field.key as keyof typeof apiKeys]}
                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                        className="bg-gray-800 border-gray-600 text-white font-mono text-sm flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(field.key)}
                        className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                        disabled={!apiKeys[field.key as keyof typeof apiKeys]}
                      >
                        {copiedStates[field.key] ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">📋 Next Steps</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-300">
            <li>Click "Get API Key" buttons to register for each luxury marketplace</li>
            <li>Copy your API keys into the input fields above</li>
            <li>Use the copy buttons to add them to your Replit Secrets</li>
            <li>Let me know when you're ready to integrate luxury product catalogs!</li>
          </ol>
          
          <div className="mt-4 p-4 bg-gray-800 rounded border border-gray-600">
            <p className="text-sm text-gray-400">
              <strong>Access to:</strong> 14M+ products • 1,400+ luxury retailers • Authentication services • Commission tracking
            </p>
            <p className="text-sm text-gray-400 mt-2">
              <strong>Phase 2 Status:</strong> ShopStyle + CJ Affiliate + FARFETCH + Entrupy + Instagram = 
              <span className="text-white font-semibold"> Ready for luxury integration</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}