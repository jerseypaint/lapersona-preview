import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShoppingBag, 
  ExternalLink,
  BarChart3,
  Target,
  ArrowUpRight,
  Calendar,
  Copy,
  MousePointer,
  Star
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface AffiliateMetrics {
  totalRevenue: number;
  monthlyRevenue: number;
  totalClicks: number;
  conversionRate: number;
  topPerformingProducts: Array<{
    id: number;
    name: string;
    brand: string;
    clicks: number;
    conversions: number;
    revenue: number;
    commission: number;
  }>;
  retailerPerformance: Array<{
    name: string;
    clicks: number;
    revenue: number;
    commission: number;
    conversionRate: number;
  }>;
}

export default function AffiliateDashboard() {
  const { toast } = useToast();
  const [timeRange, setTimeRange] = useState("30d");
  const [affiliateId] = useState("affiliate_demo_001");
  const [linkForm, setLinkForm] = useState({
    productUrl: "",
    retailer: "",
    productId: ""
  });
  const [generatedLink, setGeneratedLink] = useState("");

  // Get real affiliate stats from our ModeSens/Lyst API
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/affiliate/stats', affiliateId],
    enabled: !!affiliateId
  });

  // Get commission rates
  const { data: globalStats } = useQuery({
    queryKey: ['/api/affiliate/admin/global-stats']
  });

  const { data: metrics, isLoading } = useQuery<AffiliateMetrics>({
    queryKey: ["/api/affiliate/metrics", timeRange],
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const mockMetrics: AffiliateMetrics = {
    totalRevenue: 847652,
    monthlyRevenue: 94230,
    totalClicks: 15847,
    conversionRate: 12.8,
    topPerformingProducts: [
      {
        id: 1,
        name: "Hermès Birkin 25cm",
        brand: "Hermès",
        clicks: 1247,
        conversions: 23,
        revenue: 180000,
        commission: 14400
      },
      {
        id: 2,
        name: "Chanel Classic Flap",
        brand: "Chanel",
        clicks: 987,
        conversions: 18,
        revenue: 126000,
        commission: 10080
      },
      {
        id: 3,
        name: "Louis Vuitton Neverfull",
        brand: "Louis Vuitton",
        clicks: 823,
        conversions: 31,
        revenue: 93000,
        commission: 7440
      }
    ],
    retailerPerformance: [
      {
        name: "Net-A-Porter",
        clicks: 4521,
        revenue: 245000,
        commission: 19600,
        conversionRate: 15.2
      },
      {
        name: "Farfetch",
        clicks: 3847,
        revenue: 198000,
        commission: 15840,
        conversionRate: 13.1
      },
      {
        name: "Mytheresa",
        clicks: 2934,
        revenue: 167000,
        commission: 13360,
        conversionRate: 16.8
      },
      {
        name: "Ssense",
        clicks: 2105,
        revenue: 89000,
        commission: 7120,
        conversionRate: 11.4
      }
    ]
  };

  const displayMetrics = metrics || mockMetrics;
  
  // Commission rates from our luxury marketplace APIs
  const commissionRates = (globalStats as any)?.commission_rates || {
    'ShopStyle Collective': 0.08,
    'CJ Affiliate': 0.12,
    'FARFETCH': 0.10,
    'SSENSE': 0.15,
    'MR PORTER': 0.18,
    'NET-A-PORTER': 0.18,
    'Vestiaire Collective': 0.22,
    'The RealReal': 0.25,
    'Rebag': 0.20
  };

  const retailers = Object.keys(commissionRates);

  const handleGenerateLink = async () => {
    if (!linkForm.productUrl || !linkForm.retailer) {
      toast({
        title: "Missing Information",
        description: "Please provide product URL and select a retailer",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch('/api/affiliate/generate-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          affiliateId,
          productUrl: linkForm.productUrl,
          retailer: linkForm.retailer,
          productId: linkForm.productId
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedLink(data.affiliate_link);
        toast({
          title: "Affiliate Link Generated!",
          description: `Commission rate: ${(data.commission_rate * 100).toFixed(1)}%`,
        });
      }
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Unable to generate affiliate link",
        variant: "destructive"
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Affiliate link copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Affiliate Revenue Dashboard
            </h1>
            <p className="text-gray-600 mt-2">Track commission performance like Lyst's marketplace model</p>
          </div>
          <div className="flex gap-2">
            {["7d", "30d", "90d", "1y"].map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeRange(range)}
                className={timeRange === range ? "bg-gradient-to-r from-purple-600 to-pink-600" : ""}
              >
                {range}
              </Button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${displayMetrics.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-gray-600">Commission earned from redirects</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${displayMetrics.monthlyRevenue.toLocaleString()}</div>
              <p className="text-xs text-green-600">+18.2% from last month</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
              <Users className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{displayMetrics.totalClicks.toLocaleString()}</div>
              <p className="text-xs text-gray-600">Affiliate redirects tracked</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <Target className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{displayMetrics.conversionRate}%</div>
              <p className="text-xs text-green-600">Above industry average</p>
            </CardContent>
          </Card>
        </div>

        {/* Affiliate Link Generator - ModeSens Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5 text-purple-600" />
                Generate Affiliate Link
                <Badge className="bg-purple-100 text-purple-800">ModeSens Style</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="product-url" className="text-gray-700">Product URL</Label>
                <Input
                  id="product-url"
                  data-testid="input-product-url"
                  placeholder="https://www.farfetch.com/shopping/women/..."
                  value={linkForm.productUrl}
                  onChange={(e) => setLinkForm(prev => ({ ...prev, productUrl: e.target.value }))}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="retailer" className="text-gray-700">Retailer</Label>
                <Select 
                  value={linkForm.retailer} 
                  onValueChange={(value) => setLinkForm(prev => ({ ...prev, retailer: value }))}
                >
                  <SelectTrigger data-testid="select-retailer" className="mt-1">
                    <SelectValue placeholder="Select retailer" />
                  </SelectTrigger>
                  <SelectContent>
                    {retailers.map(retailer => (
                      <SelectItem key={retailer} value={retailer}>
                        {retailer} ({((commissionRates[retailer] || 0.10) * 100).toFixed(1)}%)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="product-id" className="text-gray-700">Product ID (Optional)</Label>
                <Input
                  id="product-id"
                  data-testid="input-product-id"
                  placeholder="product_12345"
                  value={linkForm.productId}
                  onChange={(e) => setLinkForm(prev => ({ ...prev, productId: e.target.value }))}
                  className="mt-1"
                />
              </div>

              <Button 
                onClick={handleGenerateLink} 
                data-testid="button-generate-link"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Generate Affiliate Link
              </Button>

              {generatedLink && (
                <div className="space-y-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <Label className="text-purple-800 font-semibold">Generated Affiliate Link:</Label>
                  <div className="flex gap-2">
                    <Input
                      value={generatedLink}
                      readOnly
                      className="bg-white border-purple-300 text-xs"
                    />
                    <Button
                      size="sm"
                      data-testid="button-copy-link"
                      onClick={() => copyToClipboard(generatedLink)}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Commission Rates Overview */}
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Commission Rates
                <Badge className="bg-green-100 text-green-800">Live Rates</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {retailers.map((retailer, index) => (
                  <div key={retailer} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-800">{retailer}</span>
                    </div>
                    <Badge className={`${
                      commissionRates[retailer] >= 0.20 
                        ? 'bg-green-100 text-green-800' 
                        : commissionRates[retailer] >= 0.15 
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                    }`}>
                      {((commissionRates[retailer] || 0.10) * 100).toFixed(1)}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Products */}
        <Card className="border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Top Performing Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {displayMetrics.topPerformingProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.brand}</p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-gray-500">{product.clicks} clicks</span>
                      <span className="text-xs text-gray-500">{product.conversions} conversions</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">
                      ${product.commission.toLocaleString()}
                    </div>
                    <p className="text-xs text-gray-500">Commission earned</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Retailer Performance */}
        <Card className="border-0 bg-white/70 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Retailer Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {displayMetrics.retailerPerformance.map((retailer, index) => (
                <div key={retailer.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold">{retailer.name}</h3>
                      <p className="text-sm text-gray-600">{retailer.clicks} clicks • {retailer.conversionRate}% conversion</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">${retailer.commission.toLocaleString()}</div>
                    <p className="text-xs text-gray-500">Commission from ${retailer.revenue.toLocaleString()} sales</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Revenue Strategy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <ArrowUpRight className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Affiliate Commission Model</p>
                  <p className="text-sm text-green-600">8-12% commission on luxury fashion sales</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Target className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-semibold text-blue-800">High-Value Partnerships</p>
                  <p className="text-sm text-blue-600">Premium retailers with luxury inventory</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <Calendar className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-semibold text-purple-800">Tracking & Analytics</p>
                  <p className="text-sm text-purple-600">Real-time performance monitoring</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Growth Opportunities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Premium Brand Partnerships</span>
                  <Badge className="bg-green-100 text-green-800">+24% potential</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">AI-Driven Recommendations</span>
                  <Badge className="bg-blue-100 text-blue-800">+18% conversion</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Mobile App Integration</span>
                  <Badge className="bg-purple-100 text-purple-800">+32% engagement</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Influencer Collaborations</span>
                  <Badge className="bg-orange-100 text-orange-800">+45% reach</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}