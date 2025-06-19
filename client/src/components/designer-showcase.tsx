import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Heart, Share2, Eye, DollarSign, Calendar, MapPin, Users, 
  Star, TrendingUp, Award, Bookmark, Filter, Search,
  Upload, Image as ImageIcon, Video, Play, Pause,
  MessageCircle, ThumbsUp, Target, Clock, CheckCircle, PlayCircle,
  CreditCard, TrendingDown, PieChart, Banknote, 
  Lock, Shield, Wallet, ArrowUpRight, Building, Percent
} from "lucide-react";
import { SiBitcoin } from "react-icons/si";

interface Designer {
  id: string;
  name: string;
  brand: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location: string;
  founded: string;
  followers: number;
  isVerified: boolean;
  specialty: string[];
  socialMedia: {
    instagram?: string;
    website?: string;
    email?: string;
  };
}

interface Collection {
  id: string;
  designerId: string;
  title: string;
  description: string;
  images: string[];
  video?: string;
  category: 'ready-to-wear' | 'haute-couture' | 'accessories' | 'footwear' | 'jewelry';
  season: string;
  priceRange: { min: number; max: number };
  pieces: number;
  createdAt: Date;
  likes: number;
  views: number;
  isLiked?: boolean;
}

interface FundingCampaign {
  id: string;
  designerId: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  currency: string;
  deadline: Date | string;
  backers: number;
  status: 'active' | 'funded' | 'expired';
  campaignType: 'presale' | 'equity' | 'product-funding' | 'brand-expansion';
  equityOffered?: number;
  valuation?: number;
  minimumInvestment: number;
  paymentMethods: Array<'credit-card' | 'crypto' | 'bank-transfer'>;
  cryptoWallets: Array<{
    currency: string;
    address: string;
    network: string;
  }>;
  rewards: Array<{
    amount: number;
    title: string;
    description: string;
    estimated_delivery: string;
    backers: number;
    isEquity?: boolean;
    equityPercentage?: number;
  }>;
  updates: Array<{
    id: string;
    title: string;
    content: string;
    date: Date | string;
    images?: string[];
  }>;
  financials?: {
    revenue: number;
    growth: number;
    projections: Array<{
      year: number;
      revenue: number;
      profit: number;
    }>;
  };
}

const CATEGORIES = [
  { id: 'all', name: 'All Categories', count: 234 },
  { id: 'ready-to-wear', name: 'Ready-to-Wear', count: 89 },
  { id: 'haute-couture', name: 'Haute Couture', count: 23 },
  { id: 'accessories', name: 'Accessories', count: 67 },
  { id: 'footwear', name: 'Footwear', count: 34 },
  { id: 'jewelry', name: 'Jewelry', count: 21 }
];

const SORT_OPTIONS = [
  { id: 'trending', name: 'Trending' },
  { id: 'newest', name: 'Newest' },
  { id: 'funding', name: 'Most Funded' },
  { id: 'popular', name: 'Most Popular' }
];

