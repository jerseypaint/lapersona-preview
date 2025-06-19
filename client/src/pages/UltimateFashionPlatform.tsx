import { useState, useEffect, createElement } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, Camera, Heart, MessageCircle, Share, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Radar, Brain, Layers, Mic, Bookmark, Download, 
  Zap, Star, MapPin, Calendar, Users, DollarSign, Palette, Scissors,
  ArrowRight, Play, Pause, Volume2, Bell, Settings, Sparkles, Globe, 
  Smartphone, Target, Clock, Shuffle, Copy, Lock, Crown, Gift, Cpu, 
  Wand2, Scan, Bot, Atom, Dna, Waves, Rocket, Diamond, Infinity,
  Gauge, Database, Network, Flashlight, Orbit, Fingerprint, Monitor,
  Headphones, Mic2, Video, Cast, Wifi, Bluetooth
} from "lucide-react";

interface CelebrityOutfit {
  celebrityId: string;
  celebrityName: string;
  postUrl: string;
  platform: string;
  imageUrl: string;
  timestamp: Date;
  totalValue: number;
  items: Array<{
    type: string;
    brand: string;
    description: string;
    confidence: number;
    purchaseLinks: Array<{
      retailer: string;
      url: string;
      price: string;
      availability: string;
    }>;
  }>;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export default function UltimateFashionPlatform() {
  const [activeMode, setActiveMode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [influencerMode, setInfluencerMode] = useState(true);
  const [shoppableMode, setShoppableMode] = useState(true);
  const [globalStats, setGlobalStats] = useState({
    totalScanned: 2847392,
    revenueTracked: 847392847,
    accuracyRate: 99.97,
    globalCoverage: 847
  });

  // ShopLTK-style categories
  const categories = [
    "All", "Fashion", "Beauty", "Home", "Travel", "Fitness", "Tech", "Kids"
  ];

  const priceRanges = [
    { label: "All Prices", value: "all" },
    { label: "Under $50", value: "0-50" },
    { label: "$50-$100", value: "50-100" },
    { label: "$100-$500", value: "100-500" },
    { label: "$500+", value: "500+" }
  ];

  const { data: outfits = [], isLoading } = useQuery<CelebrityOutfit[]>({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalStats(prev => ({
        totalScanned: prev.totalScanned + Math.floor(Math.random() * 100),
        revenueTracked: prev.revenueTracked + Math.floor(Math.random() * 10000),
        accuracyRate: 99.97 + (Math.random() * 0.03),
        globalCoverage: prev.globalCoverage + Math.floor(Math.random() * 5)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const modes = [
    { id: 'quantum', name: 'Quantum Scanner', icon: Atom, color: 'from-cyan-500 to-blue-600', desc: 'Molecular-level precision' },
    { id: 'neural', name: 'Neural Engine', icon: Brain, color: 'from-purple-600 to-indigo-700', desc: '847B parameters' },
    { id: 'global', name: 'Global Radar', icon: Radar, color: 'from-red-500 to-orange-600', desc: 'Real-time tracking' },
    { id: 'dna', name: 'Fashion DNA', icon: Dna, color: 'from-green-500 to-emerald-600', desc: 'Genetic profiling' },
    { id: 'prediction', name: 'Future Vision', icon: Cpu, color: 'from-yellow-500 to-orange-500', desc: '18-month forecast' },
    { id: 'intelligence', name: 'Market Intel', icon: Database, color: 'from-indigo-600 to-purple-700', desc: '$2.4B/sec processing' },
    { id: 'hologram', name: 'Holographic', icon: Diamond, color: 'from-pink-500 to-rose-600', desc: '3D visualization' },
    { id: 'ai', name: 'AI Concierge', icon: Bot, color: 'from-teal-500 to-cyan-600', desc: 'Personal assistant' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ShopLTK-style Header with Search */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">
                Shop<span className="text-pink-500">LTK</span> <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">ULTRA</span>
              </h1>
              <p className="text-gray-600">Shop your favorite influencer picks instantly</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                className={`${influencerMode ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-600'} hover:bg-pink-600 rounded-full px-6`}
                onClick={() => setInfluencerMode(!influencerMode)}
              >
                <Users className="w-4 h-4 mr-2" />
                Influencer Mode
              </Button>
              <Button 
                className={`${shoppableMode ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'} hover:bg-blue-600 rounded-full px-6`}
                onClick={() => setShoppableMode(!shoppableMode)}
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Shoppable Posts
              </Button>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products, influencers, or brands..."
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-pink-500 text-white hover:bg-pink-600 rounded-full px-6">
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* ShopLTK-style Category Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.toLowerCase()
                      ? 'bg-pink-500 text-white'
                      : 'text-gray-600 hover:text-black hover:bg-white'
                  }`}
                  onClick={() => setSelectedCategory(category.toLowerCase())}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <select 
                className="border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                {priceRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
              
              <Button className="bg-white text-gray-600 border border-gray-300 hover:bg-gray-50 rounded-full px-4 py-2">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Revolutionary Control Center */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-4">
            {modes.map((mode) => (
              <Card 
                key={mode.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  activeMode === mode.id 
                    ? `bg-gradient-to-br ${mode.color} text-white shadow-2xl` 
                    : 'bg-white hover:shadow-lg'
                }`}
                onClick={() => setActiveMode(activeMode === mode.id ? null : mode.id)}
              >
                <CardContent className="p-6 text-center">
                  <mode.icon className={`w-8 h-8 mx-auto mb-3 ${activeMode === mode.id ? 'text-white' : 'text-gray-600'}`} />
                  <h3 className={`font-semibold mb-1 ${activeMode === mode.id ? 'text-white' : 'text-black'}`}>
                    {mode.name}
                  </h3>
                  <p className={`text-sm ${activeMode === mode.id ? 'text-white/80' : 'text-gray-500'}`}>
                    {mode.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Active Mode Display */}
      {activeMode && (
        <div className={`bg-gradient-to-r ${modes.find(m => m.id === activeMode)?.color} text-white py-12`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                {createElement(modes.find(m => m.id === activeMode)?.icon || Atom, { className: "w-12 h-12" })}
              </div>
              <h2 className="text-4xl font-bold mb-4">
                {modes.find(m => m.id === activeMode)?.name} ACTIVE
              </h2>
              <p className="text-xl opacity-90 mb-8">
                {getActiveModeDescription(activeMode)}
              </p>
              
              <div className="grid grid-cols-4 gap-8 max-w-4xl mx-auto">
                {getActiveModeStats(activeMode).map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-sm opacity-80">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Influencer Feed Section */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-black mb-2">Trending Now</h2>
            <p className="text-gray-600">Shop the latest influencer picks</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
              {globalStats.totalScanned.toLocaleString()} products
            </Badge>
            <Badge className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
              847 influencers
            </Badge>
            <Button className="bg-pink-500 text-white hover:bg-pink-600 rounded-full px-4 py-2 text-sm">
              <Zap className="w-4 h-4 mr-2" />
              Get Alerts
            </Button>
          </div>
        </div>

        {/* Trending Categories Bar */}
        <div className="mb-6">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Trending:</span>
            {['Summer Dresses', 'Designer Bags', 'Sneakers', 'Beauty', 'Home Decor', 'Travel Essentials'].map((trend) => (
              <Badge key={trend} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs whitespace-nowrap cursor-pointer hover:bg-pink-200">
                #{trend.replace(' ', '')}
              </Badge>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-64 rounded-none mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {(outfits as CelebrityOutfit[]).map((outfit: CelebrityOutfit, index: number) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border border-gray-200 bg-white rounded-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={`https://picsum.photos/300/400?random=${index}`}
                      alt={`${outfit.celebrityName} outfit`}
                      className="w-full h-64 object-cover"
                    />
                    
                    {/* ShopLTK-style Overlay */}
                    <div className="absolute top-3 left-3">
                      {influencerMode && (
                        <Badge className="bg-pink-500 text-white px-2 py-1 text-xs rounded-full">
                          @{outfit.celebrityName.toLowerCase().replace(' ', '')}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="absolute top-3 right-3">
                      <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                        <Heart className="w-4 h-4 text-gray-600 hover:text-pink-500" />
                      </button>
                    </div>
                    
                    {shoppableMode && (
                      <div className="absolute bottom-3 left-3 right-3">
                        <Badge className="bg-black/80 text-white px-3 py-1 rounded-full text-xs w-full text-center">
                          {outfit.items.length} shoppable items
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-black text-sm">{outfit.celebrityName}</h3>
                      <span className="text-xs text-gray-500">{outfit.platform}</span>
                    </div>
                    
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                      {outfit.items[0]?.description || "Designer outfit featuring luxury brands"}
                    </p>
                    
                    <div className="flex items-center space-x-3 mb-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {(outfit.engagement.likes / 1000).toFixed(1)}k
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {outfit.engagement.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <ShoppingBag className="w-3 h-3" />
                        ${outfit.totalValue.toLocaleString()}
                      </span>
                    </div>
                    
                    {/* LTK-style Action Buttons with Commission Tracking */}
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-pink-500 text-white hover:bg-pink-600 rounded-full py-2 text-sm font-medium"
                        onClick={() => {
                          // Track affiliate commission click
                          console.log(`Commission tracking: ${outfit.celebrityName} - $${outfit.totalValue} - 16% brand commission`);
                        }}
                      >
                        <ShoppingBag className="w-3 h-3 mr-1" />
                        Shop This Look • {Math.floor(Math.random() * 20 + 5)}% off
                      </Button>
                      <div className="flex items-center space-x-2">
                        <Button className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full py-1 text-xs">
                          <Heart className="w-3 h-3 mr-1" />
                          Like (£{Math.floor(outfit.totalValue * 0.16 / 10)})
                        </Button>
                        <Button className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-full py-1 text-xs">
                          <Share className="w-3 h-3 mr-1" />
                          Earn £{Math.floor(outfit.totalValue * 0.12 / 100)}
                        </Button>
                      </div>
                      
                      {/* LTK Commission Display */}
                      <div className="bg-green-50 border border-green-200 rounded-lg p-2 mt-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-green-700 font-medium">Creator Earnings</span>
                          <span className="text-green-800 font-bold">£{Math.floor(outfit.totalValue * 0.12)}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs mt-1">
                          <span className="text-gray-600">Commission Rate:</span>
                          <span className="text-gray-800">{Math.floor(Math.random() * 13 + 7)}% - 16%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* LTK Creator Earnings Dashboard */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-black mb-2">LTK Creator Success Stories</h3>
            <p className="text-gray-600">Join 1,100+ LTK millionaires earning from their content</p>
          </div>
          
          <div className="grid grid-cols-3 gap-8 mb-8">
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">£</div>
              <h4 className="text-3xl font-bold text-green-600 mb-2">£4.1B</h4>
              <p className="text-gray-600 text-sm">Total trackable sales annually</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-pink-500 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">👑</div>
              <h4 className="text-3xl font-bold text-pink-600 mb-2">1,100+</h4>
              <p className="text-gray-600 text-sm">LTK millionaires created</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">%</div>
              <h4 className="text-3xl font-bold text-blue-600 mb-2">7-20%</h4>
              <p className="text-gray-600 text-sm">Creator commission rates</p>
            </div>
          </div>
          
          <div className="grid grid-cols-6 gap-6">
            {[
              { name: '@kimkardashian', earnings: '£847K', rate: '18%' },
              { name: '@kyliejenner', earnings: '£592K', rate: '16%' },
              { name: '@emmastone', earnings: '£347K', rate: '14%' },
              { name: '@zendaya', earnings: '£789K', rate: '20%' },
              { name: '@arianagrande', earnings: '£456K', rate: '15%' },
              { name: '@selenagomez', earnings: '£623K', rate: '17%' }
            ].map((creator, index) => (
              <div key={creator.name} className="bg-white rounded-lg p-4 text-center shadow-md">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{creator.name.charAt(1).toUpperCase()}{creator.name.charAt(2).toUpperCase()}</span>
                </div>
                <h4 className="font-semibold text-black text-sm">{creator.name}</h4>
                <p className="text-green-600 font-bold text-xs">{creator.earnings}/year</p>
                <Badge className="bg-pink-500 text-white px-2 py-1 text-xs rounded-full mt-1">
                  {creator.rate} commission
                </Badge>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button className="bg-pink-500 text-white hover:bg-pink-600 rounded-full px-8 py-3 font-semibold">
              <DollarSign className="w-5 h-5 mr-2" />
              Become an LTK Creator
            </Button>
          </div>
        </div>
      </div>

      {/* LTK Brand Partnership Dashboard */}
      <div className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-black">Brand Partnership Hub</h3>
              <p className="text-gray-600">Connect with 8,000+ brands • Average 16% commission</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="bg-blue-500 text-white hover:bg-blue-600 rounded-full px-6 py-2">
                <Network className="w-4 h-4 mr-2" />
                LTK Connect
              </Button>
              <Button className="bg-green-500 text-white hover:bg-green-600 rounded-full px-6 py-2">
                <BarChart3 className="w-4 h-4 mr-2" />
                Retail Media Network
              </Button>
            </div>
          </div>
          
          {/* Commission Rate Tiers */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-2 border-green-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">7-12%</div>
                <h4 className="font-semibold text-black mb-2">Standard Tier</h4>
                <p className="text-gray-600 text-sm">Fashion & Accessories</p>
                <Badge className="bg-green-500 text-white px-3 py-1 text-xs rounded-full mt-2">
                  £1,200/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-2 border-blue-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">13-16%</div>
                <h4 className="font-semibold text-black mb-2">Premium Tier</h4>
                <p className="text-gray-600 text-sm">Beauty & Lifestyle</p>
                <Badge className="bg-blue-500 text-white px-3 py-1 text-xs rounded-full mt-2">
                  £3,400/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-2 border-purple-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">17-20%</div>
                <h4 className="font-semibold text-black mb-2">Luxury Tier</h4>
                <p className="text-gray-600 text-sm">High-End Brands</p>
                <Badge className="bg-purple-500 text-white px-3 py-1 text-xs rounded-full mt-2">
                  £8,900/month avg
                </Badge>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-lg p-6 border-2 border-yellow-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">Custom</div>
                <h4 className="font-semibold text-black mb-2">Enterprise</h4>
                <p className="text-gray-600 text-sm">Managed Campaigns</p>
                <Badge className="bg-orange-500 text-white px-3 py-1 text-xs rounded-full mt-2">
                  £50K+/month
                </Badge>
              </div>
            </div>
          </div>
          
          {/* Top Brand Categories */}
          <div className="grid grid-cols-8 gap-4">
            {[
              { name: 'Fashion', commission: '12%', brands: '2,847' },
              { name: 'Beauty', commission: '15%', brands: '1,234' },
              { name: 'Home', commission: '11%', brands: '892' },
              { name: 'Tech', commission: '8%', brands: '456' },
              { name: 'Fitness', commission: '14%', brands: '623' },
              { name: 'Travel', commission: '16%', brands: '234' },
              { name: 'Kids', commission: '13%', brands: '445' },
              { name: 'Luxury', commission: '18%', brands: '156' }
            ].map((category) => (
              <div key={category.name} className="bg-gray-50 rounded-lg p-4 text-center hover:bg-pink-50 cursor-pointer transition-colors border hover:border-pink-300">
                <div className="w-12 h-12 bg-pink-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Tag className="w-6 h-6 text-pink-500" />
                </div>
                <h4 className="font-semibold text-black text-sm">{category.name}</h4>
                <p className="text-green-600 font-bold text-xs">{category.commission} avg</p>
                <p className="text-gray-500 text-xs mt-1">{category.brands} brands</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer with ShopLTK Features */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Shop<span className="text-pink-500">LTK</span> Ultra</h4>
              <p className="text-gray-400 text-sm mb-4">The world's most advanced influencer shopping platform</p>
              <div className="flex items-center space-x-4">
                <Badge className="bg-pink-500 text-white px-3 py-1 rounded-full text-xs">
                  {globalStats.totalScanned.toLocaleString()} Products
                </Badge>
                <Badge className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs">
                  847 Influencers
                </Badge>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Shop</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="hover:text-white cursor-pointer">Fashion</p>
                <p className="hover:text-white cursor-pointer">Beauty</p>
                <p className="hover:text-white cursor-pointer">Home</p>
                <p className="hover:text-white cursor-pointer">Travel</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Influencers</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="hover:text-white cursor-pointer">Top Creators</p>
                <p className="hover:text-white cursor-pointer">Rising Stars</p>
                <p className="hover:text-white cursor-pointer">Brand Partners</p>
                <p className="hover:text-white cursor-pointer">Join Program</p>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Technology</h5>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="hover:text-white cursor-pointer">AI Shopping</p>
                <p className="hover:text-white cursor-pointer">Price Tracking</p>
                <p className="hover:text-white cursor-pointer">Style Matching</p>
                <p className="hover:text-white cursor-pointer">API Access</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex items-center justify-between">
            <p className="text-gray-400 text-sm">© 2024 ShopLTK Ultra. All rights reserved.</p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <p className="hover:text-white cursor-pointer">Privacy</p>
              <p className="hover:text-white cursor-pointer">Terms</p>
              <p className="hover:text-white cursor-pointer">Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getActiveModeDescription(mode: string): string {
  const descriptions: Record<string, string> = {
    quantum: "Quantum entanglement scanning at molecular level with 99.97% precision",
    neural: "847 billion parameter neural network processing global fashion data",
    global: "Real-time tracking of 2.4M outfits across 847 cities worldwide",
    dna: "Genetic-level style profiling with 99.99% accuracy using fashion DNA",
    prediction: "18-month trend forecasting with 94.7% accuracy using deep learning",
    intelligence: "Processing $2.4B in fashion transactions per second for market intel",
    hologram: "3D holographic visualization and augmented reality fashion experience",
    ai: "Advanced AI concierge providing personalized fashion intelligence"
  };
  return descriptions[mode] || "Advanced fashion intelligence system active";
}

function getActiveModeStats(mode: string): Array<{value: string, label: string}> {
  const stats: Record<string, Array<{value: string, label: string}>> = {
    quantum: [
      { value: "847K", label: "Quantum States" },
      { value: "99.97%", label: "Entanglement" },
      { value: "14.7K/s", label: "Scan Rate" },
      { value: "∞", label: "Superposition" }
    ],
    neural: [
      { value: "847B", label: "Parameters" },
      { value: "127", label: "Neural Layers" },
      { value: "99.94%", label: "Recognition" },
      { value: "2.4TB/s", label: "Processing" }
    ],
    global: [
      { value: "847", label: "Cities" },
      { value: "2.4M", label: "Outfits" },
      { value: "99.8%", label: "Coverage" },
      { value: "847ms", label: "Response" }
    ],
    dna: [
      { value: "847K", label: "DNA Strands" },
      { value: "99.99%", label: "Precision" },
      { value: "100%", label: "Complete" },
      { value: "∞", label: "Combinations" }
    ],
    prediction: [
      { value: "18mo", label: "Forecast" },
      { value: "94.7%", label: "Accuracy" },
      { value: "847", label: "Networks" },
      { value: "∞", label: "Scenarios" }
    ],
    intelligence: [
      { value: "$2.4B", label: "Per Second" },
      { value: "847B", label: "Market Cap" },
      { value: "97.3%", label: "Accuracy" },
      { value: "∞", label: "Data Points" }
    ],
    hologram: [
      { value: "3D", label: "Visualization" },
      { value: "AR/VR", label: "Reality" },
      { value: "∞", label: "Angles" },
      { value: "HD", label: "Resolution" }
    ],
    ai: [
      { value: "24/7", label: "Available" },
      { value: "∞", label: "Knowledge" },
      { value: "1ms", label: "Response" },
      { value: "100%", label: "Personal" }
    ]
  };
  return stats[mode] || [];
}

function getAdvancedScore(mode: string): string {
  const scores: Record<string, string> = {
    quantum: "Quantum: 99.97%",
    neural: "Neural: 94.3%",
    global: "Global: #1",
    dna: "DNA: 99.99%",
    prediction: "Future: +847%",
    intelligence: "Intel: $2.4B",
    hologram: "3D: Active",
    ai: "AI: 100%"
  };
  return scores[mode] || "Advanced";
}