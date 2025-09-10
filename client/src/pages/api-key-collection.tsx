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
    instagram: "",
    tiktok_key: "",
    tiktok_secret: "",
    twitter: "",
    brand24: ""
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
      title: "1. Instagram Basic Display API",
      description: "Free - Access Instagram posts and user data",
      link: "https://developers.facebook.com/docs/instagram-basic-display-api/getting-started",
      fields: [
        { key: "instagram", label: "INSTAGRAM_ACCESS_TOKEN", placeholder: "Enter your Instagram Access Token here..." }
      ]
    },
    {
      title: "2. TikTok for Developers",
      description: "Free tier available - TikTok content and creator data",
      link: "https://developers.tiktok.com/",
      fields: [
        { key: "tiktok_key", label: "TIKTOK_CLIENT_KEY", placeholder: "Enter your TikTok Client Key here..." },
        { key: "tiktok_secret", label: "TIKTOK_CLIENT_SECRET", placeholder: "Enter your TikTok Client Secret here..." }
      ]
    },
    {
      title: "3. Twitter API v2 (X API)",
      description: "Free tier: 500K tweets/month - Twitter posts and trends",
      link: "https://developer.twitter.com/en/portal/dashboard",
      fields: [
        { key: "twitter", label: "TWITTER_BEARER_TOKEN", placeholder: "Enter your Twitter Bearer Token here..." }
      ]
    },
    {
      title: "4. Brand24 API",
      description: "$99/month starter plan - Social listening and brand monitoring",
      link: "https://brand24.com/api/",
      fields: [
        { key: "brand24", label: "BRAND24_API_KEY", placeholder: "Enter your Brand24 API Key here..." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">🔗 Social Media API Key Collection</h1>
          <p className="text-gray-300">Get your API keys to enable real live social media data in your platform</p>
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
            <li>Click "Get API Key" buttons to register for each service</li>
            <li>Copy your API keys into the input fields above</li>
            <li>Use the copy buttons to add them to your Replit Secrets</li>
            <li>Let me know when you're ready to integrate the real APIs!</li>
          </ol>
          
          <div className="mt-4 p-4 bg-gray-800 rounded border border-gray-600">
            <p className="text-sm text-gray-400">
              <strong>Cost Summary:</strong> Instagram (Free), TikTok (Free), Twitter (Free), Brand24 ($99/month) = 
              <span className="text-white font-semibold"> Total: $99/month</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}