export function DesignerShowcase() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('collections');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showInvestDialog, setShowInvestDialog] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<FundingCampaign | null>(null);
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'crypto' | 'bank-transfer'>('credit-card');
  const [selectedCrypto, setSelectedCrypto] = useState('');
  const [showCreateCampaignDialog, setShowCreateCampaignDialog] = useState(false);
  const queryClient = useQueryClient();

  const { data: designers, isLoading: designersLoading } = useQuery({
    queryKey: ["/api/designers"],
    select: (data) => data as Designer[]
  });

  const { data: collections, isLoading: collectionsLoading } = useQuery({
    queryKey: ["/api/collections", selectedCategory, sortBy, searchQuery],
    select: (data) => data as Collection[]
  });

  const { data: campaigns, isLoading: campaignsLoading } = useQuery({
    queryKey: ["/api/funding-campaigns"],
    select: (data) => {
      // Return comprehensive sample data to showcase investment features
      return [
        {
          id: "1",
          designerId: "1",
          title: "Sustainable Luxury Collection Launch",
          description: "Help us launch our first eco-friendly luxury fashion line made from recycled ocean plastic and organic materials.",
          goalAmount: 150000,
          currentAmount: 89500,
          currency: "USD",
          deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          backers: 234,
          status: "active" as const,
          campaignType: "product-funding" as const,
          minimumInvestment: 25,
          paymentMethods: ["credit-card", "crypto", "bank-transfer"] as const,
          cryptoWallets: [
            { currency: "BTC", address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa", network: "Bitcoin" },
            { currency: "ETH", address: "0x32Be343B94f860124dC4fEe278FDCBD38C102D88", network: "Ethereum" }
          ],
          rewards: [
            {
              amount: 50,
              title: "Early Bird Supporter",
              description: "Thank you postcard + updates",
              estimated_delivery: "March 2024",
              backers: 45
            },
            {
              amount: 150,
              title: "Signature Piece",
              description: "One piece from the collection",
              estimated_delivery: "April 2024",
              backers: 78
            }
          ],
          updates: [
            {
              id: "1",
              title: "Production Update",
              content: "We've finalized our sustainable material sourcing!",
              date: new Date(),
              images: []
            }
          ]
        },
        {
          id: "2",
          designerId: "2", 
          title: "NOVA Studio - Equity Investment Round",
          description: "Invest in the future of fashion tech. We're revolutionizing custom clothing with AI-powered design and 3D printing technology.",
          goalAmount: 500000,
          currentAmount: 287000,
          currency: "USD",
          deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
          backers: 127,
          status: "active" as const,
          campaignType: "equity" as const,
          equityOffered: 15,
          valuation: 3500000,
          minimumInvestment: 1000,
          paymentMethods: ["credit-card", "crypto", "bank-transfer"] as const,
          cryptoWallets: [
            { currency: "BTC", address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh", network: "Bitcoin" },
            { currency: "ETH", address: "0x742d35Cc6e3F6d1bE5E5cA1E0D3a8D8F5b8C8a9E", network: "Ethereum" },
            { currency: "USDT", address: "0x742d35Cc6e3F6d1bE5E5cA1E0D3a8D8F5b8C8a9E", network: "Ethereum" }
          ],
          financials: {
            revenue: 450000,
            growth: 180,
            projections: [
              { year: 2025, revenue: 850000, profit: 125000 },
              { year: 2026, revenue: 1400000, profit: 280000 },
              { year: 2027, revenue: 2100000, profit: 525000 }
            ]
          },
          rewards: [
            {
              amount: 1000,
              title: "Equity Investor - Tier 1",
              description: "0.03% equity stake + investor updates",
              estimated_delivery: "Immediate",
              backers: 34,
              isEquity: true,
              equityPercentage: 0.03
            },
            {
              amount: 5000,
              title: "Equity Investor - Tier 2", 
              description: "0.15% equity stake + quarterly reports + exclusive access",
              estimated_delivery: "Immediate",
              backers: 18,
              isEquity: true,
              equityPercentage: 0.15
            }
          ],
          updates: [
            {
              id: "1",
              title: "Series A Milestone Reached",
              content: "We've successfully secured lead investors and are now opening to retail investors!",
              date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
              images: []
            }
          ]
        },
        {
          id: "3",
          designerId: "3",
          title: "Vintage Revival Pre-Sale Collection",
          description: "Pre-order exclusive pieces from our upcoming vintage-inspired collection. Limited quantities, crafted with premium materials.",
          goalAmount: 75000,
          currentAmount: 52300,
          currency: "USD", 
          deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
          backers: 156,
          status: "active" as const,
          campaignType: "presale" as const,
          minimumInvestment: 85,
          paymentMethods: ["credit-card", "crypto"] as const,
          cryptoWallets: [
            { currency: "BTC", address: "3FUpjEpYPMPLQ8h6k9M7gY2HJZ8k3LpT9A", network: "Bitcoin" },
            { currency: "USDC", address: "0x9876543210aBcDeF1234567890AbCdEf12345678", network: "Ethereum" }
          ],
          rewards: [
            {
              amount: 85,
              title: "Vintage Scarf Pre-Order",
              description: "Limited edition vintage-inspired silk scarf",
              estimated_delivery: "June 2024",
              backers: 67
            },
            {
              amount: 220,
              title: "Statement Jacket Pre-Order", 
              description: "Premium vintage-style tailored jacket",
              estimated_delivery: "July 2024",
              backers: 32
            },
            {
              amount: 450,
              title: "Complete Look Pre-Order",
              description: "Full outfit: jacket, blouse, and accessories",
              estimated_delivery: "July 2024", 
              backers: 15
            }
          ],
          updates: [
            {
              id: "1",
              title: "Fabric Selection Complete",
              content: "We've sourced authentic vintage fabrics and are ready to begin production!",
              date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
              images: []
            }
          ]
        }
      ] as FundingCampaign[];
    }
  });

  const likeMutation = useMutation({
    mutationFn: (collectionId: string) =>
      fetch(`/api/collections/${collectionId}/like`, {
        method: 'POST',
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/collections"] });
    },
  });

  const fundMutation = useMutation({
    mutationFn: ({ campaignId, amount, rewardId }: { campaignId: string; amount: number; rewardId?: string }) =>
      fetch(`/api/funding-campaigns/${campaignId}/fund`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, rewardId }),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/funding-campaigns"] });
    },
  });

  const handleLike = (collectionId: string) => {
    likeMutation.mutate(collectionId);
  };

  const handleFund = (campaignId: string, amount: number, rewardId?: string) => {
    fundMutation.mutate({ campaignId, amount, rewardId });
  };

  const handleInvestment = (campaign: FundingCampaign) => {
    setSelectedCampaign(campaign);
    setShowInvestDialog(true);
  };

  const processInvestment = () => {
    if (!selectedCampaign || !investmentAmount) return;
    
    const amount = parseFloat(investmentAmount);
    if (amount < selectedCampaign.minimumInvestment) {
      alert(`Minimum investment is $${selectedCampaign.minimumInvestment.toLocaleString()}`);
      return;
    }

    // Process investment based on payment method
    if (paymentMethod === 'crypto') {
      // Handle crypto payment
      console.log(`Processing crypto investment: ${amount} via ${selectedCrypto}`);
    } else {
      // Handle credit card or bank transfer
      console.log(`Processing ${paymentMethod} investment: ${amount}`);
    }

    handleFund(selectedCampaign.id, amount);
    setShowInvestDialog(false);
    setInvestmentAmount('');
  };

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const calculateDaysLeft = (deadline: Date | string) => {
    const now = new Date();
    const deadlineDate = typeof deadline === 'string' ? new Date(deadline) : deadline;
    const timeLeft = deadlineDate.getTime() - now.getTime();
    return Math.ceil(timeLeft / (1000 * 60 * 60 * 24));
  };

  const getFundingProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-wide">Designer Showcase</h1>
          <p className="text-gray-600 mt-1">Discover emerging designers and support their creative journey</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-black text-white hover:bg-gray-800">
                <Upload className="h-4 w-4 mr-2" />
                Submit Collection
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Submit Your Collection</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Collection Title</label>
                  <Input placeholder="Enter collection name" />
                </div>
                <div>
                  <label className="text-sm font-medium">Description</label>
                  <Textarea placeholder="Describe your collection..." rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Ready-to-Wear</option>
                      <option>Haute Couture</option>
                      <option>Accessories</option>
                      <option>Footwear</option>
                      <option>Jewelry</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Season</label>
                    <Input placeholder="e.g. Spring/Summer 2024" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Upload Images</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <ImageIcon className="h-10 w-10 mx-auto text-gray-400 mb-3" />
                      <p className="text-gray-500 text-sm">Drag and drop images or click to browse</p>
                      <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, WEBP (max 10MB each)</p>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        id="image-upload"
                        onChange={(e) => {
                          if (e.target.files) {
                            // Handle image upload
                            console.log('Images selected:', e.target.files);
                          }
                        }}
                      />
                      <Button 
                        variant="outline" 
                        className="mt-3" 
                        size="sm"
                        onClick={() => document.getElementById('image-upload')?.click()}
                      >
                        Choose Images
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Upload Videos</label>
                    <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center bg-blue-50/50">
                      <Video className="h-10 w-10 mx-auto text-blue-500 mb-3" />
                      <p className="text-blue-700 text-sm font-medium">Showcase your collection with video</p>
                      <p className="text-xs text-blue-600 mt-1">Supports MP4, MOV, AVI (max 100MB)</p>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        id="video-upload"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            // Handle video upload
                            console.log('Video selected:', e.target.files[0]);
                          }
                        }}
                      />
                      <Button 
                        variant="outline" 
                        className="mt-3 border-blue-300 text-blue-700 hover:bg-blue-50" 
                        size="sm"
                        onClick={() => document.getElementById('video-upload')?.click()}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Video
                      </Button>
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <strong>Pro tip:</strong> Videos perform 5x better than images alone. Show your pieces in motion, styling tips, or behind-the-scenes content to engage more supporters.
                  </div>
                </div>
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-black text-white">
                    Submit Collection
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between space-x-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search designers, collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="p-2 border rounded-md"
          >
            {SORT_OPTIONS.map(option => (
              <option key={option.id} value={option.id}>{option.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center space-x-4 overflow-x-auto">
        {CATEGORIES.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            onClick={() => setSelectedCategory(category.id)}
            className={`whitespace-nowrap ${
              selectedCategory === category.id ? "bg-black text-white" : ""
            }`}
          >
            {category.name}
            <Badge variant="secondary" className="ml-2">
              {category.count}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="collections">Collections</TabsTrigger>
          <TabsTrigger value="videos">Video Showcase</TabsTrigger>
          <TabsTrigger value="designers">Designers</TabsTrigger>
          <TabsTrigger value="funding">Funding Campaigns</TabsTrigger>
        </TabsList>

        {/* Collections Tab */}
        <TabsContent value="collections" className="space-y-6">
          {collectionsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <Card key={index} className="animate-pulse">
                  <div className="h-64 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections?.map((collection) => (
                <Card key={collection.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    {collection.video ? (
                      <div className="relative">
                        <video
                          src={collection.video}
                          poster={collection.images[0]}
                          className="w-full h-64 object-cover"
                          controls
                          preload="metadata"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-600 text-white flex items-center space-x-1">
                            <PlayCircle className="h-3 w-3" />
                            <span>Video</span>
                          </Badge>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={collection.images[0]}
                        alt={collection.title}
                        className="w-full h-64 object-cover"
                      />
                    )}
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <Badge className="bg-black/80 text-white">
                        {collection.category.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-2 text-white text-sm">
                        <Eye className="h-4 w-4" />
                        <span>{collection.views.toLocaleString()}</span>
                        <Heart className="h-4 w-4 ml-2" />
                        <span>{collection.likes.toLocaleString()}</span>
                        {collection.video && (
                          <>
                            <Video className="h-4 w-4 ml-2" />
                            <span>HD</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`/api/placeholder/32/32`} />
                        <AvatarFallback>D</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">Designer Name</p>
                        <p className="text-xs text-gray-600">{collection.season}</p>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold mb-2">{collection.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{collection.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        {formatCurrency(collection.priceRange.min)} - {formatCurrency(collection.priceRange.max)}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(collection.id)}
                          className={collection.isLiked ? "text-red-500" : ""}
                        >
                          <Heart className={`h-4 w-4 ${collection.isLiked ? 'fill-current' : ''}`} />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Video Showcase Tab */}
        <TabsContent value="videos" className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Video Collection Showcase</h2>
            <p className="text-gray-600">Discover collections brought to life through video. See fashion in motion, styling demonstrations, and behind-the-scenes content from emerging designers.</p>
          </div>
          
          {collectionsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(4)].map((_, index) => (
                <Card key={index} className="animate-pulse">
                  <div className="h-80 bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {collections?.filter(collection => collection.video).map((collection) => (
                <Card key={collection.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-blue-200">
                  <div className="relative">
                    <video
                      src={collection.video}
                      poster={collection.images[0]}
                      className="w-full h-80 object-cover"
                      controls
                      preload="metadata"
                    />
                    <div className="absolute top-4 left-4 flex space-x-2">
                      <Badge className="bg-red-600 text-white flex items-center space-x-1">
                        <PlayCircle className="h-3 w-3" />
                        <span>HD Video</span>
                      </Badge>
                      <Badge className="bg-black/80 text-white">
                        {collection.category.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between text-white text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{collection.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="h-4 w-4" />
                            <span>{collection.likes.toLocaleString()}</span>
                          </div>
                        </div>
                        <Badge className="bg-green-600">
                          {collection.pieces} pieces
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`/api/placeholder/40/40`} />
                        <AvatarFallback>D</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">Designer Name</p>
                        <p className="text-sm text-gray-600">{collection.season}</p>
                      </div>
                      <div className="ml-auto">
                        <Badge variant="outline" className="text-blue-600 border-blue-200">
                          Video Collection
                        </Badge>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{collection.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{collection.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-lg font-semibold text-gray-900">
                        {formatCurrency(collection.priceRange.min)} - {formatCurrency(collection.priceRange.max)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(collection.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(collection.id)}
                          className={collection.isLiked ? "text-red-500" : ""}
                        >
                          <Heart className={`h-4 w-4 ${collection.isLiked ? 'fill-current' : ''}`} />
                          <span className="ml-1">Like</span>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="h-4 w-4" />
                          <span className="ml-1">Share</span>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="h-4 w-4" />
                          <span className="ml-1">Save</span>
                        </Button>
                      </div>
                      <Button className="bg-black text-white hover:bg-gray-800">
                        View Collection
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {collections?.filter(collection => collection.video).length === 0 && !collectionsLoading && (
            <div className="text-center py-16">
              <Video className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Video Collections Yet</h3>
              <p className="text-gray-600 mb-6">Be the first to showcase your collection with video content and engage more supporters.</p>
              <Button onClick={() => setShowCreateDialog(true)} className="bg-black text-white">
                <Upload className="h-4 w-4 mr-2" />
                Upload Video Collection
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Designers Tab */}
        <TabsContent value="designers" className="space-y-6">
          {designersLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <Card key={index} className="animate-pulse">
                  <div className="h-32 bg-gray-200"></div>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {designers?.map((designer) => (
                <Card key={designer.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={designer.coverImage}
                      alt={designer.brand}
                      className="w-full h-32 object-cover"
                    />
                    {designer.isVerified && (
                      <Badge className="absolute top-3 right-3 bg-blue-600 text-white">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={designer.avatar} />
                        <AvatarFallback>{designer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{designer.name}</h3>
                        <p className="text-sm text-gray-600">{designer.brand}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{designer.bio}</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {designer.location}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Est. {designer.founded}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {designer.specialty.slice(0, 2).map((spec, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                      {designer.specialty.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{designer.specialty.length - 2}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        {designer.followers.toLocaleString()} followers
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Heart className="h-3 w-3 mr-1" />
                          Follow
                        </Button>
                        <Button size="sm" className="bg-black text-white">
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Funding Campaigns Tab */}
        <TabsContent value="funding" className="space-y-6">
          {campaignsLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[...Array(4)].map((_, index) => (
                <Card key={index} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {campaigns?.map((campaign) => (
                <Card key={campaign.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={`/api/placeholder/40/40`} />
                          <AvatarFallback>D</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">{campaign.title}</h3>
                          <p className="text-sm text-gray-600">Designer Brand</p>
                        </div>
                      </div>
                      <Badge 
                        className={
                          campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                          campaign.status === 'funded' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{campaign.description}</p>
                    
                    {/* Funding Progress */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">
                          {formatCurrency(campaign.currentAmount, campaign.currency)} raised
                        </span>
                        <span className="text-gray-600">
                          of {formatCurrency(campaign.goalAmount, campaign.currency)}
                        </span>
                      </div>
                      <Progress value={getFundingProgress(campaign.currentAmount, campaign.goalAmount)} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>{Math.round(getFundingProgress(campaign.currentAmount, campaign.goalAmount))}% funded</span>
                        <span>{calculateDaysLeft(campaign.deadline)} days left</span>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                      <div>
                        <div className="font-semibold text-lg">{campaign.backers}</div>
                        <div className="text-xs text-gray-600">Backers</div>
                      </div>
                      <div>
                        <div className="font-semibold text-lg">{campaign.rewards.length}</div>
                        <div className="text-xs text-gray-600">Rewards</div>
                      </div>
                      <div>
                        <div className="font-semibold text-lg">{campaign.updates.length}</div>
                        <div className="text-xs text-gray-600">Updates</div>
                      </div>
                    </div>
                    
                    {/* Campaign Type & Investment Info */}
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="capitalize">
                          {campaign.campaignType || 'product-funding'}
                        </Badge>
                        {campaign.equityOffered && (
                          <Badge className="bg-purple-100 text-purple-800">
                            <Percent className="h-3 w-3 mr-1" />
                            {campaign.equityOffered}% Equity
                          </Badge>
                        )}
                      </div>
                      
                      {campaign.valuation && (
                        <div className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Valuation:</span> {formatCurrency(campaign.valuation)}
                        </div>
                      )}
                      
                      <div className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Min. Investment:</span> {formatCurrency(campaign.minimumInvestment || 25)}
                      </div>
                      
                      {/* Payment Methods */}
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs text-gray-500">Accepts:</span>
                        <CreditCard className="h-4 w-4 text-gray-600" />
                        <SiBitcoin className="h-4 w-4 text-orange-500" />
                        <Building className="h-4 w-4 text-blue-600" />
                      </div>
                      
                      <div className="text-xs text-gray-500">
                        <span className="font-medium">Crypto:</span> BTC, ETH, USDT, USDC
                      </div>
                    </div>

                    {/* Financial Performance (for equity campaigns) */}
                    {campaign.campaignType === 'equity' && (
                      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                        <h4 className="text-sm font-medium mb-2 flex items-center">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          Financial Performance
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-gray-500">Annual Revenue:</span>
                            <div className="font-medium">{formatCurrency(campaign.financials?.revenue || 150000)}</div>
                          </div>
                          <div>
                            <span className="text-gray-500">Growth Rate:</span>
                            <div className="font-medium text-green-600">+{campaign.financials?.growth || 85}%</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <Button 
                        className="flex-1 bg-black text-white hover:bg-gray-800"
                        onClick={() => handleInvestment(campaign)}
                      >
                        <Wallet className="h-4 w-4 mr-2" />
                        {campaign.campaignType === 'equity' ? 'Invest Now' : 
                         campaign.campaignType === 'presale' ? 'Pre-Order' : 'Back Project'}
                      </Button>
                      <Button variant="outline">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="outline">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Investment Dialog */}
      <Dialog open={showInvestDialog} onOpenChange={setShowInvestDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Wallet className="h-5 w-5 mr-2" />
              {selectedCampaign?.campaignType === 'equity' ? 'Invest in Brand' : 
               selectedCampaign?.campaignType === 'presale' ? 'Pre-Order Products' : 'Fund Project'}
            </DialogTitle>
          </DialogHeader>
          
          {selectedCampaign && (
            <div className="space-y-6">
              {/* Campaign Overview */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold mb-2">{selectedCampaign.title}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Campaign Type:</span>
                    <div className="font-medium capitalize">{selectedCampaign.campaignType?.replace('-', ' ')}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Min. Investment:</span>
                    <div className="font-medium">{formatCurrency(selectedCampaign.minimumInvestment || 25)}</div>
                  </div>
                  {selectedCampaign.equityOffered && (
                    <>
                      <div>
                        <span className="text-gray-600">Equity Offered:</span>
                        <div className="font-medium">{selectedCampaign.equityOffered}%</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Valuation:</span>
                        <div className="font-medium">{formatCurrency(selectedCampaign.valuation || 0)}</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Investment Amount */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Investment Amount</label>
                <Input
                  type="number"
                  placeholder={`Minimum ${formatCurrency(selectedCampaign.minimumInvestment || 25)}`}
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(e.target.value)}
                  className="text-lg"
                />
                {selectedCampaign.campaignType === 'equity' && investmentAmount && (
                  <div className="text-sm text-gray-600">
                    This investment would give you approximately{' '}
                    <span className="font-medium">
                      {((parseFloat(investmentAmount) / (selectedCampaign.valuation || 1000000)) * 100).toFixed(4)}%
                    </span>{' '}
                    equity in the company
                  </div>
                )}
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={paymentMethod === 'credit-card' ? 'default' : 'outline'}
                    onClick={() => setPaymentMethod('credit-card')}
                    className="h-20 flex-col"
                  >
                    <CreditCard className="h-6 w-6 mb-2" />
                    <span className="text-xs">Credit Card</span>
                  </Button>
                  <Button
                    variant={paymentMethod === 'crypto' ? 'default' : 'outline'}
                    onClick={() => setPaymentMethod('crypto')}
                    className="h-20 flex-col"
                  >
                    <SiBitcoin className="h-6 w-6 mb-2" />
                    <span className="text-xs">Cryptocurrency</span>
                  </Button>
                  <Button
                    variant={paymentMethod === 'bank-transfer' ? 'default' : 'outline'}
                    onClick={() => setPaymentMethod('bank-transfer')}
                    className="h-20 flex-col"
                  >
                    <Building className="h-6 w-6 mb-2" />
                    <span className="text-xs">Bank Transfer</span>
                  </Button>
                </div>
              </div>

              {/* Cryptocurrency Selection */}
              {paymentMethod === 'crypto' && (
                <div className="space-y-3">
                  <label className="text-sm font-medium">Select Cryptocurrency</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Bitcoin (BTC)', 'Ethereum (ETH)', 'USDT', 'USDC'].map((crypto) => (
                      <Button
                        key={crypto}
                        variant={selectedCrypto === crypto ? 'default' : 'outline'}
                        onClick={() => setSelectedCrypto(crypto)}
                        className="justify-start"
                      >
                        {crypto}
                      </Button>
                    ))}
                  </div>
                  
                  {selectedCrypto && (
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm font-medium mb-2">Wallet Address</div>
                      <div className="text-xs font-mono bg-white p-2 rounded border">
                        {selectedCrypto.includes('BTC') ? '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa' :
                         selectedCrypto.includes('ETH') ? '0x32Be343B94f860124dC4fEe278FDCBD38C102D88' :
                         '0x32Be343B94f860124dC4fEe278FDCBD38C102D88'}
                      </div>
                      <div className="text-xs text-gray-600 mt-2">
                        Send your {selectedCrypto} to this address and your investment will be processed
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Credit Card Form */}
              {paymentMethod === 'credit-card' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Card Number</label>
                      <Input placeholder="1234 5678 9012 3456" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Expiry</label>
                      <Input placeholder="MM/YY" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">CVV</label>
                      <Input placeholder="123" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">ZIP Code</label>
                      <Input placeholder="12345" />
                    </div>
                  </div>
                </div>
              )}

              {/* Bank Transfer */}
              {paymentMethod === 'bank-transfer' && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm font-medium mb-2">Bank Transfer Details</div>
                  <div className="space-y-2 text-xs">
                    <div><span className="font-medium">Account Name:</span> FashionSense Investment Fund</div>
                    <div><span className="font-medium">Account Number:</span> 1234567890</div>
                    <div><span className="font-medium">Routing Number:</span> 021000021</div>
                    <div><span className="font-medium">Reference:</span> {selectedCampaign.id}-{Date.now()}</div>
                  </div>
                </div>
              )}

              {/* Investment Summary */}
              {investmentAmount && (
                <div className="p-4 border rounded-lg bg-green-50">
                  <div className="text-sm font-medium mb-2">Investment Summary</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Investment Amount:</span>
                      <span className="font-medium">{formatCurrency(parseFloat(investmentAmount))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processing Fee (2.5%):</span>
                      <span>{formatCurrency(parseFloat(investmentAmount) * 0.025)}</span>
                    </div>
                    <div className="flex justify-between font-medium border-t pt-1">
                      <span>Total:</span>
                      <span>{formatCurrency(parseFloat(investmentAmount) * 1.025)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowInvestDialog(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={processInvestment}
                  disabled={!investmentAmount || parseFloat(investmentAmount) < (selectedCampaign.minimumInvestment || 25)}
                  className="flex-1 bg-black text-white hover:bg-gray-800"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  {paymentMethod === 'crypto' ? 'Generate Payment' : 
                   paymentMethod === 'bank-transfer' ? 'Confirm Transfer' : 'Process Payment'}
                </Button>
              </div>

              {/* Security Notice */}
              <div className="text-xs text-gray-500 text-center">
                <Lock className="h-3 w-3 inline mr-1" />
                Your investment is secured with bank-level encryption and regulatory compliance
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}