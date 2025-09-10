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
      link: "https://help.shopstylecollective.com/hc/en-us/categories/115000180326-ShopStyle-API",
      guidelines: [
        "1. Visit ShopStyle Collective API help center",
        "2. Review API documentation and requirements",
        "3. Contact ShopStyle for API registration",
        "4. Submit your fashion platform details for review",
        "5. Wait for approval and receive API key",
        "6. Copy the API key and paste it below"
      ],
      requirements: "Business description, website URL, expected monthly API calls",
      cost: "Free tier: 1,000 calls/month, Premium: Contact for pricing",
      fields: [
        { key: "shopstyle", label: "SHOPSTYLE_API_KEY", placeholder: "Enter your ShopStyle API Key here..." }
      ]
    },
    {
      title: "2. CJ Affiliate (Commission Junction)",
      description: "Luxury brand partnerships - Nordstrom, Saks, Net-a-Porter",
      link: "https://signup.cj.com/",
      guidelines: [
        "1. Create CJ Affiliate account at signup.cj.com",
        "2. Complete publisher application with website details",
        "3. Wait for account approval (2-5 business days)",
        "4. Go to Account > Web Services > API Keys",
        "5. Generate your Developer Key (API Key)",
        "6. Copy the key and paste it below"
      ],
      requirements: "Valid website, tax information, traffic details",
      cost: "Free to join, commission-based revenue sharing",
      fields: [
        { key: "cj_api", label: "CJ_API_KEY", placeholder: "Enter your CJ Affiliate API Key here..." }
      ]
    },
    {
      title: "3. FARFETCH API",
      description: "3,500+ luxury brands and boutiques worldwide",
      link: "https://www.farfetch.com/pag1987.aspx",
      guidelines: [
        "1. Visit FARFETCH official affiliate programme page",
        "2. Email FARFETCH with your website name and URL",
        "3. Wait for review response within 7 days",
        "4. Join through approved affiliate network (Partnerize/CJ)",
        "5. Access affiliate dashboard and get tracking links",
        "6. Copy the affiliate ID/key and paste it below"
      ],
      requirements: "Established fashion website, minimum traffic requirements",
      cost: "Free to join, commission rates: 2-8% depending on category",
      fields: [
        { key: "farfetch", label: "FARFETCH_API_KEY", placeholder: "Enter your FARFETCH API Key here..." }
      ]
    },
    {
      title: "4. SSENSE API",
      description: "High-end designer fashion inventory",
      link: "mailto:partnerships@ssense.com?subject=API Partnership Inquiry",
      guidelines: [
        "1. Contact SSENSE business development team",
        "2. Email: partnerships@ssense.com with your proposal",
        "3. Include: website, traffic stats, integration plans",
        "4. Discuss partnership terms and API access",
        "5. Sign partnership agreement if approved",
        "6. Receive API credentials via secure channel"
      ],
      requirements: "High-traffic fashion site, business partnership agreement",
      cost: "Partnership required, revenue sharing terms vary",
      fields: [
        { key: "ssense", label: "SSENSE_API_KEY", placeholder: "Enter your SSENSE API Key here..." }
      ]
    },
    {
      title: "5. MR PORTER API",
      description: "Men's luxury fashion catalog from Net-a-Porter Group",
      link: "mailto:business@net-a-porter.com?subject=MR PORTER API Partnership Inquiry",
      guidelines: [
        "1. Contact Net-a-Porter Group business team",
        "2. Email: business@net-a-porter.com for partnership inquiry",
        "3. Submit detailed business proposal and credentials",
        "4. Include traffic data, target audience, integration scope",
        "5. Negotiate partnership terms and API access",
        "6. Complete onboarding process to receive API key"
      ],
      requirements: "Established luxury fashion platform, high-end audience",
      cost: "Enterprise partnership required, custom terms",
      fields: [
        { key: "mrporter", label: "MRPORTER_API_KEY", placeholder: "Enter your MR PORTER API Key here..." }
      ]
    },
    {
      title: "6. NET-A-PORTER API", 
      description: "Women's luxury fashion inventory",
      link: "mailto:partnerships@net-a-porter.com?subject=NET-A-PORTER API Partnership Inquiry",
      guidelines: [
        "1. Contact Net-a-Porter partnership team",
        "2. Email: partnerships@net-a-porter.com with proposal",
        "3. Provide business credentials and platform details",
        "4. Demonstrate luxury market focus and audience",
        "5. Discuss revenue sharing and integration terms",
        "6. Complete partnership onboarding for API access"
      ],
      requirements: "Luxury fashion focus, premium audience, established platform",
      cost: "Partnership required, commission-based revenue model",
      fields: [
        { key: "netaporter", label: "NETAPORTER_API_KEY", placeholder: "Enter your NET-A-PORTER API Key here..." }
      ]
    },
    {
      title: "7. Vestiaire Collective API",
      description: "Pre-owned luxury authentication and marketplace",
      link: "mailto:business@vestiairecollective.com?subject=API Partnership Inquiry",
      guidelines: [
        "1. Email Vestiaire Collective business team",
        "2. Contact: business@vestiairecollective.com",
        "3. Submit partnership proposal with platform details",
        "4. Explain pre-owned luxury market integration plans",
        "5. Discuss authentication and commission terms",
        "6. Complete business agreement for API access"
      ],
      requirements: "Focus on authenticated pre-owned luxury goods",
      cost: "Partnership required, commission rates vary by category",
      fields: [
        { key: "vestiaire", label: "VESTIAIRE_API_KEY", placeholder: "Enter your Vestiaire Collective API Key here..." }
      ]
    },
    {
      title: "8. The RealReal API",
      description: "Authenticated luxury consignment marketplace",
      link: "mailto:partnerships@therealreal.com?subject=API Partnership Inquiry",
      guidelines: [
        "1. Contact The RealReal partnerships team",
        "2. Email: partnerships@therealreal.com",
        "3. Submit detailed partnership proposal",
        "4. Highlight luxury consignment market expertise",
        "5. Discuss integration scope and authentication needs",
        "6. Sign partnership agreement to receive API access"
      ],
      requirements: "Luxury consignment focus, authentication capabilities",
      cost: "Partnership required, revenue sharing model",
      fields: [
        { key: "realreal", label: "REALREAL_API_KEY", placeholder: "Enter your RealReal API Key here..." }
      ]
    },
    {
      title: "9. Rebag API",
      description: "Luxury handbag pricing and authentication",
      link: "mailto:business@rebag.com?subject=API Partnership Inquiry",
      guidelines: [
        "1. Contact Rebag business development",
        "2. Email: business@rebag.com with partnership inquiry",
        "3. Provide platform details and handbag market focus",
        "4. Discuss pricing data and authentication integration",
        "5. Negotiate partnership terms and API access",
        "6. Complete onboarding to receive API credentials"
      ],
      requirements: "Luxury handbag market focus, pricing integration needs",
      cost: "Partnership required, pricing and commission terms vary",
      fields: [
        { key: "rebag", label: "REBAG_API_KEY", placeholder: "Enter your Rebag API Key here..." }
      ]
    },
    {
      title: "10. Entrupy Authentication API",
      description: "AI-powered luxury goods authentication service",
      link: "https://www.entrupy.com/",
      guidelines: [
        "1. Visit entrupy.com and click contact or call (888) 368-7879",
        "2. Book a free demo to experience authentication",
        "3. Complete business verification process",
        "4. Choose subscription plan based on volume needs",
        "5. Access API documentation at developer.entrupy.com",
        "6. Receive API token and start integration"
      ],
      requirements: "Business verification, luxury goods authentication needs",
      cost: "Enterprise pricing: $299/month for API access",
      fields: [
        { key: "entrupy", label: "ENTRUPY_API_KEY", placeholder: "Enter your Entrupy API Key here..." }
      ]
    },
    {
      title: "11. Instagram Basic Display API",
      description: "Free - Social proof and user-generated content",
      link: "https://developers.facebook.com/docs/instagram-basic-display-api/getting-started",
      guidelines: [
        "1. Go to developers.facebook.com and create developer account",
        "2. Create new app and select 'Consumer' app type",
        "3. Add Instagram Basic Display product to your app",
        "4. Configure Instagram Basic Display settings",
        "5. Add Instagram Test User (your own account)",
        "6. Generate User Access Token and copy it below"
      ],
      requirements: "Facebook developer account, Instagram personal/business account",
      cost: "Free - Facebook/Meta service",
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
                    onClick={() => {
                      if (config.link.startsWith('mailto:')) {
                        window.location.href = config.link;
                      } else {
                        window.open(config.link, '_blank');
                      }
                    }}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {config.link.startsWith('mailto:') ? 'Contact Team' : 'Get API Key'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Setup Guidelines */}
                {config.guidelines && (
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-600">
                    <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                      📋 Setup Guidelines
                    </h4>
                    <ol className="space-y-2">
                      {config.guidelines.map((step, idx) => (
                        <li key={idx} className="text-gray-300 text-sm">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Requirements & Cost */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {config.requirements && (
                    <div className="bg-gray-800 p-3 rounded border border-gray-600">
                      <h5 className="text-white font-medium mb-2">🔸 Requirements</h5>
                      <p className="text-gray-300 text-sm">{config.requirements}</p>
                    </div>
                  )}
                  {config.cost && (
                    <div className="bg-gray-800 p-3 rounded border border-gray-600">
                      <h5 className="text-white font-medium mb-2">💰 Cost</h5>
                      <p className="text-gray-300 text-sm">{config.cost}</p>
                    </div>
                  )}
                </div>

                {/* API Key Input */}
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