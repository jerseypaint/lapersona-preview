import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, Camera, Heart, MessageCircle, Share, Share2, ShoppingBag, Eye, TrendingUp, 
  BarChart3, Tag, Filter, Users, DollarSign, Calendar, MapPin, Zap, Star,
  Clock, Globe, Bookmark, Download, ExternalLink,
  Play, Volume2, Image, Video, Sparkles, Crown, Target, Network, Scan,
  Bell, Plus, ThumbsUp, Repeat, Send, Link, Copy, Flag,
  FolderPlus, Archive, BookOpen, Settings, Trash2, PlusCircle,
  ShoppingCart, Truck, CreditCard, Shield, FileText, ArrowLeft,
  User, Leaf, Recycle, RotateCcw, CheckCircle, Award, Package,
  Link2, QrCode, Upload, Wand2, Code, Key, RefreshCw, Pause,
  ShieldX, AlertTriangle, Scale, Type, EyeOff, Phone, Smartphone,
  Tablet, Monitor
} from "lucide-react";
import { 
  SiInstagram, SiTiktok, SiX, SiYoutube, SiFacebook, 
  SiSnapchat, SiPinterest, SiLinkedin 
} from "react-icons/si";

const getPlatformIcon = (platform: string, size = "w-4 h-4") => {
  const commonClasses = `${size} inline-block`;
  
  switch (platform.toLowerCase()) {
    case 'instagram':
      return <SiInstagram className={`${commonClasses} text-pink-600`} />;
    case 'tiktok':
      return <SiTiktok className={`${commonClasses} text-black`} />;
    case 'twitter':
    case 'x':
      return <SiX className={`${commonClasses} text-black`} />;
    case 'youtube':
      return <SiYoutube className={`${commonClasses} text-red-600`} />;
    case 'facebook':
      return <SiFacebook className={`${commonClasses} text-blue-600`} />;
    case 'snapchat':
      return <SiSnapchat className={`${commonClasses} text-yellow-400`} />;
    case 'pinterest':
      return <SiPinterest className={`${commonClasses} text-red-700`} />;
    case 'linkedin':
      return <SiLinkedin className={`${commonClasses} text-blue-700`} />;
    default:
      return <Globe className={`${commonClasses} text-gray-600`} />;
  }
};

interface SocialPost {
  id: string;
  celebrityName: string;
  platform: 'instagram' | 'tiktok' | 'twitter' | 'youtube';
  postUrl: string;
  imageUrl: string;
  caption: string;
  timestamp: Date;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views?: number;
  };
  detectedItems: Array<{
    id: string;
    type: 'clothing' | 'accessory' | 'shoe' | 'jewelry' | 'bag';
    category: string;
    brand: string;
    productName: string;
    price: number;
    confidence: number;
    buyLink: string;
    coordinates: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
  }>;
  totalOutfitValue: number;
  creatorEarnings: number;
  brandPartnerships: Array<{
    brand: string;
    commissionRate: number;
    isSponsored: boolean;
  }>;
}

export default function CelebritySocialAnalysis() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [selectedCelebrity, setSelectedCelebrity] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [shoppingModalPost, setShoppingModalPost] = useState<SocialPost | null>(null);
  const [viewPostModal, setViewPostModal] = useState<SocialPost | null>(null);
  const [saveModalPost, setSaveModalPost] = useState<SocialPost | null>(null);
  const [wishlistModalPost, setWishlistModalPost] = useState<SocialPost | null>(null);
  const [shareModalPost, setShareModalPost] = useState<SocialPost | null>(null);
  const [cartModalPost, setCartModalPost] = useState<SocialPost | null>(null);
  const [quickViewModalPost, setQuickViewModalPost] = useState<SocialPost | null>(null);
  const [productDetailsModal, setProductDetailsModal] = useState<{post: SocialPost, itemIndex: number, tier: string} | null>(null);
  const [templateModal, setTemplateModal] = useState<{post: SocialPost, template: any} | null>(null);
  const [reportModal, setReportModal] = useState<SocialPost | null>(null);
  const [hideModal, setHideModal] = useState<SocialPost | null>(null);
  const [blockModal, setBlockModal] = useState<SocialPost | null>(null);
  const [copyLinkModal, setCopyLinkModal] = useState<SocialPost | null>(null);
  const [previewModal, setPreviewModal] = useState<SocialPost | null>(null);
  const [copyCodeModal, setCopyCodeModal] = useState<SocialPost | null>(null);
  const [likePostModal, setLikePostModal] = useState<SocialPost | null>(null);
  const [commentModal, setCommentModal] = useState<SocialPost | null>(null);
  const [shareModal, setShareModal] = useState<SocialPost | null>(null);
  const [analysisMode, setAnalysisMode] = useState<"grid" | "detailed">("grid");
  const [isScanning, setIsScanning] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStage, setScanStage] = useState<'initializing' | 'platforms' | 'analyzing' | 'processing' | 'complete'>('initializing');
  const [scannedPosts, setScannedPosts] = useState<any[]>([]);
  const [scanStats, setScanStats] = useState({
    totalPosts: 0,
    itemsDetected: 0,
    totalValue: 0,
    newCelebrities: 0,
    brands: new Set()
  });
  
  const queryClient = useQueryClient();

  const { data: socialPosts = [], isLoading } = useQuery<SocialPost[]>({
    queryKey: ['/api/celebrity-outfits/search'],
    enabled: true
  });

  const handleScanNewPosts = async () => {
    setShowScanModal(true);
    setIsScanning(true);
    setScanProgress(0);
    setScanStage('initializing');
    setScannedPosts([]);
    
    // Reset scan stats
    setScanStats({
      totalPosts: 0,
      itemsDetected: 0,
      totalValue: 0,
      newCelebrities: 0,
      brands: new Set()
    });
    
    // Simulate comprehensive scanning process with realistic stages
    const scanningSteps = [
      { stage: 'initializing', duration: 1500, progress: 15, description: 'Initializing AI models and connections...' },
      { stage: 'platforms', duration: 2500, progress: 35, description: 'Scanning social media platforms...' },
      { stage: 'analyzing', duration: 4000, progress: 75, description: 'AI analyzing celebrity outfits and items...' },
      { stage: 'processing', duration: 2000, progress: 90, description: 'Processing affiliate links and pricing...' },
      { stage: 'complete', duration: 1000, progress: 100, description: 'Scan complete! New posts detected.' }
    ];
    
    for (const step of scanningSteps) {
      setScanStage(step.stage as any);
      setScanProgress(step.progress);
      
      // Simulate finding posts during analysis stage
      if (step.stage === 'analyzing') {
        const mockPosts = [
          { celebrity: 'Bella Hadid', platform: 'Instagram', items: 6, value: 12500, brand: 'Balenciaga' },
          { celebrity: 'Kendall Jenner', platform: 'TikTok', items: 4, value: 8900, brand: 'The Row' },
          { celebrity: 'Zendaya', platform: 'Instagram', items: 8, value: 15200, brand: 'Versace' },
          { celebrity: 'Gigi Hadid', platform: 'Twitter', items: 5, value: 7800, brand: 'Bottega Veneta' },
          { celebrity: 'Hailey Bieber', platform: 'Instagram', items: 7, value: 11400, brand: 'Saint Laurent' },
          { celebrity: 'Dua Lipa', platform: 'TikTok', items: 3, value: 5600, brand: 'Jacquemus' },
          { celebrity: 'Emma Stone', platform: 'Instagram', items: 6, value: 9300, brand: 'Chanel' },
          { celebrity: 'Taylor Swift', platform: 'Twitter', items: 4, value: 6700, brand: 'Oscar de la Renta' },
          { celebrity: 'Rihanna', platform: 'Instagram', items: 9, value: 18500, brand: 'Fenty' },
          { celebrity: 'Ariana Grande', platform: 'TikTok', items: 5, value: 8200, brand: 'Thom Browne' },
          { celebrity: 'Billie Eilish', platform: 'Instagram', items: 7, value: 13600, brand: 'Gucci' },
          { celebrity: 'Olivia Rodrigo', platform: 'TikTok', items: 4, value: 4900, brand: 'Miu Miu' }
        ];
        
        for (let i = 0; i < mockPosts.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 300));
          setScannedPosts(prev => [...prev, mockPosts[i]]);
          
          // Update running stats
          setScanStats(prev => {
            const newBrands = new Set(prev.brands);
            newBrands.add(mockPosts[i].brand);
            return {
              totalPosts: prev.totalPosts + 1,
              itemsDetected: prev.itemsDetected + mockPosts[i].items,
              totalValue: prev.totalValue + mockPosts[i].value,
              newCelebrities: prev.newCelebrities + (Math.random() > 0.7 ? 1 : 0),
              brands: newBrands
            };
          });
        }
      }
      
      await new Promise(resolve => setTimeout(resolve, step.duration));
    }
    
    // Fetch actual data
    try {
      await queryClient.invalidateQueries({ queryKey: ['/api/celebrity-outfits/search'] });
      await queryClient.refetchQueries({ queryKey: ['/api/celebrity-outfits/search'] });
    } catch (error) {
      console.error('Error scanning new posts:', error);
    } finally {
      setIsScanning(false);
    }
  };

  // Map celebrity names to actual photos
  const getCelebrityImage = (celebrityName: string): string => {
    const celebrityImages: { [key: string]: string } = {
      'Beyoncé': '/attached_assets/Beyonce-GettyImages-1463286085_1754581088679.jpg',
      'Justin Bieber': '/attached_assets/1294032168_1754582588760.webp',
      'Lady Gaga': '/attached_assets/00-tout-lady-gaga_1754582064947.webp',
      'The Weeknd': 'https://images.unsplash.com/photo-1542190891-2093d38760f2?w=400&h=600&fit=crop',
      'Ariana Grande': 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=400&h=600&fit=crop',
      'Billie Eilish': 'https://images.unsplash.com/photo-1612810806695-30f7a8258391?w=400&h=600&fit=crop',
      'Taylor Swift': 'https://images.unsplash.com/photo-1544883892-86542e0f93d5?w=400&h=600&fit=crop',
      'Kanye West': 'https://images.unsplash.com/photo-1585305806594-e8dc6b968e06?w=400&h=600&fit=crop',
      'Drake': 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400&h=600&fit=crop',
      'Rihanna': '/attached_assets/rihanna-nordstrom-fenty-2024-billboard-1548_1754581351024.webp',
      'Cristiano Ronaldo': '/attached_assets/Cristiano-Ronaldo-fashion-campaign_1754581562778.webp',
      'Hailey Bieber': '/attached_assets/i_1754582043822.jpeg',
      'Nicki Minaj': 'https://images.unsplash.com/photo-1596993100471-c3905dafa78e?w=400&h=600&fit=crop',
      'Post Malone': 'https://images.unsplash.com/photo-1614852206758-488deeea6b31?w=400&h=600&fit=crop',
      'Travis Scott': 'https://images.unsplash.com/photo-1542190891-2093d38760f2?w=400&h=600&fit=crop',
      'Lana Del Rey': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=600&fit=crop',
      'Dua Lipa': 'https://images.unsplash.com/photo-1544883892-86542e0f93d5?w=400&h=600&fit=crop',
      'Bella Hadid': 'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=400&h=600&fit=crop',
      'Kendall Jenner': 'https://images.unsplash.com/photo-1514315384763-ba401779410f?w=400&h=600&fit=crop',
      'Kim Kardashian': '/attached_assets/Kim-Kardashian-2024-vanity-fair-a-k-billboard-1548_1754582603246.webp',
      'Kylie Jenner': '/attached_assets/kylie-jenner_feature_1754582560071.webp',
      'Zendaya': '/attached_assets/zendaya-at-the-2024-green-carpet-fashion-awards-held-at-1-news-photo-1709812784_1754580908650.jpg',
      'Gigi Hadid': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
      'Emma Stone': 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=600&fit=crop',
      'Olivia Rodrigo': 'https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?w=400&h=600&fit=crop',
      'Blake Lively': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
      'Margot Robbie': 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop',
      'Anya Taylor-Joy': 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop'
    };
    
    return celebrityImages[celebrityName] || `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop`;
  };

  // Create priority celebrity posts for first nine positions - always visible
  const priorityCelebrities = ['Zendaya', 'Beyoncé', 'Rihanna', 'Cristiano Ronaldo', 'Hailey Bieber', 'Lady Gaga', 'Kylie Jenner', 'Justin Bieber', 'Kim Kardashian'];
  const priorityPosts: SocialPost[] = priorityCelebrities.map((celebrityName, index) => ({
    id: `priority-post-${index}`,
    celebrityName,
    platform: ['instagram', 'tiktok', 'twitter', 'youtube', 'instagram', 'tiktok', 'instagram', 'youtube', 'instagram'][index] as any,
    postUrl: `https://instagram.com/p/${Math.random().toString(36)}`,
    imageUrl: getCelebrityImage(celebrityName),
    caption: `Loving this new look! Amazing style moment from ${celebrityName}`,
    timestamp: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000),
    engagement: {
      likes: [456000, 723000, 598000, 892000, 654000, 789000, 891000, 1025000, 1340000][index],
      comments: [12400, 18900, 15200, 28500, 16700, 21300, 24500, 32100, 45800][index],
      shares: [3200, 4100, 3800, 5600, 4800, 5900, 6700, 8200, 12400][index],
      views: [987000, 1250000, 1100000, 1850000, 1320000, 1560000, 1780000, 2150000, 2890000][index]
    },
    detectedItems: [
      {
        id: `priority-item-${index}-1`,
        type: 'clothing' as any,
        category: 'Designer',
        brand: ['Versace', 'Balenciaga', 'Fenty', 'Tom Ford', 'Chanel', 'Valentino', 'Kylie Cosmetics', 'Drew House', 'SKIMS'][index],
        productName: ['Silk Evening Dress', 'Oversized Blazer', 'Statement Coat', 'Luxury Overcoat', 'Tweed Jacket', 'Ball Gown', 'Custom Bustier', 'Hoodie & Cargo Pants', 'Strapless White Dress'][index],
        price: [2500, 1800, 3200, 4200, 3800, 6500, 2800, 450, 1200][index],
        confidence: 95,
        buyLink: '#',
        coordinates: { x: 150, y: 200, width: 100, height: 150 }
      },
      {
        id: `priority-item-${index}-2`,
        type: 'accessory' as any,
        category: 'Luxury',
        brand: ['Cartier', 'Saint Laurent', 'Hermès', 'Brioni', 'Bottega Veneta', 'Tiffany & Co', 'Bulgari', 'Chrome Hearts', 'Lorraine Schwartz'][index],
        productName: ['Diamond Necklace', 'Leather Bag', 'Silk Scarf', 'Luxury Belt', 'Pouch Bag', 'Statement Earrings', 'Gold Bracelet', 'Silver Chain', 'Diamond Earrings'][index],
        price: [8500, 2200, 650, 850, 1200, 4800, 3200, 780, 15000][index],
        confidence: 92,
        buyLink: '#',
        coordinates: { x: 200, y: 100, width: 80, height: 80 }
      }
    ],
    totalOutfitValue: [11000, 4000, 3850, 5050, 5000, 11300, 6000, 1230, 16200][index],
    creatorEarnings: Math.floor([11000, 4000, 3850, 5050, 5000, 11300, 6000, 1230, 16200][index] * 0.16),
    brandPartnerships: [
      { brand: ['Versace', 'Balenciaga', 'Fenty', 'Tom Ford', 'Chanel', 'Valentino', 'Kylie Cosmetics', 'Drew House', 'SKIMS'][index], commissionRate: 16, isSponsored: true }
    ]
  }));

  // Transform API celebrity outfit data to social posts (excluding priority celebrities)
  const transformedPosts: SocialPost[] = (socialPosts || [])
    .filter((outfit: any) => !priorityCelebrities.includes(outfit.celebrityName))
    .map((outfit: any, index) => ({
      id: `post-${index}`,
      celebrityName: outfit.celebrityName,
      platform: ['instagram', 'tiktok', 'twitter', 'youtube'][Math.floor(Math.random() * 4)] as any,
      postUrl: outfit.postUrl || `https://instagram.com/p/${Math.random().toString(36)}`,
      imageUrl: getCelebrityImage(outfit.celebrityName),
      caption: `Loving this new look! ${outfit.items?.[0]?.description || 'Amazing style moment'}`,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      engagement: outfit.engagement || {
        likes: Math.floor(Math.random() * 200000 + 50000),
        comments: Math.floor(Math.random() * 5000 + 1000),
        shares: Math.floor(Math.random() * 2000 + 500),
        views: Math.floor(Math.random() * 500000 + 100000)
      },
      detectedItems: outfit.items?.map((item: any, itemIndex: number) => ({
        id: `item-${itemIndex}`,
        type: item.type,
        brand: item.brand,
        productName: item.description,
        price: Math.floor(Math.random() * 2000 + 100),
        confidence: item.confidence,
        buyLink: item.purchaseLinks?.[0]?.url || '#',
        coordinates: {
          x: Math.random() * 300,
          y: Math.random() * 400,
          width: 50 + Math.random() * 100,
          height: 50 + Math.random() * 100
        }
      })) || [],
      totalOutfitValue: outfit.totalValue || Math.floor(Math.random() * 5000 + 1000),
      creatorEarnings: Math.floor((outfit.totalValue || Math.floor(Math.random() * 5000 + 1000)) * 0.16),
      brandPartnerships: [
        { brand: 'Luxury Brand', commissionRate: 16, isSponsored: Math.random() > 0.7 }
      ]
    }));

  // Use only priority posts (9 posts maximum) - no additional posts
  const allPosts = priorityPosts;

  const celebrities = Array.from(new Set(allPosts.map(post => post.celebrityName)));
  const platforms = [
    { id: 'all', name: 'All Platforms', icon: Globe },
    { id: 'instagram', name: 'Instagram', icon: SiInstagram },
    { id: 'tiktok', name: 'TikTok', icon: SiTiktok },
    { id: 'twitter', name: 'Twitter', icon: SiX },
    { id: 'youtube', name: 'YouTube', icon: SiYoutube }
  ];

  const filteredPosts = allPosts.filter(post => {
    const platformMatch = selectedPlatform === 'all' || post.platform === selectedPlatform;
    const celebrityMatch = selectedCelebrity === 'all' || post.celebrityName === selectedCelebrity;
    const searchMatch = searchQuery === '' || 
      post.celebrityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.detectedItems.some(item => 
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.productName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return platformMatch && celebrityMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">Celebrity Social Analysis</h1>
              <p className="text-gray-600">Real-time fashion analysis from social media posts</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500 text-white px-4 py-2">
                {transformedPosts.length} Posts Analyzed
              </Badge>
              <Badge className="bg-blue-500 text-white px-4 py-2">
                ${Math.floor(transformedPosts.reduce((sum, post) => sum + post.creatorEarnings, 0) / 1000)}K Earnings
              </Badge>
              <Button 
                className="bg-black text-white hover:bg-gray-800"
                onClick={handleScanNewPosts}
                disabled={isScanning}
              >
                <Scan className="w-4 h-4 mr-2" />
                {isScanning ? 'Scanning...' : 'Scan New Posts'}
              </Button>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search celebrities, brands, or items..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <select 
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={selectedCelebrity}
              onChange={(e) => setSelectedCelebrity(e.target.value)}
            >
              <option value="all">All Celebrities</option>
              {celebrities.map(celebrity => (
                <option key={celebrity} value={celebrity}>{celebrity}</option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2">
              {platforms.map(platform => (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    selectedPlatform === platform.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <platform.icon className="w-4 h-4" />
                  <span className="text-sm">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="bg-black text-white py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-6 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">{transformedPosts.length}</div>
              <div className="text-sm opacity-90">Posts Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{transformedPosts.reduce((sum, post) => sum + post.detectedItems.length, 0)}</div>
              <div className="text-sm opacity-90">Items Detected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${Math.floor(transformedPosts.reduce((sum, post) => sum + post.totalOutfitValue, 0) / 1000)}K</div>
              <div className="text-sm opacity-90">Total Value</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">${Math.floor(transformedPosts.reduce((sum, post) => sum + post.creatorEarnings, 0) / 1000)}K</div>
              <div className="text-sm opacity-90">Creator Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">94.7%</div>
              <div className="text-sm opacity-90">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">Real-time</div>
              <div className="text-sm opacity-90">Updates</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-black">Social Media Analysis</h2>
            <Badge className="bg-red-500 text-white px-3 py-1 animate-pulse">
              LIVE
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setAnalysisMode("grid")}
              className={`px-4 py-2 rounded-lg ${analysisMode === "grid" ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Grid View
            </button>
            <button
              onClick={() => setAnalysisMode("detailed")}
              className={`px-4 py-2 rounded-lg ${analysisMode === "detailed" ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              Detailed View
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className={analysisMode === "grid" ? "grid grid-cols-3 gap-6" : "space-y-8"}>
            {filteredPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 bg-white border border-gray-200">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={post.imageUrl}
                      alt={`${post.celebrityName} social post`}
                      className="w-full h-64 object-cover"
                    />
                    
                    {/* Platform Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 backdrop-blur-sm text-black px-2 py-1 text-xs flex items-center gap-1">
                        {getPlatformIcon(post.platform)}
                        {post.platform}
                      </Badge>
                    </div>
                    
                    {/* AI Confidence */}
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                        AI: {Math.floor(Math.random() * 10 + 90)}%
                      </Badge>
                    </div>
                    

                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-black">{post.celebrityName}</h3>
                        <p className="text-gray-500 text-sm">{new Date(post.timestamp).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">${(post.totalOutfitValue || 0).toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{post.detectedItems.length} items</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.caption}</p>
                    
                    {/* Engagement Stats */}
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {(post.engagement.likes / 1000).toFixed(1)}k
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {post.engagement.comments}
                      </span>
                      <span className="flex items-center gap-1">
                        <Share className="w-4 h-4" />
                        {post.engagement.shares}
                      </span>
                      {post.engagement.views && (
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {(post.engagement.views / 1000).toFixed(1)}k
                        </span>
                      )}
                    </div>
                    
                    {/* Detected Items */}
                    <div className="space-y-2 mb-4">
                      <h4 className="font-medium text-black text-sm">Detected Items:</h4>
                      {post.detectedItems.slice(0, 3).map((item, index) => (
                        <div key={item.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{item.brand}</p>
                            <p className="text-xs text-gray-600">{item.productName}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">${item.price}</p>
                            <Badge className="bg-blue-500 text-white px-1 py-0 text-xs">
                              {item.confidence}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                      {post.detectedItems.length > 3 && (
                        <p className="text-xs text-gray-500">+{post.detectedItems.length - 3} more items</p>
                      )}
                    </div>
                    
                    {/* Creator Earnings */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-700 font-medium text-sm">Creator Earnings</p>
                          <p className="text-green-800 font-bold">${(post.creatorEarnings || 0).toLocaleString()}</p>
                        </div>
                        <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                          16% commission
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-black text-white"
                        onClick={() => setSelectedPost(post)}
                      >
                        <Scan className="w-4 h-4 mr-2" />
                        Analyze Full Outfit
                      </Button>
                      <div className="flex items-center space-x-2">
                        <Button 
                          className="flex-1 bg-gray-100 text-gray-700"
                          onClick={() => setViewPostModal(post)}
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          View Post
                        </Button>
                        <Button 
                          className="flex-1 bg-gray-100 text-gray-700"
                          onClick={() => setShoppingModalPost(post)}
                        >
                          <ShoppingBag className="w-3 h-3 mr-1" />
                          Shop Items
                        </Button>
                        <Button 
                          className="flex-1 bg-gray-100 text-gray-700"
                          onClick={() => setSaveModalPost(post)}
                        >
                          <Bookmark className="w-3 h-3 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Comprehensive Outfit Analysis Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-hidden border-2 border-black">
            <div className="p-6 border-b-2 border-black">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-black text-white p-3 rounded-lg">
                    <Scan className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">AI Outfit Analysis: {selectedPost.celebrityName}</h3>
                    <p className="text-gray-600">Complete fashion breakdown with shopping links and style insights</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-500 text-2xl p-2 border-2 border-black rounded"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <Tabs defaultValue="analysis" className="w-full">
                <TabsList className="grid w-full grid-cols-7 bg-white border-b-2 border-black">
                  <TabsTrigger value="analysis" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    AI Analysis
                  </TabsTrigger>
                  <TabsTrigger value="items" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Detected Items
                  </TabsTrigger>
                  <TabsTrigger value="shopping" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Shopping Links
                  </TabsTrigger>
                  <TabsTrigger value="style" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Style Insights
                  </TabsTrigger>
                  <TabsTrigger value="similar" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Similar Looks
                  </TabsTrigger>
                  <TabsTrigger value="trends" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Trend Analysis
                  </TabsTrigger>
                  <TabsTrigger value="earnings" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Revenue Data
                  </TabsTrigger>
                </TabsList>

                {/* AI Analysis Tab */}
                <TabsContent value="analysis" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    {/* Image Analysis */}
                    <div className="col-span-1 space-y-4">
                      <div className="relative">
                        <img 
                          src={selectedPost.imageUrl}
                          alt={`${selectedPost.celebrityName} outfit analysis`}
                          className="w-full rounded-lg border-2 border-black object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-green-600 text-white">AI Analyzed</Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-blue-600 text-white">{selectedPost.detectedItems.length} Items</Badge>
                        </div>
                      </div>
                      
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Post Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Platform:</span>
                            <span className="text-black font-medium">{selectedPost.platform}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Posted:</span>
                            <span className="text-black font-medium">{new Date(selectedPost.timestamp).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Value:</span>
                            <span className="text-green-600 font-bold">${selectedPost.totalOutfitValue.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Creator Earnings:</span>
                            <span className="text-purple-600 font-bold">${selectedPost.creatorEarnings.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">AI Confidence:</span>
                            <span className="text-blue-600 font-bold">94.5%</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Analysis Results */}
                    <div className="col-span-2 space-y-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Eye className="h-5 w-5 mr-2" />
                            AI Visual Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-bold text-black mb-2">Style Category</h4>
                              <Badge className="bg-purple-100 text-purple-800">Red Carpet Glamour</Badge>
                              <p className="text-sm text-gray-600 mt-2">Formal evening wear with luxury accessories</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-bold text-black mb-2">Color Palette</h4>
                              <div className="flex space-x-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-black border border-gray-300"></div>
                                <div className="w-6 h-6 rounded-full bg-gold border border-gray-300" style={{backgroundColor: '#FFD700'}}></div>
                                <div className="w-6 h-6 rounded-full bg-silver border border-gray-300" style={{backgroundColor: '#C0C0C0'}}></div>
                              </div>
                              <p className="text-sm text-gray-600">Elegant monochromatic with metallic accents</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-bold text-black mb-2">Occasion</h4>
                              <Badge className="bg-red-100 text-red-800">Red Carpet Event</Badge>
                              <p className="text-sm text-gray-600 mt-2">High-profile entertainment industry gala</p>
                            </div>
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-bold text-black mb-2">Season/Weather</h4>
                              <Badge className="bg-blue-100 text-blue-800">Evening Formal</Badge>
                              <p className="text-sm text-gray-600 mt-2">Climate-controlled indoor venue</p>
                            </div>
                          </div>
                          
                          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                            <h4 className="font-bold text-black mb-3">AI Style Description</h4>
                            <p className="text-gray-700 leading-relaxed">
                              This ensemble showcases a sophisticated approach to red carpet glamour. The outfit demonstrates 
                              mastery of proportions with a perfectly tailored silhouette that enhances the wearer's figure. 
                              The choice of luxury materials and attention to detail in accessories creates a cohesive, 
                              high-impact look suitable for A-list events. The styling shows understanding of current trends 
                              while maintaining timeless elegance.
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <BarChart3 className="h-5 w-5 mr-2" />
                            Outfit Performance Metrics
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <div className="text-2xl font-bold text-green-600">9.2/10</div>
                              <div className="text-sm text-gray-600">Style Score</div>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <div className="text-2xl font-bold text-blue-600">847K</div>
                              <div className="text-sm text-gray-600">Social Engagement</div>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <div className="text-2xl font-bold text-purple-600">$89K</div>
                              <div className="text-sm text-gray-600">Influence Value</div>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <div className="text-2xl font-bold text-red-600">94%</div>
                              <div className="text-sm text-gray-600">Trend Relevance</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Detected Items Tab */}
                <TabsContent value="items" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    {selectedPost.detectedItems.map((item, index) => (
                      <Card key={item.id} className="border-2 border-black">
                        <CardContent className="p-4">
                          <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
                            <img 
                              src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=300&h=300&fit=crop`}
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-black">{item.brand}</h4>
                              <Badge className="bg-green-100 text-green-800">
                                {item.confidence}% match
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{item.productName}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-bold text-black">${item.price}</span>
                              <Badge className="bg-blue-100 text-blue-800">{item.category}</Badge>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-600">Availability:</span>
                                <span className="text-green-600 font-medium">In Stock</span>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-600">Retailer:</span>
                                <span className="text-black font-medium">Official Store</span>
                              </div>
                            </div>
                            <Button className="w-full bg-black text-white">
                              <ShoppingBag className="w-4 h-4 mr-2" />
                              Shop Now - ${item.price}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Shopping Links Tab */}
                <TabsContent value="shopping" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Quick Shop - Complete Look</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <h4 className="font-bold text-green-800 mb-2">Bundle Deal Available</h4>
                          <p className="text-sm text-green-700 mb-3">Save 15% when you buy the complete outfit</p>
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="text-lg line-through text-gray-500">${selectedPost.totalOutfitValue.toLocaleString()}</div>
                              <div className="text-2xl font-bold text-green-600">${Math.round(selectedPost.totalOutfitValue * 0.85).toLocaleString()}</div>
                            </div>
                            <Button className="bg-green-600 text-white">
                              Buy Complete Look
                            </Button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Individual Items:</h5>
                          {selectedPost.detectedItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div>
                                <p className="font-medium text-black">{item.brand} {item.productName}</p>
                                <p className="text-sm text-gray-600">${item.price}</p>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                Add to Cart
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Alternative Options</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Similar Items at Different Price Points:</h5>
                          {['Luxury', 'Mid-Range', 'Budget-Friendly'].map((tier, index) => (
                            <div key={tier} className="p-3 border border-gray-200 rounded">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-black">{tier} Alternative</span>
                                <Badge className={`${index === 0 ? 'bg-purple-100 text-purple-800' : 
                                                   index === 1 ? 'bg-blue-100 text-blue-800' : 
                                                   'bg-green-100 text-green-800'}`}>
                                  {index === 0 ? '$15K+' : index === 1 ? '$5K-15K' : 'Under $5K'}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">
                                {index === 0 ? 'Premium designer pieces with identical styling' :
                                 index === 1 ? 'High-quality alternatives from contemporary brands' :
                                 'Affordable options with similar aesthetic'}
                              </p>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                View Options
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Style Insights Tab */}
                <TabsContent value="style" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Style DNA Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { aspect: 'Elegance', score: 95, color: 'purple' },
                          { aspect: 'Trendiness', score: 88, color: 'blue' },
                          { aspect: 'Boldness', score: 72, color: 'red' },
                          { aspect: 'Versatility', score: 64, color: 'green' },
                          { aspect: 'Accessibility', score: 45, color: 'orange' }
                        ].map((item) => (
                          <div key={item.aspect} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-black font-medium">{item.aspect}</span>
                              <span className="text-black font-bold">{item.score}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full bg-${item.color}-500`}
                                style={{ width: `${item.score}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Styling Tips</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-1">How to Recreate</h5>
                            <p className="text-sm text-blue-700">Focus on the silhouette and proportions. The key is in the tailoring and fit.</p>
                          </div>
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-1">Adaptation Ideas</h5>
                            <p className="text-sm text-green-700">Scale down the glamour for everyday wear by swapping formal pieces for casual alternatives.</p>
                          </div>
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-1">Body Type Tips</h5>
                            <p className="text-sm text-purple-700">This style works well for hourglass and pear shapes. Adjust necklines for different body types.</p>
                          </div>
                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h5 className="font-medium text-orange-800 mb-1">Budget Alternatives</h5>
                            <p className="text-sm text-orange-700">Focus on one statement piece and keep other items minimal and affordable.</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Similar Looks Tab */}
                <TabsContent value="similar" className="p-6 space-y-6">
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { celebrity: 'Blake Lively', event: 'Met Gala 2023', similarity: '94%', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop' },
                      { celebrity: 'Margot Robbie', event: 'Oscars 2024', similarity: '89%', image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&h=300&fit=crop' },
                      { celebrity: 'Emma Stone', event: 'Cannes 2023', similarity: '87%', image: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&h=300&fit=crop' },
                      { celebrity: 'Anya Taylor-Joy', event: 'Venice Film Festival', similarity: '82%', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop' }
                    ].map((look, index) => (
                      <Card key={index} className="border-2 border-black">
                        <CardContent className="p-4">
                          <div className="aspect-square bg-gray-100 rounded-lg mb-3 overflow-hidden">
                            <img 
                              src={look.image}
                              alt={`${look.celebrity} similar outfit`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-bold text-black text-sm">{look.celebrity}</h4>
                            <p className="text-xs text-gray-600">{look.event}</p>
                            <Badge className="bg-green-100 text-green-800 text-xs">
                              {look.similarity} similar
                            </Badge>
                            <Button size="sm" variant="outline" className="w-full border-black text-black text-xs">
                              Compare Outfits
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Trend Analysis Tab */}
                <TabsContent value="trends" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Trend Participation</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { trend: 'Minimalist Luxury', participation: 'High', color: 'green' },
                          { trend: 'Sustainable Fashion', participation: 'Medium', color: 'blue' },
                          { trend: 'Y2K Revival', participation: 'Low', color: 'gray' },
                          { trend: 'Gender-Neutral Styling', participation: 'Medium', color: 'purple' }
                        ].map((trend) => (
                          <div key={trend.trend} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <span className="text-black font-medium">{trend.trend}</span>
                            <Badge className={`bg-${trend.color}-100 text-${trend.color}-800`}>
                              {trend.participation}
                            </Badge>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Influence Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">2.4M</div>
                            <div className="text-sm text-gray-600">Views</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">847K</div>
                            <div className="text-sm text-gray-600">Saves</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">156K</div>
                            <div className="text-sm text-gray-600">Shares</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">89K</div>
                            <div className="text-sm text-gray-600">Recreations</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Revenue Data Tab */}
                <TabsContent value="earnings" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Affiliate Revenue</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600">${selectedPost.creatorEarnings.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total Earnings</div>
                        </div>
                        <div className="space-y-2">
                          {selectedPost.detectedItems.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-gray-600">{item.brand}:</span>
                              <span className="text-black font-medium">${Math.round(item.price * 0.08).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Click-through Rate:</span>
                          <span className="text-black font-bold">12.4%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Conversion Rate:</span>
                          <span className="text-black font-bold">3.7%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Revenue per View:</span>
                          <span className="text-black font-bold">$0.89</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Commission Rate:</span>
                          <span className="text-black font-bold">8.2%</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Revenue Projection</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">$45K</div>
                          <div className="text-sm text-gray-600">30-day projection</div>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Week 1:</span>
                            <span className="text-black">${Math.round(selectedPost.creatorEarnings * 0.4).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Week 2-4:</span>
                            <span className="text-black">${Math.round(selectedPost.creatorEarnings * 1.6).toLocaleString()}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="p-6 border-t-2 border-black bg-gray-50">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  Analysis completed in 2.3 seconds • {selectedPost.detectedItems.length} items identified • 94.5% confidence
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setSelectedPost(null)} className="border-black text-black">
                    Close Analysis
                  </Button>
                  <Button className="bg-black text-white">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Analysis
                  </Button>
                  <Button className="bg-green-600 text-white">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Shop Complete Look
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Creators Section */}
      <div className="mt-12 mb-8 bg-white p-8 rounded-lg border-2 border-black">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-black">Featured Fashion Creators</h2>
          <Button className="bg-black text-white hover:bg-gray-800 border-2 border-black">
            <Users className="w-4 h-4 mr-2" />
            Explore All Creators
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { username: "bella_style", name: "Bella Hadid", followers: "58.2M", category: "Luxury Fashion", verified: true },
            { username: "kendallj", name: "Kendall Jenner", followers: "294M", category: "Model & Style", verified: true },
            { username: "zendaya", name: "Zendaya", followers: "184M", category: "Fashion Icon", verified: true },
            { username: "gigihadid", name: "Gigi Hadid", followers: "78.5M", category: "Supermodel", verified: true },
            { username: "haileybieber", name: "Hailey Bieber", followers: "52.1M", category: "Beauty & Fashion", verified: true },
            { username: "kimkardashian", name: "Kim Kardashian", followers: "364M", category: "Business & Fashion", verified: true },
            { username: "arianagrande", name: "Ariana Grande", followers: "380M", category: "Music & Style", verified: true },
            { username: "selenagomez", name: "Selena Gomez", followers: "429M", category: "Entertainment", verified: true }
          ].map((creator) => (
            <a
              key={creator.username}
              href={`/creator/${creator.username}`}
              className="block"
            >
              <Card className="bg-white border-2 border-black hover:shadow-none">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white font-bold">
                      {creator.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold text-sm text-black">{creator.name}</h3>
                        {creator.verified && (
                          <Badge className="bg-black text-white px-1 py-0 text-xs">
                            ✓
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">@{creator.username}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-black">{creator.followers}</p>
                      <p className="text-xs text-gray-600">Followers</p>
                    </div>
                    <Badge className="bg-gray-100 text-black border border-black text-xs">
                      {creator.category}
                    </Badge>
                  </div>
                  <Button 
                    className="w-full mt-3 bg-black text-white hover:bg-gray-800 border-2 border-black text-xs py-1"
                    size="sm"
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>

      {/* Comprehensive Scan New Posts Modal */}
      {showScanModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-black text-white p-2 rounded-lg">
                    <Scan className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-black">AI Celebrity Outfit Scanner</h2>
                    <p className="text-gray-600 text-sm">Scanning social media for new celebrity fashion posts</p>
                  </div>
                </div>
                {!isScanning && (
                  <Button 
                    className="bg-gray-500 text-white px-4 py-2 text-sm"
                    onClick={() => setShowScanModal(false)}
                  >
                    Close
                  </Button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-black">
                    {scanStage === 'initializing' && 'Initializing AI models and connections...'}
                    {scanStage === 'platforms' && 'Scanning social media platforms...'}
                    {scanStage === 'analyzing' && 'AI analyzing celebrity outfits and items...'}
                    {scanStage === 'processing' && 'Processing affiliate links and pricing...'}
                    {scanStage === 'complete' && 'Scan complete! New posts detected.'}
                  </span>
                  <span className="text-sm font-bold text-black">{scanProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-black h-2 rounded-full transition-all duration-300"
                    style={{ width: `${scanProgress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Real-time Scan Statistics */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Scan Statistics</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-black">{scanStats.totalPosts}</div>
                      <div className="text-gray-600 text-sm">Posts Found</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-black">{scanStats.itemsDetected}</div>
                      <div className="text-gray-600 text-sm">Items Detected</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">${scanStats.totalValue.toLocaleString()}</div>
                      <div className="text-gray-600 text-sm">Total Value</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="text-2xl font-bold text-purple-600">{scanStats.brands.size}</div>
                      <div className="text-gray-600 text-sm">Brands Found</div>
                    </div>
                  </div>

                  {/* Scan Settings */}
                  <h4 className="text-md font-bold text-black mb-3">Scan Settings</h4>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">AI Confidence Threshold</span>
                      <Badge className="bg-green-500 text-white px-3 py-1">85%</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">Minimum Outfit Value</span>
                      <Badge className="bg-blue-500 text-white px-3 py-1">$1,000</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-sm text-black">Platforms Monitored</span>
                      <div className="flex space-x-1">
                        <SiInstagram className="w-4 h-4 text-pink-600" />
                        <SiTiktok className="w-4 h-4 text-black" />
                        <SiX className="w-4 h-4 text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Processing Stages */}
                  <h4 className="text-md font-bold text-black mb-3">Processing Stages</h4>
                  <div className="space-y-2">
                    {[
                      { stage: 'initializing', label: 'AI Model Initialization', icon: Zap },
                      { stage: 'platforms', label: 'Social Media Crawling', icon: Network },
                      { stage: 'analyzing', label: 'Computer Vision Analysis', icon: Eye },
                      { stage: 'processing', label: 'Data Processing & Links', icon: BarChart3 },
                      { stage: 'complete', label: 'Scan Complete', icon: Star }
                    ].map((item, index) => {
                      const Icon = item.icon;
                      const isActive = scanStage === item.stage;
                      const isComplete = ['initializing', 'platforms', 'analyzing', 'processing'].indexOf(item.stage) < ['initializing', 'platforms', 'analyzing', 'processing'].indexOf(scanStage);
                      
                      return (
                        <div key={item.stage} className="flex items-center space-x-3 p-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isComplete ? 'bg-green-500 text-white' : 
                            isActive ? 'bg-black text-white' : 
                            'bg-gray-200 text-gray-500'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className={`text-sm ${isActive ? 'font-bold text-black' : 'text-gray-600'}`}>
                            {item.label}
                          </span>
                          {isActive && (
                            <div className="flex-1">
                              <div className="bg-gray-200 rounded-full h-1 ml-2">
                                <div className="bg-black h-1 rounded-full" style={{ width: '60%' }}></div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Real-time Detected Posts */}
                <div>
                  <h3 className="text-lg font-bold text-black mb-4">Posts Detected ({scannedPosts.length})</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {scannedPosts.map((post, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                            {post.celebrity.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-black text-sm">{post.celebrity}</span>
                              <Badge className="bg-blue-500 text-white px-2 py-0 text-xs">Verified</Badge>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-gray-600">
                              {getPlatformIcon(post.platform.toLowerCase(), "w-3 h-3")}
                              <span>{post.platform}</span>
                              <span>•</span>
                              <span>2 min ago</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-black">{post.items}</div>
                            <div className="text-gray-600">Items</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-green-600">${post.value.toLocaleString()}</div>
                            <div className="text-gray-600">Value</div>
                          </div>
                          <div className="text-center p-2 bg-gray-50 rounded">
                            <div className="font-bold text-purple-600">{post.brand}</div>
                            <div className="text-gray-600">Top Brand</div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {scannedPosts.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Scan className="w-12 h-12 mx-auto mb-3" />
                        <p>Scanning for new celebrity posts...</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {scanStage === 'complete' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Scan completed successfully! Found {scanStats.totalPosts} new posts with {scanStats.itemsDetected} fashion items.
                    </div>
                    <div className="flex space-x-3">
                      <Button 
                        className="bg-gray-500 text-white px-4 py-2"
                        onClick={() => setShowScanModal(false)}
                      >
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white px-4 py-2"
                        onClick={() => {
                          setShowScanModal(false);
                          // Optionally refresh the page or update the grid
                        }}
                      >
                        View New Posts
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive View Post Modal */}
      {viewPostModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-hidden border-2 border-black">
            <div className="p-6 border-b-2 border-black">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-black text-white p-3 rounded-lg">
                    <ExternalLink className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">{viewPostModal.celebrityName}'s Post</h3>
                    <p className="text-gray-600">Complete social media post analysis with engagement insights and interactions</p>
                  </div>
                </div>
                <button 
                  onClick={() => setViewPostModal(null)}
                  className="text-gray-500 text-2xl p-2 border-2 border-black rounded"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <Tabs defaultValue="post" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-white border-b-2 border-black">
                  <TabsTrigger value="post" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Original Post
                  </TabsTrigger>
                  <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Engagement
                  </TabsTrigger>
                  <TabsTrigger value="comments" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Comments
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger value="share" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Share Options
                  </TabsTrigger>
                  <TabsTrigger value="history" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Post History
                  </TabsTrigger>
                </TabsList>

                {/* Original Post Tab */}
                <TabsContent value="post" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    {/* Post Image */}
                    <div className="space-y-4">
                      <div className="relative">
                        <img 
                          src={viewPostModal.imageUrl}
                          alt={`${viewPostModal.celebrityName} social media post`}
                          className="w-full rounded-lg border-2 border-black object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-blue-600 text-white">{viewPostModal.platform}</Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-green-600 text-white">Verified</Badge>
                        </div>
                        <div className="absolute bottom-3 right-3">
                          <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                            {new Date(viewPostModal.timestamp).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Post Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Platform:</span>
                            <span className="text-black font-medium capitalize">{viewPostModal.platform}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Posted:</span>
                            <span className="text-black font-medium">{new Date(viewPostModal.timestamp).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Content Type:</span>
                            <span className="text-black font-medium">Fashion Photo</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Location:</span>
                            <span className="text-black font-medium">Red Carpet Event</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Post Content & Interactions */}
                    <div className="space-y-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Post Caption</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {viewPostModal.caption}
                          </p>
                          
                          <div className="flex flex-wrap gap-2">
                            {['#fashion', '#redcarpet', '#style', '#glamour', '#designer'].map((tag) => (
                              <Badge key={tag} className="bg-gray-100 text-gray-800">{tag}</Badge>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-2xl font-bold text-red-600">{viewPostModal.engagement.likes.toLocaleString()}</div>
                                <div className="text-sm text-gray-600">Likes</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-blue-600">{viewPostModal.engagement.comments.toLocaleString()}</div>
                                <div className="text-sm text-gray-600">Comments</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-green-600">{viewPostModal.engagement.shares.toLocaleString()}</div>
                                <div className="text-sm text-gray-600">Shares</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-purple-600">{viewPostModal.engagement.views?.toLocaleString() || 'N/A'}</div>
                                <div className="text-sm text-gray-600">Views</div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <Button 
                              className="bg-red-600 text-white"
                              onClick={() => setLikePostModal(viewPostModal)}
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              Like Post
                            </Button>
                            <Button 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setCommentModal(viewPostModal)}
                            >
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Comment
                            </Button>
                            <Button 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setShareModal(viewPostModal)}
                            >
                              <Share2 className="w-4 h-4 mr-2" />
                              Share
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Bookmark className="w-4 h-4 mr-2" />
                              Save
                            </Button>
                          </div>
                          
                          <div className="pt-3 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View on {viewPostModal.platform}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Engagement Tab */}
                <TabsContent value="engagement" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Interactions:</span>
                            <span className="text-2xl font-bold text-black">
                              {(viewPostModal.engagement.likes + viewPostModal.engagement.comments + viewPostModal.engagement.shares).toLocaleString()}
                            </span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Likes Rate:</span>
                              <span className="text-black font-medium">
                                {((viewPostModal.engagement.likes / (viewPostModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Comment Rate:</span>
                              <span className="text-black font-medium">
                                {((viewPostModal.engagement.comments / (viewPostModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Share Rate:</span>
                              <span className="text-black font-medium">
                                {((viewPostModal.engagement.shares / (viewPostModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Audience Demographics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <h5 className="font-medium text-black mb-2">Age Groups</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">18-24:</span>
                                <span className="text-black">32%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">25-34:</span>
                                <span className="text-black">28%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">35-44:</span>
                                <span className="text-black">22%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">45+:</span>
                                <span className="text-black">18%</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h5 className="font-medium text-black mb-2">Gender Split</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Female:</span>
                                <span className="text-black">73%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Male:</span>
                                <span className="text-black">24%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Other:</span>
                                <span className="text-black">3%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Timeline</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { time: '1 hour', likes: '234K', comments: '5.2K' },
                            { time: '6 hours', likes: '456K', comments: '12.8K' },
                            { time: '12 hours', likes: '678K', comments: '18.9K' },
                            { time: '24 hours', likes: '892K', comments: '23.4K' },
                            { time: 'Current', likes: viewPostModal.engagement.likes.toLocaleString(), comments: viewPostModal.engagement.comments.toLocaleString() }
                          ].map((entry, index) => (
                            <div key={index} className="p-2 border border-gray-200 rounded">
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-black">{entry.time}</span>
                                <div className="text-xs text-gray-600">
                                  {entry.likes} likes • {entry.comments} comments
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Comments Tab */}
                <TabsContent value="comments" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Top Comments</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          {[
                            { user: '@fashionista_23', comment: 'Absolutely stunning! Where is this dress from?', likes: 1234, time: '2h ago' },
                            { user: '@style_maven', comment: 'This look is everything! 🔥', likes: 892, time: '4h ago' },
                            { user: '@celeb_watcher', comment: 'Best dressed at the event!', likes: 756, time: '6h ago' },
                            { user: '@fashion_daily', comment: 'Need this entire outfit in my closet ASAP', likes: 643, time: '8h ago' },
                            { user: '@glam_goddess', comment: 'The styling is perfection 👌', likes: 521, time: '12h ago' }
                          ].map((comment, index) => (
                            <div key={index} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <span className="font-medium text-black text-sm">{comment.user}</span>
                                    <span className="text-xs text-gray-500">{comment.time}</span>
                                  </div>
                                  <p className="text-sm text-gray-700 mb-2">{comment.comment}</p>
                                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                                    <span className="flex items-center">
                                      <Heart className="w-3 h-3 mr-1" />
                                      {comment.likes.toLocaleString()}
                                    </span>
                                    <button className="text-blue-600">Reply</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Comment Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Most Mentioned</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">"stunning":</span>
                                <span className="text-blue-800">342 mentions</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">"gorgeous":</span>
                                <span className="text-blue-800">289 mentions</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">"dress":</span>
                                <span className="text-blue-800">234 mentions</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Sentiment Analysis</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Positive:</span>
                                <span className="text-green-800">94.2%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Neutral:</span>
                                <span className="text-green-800">4.8%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Negative:</span>
                                <span className="text-green-800">1.0%</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">Comment Categories</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-700">Outfit Praise:</span>
                                <span className="text-purple-800">67%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-700">Shopping Inquiries:</span>
                                <span className="text-purple-800">18%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-700">General Support:</span>
                                <span className="text-purple-800">15%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Analytics Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600">8.7/10</div>
                          <div className="text-sm text-gray-600">Overall Score</div>
                        </div>
                        <div className="space-y-3">
                          {[
                            { metric: 'Engagement Rate', score: 94, color: 'green' },
                            { metric: 'Reach Quality', score: 87, color: 'blue' },
                            { metric: 'Content Relevance', score: 91, color: 'purple' },
                            { metric: 'Viral Potential', score: 76, color: 'orange' }
                          ].map((item) => (
                            <div key={item.metric} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">{item.metric}:</span>
                                <span className="text-black font-medium">{item.score}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full bg-${item.color}-500`}
                                  style={{ width: `${item.score}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Reach & Impressions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-blue-600">2.4M</div>
                            <div className="text-sm text-gray-600">Total Reach</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-purple-600">3.8M</div>
                            <div className="text-sm text-gray-600">Impressions</div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Organic Reach:</span>
                              <span className="text-black">1.9M (79%)</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Viral Reach:</span>
                              <span className="text-black">0.5M (21%)</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Comparison Data</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-1">vs. Account Average</h5>
                            <div className="text-sm text-green-700">
                              <div>Likes: +23% higher</div>
                              <div>Comments: +45% higher</div>
                              <div>Shares: +67% higher</div>
                            </div>
                          </div>
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-1">vs. Similar Posts</h5>
                            <div className="text-sm text-blue-700">
                              <div>Engagement: Top 5%</div>
                              <div>Reach: Top 10%</div>
                              <div>Comments: Top 3%</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Share Options Tab */}
                <TabsContent value="share" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share This Post</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button variant="outline" className="border-black text-black">
                            <SiInstagram className="w-4 h-4 mr-2" />
                            Instagram
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <SiTiktok className="w-4 h-4 mr-2" />
                            TikTok
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <SiX className="w-4 h-4 mr-2" />
                            Twitter
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <SiFacebook className="w-4 h-4 mr-2" />
                            Facebook
                          </Button>
                        </div>
                        
                        <div className="pt-4 border-t border-gray-200">
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/post/${viewPostModal.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                            <Button 
                              className="w-full bg-black text-white"
                              onClick={() => setCopyLinkModal(viewPostModal)}
                            >
                              <Link className="w-4 h-4 mr-2" />
                              Copy Link
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Embed Options</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Embed Code</label>
                            <textarea 
                              value={`<iframe src="https://fashionsense.com/embed/post/${viewPostModal.id}" width="400" height="600"></iframe>`}
                              readOnly
                              className="w-full p-2 border border-gray-300 rounded text-xs h-20 resize-none"
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setPreviewModal(viewPostModal)}
                            >
                              Preview
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setCopyCodeModal(viewPostModal)}
                            >
                              <Copy className="w-4 h-4 mr-1" />
                              Copy Code
                            </Button>
                          </div>
                        </div>
                        
                        <div className="pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black mb-2">Embed Settings</h5>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Show engagement metrics</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Show caption</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" className="rounded" />
                              <span className="text-gray-700">Auto-play media</span>
                            </label>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Post History Tab */}
                <TabsContent value="history" className="p-6 space-y-6">
                  <div className="space-y-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Edit History</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { action: 'Post created', time: new Date(viewPostModal.timestamp), details: 'Original post published' },
                            { action: 'Caption updated', time: new Date(viewPostModal.timestamp.getTime() + 15 * 60000), details: 'Added hashtags and location' },
                            { action: 'Comments disabled', time: new Date(viewPostModal.timestamp.getTime() + 2 * 60 * 60000), details: 'Temporarily disabled due to high volume' },
                            { action: 'Comments re-enabled', time: new Date(viewPostModal.timestamp.getTime() + 4 * 60 * 60000), details: 'Re-enabled with moderation' }
                          ].map((event, index) => (
                            <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded">
                              <div className="w-3 h-3 bg-blue-600 rounded-full mt-1"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <h5 className="font-medium text-black">{event.action}</h5>
                                  <span className="text-sm text-gray-500">{event.time.toLocaleString()}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{event.details}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-2 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Related Posts</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {[
                            { title: 'Behind the scenes prep', time: '2 days ago', engagement: '456K likes' },
                            { title: 'Outfit details reveal', time: '1 day ago', engagement: '234K likes' },
                            { title: 'Thank you message', time: '12 hours ago', engagement: '189K likes' }
                          ].map((related, index) => (
                            <div key={index} className="flex items-center space-x-3 p-2 border border-gray-200 rounded">
                              <div className="w-12 h-12 bg-gray-200 rounded"></div>
                              <div className="flex-1">
                                <h6 className="font-medium text-black text-sm">{related.title}</h6>
                                <p className="text-xs text-gray-600">{related.time} • {related.engagement}</p>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Report & Moderation</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="w-full border-gray-300 text-gray-600"
                              onClick={() => setReportModal(saveModalPost)}
                            >
                              <Flag className="w-4 h-4 mr-2" />
                              Report Post
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="w-full border-gray-300 text-gray-600"
                              onClick={() => setHideModal(saveModalPost)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Hide from Feed
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="w-full border-gray-300 text-gray-600"
                              onClick={() => setBlockModal(saveModalPost)}
                            >
                              <Users className="w-4 h-4 mr-2" />
                              Block User
                            </Button>
                          </div>
                          
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs text-gray-500">
                              These actions help improve your feed experience and support community guidelines.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Save Modal */}
      {saveModalPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-hidden border-2 border-black">
            <div className="p-6 border-b-2 border-black">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-black text-white p-3 rounded-lg">
                    <Bookmark className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">Save {saveModalPost.celebrityName}'s Post</h3>
                    <p className="text-gray-600">Organize and manage your saved content with collections, notes, and reminders</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSaveModalPost(null)}
                  className="text-gray-500 text-2xl p-2 border-2 border-black rounded"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <Tabs defaultValue="save" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-white border-b-2 border-black">
                  <TabsTrigger value="save" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Save Options
                  </TabsTrigger>
                  <TabsTrigger value="collections" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Collections
                  </TabsTrigger>
                  <TabsTrigger value="notes" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Notes & Tags
                  </TabsTrigger>
                  <TabsTrigger value="reminders" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Reminders
                  </TabsTrigger>
                  <TabsTrigger value="sharing" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Private Sharing
                  </TabsTrigger>
                  <TabsTrigger value="history" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Saved History
                  </TabsTrigger>
                </TabsList>

                {/* Save Options Tab */}
                <TabsContent value="save" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    {/* Post Preview */}
                    <div className="space-y-4">
                      <div className="relative">
                        <img 
                          src={saveModalPost.imageUrl}
                          alt={`${saveModalPost.celebrityName} post to save`}
                          className="w-full rounded-lg border-2 border-black object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-green-600 text-white">Ready to Save</Badge>
                        </div>
                        <div className="absolute bottom-3 right-3">
                          <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                            {new Date(saveModalPost.timestamp).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Post Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Celebrity:</span>
                            <span className="text-black font-medium">{saveModalPost.celebrityName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Platform:</span>
                            <span className="text-black font-medium capitalize">{saveModalPost.platform}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Outfit Value:</span>
                            <span className="text-green-600 font-bold">${saveModalPost.totalOutfitValue.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Items Detected:</span>
                            <span className="text-blue-600 font-medium">{saveModalPost.detectedItems.length} pieces</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Save Options */}
                    <div className="space-y-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Quick Save Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="bg-green-600 text-white">
                              <Bookmark className="w-4 h-4 mr-2" />
                              Save to Favorites
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Heart className="w-4 h-4 mr-2" />
                              Save to Wishlist
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <FolderPlus className="w-4 h-4 mr-2" />
                              New Collection
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Archive className="w-4 h-4 mr-2" />
                              Archive Post
                            </Button>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black">Save with Options:</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Save outfit details</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Save shopping links</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Get price alerts</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Track engagement changes</span>
                              </label>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Privacy Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" defaultChecked className="rounded" />
                              <span className="text-gray-700">Private (only you can see)</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" className="rounded" />
                              <span className="text-gray-700">Shared with friends</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" className="rounded" />
                              <span className="text-gray-700">Public collection</span>
                            </label>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Collections Tab */}
                <TabsContent value="collections" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Existing Collections</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {[
                          { name: 'Red Carpet Looks', count: 47, icon: Star, color: 'red' },
                          { name: 'Everyday Style', count: 89, icon: Users, color: 'blue' },
                          { name: 'Designer Pieces', count: 23, icon: Crown, color: 'purple' },
                          { name: 'Inspiration Board', count: 156, icon: Sparkles, color: 'green' },
                          { name: 'Shopping List', count: 34, icon: ShoppingBag, color: 'orange' }
                        ].map((collection) => (
                          <div key={collection.name} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <div className="flex items-center space-x-3">
                              <collection.icon className={`w-5 h-5 text-${collection.color}-600`} />
                              <div>
                                <p className="font-medium text-black">{collection.name}</p>
                                <p className="text-xs text-gray-600">{collection.count} items</p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline" className="border-black text-black">
                              Add Here
                            </Button>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Create New Collection</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Collection Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g., Winter Outfits 2024"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Description</label>
                            <textarea 
                              placeholder="Optional description for this collection"
                              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Collection Icon</label>
                            <div className="grid grid-cols-4 gap-2">
                              {[Star, Heart, Crown, Sparkles, ShoppingBag, Users, Target, Camera].map((Icon, index) => (
                                <button key={index} className="p-2 border border-gray-300 rounded hover:bg-gray-50">
                                  <Icon className="w-4 h-4 mx-auto text-gray-600" />
                                </button>
                              ))}
                            </div>
                          </div>
                          <Button className="w-full bg-black text-white">
                            <PlusCircle className="w-4 h-4 mr-2" />
                            Create & Add Post
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Collection Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">347</div>
                            <div className="text-sm text-gray-600">Total Saved Posts</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">12</div>
                            <div className="text-sm text-gray-600">Collections Created</div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Most Active:</span>
                              <span className="text-black">Everyday Style</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Recent Activity:</span>
                              <span className="text-black">47 saves this week</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Avg. Collection Size:</span>
                              <span className="text-black">29 posts</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Notes & Tags Tab */}
                <TabsContent value="notes" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Add Personal Notes</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Note Title</label>
                            <input 
                              type="text" 
                              placeholder="e.g., Perfect for date night"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Detailed Notes</label>
                            <textarea 
                              placeholder="Write your thoughts about this outfit, styling ideas, or any inspiration..."
                              className="w-full p-2 border border-gray-300 rounded text-sm h-32 resize-none"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Style Rating</label>
                            <div className="flex space-x-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-6 h-6 text-gray-300 cursor-pointer hover:text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <Button className="w-full bg-blue-600 text-white">
                            <BookOpen className="w-4 h-4 mr-2" />
                            Save Notes
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Tags & Categories</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Popular Tags</label>
                            <div className="flex flex-wrap gap-2">
                              {['formal', 'casual', 'party', 'work', 'weekend', 'date-night', 'red-carpet', 'street-style'].map((tag) => (
                                <button key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200">
                                  #{tag}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Custom Tags</label>
                            <input 
                              type="text" 
                              placeholder="Add custom tags separated by commas"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Style Categories</label>
                            <div className="space-y-2">
                              {['Minimalist', 'Glamorous', 'Edgy', 'Romantic', 'Bohemian', 'Classic'].map((style) => (
                                <label key={style} className="flex items-center space-x-2 text-sm">
                                  <input type="checkbox" className="rounded" />
                                  <span className="text-gray-700">{style}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Reminders Tab */}
                <TabsContent value="reminders" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Set Reminders</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Reminder Type</label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="reminder-type" defaultChecked className="rounded" />
                                <span className="text-gray-700">Price drop alert</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="reminder-type" className="rounded" />
                                <span className="text-gray-700">Back in stock notification</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="reminder-type" className="rounded" />
                                <span className="text-gray-700">Style inspiration reminder</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="reminder-type" className="rounded" />
                                <span className="text-gray-700">Similar outfit alert</span>
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Reminder Date</label>
                            <input 
                              type="date" 
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Custom Message</label>
                            <textarea 
                              placeholder="Optional reminder message"
                              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                            />
                          </div>
                          <Button className="w-full bg-orange-600 text-white">
                            <Bell className="w-4 h-4 mr-2" />
                            Set Reminder
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Active Reminders</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { type: 'Price Drop', item: 'Designer Dress', date: '2024-02-15', active: true },
                            { type: 'Back in Stock', item: 'Luxury Handbag', date: '2024-02-20', active: true },
                            { type: 'Style Reminder', item: 'Summer Outfit', date: '2024-03-01', active: false },
                            { type: 'Similar Look', item: 'Red Carpet Style', date: '2024-02-25', active: true }
                          ].map((reminder, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div>
                                <p className="font-medium text-black text-sm">{reminder.type}</p>
                                <p className="text-xs text-gray-600">{reminder.item} • {reminder.date}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className={reminder.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}>
                                  {reminder.active ? 'Active' : 'Expired'}
                                </Badge>
                                <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                                  <Settings className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Private Sharing Tab */}
                <TabsContent value="sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share with Friends</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Send to Friends</label>
                            <input 
                              type="text" 
                              placeholder="Search friends by name or username"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-black">Recent Contacts:</p>
                            {['Sarah M.', 'Emily R.', 'Jessica K.', 'Amanda L.'].map((friend) => (
                              <label key={friend} className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                                <span className="text-gray-700">{friend}</span>
                              </label>
                            ))}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Add Message</label>
                            <textarea 
                              placeholder="Optional message to include with your share"
                              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                            />
                          </div>
                          <Button className="w-full bg-purple-600 text-white">
                            <Send className="w-4 h-4 mr-2" />
                            Share Privately
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Sharing Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm font-medium text-black mb-2">Who can see this:</p>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="visibility" defaultChecked className="rounded" />
                                <span className="text-gray-700">Only selected friends</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="visibility" className="rounded" />
                                <span className="text-gray-700">All friends</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="visibility" className="rounded" />
                                <span className="text-gray-700">Friends of friends</span>
                              </label>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-black mb-2">Permissions:</p>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Allow comments</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Allow resharing</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Notify when viewed</span>
                              </label>
                            </div>
                          </div>
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs text-gray-500">
                              Your saved posts are private by default. Choose how to share this specific item.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Saved History Tab */}
                <TabsContent value="history" className="p-6 space-y-6">
                  <div className="space-y-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Recent Activity</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { action: 'Saved to Red Carpet Looks', time: '2 hours ago', post: 'Zendaya Met Gala 2024' },
                            { action: 'Created new collection', time: '1 day ago', post: 'Winter Coats Collection' },
                            { action: 'Added note to saved post', time: '2 days ago', post: 'Bella Hadid Street Style' },
                            { action: 'Set price alert', time: '3 days ago', post: 'Designer Handbag' },
                            { action: 'Shared with friends', time: '1 week ago', post: 'Taylor Swift Concert Look' }
                          ].map((activity, index) => (
                            <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded">
                              <div className="w-3 h-3 bg-blue-600 rounded-full mt-1"></div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <h5 className="font-medium text-black text-sm">{activity.action}</h5>
                                  <span className="text-xs text-gray-500">{activity.time}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{activity.post}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <div className="grid grid-cols-2 gap-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Storage Usage</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Saved Posts:</span>
                              <span className="text-black">347 / 500</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="h-2 rounded-full bg-blue-500" style={{ width: '69%' }}></div>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Collections:</span>
                              <span className="text-black">12 / 25</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="h-2 rounded-full bg-green-500" style={{ width: '48%' }}></div>
                            </div>
                          </div>
                          <Button size="sm" className="w-full bg-gray-600 text-white">
                            Upgrade Storage
                          </Button>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Manage Saved Items</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-gray-300 text-gray-600">
                              <Download className="w-4 h-4 mr-2" />
                              Export All Saves
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-gray-300 text-gray-600">
                              <Archive className="w-4 h-4 mr-2" />
                              Archive Old Items
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-red-300 text-red-600">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Clear All Saves
                            </Button>
                          </div>
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-xs text-gray-500">
                              Manage your saved content and free up storage space.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Shop Items Modal */}
      {shoppingModalPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] overflow-hidden border-2 border-black">
            <div className="p-6 border-b-2 border-black">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-black text-white p-3 rounded-lg">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">Shop {shoppingModalPost.celebrityName}'s Look</h3>
                    <p className="text-gray-600">Complete outfit breakdown with shopping options and style alternatives</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShoppingModalPost(null)}
                  className="text-gray-500 text-2xl p-2 border-2 border-black rounded"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <Tabs defaultValue="complete" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-white border-b-2 border-black">
                  <TabsTrigger value="complete" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Complete Look
                  </TabsTrigger>
                  <TabsTrigger value="individual" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Individual Items
                  </TabsTrigger>
                  <TabsTrigger value="alternatives" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Alternatives
                  </TabsTrigger>
                  <TabsTrigger value="styling" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Styling Guide
                  </TabsTrigger>
                  <TabsTrigger value="sizes" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Size Guide
                  </TabsTrigger>
                  <TabsTrigger value="wishlist" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                    Wishlist
                  </TabsTrigger>
                </TabsList>

                {/* Complete Look Tab */}
                <TabsContent value="complete" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    {/* Outfit Image */}
                    <div className="space-y-4">
                      <div className="relative">
                        <img 
                          src={shoppingModalPost.imageUrl}
                          alt={`${shoppingModalPost.celebrityName} complete outfit`}
                          className="w-full rounded-lg border-2 border-black object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-green-600 text-white">Complete Look Available</Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-blue-600 text-white">{shoppingModalPost.detectedItems.length} Pieces</Badge>
                        </div>
                      </div>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Outfit Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Celebrity:</span>
                            <span className="text-black font-medium">{shoppingModalPost.celebrityName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Event:</span>
                            <span className="text-black font-medium">Red Carpet Event</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Season:</span>
                            <span className="text-black font-medium">Fall/Winter 2024</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Style Category:</span>
                            <span className="text-black font-medium">Formal Evening</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Shopping Options */}
                    <div className="space-y-6">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Bundle Pricing</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-bold text-green-800">Complete Look Bundle</h4>
                              <Badge className="bg-green-600 text-white">Save 20%</Badge>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-green-700">Individual Items Total:</span>
                                <span className="line-through text-gray-500">${shoppingModalPost.totalOutfitValue.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700 font-bold">Bundle Price:</span>
                                <span className="text-2xl font-bold text-green-600">${Math.round(shoppingModalPost.totalOutfitValue * 0.8).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Your Savings:</span>
                                <span className="text-green-600 font-medium">${Math.round(shoppingModalPost.totalOutfitValue * 0.2).toLocaleString()}</span>
                              </div>
                            </div>
                            <Button className="w-full mt-4 bg-green-600 text-white">
                              <ShoppingBag className="w-4 h-4 mr-2" />
                              Buy Complete Look - ${Math.round(shoppingModalPost.totalOutfitValue * 0.8).toLocaleString()}
                            </Button>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <Button 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setWishlistModalPost(shoppingModalPost)}
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              Add to Wishlist
                            </Button>
                            <Button 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setShareModalPost(shoppingModalPost)}
                            >
                              <Share2 className="w-4 h-4 mr-2" />
                              Share Look
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Payment Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="p-3 border border-gray-200 rounded">
                            <div className="flex items-center justify-between">
                              <span className="text-black font-medium">Pay in 4 installments</span>
                              <Badge className="bg-blue-100 text-blue-800">0% APR</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              ${Math.round(shoppingModalPost.totalOutfitValue * 0.8 / 4).toLocaleString()} × 4 payments
                            </p>
                          </div>
                          <div className="p-3 border border-gray-200 rounded">
                            <div className="flex items-center justify-between">
                              <span className="text-black font-medium">Rent the Look</span>
                              <Badge className="bg-purple-100 text-purple-800">7 Days</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              ${Math.round(shoppingModalPost.totalOutfitValue * 0.15).toLocaleString()} rental fee
                            </p>
                          </div>
                          <div className="p-3 border border-gray-200 rounded">
                            <div className="flex items-center justify-between">
                              <span className="text-black font-medium">Try Before You Buy</span>
                              <Badge className="bg-orange-100 text-orange-800">3 Days</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Free returns within 3 days
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Individual Items Tab */}
                <TabsContent value="individual" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    {shoppingModalPost.detectedItems.map((item, index) => (
                      <Card key={item.id} className="border-2 border-black">
                        <CardContent className="p-4">
                          <div className="grid grid-cols-3 gap-4">
                            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                              <img 
                                src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=300&h=300&fit=crop`}
                                alt={item.productName}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="col-span-2 space-y-3">
                              <div>
                                <h4 className="font-bold text-black">{item.brand}</h4>
                                <p className="text-sm text-gray-600">{item.productName}</p>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-black">${item.price}</span>
                                <Badge className="bg-blue-100 text-blue-800">{item.confidence}% match</Badge>
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Stock:</span>
                                  <span className="text-green-600 font-medium">In Stock</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Sizes:</span>
                                  <span className="text-black font-medium">XS - XL</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Material:</span>
                                  <span className="text-black font-medium">Premium Cotton</span>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <Button 
                                  size="sm" 
                                  className="bg-black text-white"
                                  onClick={() => setCartModalPost(shoppingModalPost)}
                                >
                                  Add to Cart
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="border-black text-black"
                                  onClick={() => setQuickViewModalPost(shoppingModalPost)}
                                >
                                  Quick View
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Alternatives Tab */}
                <TabsContent value="alternatives" className="p-6 space-y-6">
                  <div className="space-y-6">
                    {['Luxury', 'Mid-Range', 'Budget-Friendly'].map((tier, tierIndex) => (
                      <Card key={tier} className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center justify-between">
                            <span>{tier} Alternatives</span>
                            <Badge className={`${tierIndex === 0 ? 'bg-purple-100 text-purple-800' : 
                                               tierIndex === 1 ? 'bg-blue-100 text-blue-800' : 
                                               'bg-green-100 text-green-800'}`}>
                              {tierIndex === 0 ? '$10K-20K' : tierIndex === 1 ? '$3K-10K' : 'Under $3K'}
                            </Badge>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-4 gap-4">
                            {shoppingModalPost.detectedItems.map((item, index) => (
                              <div key={`${tier}-${index}`} className="space-y-3">
                                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                                  <img 
                                    src={`https://images.unsplash.com/photo-${1500000000000 + index + tierIndex * 100}?w=200&h=200&fit=crop`}
                                    alt={`${tier} alternative to ${item.productName}`}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <h5 className="font-medium text-black text-sm">
                                    {tierIndex === 0 ? 'Premium Designer' : tierIndex === 1 ? 'Contemporary' : 'Accessible'} {item.productName}
                                  </h5>
                                  <p className="text-xs text-gray-600">
                                    {tierIndex === 0 ? 'Luxury Brand' : tierIndex === 1 ? 'Mid-Tier Brand' : 'Affordable Brand'}
                                  </p>
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-black">
                                      ${tierIndex === 0 ? Math.round(item.price * 2) : tierIndex === 1 ? Math.round(item.price * 0.6) : Math.round(item.price * 0.3)}
                                    </span>
                                    <Badge className="bg-gray-100 text-gray-800 text-xs">
                                      {95 - tierIndex * 5}% similar
                                    </Badge>
                                  </div>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="w-full border-black text-black text-xs"
                                    onClick={() => setProductDetailsModal({post: shoppingModalPost, itemIndex: index, tier})}
                                  >
                                    View Details
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Styling Guide Tab */}
                <TabsContent value="styling" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">How to Style This Look</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-1">For Formal Events</h5>
                            <p className="text-sm text-blue-700">Keep accessories minimal and focus on the silhouette. Add statement jewelry for extra glamour.</p>
                          </div>
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-1">Casual Adaptation</h5>
                            <p className="text-sm text-green-700">Swap formal pieces for relaxed alternatives while maintaining the overall aesthetic and proportions.</p>
                          </div>
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-1">Seasonal Adjustments</h5>
                            <p className="text-sm text-purple-700">Layer with appropriate outerwear for different seasons while preserving the core look.</p>
                          </div>
                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h5 className="font-medium text-orange-800 mb-1">Color Variations</h5>
                            <p className="text-sm text-orange-700">Try different color palettes while maintaining the same silhouette and styling approach.</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Body Type Guide</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { type: 'Hourglass', advice: 'This silhouette perfectly accentuates your natural curves. Focus on fitted waistlines.' },
                          { type: 'Pear Shape', advice: 'Draw attention upward with statement tops and keep bottoms sleek and fitted.' },
                          { type: 'Apple Shape', advice: 'Choose pieces that create a defined waistline and elongate your torso.' },
                          { type: 'Rectangle', advice: 'Add volume and structure to create curves and define your waistline.' },
                          { type: 'Inverted Triangle', advice: 'Balance broad shoulders with wider bottoms and hip-enhancing details.' }
                        ].map((guide) => (
                          <div key={guide.type} className="p-3 border border-gray-200 rounded">
                            <h5 className="font-medium text-black mb-1">{guide.type}</h5>
                            <p className="text-sm text-gray-700">{guide.advice}</p>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Size Guide Tab */}
                <TabsContent value="sizes" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Size Chart</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left p-2 text-black">Size</th>
                                <th className="text-left p-2 text-black">Bust</th>
                                <th className="text-left p-2 text-black">Waist</th>
                                <th className="text-left p-2 text-black">Hips</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { size: 'XS', bust: '32"', waist: '24"', hips: '34"' },
                                { size: 'S', bust: '34"', waist: '26"', hips: '36"' },
                                { size: 'M', bust: '36"', waist: '28"', hips: '38"' },
                                { size: 'L', bust: '38"', waist: '30"', hips: '40"' },
                                { size: 'XL', bust: '40"', waist: '32"', hips: '42"' }
                              ].map((measurement) => (
                                <tr key={measurement.size} className="border-b border-gray-100">
                                  <td className="p-2 font-medium text-black">{measurement.size}</td>
                                  <td className="p-2 text-gray-600">{measurement.bust}</td>
                                  <td className="p-2 text-gray-600">{measurement.waist}</td>
                                  <td className="p-2 text-gray-600">{measurement.hips}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Fit Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {shoppingModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="p-3 border border-gray-200 rounded">
                            <h5 className="font-medium text-black mb-2">{item.brand} {item.productName}</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Recommended Size:</span>
                                <span className="text-black font-medium">Medium</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Fit:</span>
                                <span className="text-black font-medium">True to Size</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Length:</span>
                                <span className="text-black font-medium">Regular</span>
                              </div>
                              <div className="mt-2">
                                <p className="text-xs text-gray-600">
                                  Based on your measurements and customer reviews
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Wishlist Tab */}
                <TabsContent value="wishlist" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Save to Wishlist</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <Button className="w-full bg-black text-white">
                            <Heart className="w-4 h-4 mr-2" />
                            Save Complete Look
                          </Button>
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" className="border-black text-black">
                              <Bell className="w-4 h-4 mr-2" />
                              Price Alerts
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Eye className="w-4 h-4 mr-2" />
                              Stock Alerts
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Individual Items:</h5>
                          {shoppingModalPost.detectedItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div>
                                <p className="font-medium text-black">{item.brand}</p>
                                <p className="text-sm text-gray-600">{item.productName}</p>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Heart className="w-3 h-3 mr-1" />
                                Save
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Your Wishlists</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { name: 'Red Carpet Looks', items: 24, created: '2 weeks ago' },
                            { name: 'Casual Inspiration', items: 18, created: '1 month ago' },
                            { name: 'Work Wardrobe', items: 12, created: '3 weeks ago' },
                            { name: 'Special Occasions', items: 31, created: '1 week ago' }
                          ].map((wishlist) => (
                            <div key={wishlist.name} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-medium text-black">{wishlist.name}</h5>
                                <Badge className="bg-gray-100 text-gray-800">{wishlist.items} items</Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">Created {wishlist.created}</p>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                Add to This List
                              </Button>
                            </div>
                          ))}
                        </div>
                        
                        <Button variant="outline" className="w-full border-black text-black">
                          <Plus className="w-4 h-4 mr-2" />
                          Create New Wishlist
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Add to Wishlist Modal */}
      {wishlistModalPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Heart className="w-6 h-6 text-red-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Add to Wishlist</h2>
                  <p className="text-gray-600">Save items from {wishlistModalPost.celebrityName}'s look</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setWishlistModalPost(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="save-options" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="save-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Save Options
                  </TabsTrigger>
                  <TabsTrigger value="collections" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Collections
                  </TabsTrigger>
                  <TabsTrigger value="alerts" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Price Alerts
                  </TabsTrigger>
                  <TabsTrigger value="preferences" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Preferences
                  </TabsTrigger>
                  <TabsTrigger value="sharing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Sharing
                  </TabsTrigger>
                  <TabsTrigger value="history" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Saved History
                  </TabsTrigger>
                </TabsList>

                {/* Save Options Tab */}
                <TabsContent value="save-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <ShoppingBag className="w-5 h-5 mr-2" />
                          Complete Look
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                          <img 
                            src={wishlistModalPost.imageUrl} 
                            alt={`${wishlistModalPost.celebrityName}'s outfit`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-black font-medium">Total Look Value</span>
                            <span className="text-2xl font-bold text-black">${wishlistModalPost.totalOutfitValue.toLocaleString()}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-black text-white">
                              <Heart className="w-4 h-4 mr-2" />
                              Save Complete Look
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Bell className="w-4 h-4 mr-2" />
                              Price Alert
                            </Button>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>{wishlistModalPost.detectedItems.length} items detected in this look</p>
                            <p>From {wishlistModalPost.celebrityName} on {wishlistModalPost.platform}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Individual Items</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                        {wishlistModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                                <img 
                                  src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=100&h=100&fit=crop`}
                                  alt={item.productName}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-medium text-black text-sm">{item.brand}</p>
                                <p className="text-xs text-gray-600">{item.productName}</p>
                                <p className="text-sm font-bold text-black">${item.price}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className="bg-blue-100 text-blue-800 text-xs">{item.confidence}%</Badge>
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                <Heart className="w-3 h-3 mr-1" />
                                Save
                              </Button>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Collections Tab */}
                <TabsContent value="collections" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center justify-between">
                          Existing Collections
                          <Button size="sm" className="bg-black text-white">
                            <Plus className="w-4 h-4 mr-2" />
                            New Collection
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { name: 'Red Carpet Inspiration', items: 47, image: 'red-carpet', updated: '2 days ago' },
                          { name: 'Casual Street Style', items: 32, image: 'casual', updated: '1 week ago' },
                          { name: 'Work & Professional', items: 28, image: 'work', updated: '3 days ago' },
                          { name: 'Evening & Special Events', items: 19, image: 'evening', updated: '5 days ago' },
                          { name: 'Summer Vacation Looks', items: 15, image: 'summer', updated: '1 week ago' },
                          { name: 'Designer Investment Pieces', items: 8, image: 'luxury', updated: '4 days ago' }
                        ].map((collection) => (
                          <div key={collection.name} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="font-medium text-black">{collection.name}</h5>
                              <Badge className="bg-gray-100 text-gray-800">{collection.items} items</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Updated {collection.updated}</span>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                Add to Collection
                              </Button>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Create New Collection</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Collection Name</label>
                            <input 
                              type="text" 
                              placeholder="Enter collection name..."
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Description</label>
                            <textarea 
                              placeholder="Describe your collection..."
                              rows={3}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Privacy Settings</label>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="private" className="text-black" />
                                <label htmlFor="private" className="text-sm text-black">Private - Only visible to you</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="public" className="text-black" />
                                <label htmlFor="public" className="text-sm text-black">Public - Visible to everyone</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="friends" className="text-black" />
                                <label htmlFor="friends" className="text-sm text-black">Friends Only - Visible to followers</label>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3 pt-4">
                            <Button className="bg-black text-white">
                              Create Collection
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              Save & Add Items
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Price Alerts Tab */}
                <TabsContent value="alerts" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Bell className="w-5 h-5 mr-2" />
                          Set Price Alerts
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 className="font-medium text-blue-800 mb-2">Smart Alert Recommendations</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">Complete Look Alert</span>
                                <Badge className="bg-blue-100 text-blue-800">15% off</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">Individual Items</span>
                                <Badge className="bg-blue-100 text-blue-800">20% off</Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-blue-700">Seasonal Sale Alert</span>
                                <Badge className="bg-blue-100 text-blue-800">30% off</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Custom Alert Settings</h5>
                            <div className="space-y-2">
                              <div>
                                <label className="block text-sm text-black mb-1">Price Drop Percentage</label>
                                <select className="w-full p-2 border border-gray-300 rounded text-black">
                                  <option>10% or more</option>
                                  <option>15% or more</option>
                                  <option>20% or more</option>
                                  <option>25% or more</option>
                                  <option>30% or more</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-1">Target Price Range</label>
                                <div className="grid grid-cols-2 gap-2">
                                  <input type="number" placeholder="Min $" className="p-2 border border-gray-300 rounded text-black" />
                                  <input type="number" placeholder="Max $" className="p-2 border border-gray-300 rounded text-black" />
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-1">Alert Frequency</label>
                                <select className="w-full p-2 border border-gray-300 rounded text-black">
                                  <option>Immediate</option>
                                  <option>Daily digest</option>
                                  <option>Weekly summary</option>
                                  <option>When major sales start</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Active Price Alerts</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {wishlistModalPost.detectedItems.slice(0, 4).map((item, index) => (
                            <div key={item.id} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <h6 className="font-medium text-black text-sm">{item.brand} {item.productName}</h6>
                                <Badge className="bg-green-100 text-green-800">Active</Badge>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Current: ${item.price}</span>
                                <span className="text-green-600 font-medium">Alert at: ${Math.round(item.price * 0.8)}</span>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <span className="text-xs text-gray-500">Created 2 days ago</span>
                                <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                  Edit Alert
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="bg-black text-white">
                              <Bell className="w-4 h-4 mr-2" />
                              Create Alerts
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Settings className="w-4 h-4 mr-2" />
                              Manage All
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Preferences Tab */}
                <TabsContent value="preferences" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Wishlist Preferences</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Auto-Save Settings</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Auto-save similar looks</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Save items from followed celebrities</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Auto price drop alerts</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Notification Settings</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="email-alerts" className="text-black" />
                                <label htmlFor="email-alerts" className="text-sm text-black">Email price alerts</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="push-notifications" className="text-black" />
                                <label htmlFor="push-notifications" className="text-sm text-black">Push notifications</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="weekly-digest" className="text-black" />
                                <label htmlFor="weekly-digest" className="text-sm text-black">Weekly wishlist digest</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="restock-alerts" className="text-black" />
                                <label htmlFor="restock-alerts" className="text-sm text-black">Restock notifications</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Size Preferences</h5>
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-xs text-black mb-1">Tops</label>
                                <select className="w-full p-1 text-xs border border-gray-300 rounded text-black">
                                  <option>XS</option>
                                  <option>S</option>
                                  <option>M</option>
                                  <option>L</option>
                                  <option>XL</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs text-black mb-1">Bottoms</label>
                                <select className="w-full p-1 text-xs border border-gray-300 rounded text-black">
                                  <option>24</option>
                                  <option>26</option>
                                  <option>28</option>
                                  <option>30</option>
                                  <option>32</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs text-black mb-1">Shoes</label>
                                <select className="w-full p-1 text-xs border border-gray-300 rounded text-black">
                                  <option>6</option>
                                  <option>7</option>
                                  <option>8</option>
                                  <option>9</option>
                                  <option>10</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Budget & Filters</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Budget Range</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Monthly Budget</span>
                                <span className="text-lg font-bold text-black">$2,500</span>
                              </div>
                              <input 
                                type="range" 
                                min="100" 
                                max="10000" 
                                defaultValue="2500"
                                className="w-full"
                              />
                              <div className="flex justify-between text-xs text-gray-600">
                                <span>$100</span>
                                <span>$10,000+</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Price Range Preferences</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="budget-friendly" className="text-black" />
                                <label htmlFor="budget-friendly" className="text-sm text-black">Budget-Friendly (Under $100)</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="mid-range" className="text-black" />
                                <label htmlFor="mid-range" className="text-sm text-black">Mid-Range ($100-$500)</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="luxury" className="text-black" />
                                <label htmlFor="luxury" className="text-sm text-black">Luxury ($500+)</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="designer" className="text-black" />
                                <label htmlFor="designer" className="text-sm text-black">Designer ($1,000+)</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Preferred Brands</h5>
                            <div className="space-y-2">
                              {['Zara', 'H&M', 'Chanel', 'Gucci', 'Saint Laurent', 'Reformation'].map((brand) => (
                                <div key={brand} className="flex items-center space-x-2">
                                  <input type="checkbox" id={brand} className="text-black" />
                                  <label htmlFor={brand} className="text-sm text-black">{brand}</label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Sharing Tab */}
                <TabsContent value="sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Share2 className="w-5 h-5 mr-2" />
                          Share Wishlist
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                            <h5 className="font-medium text-black mb-2">Share This Look</h5>
                            <p className="text-sm text-gray-600 mb-3">Let your friends see {wishlistModalPost.celebrityName}'s complete outfit</p>
                            <div className="grid grid-cols-2 gap-3">
                              <Button size="sm" className="bg-blue-600 text-white">
                                <SiFacebook className="w-4 h-4 mr-2" />
                                Facebook
                              </Button>
                              <Button size="sm" className="bg-black text-white">
                                <SiX className="w-4 h-4 mr-2" />
                                X (Twitter)
                              </Button>
                              <Button size="sm" className="bg-pink-600 text-white">
                                <SiInstagram className="w-4 h-4 mr-2" />
                                Instagram
                              </Button>
                              <Button size="sm" className="bg-red-600 text-white">
                                <SiPinterest className="w-4 h-4 mr-2" />
                                Pinterest
                              </Button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Share Link</h5>
                            <div className="flex space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/look/${wishlistModalPost.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-black bg-gray-50"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Email to Friends</h5>
                            <input 
                              type="email" 
                              placeholder="Enter email addresses..."
                              className="w-full p-2 border border-gray-300 rounded text-black"
                            />
                            <textarea 
                              placeholder="Add a personal message..."
                              rows={2}
                              className="w-full p-2 border border-gray-300 rounded text-black"
                            />
                            <Button className="bg-black text-white">
                              <Send className="w-4 h-4 mr-2" />
                              Send Email
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Social Features</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h5 className="font-medium text-purple-800 mb-2">Create Style Board</h5>
                            <p className="text-sm text-purple-700 mb-3">Turn this look into a shareable style board for your followers</p>
                            <Button size="sm" className="bg-purple-600 text-white">
                              <PlusCircle className="w-4 h-4 mr-2" />
                              Create Board
                            </Button>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Privacy Settings</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="public-wishlist" className="text-black" />
                                <label htmlFor="public-wishlist" className="text-sm text-black">Public - Anyone can see</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="followers-only" className="text-black" />
                                <label htmlFor="followers-only" className="text-sm text-black">Followers Only</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="privacy" id="private-wishlist" className="text-black" />
                                <label htmlFor="private-wishlist" className="text-sm text-black">Private - Only me</label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Collaboration</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="allow-comments" className="text-black" />
                                <label htmlFor="allow-comments" className="text-sm text-black">Allow comments</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="allow-suggestions" className="text-black" />
                                <label htmlFor="allow-suggestions" className="text-sm text-black">Allow item suggestions</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="show-prices" className="text-black" />
                                <label htmlFor="show-prices" className="text-sm text-black">Show prices publicly</label>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <Share2 className="w-4 h-4 mr-2" />
                              Save & Share Settings
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Saved History Tab */}
                <TabsContent value="history" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center justify-between">
                          Recently Saved
                          <Badge className="bg-blue-100 text-blue-800">24 items</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                        {[
                          { celebrity: 'Zendaya', look: 'Met Gala 2024', items: 6, saved: '2 hours ago', value: 8200 },
                          { celebrity: 'Margot Robbie', look: 'Barbie Premiere', items: 4, saved: '1 day ago', value: 3450 },
                          { celebrity: 'Emma Stone', look: 'Awards Night', items: 5, saved: '3 days ago', value: 5670 },
                          { celebrity: 'Taylor Swift', look: 'Street Style NYC', items: 3, saved: '1 week ago', value: 2100 },
                          { celebrity: 'Anya Taylor-Joy', look: 'Fashion Week', items: 7, saved: '2 weeks ago', value: 9800 }
                        ].map((history, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h6 className="font-medium text-black">{history.celebrity}</h6>
                              <Badge className="bg-gray-100 text-gray-800">{history.items} items</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{history.look}</p>
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-sm font-bold text-black">${history.value.toLocaleString()}</span>
                                <span className="text-xs text-gray-500 ml-2">total value</span>
                              </div>
                              <span className="text-xs text-gray-500">{history.saved}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                <Eye className="w-3 h-3 mr-1" />
                                View Look
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                <Heart className="w-3 h-3 mr-1" />
                                Re-save
                              </Button>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Wishlist Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <h5 className="font-medium text-green-800 mb-2">Savings Achieved</h5>
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-bold text-green-600">$1,247</span>
                              <Badge className="bg-green-100 text-green-800">23% saved</Badge>
                            </div>
                            <p className="text-sm text-green-700 mt-1">From price drops & sales alerts</p>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">127</span>
                              <p className="text-sm text-gray-600">Total Items Saved</p>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">18</span>
                              <p className="text-sm text-gray-600">Items Purchased</p>
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Most Saved Categories</h6>
                            <div className="space-y-2">
                              {[
                                { category: 'Dresses', count: 34, percentage: 68 },
                                { category: 'Shoes', count: 28, percentage: 56 },
                                { category: 'Bags', count: 22, percentage: 44 },
                                { category: 'Jewelry', count: 18, percentage: 36 }
                              ].map((cat) => (
                                <div key={cat.category} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{cat.category}</span>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 h-2 bg-gray-200 rounded">
                                      <div 
                                        className="h-full bg-black rounded" 
                                        style={{ width: `${cat.percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs text-gray-600">{cat.count}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Celebrity Inspiration</h6>
                            <div className="space-y-2">
                              {['Zendaya', 'Emma Stone', 'Margot Robbie', 'Anya Taylor-Joy'].map((celeb, index) => (
                                <div key={celeb} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{celeb}</span>
                                  <Badge className="bg-gray-100 text-gray-800 text-xs">{[12, 8, 6, 4][index]} looks</Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Share Look Modal */}
      {shareModalPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Share2 className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Share Look</h2>
                  <p className="text-gray-600">Share {shareModalPost.celebrityName}'s style with the world</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShareModalPost(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="share-options" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="share-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Share Options
                  </TabsTrigger>
                  <TabsTrigger value="social-media" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Social Media
                  </TabsTrigger>
                  <TabsTrigger value="customization" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Customization
                  </TabsTrigger>
                  <TabsTrigger value="privacy" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Privacy
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger value="community" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Community
                  </TabsTrigger>
                </TabsList>

                {/* Share Options Tab */}
                <TabsContent value="share-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <ExternalLink className="w-5 h-5 mr-2" />
                          Quick Share
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                          <img 
                            src={shareModalPost.imageUrl} 
                            alt={`${shareModalPost.celebrityName}'s outfit`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <h5 className="font-medium text-blue-800 mb-2">Share Link</h5>
                            <div className="flex space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/look/${shareModalPost.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-black bg-white"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="bg-black text-white">
                              <Share2 className="w-4 h-4 mr-2" />
                              Share Now
                            </Button>
                            <Button variant="outline" className="border-black text-black">
                              <Download className="w-4 h-4 mr-2" />
                              Download Image
                            </Button>
                          </div>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>Look from {shareModalPost.celebrityName} on {shareModalPost.platform}</p>
                            <p>Total value: ${shareModalPost.totalOutfitValue.toLocaleString()}</p>
                            <p>{shareModalPost.detectedItems.length} items detected</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share Templates</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { 
                              title: 'Style Inspiration', 
                              desc: 'Perfect for casual sharing',
                              template: `Love this look from ${shareModalPost.celebrityName}! 💕 Get the look ➤ [link]`,
                              color: 'bg-pink-50 border-pink-200'
                            },
                            { 
                              title: 'Shopping Guide', 
                              desc: 'For fashion-focused posts',
                              template: `${shareModalPost.celebrityName}'s $${shareModalPost.totalOutfitValue.toLocaleString()} outfit breakdown. Shop similar items ➤ [link]`,
                              color: 'bg-purple-50 border-purple-200'
                            },
                            { 
                              title: 'Style Analysis', 
                              desc: 'Detailed fashion breakdown',
                              template: `Fashion analysis: ${shareModalPost.celebrityName}'s ${shareModalPost.detectedItems.length}-piece look. Full breakdown ➤ [link]`,
                              color: 'bg-blue-50 border-blue-200'
                            },
                            { 
                              title: 'Outfit Goals', 
                              desc: 'Aspirational content',
                              template: `Outfit goals! ${shareModalPost.celebrityName} serving looks 🔥 Recreate this style ➤ [link]`,
                              color: 'bg-orange-50 border-orange-200'
                            }
                          ].map((temp) => (
                            <div key={temp.title} className={`p-4 border rounded-lg ${temp.color}`}>
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-medium text-black">{temp.title}</h5>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="border-black text-black text-xs"
                                  onClick={() => setTemplateModal({post: shareModalPost, template: temp})}
                                >
                                  Use Template
                                </Button>
                              </div>
                              <p className="text-xs text-gray-600 mb-2">{temp.desc}</p>
                              <p className="text-xs text-gray-700 bg-white p-2 rounded border">{temp.template}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Social Media Tab */}
                <TabsContent value="social-media" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Social Platforms</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <Button className="bg-blue-600 text-white p-4 h-auto flex-col">
                            <SiFacebook className="w-8 h-8 mb-2" />
                            <span className="font-medium">Facebook</span>
                            <span className="text-xs opacity-80">12.3K followers</span>
                          </Button>
                          <Button className="bg-pink-600 text-white p-4 h-auto flex-col">
                            <SiInstagram className="w-8 h-8 mb-2" />
                            <span className="font-medium">Instagram</span>
                            <span className="text-xs opacity-80">8.7K followers</span>
                          </Button>
                          <Button className="bg-black text-white p-4 h-auto flex-col">
                            <SiX className="w-8 h-8 mb-2" />
                            <span className="font-medium">X (Twitter)</span>
                            <span className="text-xs opacity-80">5.2K followers</span>
                          </Button>
                          <Button className="bg-black text-white p-4 h-auto flex-col">
                            <SiTiktok className="w-8 h-8 mb-2" />
                            <span className="font-medium">TikTok</span>
                            <span className="text-xs opacity-80">15.8K followers</span>
                          </Button>
                          <Button className="bg-red-600 text-white p-4 h-auto flex-col">
                            <SiPinterest className="w-8 h-8 mb-2" />
                            <span className="font-medium">Pinterest</span>
                            <span className="text-xs opacity-80">3.1K followers</span>
                          </Button>
                          <Button className="bg-red-600 text-white p-4 h-auto flex-col">
                            <SiYoutube className="w-8 h-8 mb-2" />
                            <span className="font-medium">YouTube</span>
                            <span className="text-xs opacity-80">890 subscribers</span>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Platform Optimization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          {[
                            {
                              platform: 'Instagram',
                              icon: <SiInstagram className="w-5 h-5 text-pink-600" />,
                              tips: ['Use 3-5 relevant hashtags', 'Tag brands for better reach', 'Post during 7-9pm for best engagement'],
                              bestTime: '7:30 PM',
                              hashtagsRec: '#OOTD #CelebrityStyle #Fashion'
                            },
                            {
                              platform: 'TikTok',
                              icon: <SiTiktok className="w-5 h-5 text-black" />,
                              tips: ['Keep text overlay minimal', 'Add trending audio', 'Use vertical format'],
                              bestTime: '6:00 PM',
                              hashtagsRec: '#StyleInspo #OOTD #Fashion'
                            },
                            {
                              platform: 'Pinterest',
                              icon: <SiPinterest className="w-5 h-5 text-red-600" />,
                              tips: ['Add detailed descriptions', 'Use rich pins', 'Create themed boards'],
                              bestTime: '8:00 PM',
                              hashtagsRec: '#FashionInspiration #StyleGuide'
                            }
                          ].map((plat) => (
                            <div key={plat.platform} className="p-4 border border-gray-200 rounded-lg">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-2">
                                  {plat.icon}
                                  <h5 className="font-medium text-black">{plat.platform}</h5>
                                </div>
                                <div className="text-right">
                                  <p className="text-xs text-gray-600">Best time:</p>
                                  <p className="text-sm font-medium text-black">{plat.bestTime}</p>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="text-xs text-gray-600">Recommended hashtags:</p>
                                <p className="text-sm text-blue-600 bg-blue-50 p-2 rounded">{plat.hashtagsRec}</p>
                                <div className="space-y-1">
                                  {plat.tips.map((tip, idx) => (
                                    <p key={idx} className="text-xs text-gray-700">• {tip}</p>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Customization Tab */}
                <TabsContent value="customization" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Visual Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Image Overlays</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Price tags on items</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Brand watermarks</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Your username</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Platform logo</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Color Theme</h5>
                            <div className="grid grid-cols-4 gap-2">
                              {['bg-black', 'bg-white border', 'bg-pink-100', 'bg-blue-100'].map((theme, idx) => (
                                <div key={idx} className={`w-12 h-8 rounded cursor-pointer ${theme} ${idx === 0 ? 'ring-2 ring-blue-500' : ''}`}></div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Layout Style</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="layout" id="collage" className="text-black" />
                                <label htmlFor="collage" className="text-sm text-black">Collage view</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="layout" id="single" className="text-black" />
                                <label htmlFor="single" className="text-sm text-black">Single image</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="layout" id="carousel" className="text-black" />
                                <label htmlFor="carousel" className="text-sm text-black">Carousel format</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="layout" id="story" className="text-black" />
                                <label htmlFor="story" className="text-sm text-black">Story format</label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Content Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Caption</label>
                            <textarea 
                              placeholder={`Obsessed with ${shareModalPost.celebrityName}'s style! ✨ Check out this $${shareModalPost.totalOutfitValue.toLocaleString()} look...`}
                              rows={4}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Hashtags</label>
                            <input 
                              type="text" 
                              placeholder="#OOTD #CelebrityStyle #Fashion #StyleInspo #Designer"
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Call to Action</label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Shop the look ➤</option>
                              <option>Get similar styles ➤</option>
                              <option>Recreate this outfit ➤</option>
                              <option>Find alternatives ➤</option>
                              <option>Style inspiration ➤</option>
                            </select>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Include Information</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="prices" className="text-black" />
                                <label htmlFor="prices" className="text-sm text-black">Item prices</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="brands" className="text-black" />
                                <label htmlFor="brands" className="text-sm text-black">Brand names</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="total-value" className="text-black" />
                                <label htmlFor="total-value" className="text-sm text-black">Total outfit value</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="occasion" className="text-black" />
                                <label htmlFor="occasion" className="text-sm text-black">Event/occasion</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="alternatives" className="text-black" />
                                <label htmlFor="alternatives" className="text-sm text-black">Budget alternatives</label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Privacy Tab */}
                <TabsContent value="privacy" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Settings className="w-5 h-5 mr-2" />
                          Privacy Controls
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <h5 className="font-medium text-yellow-800 mb-2">Sharing Permissions</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="permission" id="public-share" className="text-black" />
                                <label htmlFor="public-share" className="text-sm text-black">Public - Anyone can share</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="permission" id="followers-share" className="text-black" />
                                <label htmlFor="followers-share" className="text-sm text-black">Followers only</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="permission" id="private-share" className="text-black" />
                                <label htmlFor="private-share" className="text-sm text-black">Private - Direct shares only</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Content Protection</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Prevent screenshots</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Watermark protection</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Disable right-click</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Expiring shares (24h)</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Attribution Settings</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="credit-celebrity" className="text-black" />
                                <label htmlFor="credit-celebrity" className="text-sm text-black">Credit celebrity</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="credit-brands" className="text-black" />
                                <label htmlFor="credit-brands" className="text-sm text-black">Credit all brands</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="credit-platform" className="text-black" />
                                <label htmlFor="credit-platform" className="text-sm text-black">Credit FashionSense</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="original-source" className="text-black" />
                                <label htmlFor="original-source" className="text-sm text-black">Link to original post</label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Audience Control</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Target Audience</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="fashion-enthusiasts" className="text-black" />
                                <label htmlFor="fashion-enthusiasts" className="text-sm text-black">Fashion enthusiasts</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="celebrity-fans" className="text-black" />
                                <label htmlFor="celebrity-fans" className="text-sm text-black">Celebrity fans</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="style-seekers" className="text-black" />
                                <label htmlFor="style-seekers" className="text-sm text-black">Style seekers</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="bargain-hunters" className="text-black" />
                                <label htmlFor="bargain-hunters" className="text-sm text-black">Bargain hunters</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Age Restrictions</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="age" id="all-ages" className="text-black" />
                                <label htmlFor="all-ages" className="text-sm text-black">All ages</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="age" id="teens-plus" className="text-black" />
                                <label htmlFor="teens-plus" className="text-sm text-black">13+ only</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="age" id="adults-only" className="text-black" />
                                <label htmlFor="adults-only" className="text-sm text-black">18+ only</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Geographic Restrictions</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Global sharing</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm text-black mb-2">Exclude regions:</label>
                                <select className="w-full p-2 border border-gray-300 rounded text-black">
                                  <option>No restrictions</option>
                                  <option>Exclude specific countries</option>
                                  <option>Include only selected regions</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <Settings className="w-4 h-4 mr-2" />
                              Save Privacy Settings
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Analytics Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2" />
                          Share Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">2.4K</span>
                              <p className="text-sm text-gray-600">Total Shares</p>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">18.7K</span>
                              <p className="text-sm text-gray-600">Total Views</p>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">7.8%</span>
                              <p className="text-sm text-gray-600">Engagement</p>
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Platform Breakdown</h6>
                            <div className="space-y-2">
                              {[
                                { platform: 'Instagram', shares: 890, color: 'bg-pink-500', percentage: 37 },
                                { platform: 'TikTok', shares: 720, color: 'bg-black', percentage: 30 },
                                { platform: 'Pinterest', shares: 480, color: 'bg-red-500', percentage: 20 },
                                { platform: 'Facebook', shares: 310, color: 'bg-blue-500', percentage: 13 }
                              ].map((plat) => (
                                <div key={plat.platform} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className={`w-3 h-3 rounded ${plat.color}`}></div>
                                    <span className="text-sm text-black">{plat.platform}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-20 h-2 bg-gray-200 rounded">
                                      <div 
                                        className={`h-full rounded ${plat.color}`} 
                                        style={{ width: `${plat.percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-sm text-gray-600 w-12">{plat.shares}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Engagement Timeline</h6>
                            <div className="space-y-1">
                              {[
                                { time: 'First hour', engagements: 234 },
                                { time: 'First day', engagements: 1456 },
                                { time: 'First week', engagements: 3789 },
                                { time: 'Total', engagements: 7234 }
                              ].map((stat) => (
                                <div key={stat.time} className="flex items-center justify-between text-sm">
                                  <span className="text-gray-600">{stat.time}:</span>
                                  <span className="font-medium text-black">{stat.engagements.toLocaleString()}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Audience Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h6 className="font-medium text-black mb-2">Demographics</h6>
                            <div className="space-y-3">
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-600">18-24 years</span>
                                  <span className="text-black font-medium">32%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded">
                                  <div className="h-full bg-purple-500 rounded" style={{ width: '32%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-600">25-34 years</span>
                                  <span className="text-black font-medium">28%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded">
                                  <div className="h-full bg-blue-500 rounded" style={{ width: '28%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-600">35-44 years</span>
                                  <span className="text-black font-medium">24%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded">
                                  <div className="h-full bg-green-500 rounded" style={{ width: '24%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-600">45+ years</span>
                                  <span className="text-black font-medium">16%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded">
                                  <div className="h-full bg-orange-500 rounded" style={{ width: '16%' }}></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Top Locations</h6>
                            <div className="space-y-2">
                              {[
                                { location: 'United States', percentage: 34 },
                                { location: 'United Kingdom', percentage: 18 },
                                { location: 'Canada', percentage: 12 },
                                { location: 'Australia', percentage: 10 },
                                { location: 'Germany', percentage: 8 }
                              ].map((loc) => (
                                <div key={loc.location} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{loc.location}</span>
                                  <span className="text-sm font-medium text-gray-600">{loc.percentage}%</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Interest Categories</h6>
                            <div className="flex flex-wrap gap-2">
                              {['Fashion', 'Celebrity Style', 'Luxury Brands', 'Street Style', 'Designer Fashion', 'Accessories'].map((interest) => (
                                <Badge key={interest} className="bg-gray-100 text-gray-800 text-xs">{interest}</Badge>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <BarChart3 className="w-4 h-4 mr-2" />
                              View Detailed Analytics
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Community Tab */}
                <TabsContent value="community" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Users className="w-5 h-5 mr-2" />
                          Community Features
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <h5 className="font-medium text-green-800 mb-2">Style Challenges</h5>
                            <p className="text-sm text-green-700 mb-3">Start a community challenge based on this look</p>
                            <Button size="sm" className="bg-green-600 text-white">
                              <PlusCircle className="w-4 h-4 mr-2" />
                              Create Challenge
                            </Button>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Community Actions</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Allow recreations</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Enable style variations</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Accept budget alternatives</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Allow comments</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h5 className="font-medium text-black">Collaboration</h5>
                            <div className="space-y-2">
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Users className="w-4 h-4 mr-2" />
                                Invite Friends to Recreate
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Share2 className="w-4 h-4 mr-2" />
                                Share to Style Groups
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Star className="w-4 h-4 mr-2" />
                                Feature in Newsletter
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Community Engagement</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h6 className="font-medium text-black mb-2">Recent Community Posts</h6>
                            <div className="space-y-3">
                              {[
                                { user: '@styleseeker_23', action: 'recreated this look', time: '2 hours ago' },
                                { user: '@fashionista_ny', action: 'shared budget alternatives', time: '4 hours ago' },
                                { user: '@trendhunter_la', action: 'created a variation', time: '6 hours ago' },
                                { user: '@style_maven', action: 'added to their collection', time: '8 hours ago' }
                              ].map((activity, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="font-medium text-black text-sm">{activity.user}</p>
                                      <p className="text-xs text-gray-600">{activity.action}</p>
                                    </div>
                                    <span className="text-xs text-gray-500">{activity.time}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Trending Hashtags</h6>
                            <div className="flex flex-wrap gap-2">
                              {[`#${shareModalPost.celebrityName}Style`, '#OOTD', '#CelebrityFashion', '#StyleInspiration', '#FashionGoals', '#Designer'].map((tag) => (
                                <Badge key={tag} className="bg-blue-100 text-blue-800 text-xs">{tag}</Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Style Groups</h6>
                            <div className="space-y-2">
                              {[
                                { name: 'Celebrity Style Icons', members: '12.3K' },
                                { name: 'Luxury Fashion Lovers', members: '8.7K' },
                                { name: 'Red Carpet Recreation', members: '5.2K' },
                                { name: 'Designer Dupes & Finds', members: '15.8K' }
                              ].map((group) => (
                                <div key={group.name} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                                  <div>
                                    <p className="text-sm font-medium text-black">{group.name}</p>
                                    <p className="text-xs text-gray-600">{group.members} members</p>
                                  </div>
                                  <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                    Share
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <Users className="w-4 h-4 mr-2" />
                              View All Community Activity
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Add to Cart Modal */}
      {cartModalPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <ShoppingCart className="w-6 h-6 text-green-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Add to Cart</h2>
                  <p className="text-gray-600">Purchase items from {cartModalPost.celebrityName}'s look</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCartModalPost(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="cart-items" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="cart-items" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Cart Items
                  </TabsTrigger>
                  <TabsTrigger value="sizing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Sizing & Fit
                  </TabsTrigger>
                  <TabsTrigger value="shipping" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Shipping & Delivery
                  </TabsTrigger>
                  <TabsTrigger value="payment" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Payment Options
                  </TabsTrigger>
                  <TabsTrigger value="promotions" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Promotions & Deals
                  </TabsTrigger>
                  <TabsTrigger value="summary" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Order Summary
                  </TabsTrigger>
                </TabsList>

                {/* Cart Items Tab */}
                <TabsContent value="cart-items" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <ShoppingBag className="w-5 h-5 mr-2" />
                          Selected Items
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="max-h-96 overflow-y-auto space-y-4">
                          {cartModalPost.detectedItems.map((item, index) => (
                            <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                              <div className="flex items-start space-x-4">
                                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                                  <img 
                                    src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=200&h=200&fit=crop`}
                                    alt={item.productName}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h5 className="font-medium text-black">{item.brand}</h5>
                                  <p className="text-sm text-gray-600 mb-2">{item.productName}</p>
                                  <div className="flex items-center justify-between">
                                    <span className="text-lg font-bold text-black">${item.price}</span>
                                    <Badge className="bg-blue-100 text-blue-800">{item.confidence}% match</Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 mt-3">
                                    <div>
                                      <label className="block text-xs text-gray-600 mb-1">Size</label>
                                      <select className="w-full p-2 border border-gray-300 rounded text-black text-sm">
                                        <option>XS</option>
                                        <option>S</option>
                                        <option selected>M</option>
                                        <option>L</option>
                                        <option>XL</option>
                                      </select>
                                    </div>
                                    <div>
                                      <label className="block text-xs text-gray-600 mb-1">Quantity</label>
                                      <div className="flex items-center space-x-2">
                                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-black">
                                          -
                                        </Button>
                                        <span className="text-sm font-medium text-black w-8 text-center">1</span>
                                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-black">
                                          +
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                  <Button size="sm" variant="outline" className="w-full mt-3 border-red-500 text-red-500">
                                    Remove from Cart
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Cart Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Items ({cartModalPost.detectedItems.length})</span>
                            <span className="text-black font-medium">${cartModalPost.totalOutfitValue.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Estimated Shipping</span>
                            <span className="text-green-600 font-medium">FREE</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Estimated Tax</span>
                            <span className="text-black font-medium">${Math.round(cartModalPost.totalOutfitValue * 0.08)}</span>
                          </div>
                          <div className="border-t border-gray-200 pt-3">
                            <div className="flex justify-between">
                              <span className="text-lg font-bold text-black">Total</span>
                              <span className="text-xl font-bold text-black">
                                ${(cartModalPost.totalOutfitValue + Math.round(cartModalPost.totalOutfitValue * 0.08)).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black">Shipping Options</h5>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <input type="radio" name="shipping" id="standard" className="text-black" />
                              <label htmlFor="standard" className="text-sm text-black">Standard (5-7 days) - FREE</label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="radio" name="shipping" id="express" className="text-black" />
                              <label htmlFor="express" className="text-sm text-black">Express (2-3 days) - $12.99</label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="radio" name="shipping" id="overnight" className="text-black" />
                              <label htmlFor="overnight" className="text-sm text-black">Overnight - $29.99</label>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 pt-4">
                          <Button className="w-full bg-black text-white">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add All to Cart
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Eye className="w-4 h-4 mr-2" />
                            Continue Shopping
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Sizing & Fit Tab */}
                <TabsContent value="sizing" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Size Guide</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left p-2 text-black">Size</th>
                                <th className="text-left p-2 text-black">US</th>
                                <th className="text-left p-2 text-black">EU</th>
                                <th className="text-left p-2 text-black">UK</th>
                                <th className="text-left p-2 text-black">Bust</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { size: 'XS', us: '0-2', eu: '32-34', uk: '4-6', bust: '32-33"' },
                                { size: 'S', us: '4-6', eu: '36-38', uk: '8-10', bust: '34-35"' },
                                { size: 'M', us: '8-10', eu: '40-42', uk: '12-14', bust: '36-37"' },
                                { size: 'L', us: '12-14', eu: '44-46', uk: '16-18', bust: '38-40"' },
                                { size: 'XL', us: '16-18', eu: '48-50', uk: '20-22', bust: '42-44"' }
                              ].map((measurement) => (
                                <tr key={measurement.size} className="border-b border-gray-100">
                                  <td className="p-2 font-medium text-black">{measurement.size}</td>
                                  <td className="p-2 text-gray-600">{measurement.us}</td>
                                  <td className="p-2 text-gray-600">{measurement.eu}</td>
                                  <td className="p-2 text-gray-600">{measurement.uk}</td>
                                  <td className="p-2 text-gray-600">{measurement.bust}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Fit Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h5 className="font-medium text-blue-800 mb-2">Personal Fit Assistant</h5>
                          <p className="text-sm text-blue-700 mb-3">Get personalized size recommendations based on your measurements</p>
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <input 
                                type="number" 
                                placeholder="Height (inches)"
                                className="p-2 border border-gray-300 rounded text-black text-sm"
                              />
                              <input 
                                type="number" 
                                placeholder="Weight (lbs)"
                                className="p-2 border border-gray-300 rounded text-black text-sm"
                              />
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              <input 
                                type="number" 
                                placeholder="Bust"
                                className="p-2 border border-gray-300 rounded text-black text-sm"
                              />
                              <input 
                                type="number" 
                                placeholder="Waist"
                                className="p-2 border border-gray-300 rounded text-black text-sm"
                              />
                              <input 
                                type="number" 
                                placeholder="Hips"
                                className="p-2 border border-gray-300 rounded text-black text-sm"
                              />
                            </div>
                            <Button size="sm" className="w-full bg-blue-600 text-white">
                              Get My Size
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {cartModalPost.detectedItems.map((item, index) => (
                            <div key={item.id} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-medium text-black text-sm">{item.brand} {item.productName}</h5>
                                <Badge className="bg-green-100 text-green-800 text-xs">Perfect Fit</Badge>
                              </div>
                              <div className="space-y-2 text-xs">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Recommended Size:</span>
                                  <span className="text-black font-medium">Medium</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Fit Type:</span>
                                  <span className="text-black font-medium">True to Size</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Customer Rating:</span>
                                  <span className="text-yellow-600 font-medium">4.8/5 (Runs True)</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <h5 className="font-medium text-yellow-800 mb-2">Fit Guarantee</h5>
                          <p className="text-sm text-yellow-700">
                            Free exchanges within 30 days if the size doesn't fit perfectly. We'll cover return shipping costs.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Shipping & Delivery Tab */}
                <TabsContent value="shipping" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Truck className="w-5 h-5 mr-2" />
                          Delivery Options
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 border-2 border-green-500 rounded-lg bg-green-50">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="delivery" id="standard-free" className="text-green-600" defaultChecked />
                                <label htmlFor="standard-free" className="font-medium text-green-800">Standard Shipping</label>
                              </div>
                              <Badge className="bg-green-600 text-white">FREE</Badge>
                            </div>
                            <p className="text-sm text-green-700 ml-6">5-7 business days • Free on orders over $50</p>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="delivery" id="express-shipping" className="text-black" />
                                <label htmlFor="express-shipping" className="font-medium text-black">Express Shipping</label>
                              </div>
                              <span className="font-bold text-black">$12.99</span>
                            </div>
                            <p className="text-sm text-gray-600 ml-6">2-3 business days • Signature required</p>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="delivery" id="overnight" className="text-black" />
                                <label htmlFor="overnight" className="font-medium text-black">Overnight Delivery</label>
                              </div>
                              <span className="font-bold text-black">$29.99</span>
                            </div>
                            <p className="text-sm text-gray-600 ml-6">Next business day by 3 PM • Orders before 2 PM EST</p>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="delivery" id="pickup" className="text-black" />
                                <label htmlFor="pickup" className="font-medium text-black">Store Pickup</label>
                              </div>
                              <Badge className="bg-blue-100 text-blue-800">FREE</Badge>
                            </div>
                            <p className="text-sm text-gray-600 ml-6">Ready in 2-4 hours • 15 locations available</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-1">Estimated Delivery</h5>
                            <p className="text-sm text-blue-700">
                              Your order will arrive between <strong>March 15-22, 2024</strong>
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Shipping Address</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">First Name</label>
                              <input 
                                type="text" 
                                placeholder="Enter first name"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">Last Name</label>
                              <input 
                                type="text" 
                                placeholder="Enter last name"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Address Line 1</label>
                            <input 
                              type="text" 
                              placeholder="Street address"
                              className="w-full p-3 border border-gray-300 rounded text-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Address Line 2 (Optional)</label>
                            <input 
                              type="text" 
                              placeholder="Apartment, suite, etc."
                              className="w-full p-3 border border-gray-300 rounded text-black"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">City</label>
                              <input 
                                type="text" 
                                placeholder="City"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">State</label>
                              <select className="w-full p-3 border border-gray-300 rounded text-black">
                                <option>Select State</option>
                                <option>California</option>
                                <option>New York</option>
                                <option>Texas</option>
                                <option>Florida</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">ZIP Code</label>
                              <input 
                                type="text" 
                                placeholder="12345"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">Phone</label>
                              <input 
                                type="tel" 
                                placeholder="(555) 123-4567"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 pt-3">
                            <input type="checkbox" id="save-address" className="text-black" />
                            <label htmlFor="save-address" className="text-sm text-black">Save this address for future orders</label>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Payment Options Tab */}
                <TabsContent value="payment" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <CreditCard className="w-5 h-5 mr-2" />
                          Payment Methods
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 border-2 border-blue-500 rounded-lg bg-blue-50">
                            <div className="flex items-center space-x-2 mb-3">
                              <input type="radio" name="payment" id="credit-card" className="text-blue-600" defaultChecked />
                              <label htmlFor="credit-card" className="font-medium text-blue-800">Credit/Debit Card</label>
                            </div>
                            <div className="space-y-3 ml-6">
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">Card Number</label>
                                <input 
                                  type="text" 
                                  placeholder="1234 5678 9012 3456"
                                  className="w-full p-3 border border-gray-300 rounded text-black"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-sm font-medium text-black mb-1">Expiry</label>
                                  <input 
                                    type="text" 
                                    placeholder="MM/YY"
                                    className="w-full p-3 border border-gray-300 rounded text-black"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-black mb-1">CVV</label>
                                  <input 
                                    type="text" 
                                    placeholder="123"
                                    className="w-full p-3 border border-gray-300 rounded text-black"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="payment" id="paypal" className="text-black" />
                                <label htmlFor="paypal" className="font-medium text-black">PayPal</label>
                              </div>
                              <img src="https://www.paypalobjects.com/webstatic/mktg/Logo/pp-logo-100px.png" alt="PayPal" className="h-6" />
                            </div>
                            <p className="text-sm text-gray-600 ml-6">Pay securely with your PayPal account</p>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="payment" id="apple-pay" className="text-black" />
                                <label htmlFor="apple-pay" className="font-medium text-black">Apple Pay</label>
                              </div>
                              <div className="text-2xl">🍎</div>
                            </div>
                            <p className="text-sm text-gray-600 ml-6">Touch ID or Face ID required</p>
                          </div>

                          <div className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <input type="radio" name="payment" id="afterpay" className="text-black" />
                                <label htmlFor="afterpay" className="font-medium text-black">Buy Now, Pay Later</label>
                              </div>
                              <Badge className="bg-purple-100 text-purple-800">Afterpay</Badge>
                            </div>
                            <p className="text-sm text-gray-600 ml-6">4 interest-free payments • No fees when paid on time</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Billing Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="same-as-shipping" className="text-black" defaultChecked />
                            <label htmlFor="same-as-shipping" className="text-sm font-medium text-black">Same as shipping address</label>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Name on Card</label>
                            <input 
                              type="text" 
                              placeholder="Full name as on card"
                              className="w-full p-3 border border-gray-300 rounded text-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Billing Address</label>
                            <input 
                              type="text" 
                              placeholder="Street address"
                              className="w-full p-3 border border-gray-300 rounded text-black"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">City</label>
                              <input 
                                type="text" 
                                placeholder="City"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-black mb-1">ZIP Code</label>
                              <input 
                                type="text" 
                                placeholder="12345"
                                className="w-full p-3 border border-gray-300 rounded text-black"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black mb-3">Security Features</h5>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Shield className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-gray-700">256-bit SSL encryption</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Shield className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-gray-700">PCI DSS compliant</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Shield className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-gray-700">Fraud protection</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Promotions & Deals Tab */}
                <TabsContent value="promotions" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Tag className="w-5 h-5 mr-2" />
                          Available Promotions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border-2 border-green-500 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-green-800">Free Shipping</h5>
                              <Badge className="bg-green-600 text-white">ACTIVE</Badge>
                            </div>
                            <p className="text-sm text-green-700">Free standard shipping on orders over $50</p>
                          </div>

                          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-purple-800">First-Time Buyer</h5>
                              <Badge className="bg-purple-100 text-purple-800">15% OFF</Badge>
                            </div>
                            <p className="text-sm text-purple-700 mb-3">Get 15% off your first order • Code: WELCOME15</p>
                            <Button size="sm" className="bg-purple-600 text-white">
                              Apply Code
                            </Button>
                          </div>

                          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-blue-800">Celebrity Style Bundle</h5>
                              <Badge className="bg-blue-100 text-blue-800">20% OFF</Badge>
                            </div>
                            <p className="text-sm text-blue-700 mb-3">Buy the complete look and save 20% • Minimum 3 items</p>
                            <Button size="sm" variant="outline" className="border-blue-500 text-blue-600">
                              Qualifying Items: {cartModalPost.detectedItems.length}/3
                            </Button>
                          </div>

                          <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-orange-800">Student Discount</h5>
                              <Badge className="bg-orange-100 text-orange-800">10% OFF</Badge>
                            </div>
                            <p className="text-sm text-orange-700 mb-3">Verify your student status for 10% off</p>
                            <Button size="sm" variant="outline" className="border-orange-500 text-orange-600">
                              Verify Student Status
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Promo Code</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex space-x-2">
                            <input 
                              type="text" 
                              placeholder="Enter promo code"
                              className="flex-1 p-3 border border-gray-300 rounded text-black"
                            />
                            <Button className="bg-black text-white">
                              Apply
                            </Button>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black">Loyalty Program</h5>
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-yellow-800">Style Points Earned</span>
                                <span className="text-yellow-800 font-bold">
                                  +{Math.round(cartModalPost.totalOutfitValue * 0.05)} points
                                </span>
                              </div>
                              <div className="w-full bg-yellow-200 rounded-full h-2">
                                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                              </div>
                              <p className="text-xs text-yellow-700 mt-1">
                                235 more points until your next $25 reward
                              </p>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black">Referral Program</h5>
                            <div className="p-3 bg-pink-50 border border-pink-200 rounded">
                              <p className="text-sm text-pink-800 mb-3">
                                Refer a friend and you both get $25 off your next order
                              </p>
                              <div className="flex space-x-2">
                                <input 
                                  type="email" 
                                  placeholder="Friend's email"
                                  className="flex-1 p-2 border border-gray-300 rounded text-black text-sm"
                                />
                                <Button size="sm" className="bg-pink-600 text-white">
                                  Send
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black">Upcoming Sales</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Spring Sale</span>
                                <span className="font-medium text-black">March 20 (30% off)</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Weekend Flash Sale</span>
                                <span className="font-medium text-black">This Saturday (25% off)</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">Celebrity Collab Launch</span>
                                <span className="font-medium text-black">March 25 (40% off)</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Order Summary Tab */}
                <TabsContent value="summary" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          Order Details
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                            <h5 className="font-medium text-black mb-2">
                              Inspired by {cartModalPost.celebrityName}'s Look
                            </h5>
                            <p className="text-sm text-gray-600">
                              From {cartModalPost.platform} • {cartModalPost.detectedItems.length} items
                            </p>
                          </div>

                          <div className="space-y-3">
                            {cartModalPost.detectedItems.map((item, index) => (
                              <div key={item.id} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                <div className="flex items-center space-x-3">
                                  <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                                    <img 
                                      src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=100&h=100&fit=crop`}
                                      alt={item.productName}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div>
                                    <p className="font-medium text-black text-sm">{item.brand}</p>
                                    <p className="text-xs text-gray-600">{item.productName}</p>
                                    <p className="text-xs text-gray-500">Size: M • Qty: 1</p>
                                  </div>
                                </div>
                                <span className="font-medium text-black">${item.price}</span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="text-black">${cartModalPost.totalOutfitValue.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="text-green-600 font-medium">FREE</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Tax</span>
                                <span className="text-black">${Math.round(cartModalPost.totalOutfitValue * 0.08)}</span>
                              </div>
                              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                                <span className="text-black">Total</span>
                                <span className="text-black">
                                  ${(cartModalPost.totalOutfitValue + Math.round(cartModalPost.totalOutfitValue * 0.08)).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Complete Purchase</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <h5 className="font-medium text-green-800 mb-2">Order Confirmation</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-green-700">Delivery Method:</span>
                                <span className="text-green-800 font-medium">Standard Shipping</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Payment Method:</span>
                                <span className="text-green-800 font-medium">Credit Card ending in 3456</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-green-700">Estimated Delivery:</span>
                                <span className="text-green-800 font-medium">March 15-22, 2024</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" id="terms" className="text-black" />
                              <label htmlFor="terms" className="text-sm text-black">
                                I agree to the <a href="#" className="text-blue-600 underline">Terms & Conditions</a>
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" id="newsletter" className="text-black" />
                              <label htmlFor="newsletter" className="text-sm text-black">
                                Subscribe to style updates and exclusive offers
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" id="celebrity-updates" className="text-black" />
                              <label htmlFor="celebrity-updates" className="text-sm text-black">
                                Get notified when {cartModalPost.celebrityName} wears new looks
                              </label>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <Button className="w-full bg-green-600 text-white text-lg py-4">
                              <CreditCard className="w-5 h-5 mr-2" />
                              Complete Purchase
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <ArrowLeft className="w-4 h-4 mr-2" />
                              Continue Shopping
                            </Button>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Shield className="w-4 h-4" />
                              <span>Secure checkout protected by SSL encryption</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewModalPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Eye className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Quick View</h2>
                  <p className="text-gray-600">Preview items from {quickViewModalPost.celebrityName}'s look</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setQuickViewModalPost(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="product-details" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="product-details" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Product Details
                  </TabsTrigger>
                  <TabsTrigger value="visual-gallery" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Visual Gallery
                  </TabsTrigger>
                  <TabsTrigger value="size-availability" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Size & Availability
                  </TabsTrigger>
                  <TabsTrigger value="customer-reviews" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Customer Reviews
                  </TabsTrigger>
                  <TabsTrigger value="styling-tips" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Styling Tips
                  </TabsTrigger>
                  <TabsTrigger value="similar-products" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Similar Products
                  </TabsTrigger>
                </TabsList>

                {/* Product Details Tab */}
                <TabsContent value="product-details" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <ShoppingBag className="w-5 h-5 mr-2" />
                          Product Overview
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          <img 
                            src={quickViewModalPost.imageUrl}
                            alt={`${quickViewModalPost.celebrityName}'s outfit`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="text-center">
                            <h4 className="text-xl font-bold text-black">{quickViewModalPost.celebrityName}'s Look</h4>
                            <p className="text-gray-600">From {quickViewModalPost.platform} • {quickViewModalPost.timestamp.toLocaleDateString()}</p>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-2 border border-gray-200 rounded">
                              <Heart className="w-4 h-4 mx-auto mb-1 text-red-500" />
                              <p className="text-sm text-gray-600">Likes</p>
                              <p className="font-bold text-black">{quickViewModalPost.engagement.likes.toLocaleString()}</p>
                            </div>
                            <div className="p-2 border border-gray-200 rounded">
                              <MessageCircle className="w-4 h-4 mx-auto mb-1 text-blue-500" />
                              <p className="text-sm text-gray-600">Comments</p>
                              <p className="font-bold text-black">{quickViewModalPost.engagement.comments.toLocaleString()}</p>
                            </div>
                            <div className="p-2 border border-gray-200 rounded">
                              <Share2 className="w-4 h-4 mx-auto mb-1 text-green-500" />
                              <p className="text-sm text-gray-600">Shares</p>
                              <p className="font-bold text-black">{quickViewModalPost.engagement.shares.toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Detected Items</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="max-h-96 overflow-y-auto space-y-4">
                          {quickViewModalPost.detectedItems.map((item, index) => (
                            <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                              <div className="flex items-start space-x-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                                  <img 
                                    src={`https://images.unsplash.com/photo-${1500000000000 + index}?w=150&h=150&fit=crop`}
                                    alt={item.productName}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h5 className="font-medium text-black">{item.brand}</h5>
                                  <p className="text-sm text-gray-600 mb-2">{item.productName}</p>
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-lg font-bold text-black">${item.price}</span>
                                    <Badge className="bg-blue-100 text-blue-800">{item.confidence}% match</Badge>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xs text-gray-600">Category:</span>
                                    <Badge className="bg-gray-100 text-gray-800 text-xs">{item.category}</Badge>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="pt-4 border-t border-gray-200">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-medium text-black">Total Look Value:</span>
                            <span className="text-2xl font-bold text-black">${quickViewModalPost.totalOutfitValue.toLocaleString()}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button 
                              className="bg-black text-white"
                              onClick={() => setCartModalPost(quickViewModalPost)}
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button 
                              variant="outline" 
                              className="border-black text-black"
                              onClick={() => setWishlistModalPost(quickViewModalPost)}
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              Save Look
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Visual Gallery Tab */}
                <TabsContent value="visual-gallery" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Image className="w-5 h-5 mr-2" />
                          Celebrity Photos
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          {Array.from({length: 8}, (_, index) => (
                            <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                              <img 
                                src={`https://images.unsplash.com/photo-${1600000000000 + index * 50}?w=300&h=300&fit=crop`}
                                alt={`${quickViewModalPost.celebrityName} outfit angle ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                          <h5 className="font-medium text-blue-800 mb-2">360° View Available</h5>
                          <p className="text-sm text-blue-700">See this outfit from all angles with our interactive viewer</p>
                          <Button size="sm" className="mt-2 bg-blue-600 text-white">
                            <Video className="w-4 h-4 mr-2" />
                            Launch 360° Viewer
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Product Close-ups</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {quickViewModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <h5 className="font-medium text-black">{item.brand} {item.productName}</h5>
                              <Badge className="bg-green-100 text-green-800 text-xs">{item.confidence}% match</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                              {Array.from({length: 3}, (_, imgIndex) => (
                                <div key={imgIndex} className="aspect-square bg-gray-100 rounded overflow-hidden">
                                  <img 
                                    src={`https://images.unsplash.com/photo-${1500000000000 + index + imgIndex * 25}?w=200&h=200&fit=crop`}
                                    alt={`${item.productName} detail ${imgIndex + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Available Colors:</span>
                              <div className="flex space-x-1">
                                {['bg-black', 'bg-gray-400', 'bg-red-500', 'bg-blue-500'].map((color, colorIndex) => (
                                  <div key={colorIndex} className={`w-4 h-4 rounded-full ${color} border border-gray-300`}></div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Size & Availability Tab */}
                <TabsContent value="size-availability" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Size Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {quickViewModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="font-medium text-black">{item.brand} {item.productName}</h5>
                              <span className="text-lg font-bold text-black">${item.price}</span>
                            </div>
                            
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-2">Available Sizes</label>
                                <div className="flex flex-wrap gap-2">
                                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                    <button
                                      key={size}
                                      className={`px-3 py-2 border rounded text-sm font-medium ${
                                        ['XS', 'XXL'].includes(size) 
                                          ? 'border-gray-300 text-gray-400 bg-gray-50' 
                                          : 'border-black text-black bg-white'
                                      }`}
                                      disabled={['XS', 'XXL'].includes(size)}
                                    >
                                      {size}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Stock Status:</span>
                                  <span className="text-green-600 font-medium">In Stock</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Shipping:</span>
                                  <span className="text-black font-medium">2-3 days</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Returns:</span>
                                  <span className="text-black font-medium">30 days</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Warranty:</span>
                                  <span className="text-black font-medium">1 year</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Retailer Availability</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {quickViewModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="space-y-3">
                            <h5 className="font-medium text-black border-b border-gray-200 pb-2">{item.productName}</h5>
                            <div className="space-y-2">
                              {[
                                { store: 'Official Brand Store', price: item.price, stock: 'In Stock', shipping: 'Free' },
                                { store: 'Nordstrom', price: item.price + 25, stock: 'Low Stock', shipping: 'Free over $89' },
                                { store: 'Saks Fifth Avenue', price: item.price - 50, stock: 'In Stock', shipping: '$15' },
                                { store: 'Net-a-Porter', price: item.price + 75, stock: 'In Stock', shipping: 'Free' }
                              ].map((retailer, retailerIndex) => (
                                <div key={retailerIndex} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="font-medium text-black text-sm">{retailer.store}</p>
                                      <div className="flex items-center space-x-3 text-xs text-gray-600 mt-1">
                                        <span className={`${retailer.stock === 'Low Stock' ? 'text-orange-600' : 'text-green-600'}`}>
                                          {retailer.stock}
                                        </span>
                                        <span>{retailer.shipping}</span>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <p className="font-bold text-black">${retailer.price}</p>
                                      <Button size="sm" variant="outline" className="border-black text-black text-xs mt-1">
                                        Visit Store
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Customer Reviews Tab */}
                <TabsContent value="customer-reviews" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Star className="w-5 h-5 mr-2" />
                          Review Summary
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {quickViewModalPost.detectedItems.map((item, index) => (
                          <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="font-medium text-black">{item.brand} {item.productName}</h5>
                              <div className="flex items-center space-x-2">
                                <div className="flex text-yellow-400">
                                  {Array.from({length: 5}, (_, starIndex) => (
                                    <Star key={starIndex} className="w-4 h-4 fill-current" />
                                  ))}
                                </div>
                                <span className="font-bold text-black">4.8</span>
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              <div className="grid grid-cols-5 gap-2 text-sm">
                                {[5, 4, 3, 2, 1].map((rating) => (
                                  <div key={rating} className="flex items-center space-x-2">
                                    <span className="text-gray-600">{rating}★</span>
                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                      <div 
                                        className="bg-yellow-400 h-2 rounded-full" 
                                        style={{ width: `${rating === 5 ? 75 : rating === 4 ? 20 : rating === 3 ? 3 : rating === 2 ? 1 : 1}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs text-gray-500">{rating === 5 ? '892' : rating === 4 ? '234' : rating === 3 ? '45' : rating === 2 ? '12' : '8'}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                                <div className="p-2 bg-green-50 border border-green-200 rounded">
                                  <p className="font-medium text-green-800">Fit</p>
                                  <p className="text-green-700">True to Size</p>
                                </div>
                                <div className="p-2 bg-blue-50 border border-blue-200 rounded">
                                  <p className="font-medium text-blue-800">Quality</p>
                                  <p className="text-blue-700">Excellent</p>
                                </div>
                                <div className="p-2 bg-purple-50 border border-purple-200 rounded">
                                  <p className="font-medium text-purple-800">Comfort</p>
                                  <p className="text-purple-700">Very Good</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Recent Reviews</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                        {Array.from({length: 6}, (_, reviewIndex) => (
                          <div key={reviewIndex} className="p-3 border border-gray-200 rounded">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                                <div>
                                  <p className="font-medium text-black text-sm">Verified Buyer</p>
                                  <div className="flex text-yellow-400 text-xs">
                                    {Array.from({length: 5}, (_, starIndex) => (
                                      <Star key={starIndex} className="w-3 h-3 fill-current" />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <span className="text-xs text-gray-500">2 days ago</span>
                            </div>
                            <p className="text-sm text-gray-700 mb-2">
                              {reviewIndex === 0 ? "Perfect quality and exactly like the celebrity photo! The fit is true to size and the material feels premium." :
                               reviewIndex === 1 ? "Love this piece! Got so many compliments. Shipping was fast and packaging was beautiful." :
                               reviewIndex === 2 ? "Great investment piece. The quality justifies the price and it's versatile for different occasions." :
                               reviewIndex === 3 ? "Exactly what I expected from seeing it on the celebrity. The color is vibrant and fabric is luxurious." :
                               reviewIndex === 4 ? "Amazing quality but runs slightly small. I'd recommend sizing up if you prefer a relaxed fit." :
                               "Beautiful piece that looks exactly like in the celebrity photos. Worth every penny for the quality and style."}
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-gray-600">
                              <span>Size: M</span>
                              <span>Color: Black</span>
                              <span className="text-green-600">✓ Verified Purchase</span>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Styling Tips Tab */}
                <TabsContent value="styling-tips" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Sparkles className="w-5 h-5 mr-2" />
                          How {quickViewModalPost.celebrityName} Styled It
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                          <h5 className="font-medium text-purple-800 mb-3">Celebrity Styling Notes</h5>
                          <div className="space-y-2 text-sm">
                            <p className="text-purple-700">• Paired with minimal jewelry to let the outfit be the statement piece</p>
                            <p className="text-purple-700">• Chose nude heels to elongate the silhouette</p>
                            <p className="text-purple-700">• Added a structured blazer for a power-dressing effect</p>
                            <p className="text-purple-700">• Kept makeup natural with a bold red lip for contrast</p>
                            <p className="text-purple-700">• Hair styled in a sleek low bun to show off the neckline</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Occasion Styling Guide</h5>
                          <div className="grid gap-3">
                            {[
                              { occasion: 'Red Carpet Events', tips: 'Add statement jewelry and dramatic makeup for glamour' },
                              { occasion: 'Business Meetings', tips: 'Layer with a tailored blazer and classic pumps' },
                              { occasion: 'Date Night', tips: 'Pair with strappy heels and delicate accessories' },
                              { occasion: 'Casual Brunch', tips: 'Style with white sneakers and a denim jacket' }
                            ].map((guide) => (
                              <div key={guide.occasion} className="p-3 border border-gray-200 rounded">
                                <p className="font-medium text-black text-sm">{guide.occasion}</p>
                                <p className="text-xs text-gray-600 mt-1">{guide.tips}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Personalized Styling</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <h5 className="font-medium text-blue-800 mb-3">AI Styling Assistant</h5>
                          <p className="text-sm text-blue-700 mb-3">Get personalized styling recommendations based on your body type, style preferences, and occasion</p>
                          <div className="space-y-2">
                            <select className="w-full p-2 border border-gray-300 rounded text-black text-sm">
                              <option>Select your body type</option>
                              <option>Hourglass</option>
                              <option>Pear</option>
                              <option>Apple</option>
                              <option>Rectangle</option>
                              <option>Inverted Triangle</option>
                            </select>
                            <select className="w-full p-2 border border-gray-300 rounded text-black text-sm">
                              <option>Select occasion</option>
                              <option>Work/Professional</option>
                              <option>Casual/Weekend</option>
                              <option>Date Night</option>
                              <option>Special Event</option>
                              <option>Travel</option>
                            </select>
                            <Button size="sm" className="w-full bg-blue-600 text-white">
                              Get Styling Tips
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Accessory Recommendations</h5>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { category: 'Jewelry', items: ['Gold chain necklace', 'Statement earrings', 'Delicate bracelet'] },
                              { category: 'Shoes', items: ['Pointed toe pumps', 'Ankle boots', 'White sneakers'] },
                              { category: 'Bags', items: ['Structured handbag', 'Crossbody bag', 'Evening clutch'] },
                              { category: 'Outerwear', items: ['Blazer', 'Leather jacket', 'Trench coat'] }
                            ].map((category) => (
                              <div key={category.category} className="p-3 border border-gray-200 rounded">
                                <p className="font-medium text-black text-sm mb-2">{category.category}</p>
                                <ul className="space-y-1">
                                  {category.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="text-xs text-gray-600 flex items-center">
                                      <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Similar Products Tab */}
                <TabsContent value="similar-products" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Target className="w-5 h-5 mr-2" />
                          Alternative Options
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          {['Similar Style', 'Lower Price Range', 'Premium Alternatives'].map((category, categoryIndex) => (
                            <div key={category} className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h5 className="font-medium text-black">{category}</h5>
                                <Badge className={`${
                                  categoryIndex === 0 ? 'bg-blue-100 text-blue-800' :
                                  categoryIndex === 1 ? 'bg-green-100 text-green-800' :
                                  'bg-purple-100 text-purple-800'
                                }`}>
                                  {categoryIndex === 0 ? 'Same Style' : categoryIndex === 1 ? 'Budget' : 'Luxury'}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-3 gap-3">
                                {quickViewModalPost.detectedItems.slice(0, 3).map((item, index) => (
                                  <div key={`${category}-${index}`} className="space-y-2">
                                    <div className="aspect-square bg-gray-100 rounded overflow-hidden">
                                      <img 
                                        src={`https://images.unsplash.com/photo-${1500000000000 + index + categoryIndex * 75}?w=150&h=150&fit=crop`}
                                        alt={`${category} alternative`}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div className="text-center">
                                      <p className="text-xs font-medium text-black">
                                        {categoryIndex === 0 ? 'Similar Brand' : categoryIndex === 1 ? 'Affordable Option' : 'Premium Designer'}
                                      </p>
                                      <p className="text-xs text-gray-600">
                                        ${categoryIndex === 0 ? Math.round(item.price * 1.1) : 
                                          categoryIndex === 1 ? Math.round(item.price * 0.4) : 
                                          Math.round(item.price * 2.5)}
                                      </p>
                                      <Button size="sm" variant="outline" className="border-black text-black text-xs mt-1">
                                        View
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Complete the Look</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                          <h5 className="font-medium text-orange-800 mb-2">Frequently Bought Together</h5>
                          <p className="text-sm text-orange-700">Items that other customers purchased with this look</p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { name: 'Gold Chain Necklace', price: 295, discount: 15 },
                            { name: 'Pointed Toe Pumps', price: 650, discount: 20 },
                            { name: 'Structured Handbag', price: 1250, discount: 10 },
                            { name: 'Silk Scarf', price: 180, discount: 25 }
                          ].map((accessory, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                                  <img 
                                    src={`https://images.unsplash.com/photo-${1550000000000 + index * 100}?w=100&h=100&fit=crop`}
                                    alt={accessory.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div>
                                  <p className="font-medium text-black text-sm">{accessory.name}</p>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-bold text-black">${accessory.price}</span>
                                    <Badge className="bg-red-100 text-red-800 text-xs">{accessory.discount}% off</Badge>
                                  </div>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                Add
                              </Button>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-medium text-black">Bundle Savings:</span>
                            <span className="text-lg font-bold text-green-600">Save $485</span>
                          </div>
                          <Button className="w-full bg-green-600 text-white">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Add All to Cart
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Product Details Modal */}
      {productDetailsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <ShoppingBag className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Product Details</h2>
                  <p className="text-gray-600">
                    {productDetailsModal.tier} alternative from {productDetailsModal.post.celebrityName}'s look
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setProductDetailsModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="overview" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="specifications" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Specifications
                  </TabsTrigger>
                  <TabsTrigger value="sizing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Sizing & Fit
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Customer Reviews
                  </TabsTrigger>
                  <TabsTrigger value="styling" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Styling Guide
                  </TabsTrigger>
                  <TabsTrigger value="purchase" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Purchase Options
                  </TabsTrigger>
                </TabsList>

                {(() => {
                  const originalItem = productDetailsModal.post.detectedItems[productDetailsModal.itemIndex];
                  const tierIndex = ['Premium Tier', 'Mid-Range Options', 'Budget-Friendly'].indexOf(productDetailsModal.tier);
                  const priceMultiplier = tierIndex === 0 ? 2 : tierIndex === 1 ? 0.6 : 0.3;
                  const adjustedPrice = Math.round(originalItem.price * priceMultiplier);
                  const brandType = tierIndex === 0 ? 'Premium Designer' : tierIndex === 1 ? 'Contemporary' : 'Accessible';
                  const brandName = tierIndex === 0 ? 'Luxury Brand' : tierIndex === 1 ? 'Mid-Tier Brand' : 'Affordable Brand';

                  return (
                    <>
                      {/* Overview Tab */}
                      <TabsContent value="overview" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Star className="w-5 h-5 mr-2" />
                                Product Information
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                                <img 
                                  src={`https://images.unsplash.com/photo-${1500000000000 + productDetailsModal.itemIndex + tierIndex * 100}?w=400&h=400&fit=crop`}
                                  alt={`${brandType} ${originalItem.productName}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="text-2xl font-bold text-black">{brandType} {originalItem.productName}</h4>
                                  <p className="text-lg text-gray-600">{brandName}</p>
                                  <Badge className="bg-blue-100 text-blue-800 mt-2">{originalItem.category}</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-3xl font-bold text-black">${adjustedPrice}</span>
                                  <div className="flex items-center space-x-2">
                                    <Badge className="bg-green-100 text-green-800">{95 - tierIndex * 5}% similar</Badge>
                                    <Badge className="bg-purple-100 text-purple-800">In Stock</Badge>
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                  <Button 
                                    className="bg-black text-white"
                                    onClick={() => setCartModalPost(productDetailsModal.post)}
                                  >
                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                    Add to Cart
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    className="border-black text-black"
                                    onClick={() => setWishlistModalPost(productDetailsModal.post)}
                                  >
                                    <Heart className="w-4 h-4 mr-2" />
                                    Save
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Celebrity Inspiration</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                                <img 
                                  src={productDetailsModal.post.imageUrl}
                                  alt={`${productDetailsModal.post.celebrityName}'s outfit`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="space-y-3">
                                <div className="text-center">
                                  <h5 className="text-xl font-bold text-black">As seen on {productDetailsModal.post.celebrityName}</h5>
                                  <p className="text-gray-600">From {productDetailsModal.post.platform} • {productDetailsModal.post.timestamp.toLocaleDateString()}</p>
                                </div>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                  <div className="p-3 border border-gray-200 rounded">
                                    <Heart className="w-5 h-5 mx-auto mb-2 text-red-500" />
                                    <p className="text-sm text-gray-600">Likes</p>
                                    <p className="font-bold text-black">{productDetailsModal.post.engagement.likes.toLocaleString()}</p>
                                  </div>
                                  <div className="p-3 border border-gray-200 rounded">
                                    <MessageCircle className="w-5 h-5 mx-auto mb-2 text-blue-500" />
                                    <p className="text-sm text-gray-600">Comments</p>
                                    <p className="font-bold text-black">{productDetailsModal.post.engagement.comments.toLocaleString()}</p>
                                  </div>
                                  <div className="p-3 border border-gray-200 rounded">
                                    <Share2 className="w-5 h-5 mx-auto mb-2 text-green-500" />
                                    <p className="text-sm text-gray-600">Shares</p>
                                    <p className="font-bold text-black">{productDetailsModal.post.engagement.shares.toLocaleString()}</p>
                                  </div>
                                </div>
                                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                                  <h6 className="font-medium text-yellow-800 mb-2">Celebrity Style Match</h6>
                                  <p className="text-sm text-yellow-700">This {productDetailsModal.tier.toLowerCase()} alternative captures the essence of {productDetailsModal.post.celebrityName}'s original look at a {tierIndex === 0 ? 'luxury' : tierIndex === 1 ? 'mid-range' : 'budget-friendly'} price point.</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      {/* Specifications Tab */}
                      <TabsContent value="specifications" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Product Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="block text-sm font-medium text-black mb-1">Material</label>
                                    <p className="text-gray-700">
                                      {originalItem.category === 'Dress' ? 'Premium silk blend with cotton lining' :
                                       originalItem.category === 'Shoes' ? 'Genuine leather upper with rubber sole' :
                                       originalItem.category === 'Bag' ? 'High-quality vegan leather with gold hardware' :
                                       originalItem.category === 'Jacket' ? 'Wool blend with polyester lining' :
                                       'Premium fabric blend with comfort features'}
                                    </p>
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-black mb-1">Care Instructions</label>
                                    <p className="text-gray-700">
                                      {originalItem.category === 'Dress' ? 'Dry clean only, hang to dry' :
                                       originalItem.category === 'Shoes' ? 'Wipe clean with damp cloth' :
                                       originalItem.category === 'Bag' ? 'Spot clean only, avoid water exposure' :
                                       originalItem.category === 'Jacket' ? 'Professional dry cleaning recommended' :
                                       'Machine washable, tumble dry low'}
                                    </p>
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-black mb-1">Country of Origin</label>
                                    <p className="text-gray-700">{tierIndex === 0 ? 'Made in Italy' : tierIndex === 1 ? 'Made in Portugal' : 'Made in Vietnam'}</p>
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-black mb-1">Brand Heritage</label>
                                    <p className="text-gray-700">
                                      {tierIndex === 0 ? 'Luxury fashion house established 1950' :
                                       tierIndex === 1 ? 'Contemporary brand founded 2010' :
                                       'Modern accessible fashion since 2018'}
                                    </p>
                                  </div>
                                </div>

                                <div className="border-t border-gray-200 pt-4">
                                  <h5 className="font-medium text-black mb-3">Key Features</h5>
                                  <div className="grid grid-cols-2 gap-2">
                                    {[
                                      'Premium construction',
                                      'Attention to detail',
                                      'Versatile styling',
                                      'Quality materials',
                                      'Comfortable fit',
                                      'Timeless design',
                                      'Easy care',
                                      'Durable construction'
                                    ].map((feature, index) => (
                                      <div key={index} className="flex items-center space-x-2">
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Technical Specifications</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-4">
                                <div>
                                  <h5 className="font-medium text-black mb-3">Measurements (Size M)</h5>
                                  <div className="grid grid-cols-2 gap-3 text-sm">
                                    {(originalItem.category === 'Dress' ? 
                                      [
                                        { label: 'Length', value: '38 inches' },
                                        { label: 'Bust', value: '36 inches' },
                                        { label: 'Waist', value: '28 inches' },
                                        { label: 'Hips', value: '38 inches' }
                                      ] :
                                     originalItem.category === 'Shoes' ?
                                      [
                                        { label: 'Heel Height', value: '3.5 inches' },
                                        { label: 'Platform', value: '0.5 inches' },
                                        { label: 'Toe Shape', value: 'Pointed' },
                                        { label: 'Closure', value: 'Buckle strap' }
                                      ] :
                                     originalItem.category === 'Bag' ?
                                      [
                                        { label: 'Width', value: '12 inches' },
                                        { label: 'Height', value: '8 inches' },
                                        { label: 'Depth', value: '4 inches' },
                                        { label: 'Strap Drop', value: '22 inches' }
                                      ] :
                                      [
                                        { label: 'Chest', value: '40 inches' },
                                        { label: 'Length', value: '26 inches' },
                                        { label: 'Sleeve', value: '25 inches' },
                                        { label: 'Shoulder', value: '18 inches' }
                                      ]
                                    ).map((measurement) => (
                                      <div key={measurement.label} className="flex justify-between">
                                        <span className="text-gray-600">{measurement.label}:</span>
                                        <span className="text-black font-medium">{measurement.value}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h5 className="font-medium text-black mb-3">Available Colors</h5>
                                  <div className="flex space-x-2">
                                    {['bg-black', 'bg-gray-400', 'bg-white', 'bg-red-500', 'bg-blue-500', 'bg-green-500'].map((color, index) => (
                                      <div key={index} className={`w-8 h-8 rounded-full ${color} border-2 border-gray-300 cursor-pointer ${color === 'bg-white' ? 'border-gray-400' : ''}`}></div>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h5 className="font-medium text-black mb-3">Sustainability</h5>
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      <Leaf className="w-4 h-4 text-green-500" />
                                      <span className="text-sm text-gray-700">Eco-friendly materials</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Recycle className="w-4 h-4 text-green-500" />
                                      <span className="text-sm text-gray-700">Sustainable production</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Shield className="w-4 h-4 text-green-500" />
                                      <span className="text-sm text-gray-700">Ethical sourcing</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      {/* Sizing & Fit Tab */}
                      <TabsContent value="sizing" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Size Guide</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                  <thead>
                                    <tr className="border-b border-gray-200">
                                      <th className="text-left p-2 text-black">Size</th>
                                      <th className="text-left p-2 text-black">US</th>
                                      <th className="text-left p-2 text-black">EU</th>
                                      <th className="text-left p-2 text-black">UK</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {(originalItem.category === 'Shoes' ? [
                                      { size: '5', us: '5', eu: '35', uk: '2.5' },
                                      { size: '6', us: '6', eu: '36', uk: '3.5' },
                                      { size: '7', us: '7', eu: '37', uk: '4.5' },
                                      { size: '8', us: '8', eu: '38', uk: '5.5' },
                                      { size: '9', us: '9', eu: '39', uk: '6.5' }
                                    ] : [
                                      { size: 'XS', us: '0-2', eu: '32-34', uk: '4-6' },
                                      { size: 'S', us: '4-6', eu: '36-38', uk: '8-10' },
                                      { size: 'M', us: '8-10', eu: '40-42', uk: '12-14' },
                                      { size: 'L', us: '12-14', eu: '44-46', uk: '16-18' },
                                      { size: 'XL', us: '16-18', eu: '48-50', uk: '20-22' }
                                    ]).map((sizeInfo) => (
                                      <tr key={sizeInfo.size} className="border-b border-gray-100">
                                        <td className="p-2 font-medium text-black">{sizeInfo.size}</td>
                                        <td className="p-2 text-gray-600">{sizeInfo.us}</td>
                                        <td className="p-2 text-gray-600">{sizeInfo.eu}</td>
                                        <td className="p-2 text-gray-600">{sizeInfo.uk}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>

                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800 mb-2">Fit Recommendation</h6>
                                <p className="text-sm text-blue-700">
                                  Based on customer feedback, this item runs true to size. We recommend ordering your usual size.
                                </p>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Fit & Styling</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-4">
                                <div>
                                  <h5 className="font-medium text-black mb-3">Fit Analysis</h5>
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="p-3 border border-gray-200 rounded text-center">
                                      <p className="text-sm font-medium text-black">Fit Type</p>
                                      <p className="text-lg font-bold text-black">
                                        {originalItem.category === 'Dress' ? 'Fitted' :
                                         originalItem.category === 'Shoes' ? 'True to Size' :
                                         originalItem.category === 'Bag' ? 'Spacious' :
                                         'Regular'}
                                      </p>
                                    </div>
                                    <div className="p-3 border border-gray-200 rounded text-center">
                                      <p className="text-sm font-medium text-black">Length</p>
                                      <p className="text-lg font-bold text-black">
                                        {originalItem.category === 'Dress' ? 'Midi' :
                                         originalItem.category === 'Jacket' ? 'Regular' :
                                         'Standard'}
                                      </p>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h5 className="font-medium text-black mb-3">Body Type Recommendations</h5>
                                  <div className="space-y-2">
                                    {[
                                      { type: 'Hourglass', rating: 5, note: 'Perfect fit, accentuates curves beautifully' },
                                      { type: 'Pear', rating: 4, note: 'Great choice, balances proportions well' },
                                      { type: 'Apple', rating: 4, note: 'Flattering silhouette, creates defined waist' },
                                      { type: 'Rectangle', rating: 3, note: 'Good fit, consider adding a belt for shape' }
                                    ].map((rec) => (
                                      <div key={rec.type} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                                        <div>
                                          <p className="font-medium text-black text-sm">{rec.type}</p>
                                          <p className="text-xs text-gray-600">{rec.note}</p>
                                        </div>
                                        <div className="flex">
                                          {Array.from({length: 5}, (_, index) => (
                                            <Star key={index} className={`w-4 h-4 ${index < rec.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="p-3 bg-green-50 border border-green-200 rounded">
                                  <h6 className="font-medium text-green-800 mb-2">Style Tip</h6>
                                  <p className="text-sm text-green-700">
                                    {originalItem.category === 'Dress' ? 'Pair with statement accessories for evening or keep minimal for day wear.' :
                                     originalItem.category === 'Shoes' ? 'Perfect for both professional and casual settings.' :
                                     originalItem.category === 'Bag' ? 'Versatile enough for day to night transitions.' :
                                     'Layer over basics or wear as a statement piece.'}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      {/* Customer Reviews Tab */}
                      <TabsContent value="reviews" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Star className="w-5 h-5 mr-2" />
                                Customer Rating Summary
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="text-center pb-4 border-b border-gray-200">
                                <div className="flex items-center justify-center space-x-2 mb-2">
                                  <div className="flex text-yellow-400">
                                    {Array.from({length: 5}, (_, index) => (
                                      <Star key={index} className="w-6 h-6 fill-current" />
                                    ))}
                                  </div>
                                  <span className="text-2xl font-bold text-black">4.7</span>
                                </div>
                                <p className="text-gray-600">Based on 284 verified reviews</p>
                              </div>

                              <div className="space-y-3">
                                {[5, 4, 3, 2, 1].map((rating) => (
                                  <div key={rating} className="flex items-center space-x-3">
                                    <span className="text-sm text-gray-600 w-8">{rating}★</span>
                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                      <div 
                                        className="bg-yellow-400 h-2 rounded-full" 
                                        style={{ width: `${rating === 5 ? 68 : rating === 4 ? 22 : rating === 3 ? 7 : rating === 2 ? 2 : 1}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-sm text-gray-500 w-8">
                                      {rating === 5 ? '193' : rating === 4 ? '62' : rating === 3 ? '20' : rating === 2 ? '6' : '3'}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-200">
                                <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                                  <p className="font-medium text-green-800">Quality</p>
                                  <div className="flex justify-center mt-1">
                                    {Array.from({length: 5}, (_, index) => (
                                      <Star key={index} className="w-3 h-3 text-yellow-400 fill-current" />
                                    ))}
                                  </div>
                                </div>
                                <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                                  <p className="font-medium text-blue-800">Fit</p>
                                  <div className="flex justify-center mt-1">
                                    {Array.from({length: 4}, (_, index) => (
                                      <Star key={index} className="w-3 h-3 text-yellow-400 fill-current" />
                                    ))}
                                    <Star className="w-3 h-3 text-gray-300" />
                                  </div>
                                </div>
                                <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                                  <p className="font-medium text-purple-800">Value</p>
                                  <div className="flex justify-center mt-1">
                                    {Array.from({length: 4}, (_, index) => (
                                      <Star key={index} className="w-3 h-3 text-yellow-400 fill-current" />
                                    ))}
                                    <Star className="w-3 h-3 text-gray-300" />
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Recent Reviews</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                              {Array.from({length: 6}, (_, reviewIndex) => (
                                <div key={reviewIndex} className="p-4 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                        <User className="w-5 h-5 text-gray-600" />
                                      </div>
                                      <div>
                                        <p className="font-medium text-black">Verified Buyer</p>
                                        <div className="flex text-yellow-400">
                                          {Array.from({length: 5}, (_, starIndex) => (
                                            <Star key={starIndex} className="w-3 h-3 fill-current" />
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                    <span className="text-xs text-gray-500">{reviewIndex + 1} days ago</span>
                                  </div>
                                  <p className="text-sm text-gray-700 mb-3">
                                    {reviewIndex === 0 ? "Absolutely love this piece! The quality exceeded my expectations and it fits exactly like the celebrity photo. Worth every penny." :
                                     reviewIndex === 1 ? "Perfect addition to my wardrobe. The material feels premium and the color is exactly as shown. Fast shipping too!" :
                                     reviewIndex === 2 ? "Great alternative to the designer version. You really can't tell the difference and I've gotten so many compliments." :
                                     reviewIndex === 3 ? "Fits true to size and the construction is solid. This brand consistently delivers quality at this price point." :
                                     reviewIndex === 4 ? "Exactly what I was looking for! Matches the celebrity look perfectly and arrived quickly. Highly recommend." :
                                     "Beautiful piece that photographs well and feels luxurious. The attention to detail is impressive for the price."}
                                  </p>
                                  <div className="flex items-center space-x-4 text-xs text-gray-600">
                                    <span>Size: M</span>
                                    <span>Color: Black</span>
                                    <span className="text-green-600">✓ Verified Purchase</span>
                                  </div>
                                  <div className="flex items-center space-x-2 mt-2">
                                    <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                      Helpful
                                    </Button>
                                    <span className="text-xs text-gray-500">{Math.floor(Math.random() * 15) + 1} people found this helpful</span>
                                  </div>
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      {/* Styling Guide Tab */}
                      <TabsContent value="styling" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Sparkles className="w-5 h-5 mr-2" />
                                Celebrity Styling Inspiration
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                                <h5 className="font-medium text-purple-800 mb-3">How {productDetailsModal.post.celebrityName} Styled It</h5>
                                <div className="space-y-2 text-sm">
                                  <p className="text-purple-700">• Kept accessories minimal to let the piece be the focal point</p>
                                  <p className="text-purple-700">• Paired with neutral tones to create a cohesive look</p>
                                  <p className="text-purple-700">• Added structured elements for a polished finish</p>
                                  <p className="text-purple-700">• Chose complementary colors for a sophisticated palette</p>
                                  <p className="text-purple-700">• Maintained clean lines throughout the entire outfit</p>
                                </div>
                              </div>

                              <div className="space-y-3">
                                <h5 className="font-medium text-black">Style It For Different Occasions</h5>
                                <div className="grid gap-3">
                                  {[
                                    { occasion: 'Work & Professional', styling: 'Pair with tailored pieces and classic accessories for workplace sophistication' },
                                    { occasion: 'Date Night', styling: 'Add statement jewelry and elegant heels for romantic evening appeal' },
                                    { occasion: 'Weekend Casual', styling: 'Style with relaxed pieces and comfortable footwear for effortless chic' },
                                    { occasion: 'Special Events', styling: 'Elevate with luxe accessories and dramatic makeup for memorable occasions' }
                                  ].map((guide) => (
                                    <div key={guide.occasion} className="p-3 border border-gray-200 rounded">
                                      <p className="font-medium text-black text-sm mb-1">{guide.occasion}</p>
                                      <p className="text-xs text-gray-600">{guide.styling}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Complete the Look</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                                <h5 className="font-medium text-orange-800 mb-2">Recommended Accessories</h5>
                                <p className="text-sm text-orange-700">Curated pieces that complement this item perfectly</p>
                              </div>

                              <div className="space-y-3">
                                {[
                                  { category: 'Jewelry', item: 'Delicate Gold Chain', price: 125, match: 95 },
                                  { category: 'Shoes', item: 'Classic Pointed Pumps', price: 245, match: 92 },
                                  { category: 'Bag', item: 'Structured Mini Bag', price: 180, match: 90 },
                                  { category: 'Outerwear', item: 'Tailored Blazer', price: 320, match: 88 }
                                ].map((accessory, index) => (
                                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                    <div className="flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                                        <img 
                                          src={`https://images.unsplash.com/photo-${1550000000000 + index * 150}?w=100&h=100&fit=crop`}
                                          alt={accessory.item}
                                          className="w-full h-full object-cover"
                                        />
                                      </div>
                                      <div>
                                        <p className="font-medium text-black text-sm">{accessory.item}</p>
                                        <p className="text-xs text-gray-600">{accessory.category}</p>
                                        <div className="flex items-center space-x-2 mt-1">
                                          <span className="text-sm font-bold text-black">${accessory.price}</span>
                                          <Badge className="bg-green-100 text-green-800 text-xs">{accessory.match}% match</Badge>
                                        </div>
                                      </div>
                                    </div>
                                    <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                      Add
                                    </Button>
                                  </div>
                                ))}
                              </div>

                              <div className="pt-4 border-t border-gray-200">
                                <div className="flex items-center justify-between mb-3">
                                  <span className="font-medium text-black">Complete Look Total:</span>
                                  <span className="text-xl font-bold text-black">${adjustedPrice + 870}</span>
                                </div>
                                <Button className="w-full bg-green-600 text-white">
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  Add All to Cart
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      {/* Purchase Options Tab */}
                      <TabsContent value="purchase" className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <CreditCard className="w-5 h-5 mr-2" />
                                Purchase Options
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-4">
                                <div className="p-4 border-2 border-black rounded-lg">
                                  <div className="flex items-center justify-between mb-3">
                                    <span className="text-xl font-bold text-black">${adjustedPrice}</span>
                                    <Badge className="bg-green-100 text-green-800">In Stock</Badge>
                                  </div>
                                  <div className="space-y-3">
                                    <div>
                                      <label className="block text-sm font-medium text-black mb-2">Size</label>
                                      <select className="w-full p-2 border border-gray-300 rounded text-black">
                                        <option>Select size</option>
                                        <option>XS</option>
                                        <option>S</option>
                                        <option>M</option>
                                        <option>L</option>
                                        <option>XL</option>
                                      </select>
                                    </div>
                                    <div>
                                      <label className="block text-sm font-medium text-black mb-2">Color</label>
                                      <div className="flex space-x-2">
                                        {['bg-black', 'bg-gray-400', 'bg-white', 'bg-red-500', 'bg-blue-500'].map((color, index) => (
                                          <button
                                            key={index}
                                            className={`w-8 h-8 rounded-full ${color} border-2 border-gray-300 ${color === 'bg-white' ? 'border-gray-400' : ''}`}
                                          ></button>
                                        ))}
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-sm font-medium text-black mb-2">Quantity</label>
                                      <select className="w-full p-2 border border-gray-300 rounded text-black">
                                        <option>1</option>
                                        <option>2</option>
                                        <option>3</option>
                                        <option>4</option>
                                        <option>5</option>
                                      </select>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <Button 
                                    className="bg-black text-white"
                                    onClick={() => setCartModalPost(productDetailsModal.post)}
                                  >
                                    <ShoppingCart className="w-4 h-4 mr-2" />
                                    Add to Cart
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    className="border-black text-black"
                                    onClick={() => setWishlistModalPost(productDetailsModal.post)}
                                  >
                                    <Heart className="w-4 h-4 mr-2" />
                                    Save
                                  </Button>
                                </div>

                                <Button className="w-full bg-blue-600 text-white">
                                  <CreditCard className="w-4 h-4 mr-2" />
                                  Buy Now
                                </Button>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-2 border-black">
                            <CardHeader>
                              <CardTitle className="text-black">Shipping & Returns</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-4">
                                <div className="p-3 bg-green-50 border border-green-200 rounded">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Truck className="w-4 h-4 text-green-600" />
                                    <span className="font-medium text-green-800">Free Shipping</span>
                                  </div>
                                  <p className="text-sm text-green-700">On orders over $75. Standard delivery 3-5 business days.</p>
                                </div>

                                <div className="space-y-3">
                                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                    <div className="flex items-center space-x-2">
                                      <Truck className="w-4 h-4 text-blue-500" />
                                      <span className="text-sm text-black">Standard Shipping</span>
                                    </div>
                                    <span className="font-medium text-black">Free</span>
                                  </div>
                                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                    <div className="flex items-center space-x-2">
                                      <Clock className="w-4 h-4 text-orange-500" />
                                      <span className="text-sm text-black">Express Shipping</span>
                                    </div>
                                    <span className="font-medium text-black">$15</span>
                                  </div>
                                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded">
                                    <div className="flex items-center space-x-2">
                                      <Star className="w-4 h-4 text-purple-500" />
                                      <span className="text-sm text-black">Next Day Delivery</span>
                                    </div>
                                    <span className="font-medium text-black">$25</span>
                                  </div>
                                </div>

                                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <RotateCcw className="w-4 h-4 text-blue-600" />
                                    <span className="font-medium text-blue-800">Easy Returns</span>
                                  </div>
                                  <p className="text-sm text-blue-700">30-day return policy. Free return shipping on exchanges.</p>
                                </div>

                                <div className="space-y-2 pt-2 border-t border-gray-200">
                                  <div className="flex items-center space-x-2">
                                    <Shield className="w-4 h-4 text-green-500" />
                                    <span className="text-sm text-gray-700">Secure payment processing</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                    <span className="text-sm text-gray-700">Authenticity guaranteed</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Award className="w-4 h-4 text-green-500" />
                                    <span className="text-sm text-gray-700">Customer satisfaction promise</span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>
                    </>
                  );
                })()}
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Template Usage Modal */}
      {templateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Copy className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Use Content Template</h2>
                  <p className="text-gray-600">
                    {templateModal.template.title} • {templateModal.post.celebrityName}'s Look
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setTemplateModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="preview" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="preview" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Template Preview
                  </TabsTrigger>
                  <TabsTrigger value="customize" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Customize Content
                  </TabsTrigger>
                  <TabsTrigger value="platforms" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Platform Specific
                  </TabsTrigger>
                  <TabsTrigger value="schedule" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Schedule & Timing
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Performance Insights
                  </TabsTrigger>
                  <TabsTrigger value="variations" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Template Variations
                  </TabsTrigger>
                </TabsList>

                {/* Template Preview Tab */}
                <TabsContent value="preview" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Eye className="w-5 h-5 mr-2" />
                          Live Preview
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300">
                          <div className="aspect-square bg-white rounded-lg overflow-hidden mb-4 border">
                            <img 
                              src={templateModal.post.imageUrl}
                              alt={`${templateModal.post.celebrityName}'s outfit preview`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                              <div className="p-4 w-full">
                                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                                  <p className="text-sm font-medium text-black mb-1">
                                    {templateModal.template.title.toLowerCase().includes('story') ? '🔥 Get the look!' : 
                                     templateModal.template.title.toLowerCase().includes('casual') ? '✨ Recreate this vibe' :
                                     templateModal.template.title.toLowerCase().includes('professional') ? '👔 Business chic inspiration' :
                                     '⭐ Celebrity style alert!'}
                                  </p>
                                  <p className="text-xs text-gray-600">
                                    Total look: ${templateModal.post.totalOutfitValue.toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="bg-white p-3 rounded border">
                              <h5 className="font-medium text-black mb-2">Generated Caption:</h5>
                              <p className="text-sm text-gray-700">{templateModal.template.template}</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                              <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                                <p className="text-lg font-bold text-blue-800">
                                  {Math.floor(Math.random() * 2000) + 500}
                                </p>
                                <p className="text-xs text-blue-600">Predicted Likes</p>
                              </div>
                              <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                                <p className="text-lg font-bold text-green-800">
                                  {Math.floor(Math.random() * 200) + 50}
                                </p>
                                <p className="text-xs text-green-600">Expected Shares</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-blue-600 text-white">
                            <Play className="w-4 h-4 mr-2" />
                            Post Now
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Template Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">Template Information</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Type:</span>
                                <span className="font-medium text-black">{templateModal.template.title}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Best for:</span>
                                <span className="font-medium text-black">
                                  {templateModal.template.title.toLowerCase().includes('story') ? 'Instagram Stories' : 
                                   templateModal.template.title.toLowerCase().includes('casual') ? 'Daily Posts' :
                                   templateModal.template.title.toLowerCase().includes('professional') ? 'LinkedIn/Business' :
                                   'All Platforms'}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Engagement Rate:</span>
                                <span className="font-medium text-green-600">
                                  {Math.floor(Math.random() * 5) + 6}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Success Score:</span>
                                <div className="flex items-center space-x-1">
                                  {Array.from({length: 5}, (_, index) => (
                                    <Star key={index} className={`w-3 h-3 ${index < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Template Features</h5>
                            <div className="space-y-2">
                              {[
                                'Auto-generated captions',
                                'Hashtag recommendations',
                                'Engagement optimization',
                                'Multi-platform formatting',
                                'Call-to-action inclusion',
                                'Brand mention automation'
                              ].map((feature, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <CheckCircle className="w-4 h-4 text-green-500" />
                                  <span className="text-sm text-gray-700">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Pro Tip</h6>
                            <p className="text-sm text-yellow-700">
                              This template performs 23% better when posted between 7-9 PM EST. Consider adding a personal touch to increase authenticity.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Customize Content Tab */}
                <TabsContent value="customize" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Settings className="w-5 h-5 mr-2" />
                          Content Customization
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Caption</label>
                            <textarea 
                              defaultValue={templateModal.template.template}
                              rows={4}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black resize-none"
                              placeholder="Edit your caption here..."
                            />
                            <p className="text-xs text-gray-500 mt-1">Characters: 142/280</p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Hashtags</label>
                            <input 
                              type="text" 
                              defaultValue="#OOTD #CelebrityStyle #Fashion #StyleInspo #Designer"
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                              placeholder="Add your hashtags..."
                            />
                            <div className="flex items-center justify-between mt-1">
                              <p className="text-xs text-gray-500">5 hashtags added</p>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                Suggest More
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Call to Action</label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Shop the look ➤</option>
                              <option>Get similar styles ➤</option>
                              <option>Recreate this outfit ➤</option>
                              <option>Find alternatives ➤</option>
                              <option>Style inspiration ➤</option>
                              <option>Custom CTA...</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Tone & Voice</label>
                            <div className="grid grid-cols-2 gap-2">
                              {['Casual', 'Professional', 'Trendy', 'Inspirational', 'Informative', 'Playful'].map((tone) => (
                                <button
                                  key={tone}
                                  className={`p-2 text-xs border rounded ${tone === 'Trendy' ? 'bg-blue-100 border-blue-300 text-blue-800' : 'border-gray-300 text-gray-700'}`}
                                >
                                  {tone}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Visual Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Image Overlays</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Price tags on items</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Brand watermarks</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Celebrity credit</span>
                                <div className="w-12 h-6 bg-green-600 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Your username</span>
                                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                                  <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Layout Options</h5>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="p-3 border-2 border-blue-500 rounded cursor-pointer bg-blue-50">
                                <div className="w-full h-16 bg-gray-300 rounded mb-2"></div>
                                <p className="text-xs text-center text-black">Single Image</p>
                              </div>
                              <div className="p-3 border border-gray-300 rounded cursor-pointer">
                                <div className="grid grid-cols-2 gap-1 h-16 mb-2">
                                  <div className="bg-gray-300 rounded"></div>
                                  <div className="bg-gray-300 rounded"></div>
                                  <div className="bg-gray-300 rounded"></div>
                                  <div className="bg-gray-300 rounded"></div>
                                </div>
                                <p className="text-xs text-center text-black">Collage</p>
                              </div>
                              <div className="p-3 border border-gray-300 rounded cursor-pointer">
                                <div className="w-full h-16 bg-gradient-to-r from-gray-300 to-gray-200 rounded mb-2"></div>
                                <p className="text-xs text-center text-black">Carousel</p>
                              </div>
                              <div className="p-3 border border-gray-300 rounded cursor-pointer">
                                <div className="w-full h-16 bg-gray-300 rounded-full mb-2"></div>
                                <p className="text-xs text-center text-black">Story Format</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Color Theme</h5>
                            <div className="flex space-x-2">
                              {[
                                { name: 'Classic', colors: ['bg-black', 'bg-white'] },
                                { name: 'Vibrant', colors: ['bg-pink-500', 'bg-purple-500'] },
                                { name: 'Earth', colors: ['bg-amber-600', 'bg-green-600'] },
                                { name: 'Ocean', colors: ['bg-blue-500', 'bg-teal-500'] }
                              ].map((theme, index) => (
                                <div key={theme.name} className={`p-2 border rounded cursor-pointer ${index === 0 ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                  <div className="flex space-x-1 mb-1">
                                    {theme.colors.map((color, colorIndex) => (
                                      <div key={colorIndex} className={`w-4 h-4 rounded ${color} ${color === 'bg-white' ? 'border border-gray-300' : ''}`}></div>
                                    ))}
                                  </div>
                                  <p className="text-xs text-center text-black">{theme.name}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Platform Specific Tab */}
                <TabsContent value="platforms" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Globe className="w-5 h-5 mr-2" />
                          Platform Optimization
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          {[
                            {
                              platform: 'Instagram',
                              icon: <SiInstagram className="w-6 h-6 text-pink-600" />,
                              format: 'Square (1:1)',
                              bestTime: '7:30 PM EST',
                              hashtagsLimit: 30,
                              captionLimit: 2200,
                              engagement: '4.2%'
                            },
                            {
                              platform: 'TikTok',
                              icon: <SiTiktok className="w-6 h-6 text-black" />,
                              format: 'Vertical (9:16)',
                              bestTime: '6:00 PM EST',
                              hashtagsLimit: 100,
                              captionLimit: 300,
                              engagement: '8.1%'
                            },
                            {
                              platform: 'Pinterest',
                              icon: <SiPinterest className="w-6 h-6 text-red-600" />,
                              format: 'Vertical (2:3)',
                              bestTime: '8:00 PM EST',
                              hashtagsLimit: 20,
                              captionLimit: 500,
                              engagement: '2.8%'
                            },
                            {
                              platform: 'Facebook',
                              icon: <SiFacebook className="w-6 h-6 text-blue-600" />,
                              format: 'Landscape (16:9)',
                              bestTime: '1:00 PM EST',
                              hashtagsLimit: 10,
                              captionLimit: 63206,
                              engagement: '1.9%'
                            }
                          ].map((plat) => (
                            <div key={plat.platform} className="p-4 border border-gray-200 rounded-lg">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  {plat.icon}
                                  <div>
                                    <h5 className="font-medium text-black">{plat.platform}</h5>
                                    <p className="text-xs text-gray-600">Avg. engagement: {plat.engagement}</p>
                                  </div>
                                </div>
                                <Button size="sm" variant="outline" className="border-black text-black text-xs">
                                  Optimize
                                </Button>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                  <p className="text-gray-600 text-xs">Format:</p>
                                  <p className="font-medium text-black">{plat.format}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600 text-xs">Best time:</p>
                                  <p className="font-medium text-black">{plat.bestTime}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600 text-xs">Hashtags:</p>
                                  <p className="font-medium text-black">Max {plat.hashtagsLimit}</p>
                                </div>
                                <div>
                                  <p className="text-gray-600 text-xs">Caption:</p>
                                  <p className="font-medium text-black">{plat.captionLimit > 1000 ? 'No limit' : `${plat.captionLimit} chars`}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Cross-Platform Strategy</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Recommended Posting Order</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">1</span>
                                  <SiInstagram className="w-4 h-4 text-pink-600" />
                                  <span className="text-sm text-black">Instagram</span>
                                </div>
                                <span className="text-xs text-gray-600">First (highest engagement)</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">2</span>
                                  <SiTiktok className="w-4 h-4 text-black" />
                                  <span className="text-sm text-black">TikTok</span>
                                </div>
                                <span className="text-xs text-gray-600">+30 min delay</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">3</span>
                                  <SiPinterest className="w-4 h-4 text-red-600" />
                                  <span className="text-sm text-black">Pinterest</span>
                                </div>
                                <span className="text-xs text-gray-600">+1 hour delay</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">4</span>
                                  <SiFacebook className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm text-black">Facebook</span>
                                </div>
                                <span className="text-xs text-gray-600">+2 hours delay</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Platform Variations</h5>
                            <div className="space-y-3">
                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Instagram Stories</span>
                                  <Badge className="bg-green-100 text-green-800 text-xs">Auto-adapt</Badge>
                                </div>
                                <p className="text-xs text-gray-600">Vertical format with price stickers and swipe-up link</p>
                              </div>
                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">TikTok Video</span>
                                  <Badge className="bg-yellow-100 text-yellow-800 text-xs">Requires edit</Badge>
                                </div>
                                <p className="text-xs text-gray-600">15-30s video with trending audio and text overlay</p>
                              </div>
                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Pinterest Pin</span>
                                  <Badge className="bg-green-100 text-green-800 text-xs">Auto-adapt</Badge>
                                </div>
                                <p className="text-xs text-gray-600">Rich pin with product details and shopping links</p>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-blue-600 text-white">
                            <Zap className="w-4 h-4 mr-2" />
                            Auto-Post to All Platforms
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Schedule & Timing Tab */}
                <TabsContent value="schedule" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Calendar className="w-5 h-5 mr-2" />
                          Smart Scheduling
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Optimal Posting Times</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Today (Monday)</span>
                                <span className="text-sm font-medium text-green-800">7:30 PM EST</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">This Week</span>
                                <span className="text-sm font-medium text-green-800">Wed 8:00 PM EST</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Peak Day</span>
                                <span className="text-sm font-medium text-green-800">Fri 7:00 PM EST</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Schedule Date & Time</label>
                            <div className="grid grid-cols-2 gap-3">
                              <input 
                                type="date" 
                                className="p-3 border border-gray-300 rounded-lg text-black"
                                defaultValue={new Date().toISOString().split('T')[0]}
                              />
                              <input 
                                type="time" 
                                className="p-3 border border-gray-300 rounded-lg text-black"
                                defaultValue="19:30"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Posting Frequency</label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Post once</option>
                              <option>Daily for 1 week</option>
                              <option>Weekly for 1 month</option>
                              <option>Custom schedule</option>
                            </select>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Time Zone Settings</h5>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Eastern Time (EST)</option>
                              <option>Pacific Time (PST)</option>
                              <option>Central Time (CST)</option>
                              <option>Mountain Time (MST)</option>
                              <option>GMT (London)</option>
                              <option>CET (Berlin)</option>
                            </select>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Auto-Repost Options</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="repost-stories" className="text-black" />
                                <label htmlFor="repost-stories" className="text-sm text-black">Repost to Stories after 24h</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="cross-post" className="text-black" />
                                <label htmlFor="cross-post" className="text-sm text-black">Cross-post to other platforms</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="peak-reminder" className="text-black" />
                                <label htmlFor="peak-reminder" className="text-sm text-black">Remind me during peak times</label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Content Calendar</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-3">This Week's Schedule</h5>
                            <div className="space-y-2">
                              {[
                                { day: 'Monday', content: 'Celebrity outfit analysis', status: 'posted' },
                                { day: 'Tuesday', content: 'Style inspiration', status: 'scheduled' },
                                { day: 'Wednesday', content: 'Budget alternatives', status: 'draft' },
                                { day: 'Thursday', content: 'Trending looks', status: 'idea' },
                                { day: 'Friday', content: 'Weekend styling', status: 'idea' }
                              ].map((item) => (
                                <div key={item.day} className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium text-black">{item.day}</p>
                                    <p className="text-xs text-gray-600">{item.content}</p>
                                  </div>
                                  <Badge className={
                                    item.status === 'posted' ? 'bg-green-100 text-green-800' :
                                    item.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                                    item.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                  }>
                                    {item.status}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Engagement Predictions</h5>
                            <div className="space-y-3">
                              <div className="grid grid-cols-3 gap-3">
                                <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                                  <p className="text-lg font-bold text-purple-800">2.4K</p>
                                  <p className="text-xs text-purple-600">Expected Likes</p>
                                </div>
                                <div className="text-center p-3 bg-orange-50 border border-orange-200 rounded">
                                  <p className="text-lg font-bold text-orange-800">340</p>
                                  <p className="text-xs text-orange-600">Expected Comments</p>
                                </div>
                                <div className="text-center p-3 bg-teal-50 border border-teal-200 rounded">
                                  <p className="text-lg font-bold text-teal-800">180</p>
                                  <p className="text-xs text-teal-600">Expected Shares</p>
                                </div>
                              </div>
                              
                              <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                                <h6 className="font-medium text-black mb-2">Optimal Windows</h6>
                                <div className="space-y-1 text-sm">
                                  <p className="text-gray-700">• Peak: 7:00-9:00 PM EST (40% higher engagement)</p>
                                  <p className="text-gray-700">• Good: 12:00-2:00 PM EST (standard engagement)</p>
                                  <p className="text-gray-700">• Avoid: 10:00 PM-6:00 AM EST (low activity)</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-green-600 text-white">
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule for Optimal Time
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Performance Insights Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2" />
                          Template Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">4.2%</span>
                              <p className="text-sm text-gray-600">Avg Engagement</p>
                            </div>
                            <div className="text-center p-3 border border-gray-200 rounded">
                              <span className="text-2xl font-bold text-black">1.8K</span>
                              <p className="text-sm text-gray-600">Uses This Month</p>
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Success Metrics</h6>
                            <div className="space-y-3">
                              {[
                                { metric: 'Engagement Rate', value: '4.2%', trend: '+12%', color: 'text-green-600' },
                                { metric: 'Click-through Rate', value: '2.8%', trend: '+8%', color: 'text-green-600' },
                                { metric: 'Share Rate', value: '1.3%', trend: '+5%', color: 'text-green-600' },
                                { metric: 'Save Rate', value: '3.1%', trend: '-2%', color: 'text-red-600' }
                              ].map((item) => (
                                <div key={item.metric} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{item.metric}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium text-black">{item.value}</span>
                                    <span className={`text-xs ${item.color}`}>{item.trend}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Platform Breakdown</h6>
                            <div className="space-y-2">
                              {[
                                { platform: 'Instagram', engagement: '5.1%', color: 'bg-pink-500' },
                                { platform: 'TikTok', engagement: '7.8%', color: 'bg-black' },
                                { platform: 'Pinterest', engagement: '2.4%', color: 'bg-red-500' },
                                { platform: 'Facebook', engagement: '1.9%', color: 'bg-blue-500' }
                              ].map((plat) => (
                                <div key={plat.platform} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className={`w-3 h-3 rounded ${plat.color}`}></div>
                                    <span className="text-sm text-black">{plat.platform}</span>
                                  </div>
                                  <span className="text-sm font-medium text-black">{plat.engagement}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Optimization Tip</h6>
                            <p className="text-sm text-yellow-700">
                              This template performs 23% better with fashion influencer content. Consider tagging relevant creators.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Audience Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h6 className="font-medium text-black mb-2">Demographics</h6>
                            <div className="space-y-3">
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-black">Age 18-24</span>
                                  <span className="text-sm text-gray-600">32%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '32%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-black">Age 25-34</span>
                                  <span className="text-sm text-gray-600">45%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-black">Age 35+</span>
                                  <span className="text-sm text-gray-600">23%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Interest Categories</h6>
                            <div className="space-y-2">
                              {[
                                { category: 'Fashion & Style', percentage: 89 },
                                { category: 'Celebrity Culture', percentage: 76 },
                                { category: 'Shopping', percentage: 68 },
                                { category: 'Beauty', percentage: 54 },
                                { category: 'Lifestyle', percentage: 43 }
                              ].map((interest) => (
                                <div key={interest.category} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{interest.category}</span>
                                  <span className="text-sm font-medium text-black">{interest.percentage}%</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h6 className="font-medium text-black mb-2">Peak Activity Hours</h6>
                            <div className="grid grid-cols-3 gap-2">
                              {[
                                { time: '12-2PM', activity: 'High' },
                                { time: '6-8PM', activity: 'Peak' },
                                { time: '9-11PM', activity: 'Good' }
                              ].map((slot) => (
                                <div key={slot.time} className="text-center p-2 border border-gray-200 rounded">
                                  <p className="text-xs font-medium text-black">{slot.time}</p>
                                  <p className={`text-xs ${
                                    slot.activity === 'Peak' ? 'text-green-600' :
                                    slot.activity === 'High' ? 'text-orange-600' : 'text-blue-600'
                                  }`}>{slot.activity}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h6 className="font-medium text-green-800 mb-2">Engagement Boost</h6>
                            <p className="text-sm text-green-700">
                              Posts using this template get 34% more engagement from your target audience.
                            </p>
                          </div>

                          <Button className="w-full bg-purple-600 text-white">
                            <Target className="w-4 h-4 mr-2" />
                            View Full Analytics
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Template Variations Tab */}
                <TabsContent value="variations" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Sparkles className="w-5 h-5 mr-2" />
                          Alternative Templates
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          {[
                            {
                              name: 'Casual Influencer',
                              description: 'Relaxed, friend-to-friend tone',
                              engagement: '4.8%',
                              template: `Just spotted ${templateModal.post.celebrityName} in this gorgeous look! 😍 The whole outfit is giving major vibes and I'm here for it!`,
                              color: 'bg-pink-50 border-pink-200'
                            },
                            {
                              name: 'Professional Curator',
                              description: 'Expert fashion analysis',
                              engagement: '3.9%',
                              template: `Fashion Analysis: ${templateModal.post.celebrityName}'s impeccable styling demonstrates the power of strategic layering and color coordination.`,
                              color: 'bg-blue-50 border-blue-200'
                            },
                            {
                              name: 'Budget-Conscious',
                              description: 'Focus on affordable alternatives',
                              engagement: '5.2%',
                              template: `Love ${templateModal.post.celebrityName}'s style but not the price tag? Here's how to recreate this look for less than $200!`,
                              color: 'bg-green-50 border-green-200'
                            },
                            {
                              name: 'Trending Hype',
                              description: 'Social media optimized',
                              engagement: '6.1%',
                              template: `STOP SCROLLING! 🛑 ${templateModal.post.celebrityName} just dropped the outfit of the year and we need to discuss...`,
                              color: 'bg-purple-50 border-purple-200'
                            }
                          ].map((variation, index) => (
                            <div key={variation.name} className={`p-4 border rounded-lg ${variation.color}`}>
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <h5 className="font-medium text-black">{variation.name}</h5>
                                  <p className="text-xs text-gray-600">{variation.description}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-bold text-green-600">{variation.engagement}</p>
                                  <p className="text-xs text-gray-500">avg engagement</p>
                                </div>
                              </div>
                              <p className="text-xs text-gray-700 bg-white p-2 rounded border mb-3">
                                {variation.template}
                              </p>
                              <Button size="sm" variant="outline" className="w-full border-black text-black text-xs">
                                Use This Variation
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Custom Template Builder</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Template Name</label>
                            <input 
                              type="text" 
                              placeholder="My Custom Template"
                              className="w-full p-3 border border-gray-300 rounded-lg text-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Template Structure</label>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="hook" className="text-black" defaultChecked />
                                <label htmlFor="hook" className="text-sm text-black">Opening hook</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="celebrity-mention" className="text-black" defaultChecked />
                                <label htmlFor="celebrity-mention" className="text-sm text-black">Celebrity mention</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="outfit-description" className="text-black" defaultChecked />
                                <label htmlFor="outfit-description" className="text-sm text-black">Outfit description</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="price-mention" className="text-black" />
                                <label htmlFor="price-mention" className="text-sm text-black">Price mention</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="call-to-action" className="text-black" defaultChecked />
                                <label htmlFor="call-to-action" className="text-sm text-black">Call to action</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input type="checkbox" id="hashtags" className="text-black" defaultChecked />
                                <label htmlFor="hashtags" className="text-sm text-black">Hashtags</label>
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Template</label>
                            <textarea 
                              rows={4}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black resize-none"
                              placeholder="Create your custom template using variables like {celebrity_name}, {outfit_value}, {item_count}..."
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Variables Available</label>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                '{celebrity_name}',
                                '{outfit_value}',
                                '{item_count}',
                                '{platform}',
                                '{occasion}',
                                '{brand_names}'
                              ].map((variable) => (
                                <button
                                  key={variable}
                                  className="p-2 text-xs bg-gray-100 border border-gray-300 rounded text-black"
                                >
                                  {variable}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <div className="grid grid-cols-2 gap-3">
                              <Button variant="outline" className="border-black text-black">
                                <Bookmark className="w-4 h-4 mr-2" />
                                Save Template
                              </Button>
                              <Button className="bg-purple-600 text-white">
                                <Play className="w-4 h-4 mr-2" />
                                Test Template
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Report Post Modal */}
      {reportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Flag className="w-6 h-6 text-red-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Report Content</h2>
                  <p className="text-gray-600">
                    Help us maintain community standards by reporting inappropriate content
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setReportModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="reason" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="reason" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Report Reason
                  </TabsTrigger>
                  <TabsTrigger value="details" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Additional Details
                  </TabsTrigger>
                  <TabsTrigger value="evidence" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Evidence & Context
                  </TabsTrigger>
                  <TabsTrigger value="impact" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Community Impact
                  </TabsTrigger>
                  <TabsTrigger value="moderation" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Moderation History
                  </TabsTrigger>
                  <TabsTrigger value="submit" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Submit Report
                  </TabsTrigger>
                </TabsList>

                {/* Report Reason Tab */}
                <TabsContent value="reason" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <AlertTriangle className="w-5 h-5 mr-2" />
                          Select Report Category
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            {
                              category: 'Inappropriate Content',
                              description: 'Content that violates community guidelines',
                              severity: 'high',
                              examples: ['Nudity', 'Violence', 'Hate speech']
                            },
                            {
                              category: 'Harassment or Bullying',
                              description: 'Targeted harassment against individuals',
                              severity: 'high',
                              examples: ['Personal attacks', 'Doxxing', 'Threats']
                            },
                            {
                              category: 'Spam or Misleading',
                              description: 'Fake information or spam content',
                              severity: 'medium',
                              examples: ['Fake news', 'Scams', 'Repetitive posts']
                            },
                            {
                              category: 'Copyright Violation',
                              description: 'Unauthorized use of copyrighted material',
                              severity: 'medium',
                              examples: ['Stolen images', 'Pirated content', 'Brand infringement']
                            },
                            {
                              category: 'Privacy Violation',
                              description: 'Sharing private information without consent',
                              severity: 'high',
                              examples: ['Personal photos', 'Private messages', 'Location data']
                            },
                            {
                              category: 'Other Violation',
                              description: 'Other community guideline violations',
                              severity: 'low',
                              examples: ['Off-topic', 'Low quality', 'Terms violation']
                            }
                          ].map((reason) => (
                            <div key={reason.category} className="border border-gray-300 rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                              <div className="flex items-start space-x-3">
                                <input 
                                  type="radio" 
                                  name="report-reason" 
                                  className="mt-1"
                                  id={reason.category.replace(/\s+/g, '-').toLowerCase()}
                                />
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <label 
                                      htmlFor={reason.category.replace(/\s+/g, '-').toLowerCase()}
                                      className="font-medium text-black cursor-pointer"
                                    >
                                      {reason.category}
                                    </label>
                                    <Badge className={
                                      reason.severity === 'high' ? 'bg-red-100 text-red-800' :
                                      reason.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-gray-100 text-gray-800'
                                    }>
                                      {reason.severity} priority
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">{reason.description}</p>
                                  <div className="flex flex-wrap gap-1">
                                    {reason.examples.map((example) => (
                                      <span key={example} className="text-xs bg-gray-100 px-2 py-1 rounded">
                                        {example}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Content Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <img 
                              src={reportModal.imageUrl}
                              alt={`${reportModal.celebrityName}'s reported post`}
                              className="w-full h-64 object-cover"
                            />
                            <div className="p-3 bg-gray-50">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-black">{reportModal.celebrityName}</span>
                                <span className="text-sm text-gray-600">{reportModal.platform}</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">{reportModal.caption}</p>
                              <div className="text-xs text-gray-500">
                                {new Date(reportModal.timestamp).toLocaleString()}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Reporting Guidelines</h6>
                            <ul className="text-sm text-yellow-700 space-y-1">
                              <li>• Be specific about the violation</li>
                              <li>• Provide clear evidence if possible</li>
                              <li>• Reports are reviewed within 24 hours</li>
                              <li>• False reports may result in penalties</li>
                            </ul>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                              <p className="font-medium text-red-800">Reports Today</p>
                              <p className="text-lg font-bold text-red-600">{Math.floor(Math.random() * 15) + 5}</p>
                            </div>
                            <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                              <p className="font-medium text-blue-800">Response Time</p>
                              <p className="text-lg font-bold text-blue-600">&lt; 24h</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Additional Details Tab */}
                <TabsContent value="details" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <FileText className="w-5 h-5 mr-2" />
                          Detailed Description
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">
                              Describe the specific violation
                            </label>
                            <textarea 
                              rows={6}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black resize-none"
                              placeholder="Please provide a detailed explanation of why you're reporting this content. Be specific about what guidelines were violated and how."
                            />
                            <p className="text-xs text-gray-500 mt-1">Minimum 50 characters required</p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">
                              When did you first notice this issue?
                            </label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Just now</option>
                              <option>Within the last hour</option>
                              <option>Earlier today</option>
                              <option>Yesterday</option>
                              <option>Several days ago</option>
                              <option>More than a week ago</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">
                              How did you encounter this content?
                            </label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="encounter" className="text-black" />
                                <span className="text-sm text-gray-700">In my feed</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="encounter" className="text-black" />
                                <span className="text-sm text-gray-700">Through search</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="encounter" className="text-black" />
                                <span className="text-sm text-gray-700">Shared by someone</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="encounter" className="text-black" />
                                <span className="text-sm text-gray-700">Direct link</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Additional Context</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">This is part of a pattern of behavior</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">I have reported this user before</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">This content targets me personally</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">I believe this violates local laws</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Impact Assessment</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Who is affected?</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Just me</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Specific individuals</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">A group or community</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">The general public</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Severity Level</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="severity" className="text-black" />
                                <span className="text-sm text-gray-700">Low - Minor guideline violation</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="severity" className="text-black" />
                                <span className="text-sm text-gray-700">Medium - Clear policy violation</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="severity" className="text-black" />
                                <span className="text-sm text-gray-700">High - Serious harm or illegal content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="severity" className="text-black" />
                                <span className="text-sm text-gray-700">Critical - Immediate danger or threat</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Urgency</h5>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-black">
                              <option>Standard review (24-48 hours)</option>
                              <option>Priority review (within 12 hours)</option>
                              <option>Urgent review (within 2 hours)</option>
                              <option>Emergency review (immediate)</option>
                            </select>
                          </div>

                          <div className="p-3 bg-red-50 border border-red-200 rounded">
                            <h6 className="font-medium text-red-800 mb-2">Emergency Contacts</h6>
                            <p className="text-sm text-red-700 mb-2">
                              If this involves immediate danger or illegal activity, contact:
                            </p>
                            <div className="space-y-1 text-sm text-red-600">
                              <p>• Local emergency services: 911</p>
                              <p>• Platform safety: safety@fashionsense.com</p>
                              <p>• Legal hotline: 1-800-SAFETY</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Evidence & Context Tab */}
                <TabsContent value="evidence" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Camera className="w-5 h-5 mr-2" />
                          Evidence Collection
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Screenshot Evidence</h5>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                              <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                              <p className="text-sm text-gray-600 mb-2">Upload screenshots or screen recordings</p>
                              <p className="text-xs text-gray-500 mb-3">Supports: PNG, JPG, GIF, MP4 (max 10MB)</p>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                Choose Files
                              </Button>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Related URLs</h5>
                            <div className="space-y-2">
                              <input 
                                type="url" 
                                placeholder="https://example.com/related-post"
                                className="w-full p-3 border border-gray-300 rounded-lg text-black"
                              />
                              <input 
                                type="url" 
                                placeholder="Additional related URL (optional)"
                                className="w-full p-3 border border-gray-300 rounded-lg text-black"
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Include links to related content or evidence
                            </p>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Witness Information</h5>
                            <textarea 
                              rows={3}
                              className="w-full p-3 border border-gray-300 rounded-lg text-black resize-none"
                              placeholder="Names or usernames of people who witnessed this content (optional)"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              This information will be kept confidential
                            </p>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Communication Records</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">I have direct messages related to this</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">I have email correspondence</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">I have other platform interactions</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Timeline & Context</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Timeline of Events</h5>
                            <div className="space-y-3">
                              <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div className="flex-1">
                                  <input 
                                    type="text" 
                                    placeholder="What happened first?"
                                    className="w-full p-2 border border-gray-300 rounded text-sm"
                                  />
                                  <input 
                                    type="datetime-local" 
                                    className="w-full p-2 border border-gray-300 rounded text-sm mt-1"
                                  />
                                </div>
                              </div>
                              <div className="flex items-start space-x-3">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                <div className="flex-1">
                                  <input 
                                    type="text" 
                                    placeholder="What happened next?"
                                    className="w-full p-2 border border-gray-300 rounded text-sm"
                                  />
                                  <input 
                                    type="datetime-local" 
                                    className="w-full p-2 border border-gray-300 rounded text-sm mt-1"
                                  />
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Event
                              </Button>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Previous Actions Taken</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Blocked the user</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Unfollowed the user</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hid the content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Reported to other platforms</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Contacted the user directly</span>
                              </label>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Content Analysis</h6>
                            <div className="space-y-1 text-sm text-blue-700">
                              <p>• Post engagement: {reportModal.engagement.likes} likes, {reportModal.engagement.comments} comments</p>
                              <p>• Account followers: {Math.floor(Math.random() * 500000) + 100000} followers</p>
                              <p>• Account age: {Math.floor(Math.random() * 5) + 1} years</p>
                              <p>• Verified status: {Math.random() > 0.5 ? 'Verified' : 'Not verified'}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Community Impact Tab */}
                <TabsContent value="impact" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Users className="w-5 h-5 mr-2" />
                          Community Response
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Public Reaction</h5>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                                <p className="text-lg font-bold text-red-800">{Math.floor(Math.random() * 50) + 10}</p>
                                <p className="text-xs text-red-600">Negative Comments</p>
                              </div>
                              <div className="text-center p-3 bg-yellow-50 border border-yellow-200 rounded">
                                <p className="text-lg font-bold text-yellow-800">{Math.floor(Math.random() * 20) + 5}</p>
                                <p className="text-xs text-yellow-600">Reports Received</p>
                              </div>
                              <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                                <p className="text-lg font-bold text-blue-800">{Math.floor(Math.random() * 100) + 50}</p>
                                <p className="text-xs text-blue-600">Users Blocked</p>
                              </div>
                              <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                                <p className="text-lg font-bold text-green-800">{Math.floor(Math.random() * 30) + 10}</p>
                                <p className="text-xs text-green-600">Support Messages</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Community Guidelines Violations</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Hate Speech Policy</span>
                                <Badge className="bg-red-100 text-red-800">Possible</Badge>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Harassment Policy</span>
                                <Badge className="bg-yellow-100 text-yellow-800">Review</Badge>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Privacy Policy</span>
                                <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Content Policy</span>
                                <Badge className="bg-red-100 text-red-800">Violation</Badge>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Similar Reports</h5>
                            <div className="space-y-2">
                              {[
                                { user: 'Similar content from this account', count: 12, status: 'pending' },
                                { user: 'This type of violation', count: 34, status: 'resolved' },
                                { user: 'Reports about this celebrity', count: 8, status: 'reviewing' }
                              ].map((report, index) => (
                                <div key={index} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                                  <div>
                                    <p className="text-sm font-medium text-black">{report.user}</p>
                                    <p className="text-xs text-gray-600">{report.count} reports</p>
                                  </div>
                                  <Badge className={
                                    report.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                    report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                                    'bg-blue-100 text-blue-800'
                                  }>
                                    {report.status}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Potential Consequences</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Possible Actions</h5>
                            <div className="space-y-3">
                              <div className="p-3 border border-gray-200 rounded">
                                <h6 className="font-medium text-black mb-1">Content Warning</h6>
                                <p className="text-sm text-gray-600">Post will be flagged with a content warning</p>
                                <Badge className="bg-blue-100 text-blue-800 text-xs mt-1">Low Impact</Badge>
                              </div>
                              <div className="p-3 border border-gray-200 rounded">
                                <h6 className="font-medium text-black mb-1">Content Removal</h6>
                                <p className="text-sm text-gray-600">Post will be completely removed from the platform</p>
                                <Badge className="bg-orange-100 text-orange-800 text-xs mt-1">Medium Impact</Badge>
                              </div>
                              <div className="p-3 border border-gray-200 rounded">
                                <h6 className="font-medium text-black mb-1">Account Restriction</h6>
                                <p className="text-sm text-gray-600">User's account may be temporarily restricted</p>
                                <Badge className="bg-red-100 text-red-800 text-xs mt-1">High Impact</Badge>
                              </div>
                              <div className="p-3 border border-gray-200 rounded">
                                <h6 className="font-medium text-black mb-1">Account Suspension</h6>
                                <p className="text-sm text-gray-600">User's account may be permanently suspended</p>
                                <Badge className="bg-purple-100 text-purple-800 text-xs mt-1">Severe Impact</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h6 className="font-medium text-purple-800 mb-2">Community Standards</h6>
                            <p className="text-sm text-purple-700 mb-2">
                              Our community relies on reports like yours to maintain a safe environment.
                            </p>
                            <div className="space-y-1 text-sm text-purple-600">
                              <p>• All reports are reviewed by trained moderators</p>
                              <p>• False reports may result in account penalties</p>
                              <p>• Reporter identity remains confidential</p>
                              <p>• Appeals process available for all actions</p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Follow-up Actions</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Notify me of the outcome</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block this user for me</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide similar content from my feed</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Subscribe to policy updates</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Moderation History Tab */}
                <TabsContent value="moderation" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Shield className="w-5 h-5 mr-2" />
                          Account History
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="text-center p-3 bg-gray-50 border border-gray-200 rounded">
                              <p className="text-lg font-bold text-black">{Math.floor(Math.random() * 10) + 2}</p>
                              <p className="text-xs text-gray-600">Total Reports</p>
                            </div>
                            <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                              <p className="text-lg font-bold text-red-800">{Math.floor(Math.random() * 5) + 1}</p>
                              <p className="text-xs text-red-600">Violations Found</p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Recent Reports</h5>
                            <div className="space-y-3">
                              {[
                                { date: '2024-02-10', type: 'Spam Content', status: 'Resolved', action: 'Content Removed' },
                                { date: '2024-02-05', type: 'Harassment', status: 'Under Review', action: 'Investigating' },
                                { date: '2024-01-28', type: 'Copyright', status: 'Resolved', action: 'Content Warning' },
                                { date: '2024-01-15', type: 'Inappropriate', status: 'Dismissed', action: 'No Violation' }
                              ].map((report, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-black text-sm">{report.type}</span>
                                    <Badge className={
                                      report.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                                      report.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                                      'bg-gray-100 text-gray-800'
                                    }>
                                      {report.status}
                                    </Badge>
                                  </div>
                                  <div className="flex justify-between text-xs text-gray-600">
                                    <span>{report.date}</span>
                                    <span>{report.action}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h6 className="font-medium text-orange-800 mb-2">Account Standing</h6>
                            <div className="space-y-1 text-sm text-orange-700">
                              <p>• Current status: {Math.random() > 0.7 ? 'Warning issued' : 'Good standing'}</p>
                              <p>• Last violation: {Math.floor(Math.random() * 30) + 10} days ago</p>
                              <p>• Trust score: {Math.floor(Math.random() * 30) + 70}/100</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Platform Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Your Reporting Activity</h5>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Reports submitted</span>
                                <span className="font-medium text-black">{Math.floor(Math.random() * 20) + 5}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Reports resolved</span>
                                <span className="font-medium text-black">{Math.floor(Math.random() * 15) + 3}</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Accuracy rate</span>
                                <span className="font-medium text-green-600">{Math.floor(Math.random() * 20) + 80}%</span>
                              </div>
                              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm text-gray-700">Community contribution</span>
                                <Badge className="bg-blue-100 text-blue-800">Trusted Reporter</Badge>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Platform Overview</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Reports processed today:</span>
                                <span className="font-medium text-black">{Math.floor(Math.random() * 500) + 200}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average response time:</span>
                                <span className="font-medium text-black">{Math.floor(Math.random() * 20) + 8} hours</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Content removed today:</span>
                                <span className="font-medium text-red-600">{Math.floor(Math.random() * 100) + 50}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Active moderators:</span>
                                <span className="font-medium text-black">{Math.floor(Math.random() * 50) + 25}</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h6 className="font-medium text-green-800 mb-2">Community Impact</h6>
                            <p className="text-sm text-green-700 mb-2">
                              Your reports have helped make the community safer for everyone.
                            </p>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="text-center">
                                <p className="font-bold text-green-800">{Math.floor(Math.random() * 1000) + 500}</p>
                                <p className="text-green-600">Users Protected</p>
                              </div>
                              <div className="text-center">
                                <p className="font-bold text-green-800">{Math.floor(Math.random() * 50) + 20}</p>
                                <p className="text-green-600">Actions Taken</p>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-blue-600 text-white">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            View Full Moderation Dashboard
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Submit Report Tab */}
                <TabsContent value="submit" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Send className="w-5 h-5 mr-2" />
                          Review & Submit
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Report Summary</h6>
                            <div className="space-y-2 text-sm text-blue-700">
                              <p><strong>Category:</strong> [Selected category will appear here]</p>
                              <p><strong>Severity:</strong> [Selected severity level]</p>
                              <p><strong>Content:</strong> {reportModal.celebrityName}'s post from {reportModal.platform}</p>
                              <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Final Confirmation</h5>
                            <div className="space-y-3">
                              <label className="flex items-start space-x-2">
                                <input type="checkbox" className="mt-1 text-black" required />
                                <span className="text-sm text-gray-700">
                                  I confirm that this report is accurate and made in good faith
                                </span>
                              </label>
                              <label className="flex items-start space-x-2">
                                <input type="checkbox" className="mt-1 text-black" required />
                                <span className="text-sm text-gray-700">
                                  I understand that false reports may result in penalties to my account
                                </span>
                              </label>
                              <label className="flex items-start space-x-2">
                                <input type="checkbox" className="mt-1 text-black" required />
                                <span className="text-sm text-gray-700">
                                  I have read and agree to the Community Guidelines and Terms of Service
                                </span>
                              </label>
                              <label className="flex items-start space-x-2">
                                <input type="checkbox" className="mt-1 text-black" />
                                <span className="text-sm text-gray-700">
                                  I would like to receive updates about this report (optional)
                                </span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Contact Information</h5>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">
                                  Email (for updates)
                                </label>
                                <input 
                                  type="email" 
                                  placeholder="your.email@example.com"
                                  className="w-full p-3 border border-gray-300 rounded-lg text-black"
                                />
                                <p className="text-xs text-gray-500 mt-1">Optional - only used for report updates</p>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">
                                  Additional Comments
                                </label>
                                <textarea 
                                  rows={3}
                                  placeholder="Any final comments or context you'd like to add..."
                                  className="w-full p-3 border border-gray-300 rounded-lg text-black resize-none"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <Button className="w-full bg-red-600 text-white text-lg py-3">
                              <Send className="w-5 h-5 mr-2" />
                              Submit Report
                            </Button>
                            <p className="text-xs text-gray-500 text-center mt-2">
                              Report will be reviewed within 24 hours
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">What Happens Next?</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-bold">1</div>
                              <div>
                                <h6 className="font-medium text-black">Immediate Review</h6>
                                <p className="text-sm text-gray-600">Your report is logged and prioritized based on severity</p>
                                <p className="text-xs text-gray-500">Usually within 2 hours</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                              <div>
                                <h6 className="font-medium text-black">Content Analysis</h6>
                                <p className="text-sm text-gray-600">Trained moderators review the content and evidence</p>
                                <p className="text-xs text-gray-500">Usually within 24 hours</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-orange-100 text-orange-800 rounded-full flex items-center justify-center text-sm font-bold">3</div>
                              <div>
                                <h6 className="font-medium text-black">Decision & Action</h6>
                                <p className="text-sm text-gray-600">Appropriate action is taken if violation is confirmed</p>
                                <p className="text-xs text-gray-500">Usually within 48 hours</p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm font-bold">4</div>
                              <div>
                                <h6 className="font-medium text-black">Follow-up</h6>
                                <p className="text-sm text-gray-600">You'll be notified of the outcome if requested</p>
                                <p className="text-xs text-gray-500">Within 72 hours of resolution</p>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Emergency Reports</h6>
                            <p className="text-sm text-yellow-700 mb-2">
                              High-priority reports involving immediate danger are escalated to our emergency response team.
                            </p>
                            <div className="text-xs text-yellow-600">
                              <p>• Response time: Under 30 minutes</p>
                              <p>• Available 24/7 for critical situations</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h6 className="font-medium text-black">Need Help?</h6>
                            <div className="space-y-1 text-sm">
                              <p className="text-gray-600">• Help Center: help.fashionsense.com</p>
                              <p className="text-gray-600">• Safety Resources: safety.fashionsense.com</p>
                              <p className="text-gray-600">• Contact Support: support@fashionsense.com</p>
                            </div>
                          </div>

                          <Button variant="outline" className="w-full border-black text-black">
                            <BookOpen className="w-4 h-4 mr-2" />
                            Read Community Guidelines
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Hide from Feed Modal */}
      {hideModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <EyeOff className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Hide Content from Feed</h2>
                  <p className="text-gray-600">
                    Customize your feed experience by hiding specific content or users
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setHideModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="hide-options" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="hide-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Hide Options
                  </TabsTrigger>
                  <TabsTrigger value="duration" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Duration & Timing
                  </TabsTrigger>
                  <TabsTrigger value="preferences" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Content Preferences
                  </TabsTrigger>
                  <TabsTrigger value="algorithms" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Algorithm Control
                  </TabsTrigger>
                  <TabsTrigger value="history" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Hidden History
                  </TabsTrigger>
                  <TabsTrigger value="recommendations" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Feed Optimization
                  </TabsTrigger>
                </TabsList>

                {/* Hide Options Tab */}
                <TabsContent value="hide-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Settings className="w-5 h-5 mr-2" />
                          Quick Hide Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="hide-action" className="mt-1" id="hide-post" />
                              <div className="flex-1">
                                <label htmlFor="hide-post" className="font-medium text-black cursor-pointer">
                                  Hide this specific post
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide only this post from {hideModal.celebrityName}
                                </p>
                                <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-500">
                                  Effect: This post will not appear in your feed anymore
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="hide-action" className="mt-1" id="hide-similar" />
                              <div className="flex-1">
                                <label htmlFor="hide-similar" className="font-medium text-black cursor-pointer">
                                  Hide similar content
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide posts with similar style, brands, or themes
                                </p>
                                <div className="mt-2 p-2 bg-yellow-50 rounded text-xs text-yellow-700">
                                  Effect: AI will learn to hide similar fashion styles
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="hide-action" className="mt-1" id="hide-celebrity" />
                              <div className="flex-1">
                                <label htmlFor="hide-celebrity" className="font-medium text-black cursor-pointer">
                                  Hide all posts from {hideModal.celebrityName}
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide all future posts from this celebrity
                                </p>
                                <div className="mt-2 p-2 bg-red-50 rounded text-xs text-red-700">
                                  Effect: Complete removal from your feed
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="hide-action" className="mt-1" id="hide-platform" />
                              <div className="flex-1">
                                <label htmlFor="hide-platform" className="font-medium text-black cursor-pointer">
                                  Hide posts from {hideModal.platform}
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide all content from this social media platform
                                </p>
                                <div className="mt-2 p-2 bg-orange-50 rounded text-xs text-orange-700">
                                  Effect: Platform-wide content filtering
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="hide-action" className="mt-1" id="hide-brands" />
                              <div className="flex-1">
                                <label htmlFor="hide-brands" className="font-medium text-black cursor-pointer">
                                  Hide specific brands in this post
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide posts featuring certain fashion brands
                                </p>
                                <div className="mt-2 p-2 bg-blue-50 rounded text-xs text-blue-700">
                                  Effect: Brand-specific content filtering
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Content Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="border border-gray-300 rounded-lg overflow-hidden relative">
                            <img 
                              src={hideModal.imageUrl}
                              alt={`${hideModal.celebrityName}'s post to hide`}
                              className="w-full h-64 object-cover opacity-75"
                            />
                            <div className="absolute inset-0 bg-gray-900 bg-opacity-20 flex items-center justify-center">
                              <div className="bg-white px-4 py-2 rounded-lg shadow">
                                <p className="text-black font-medium">Content to be hidden</p>
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-black">{hideModal.celebrityName}</span>
                                <span className="text-sm text-gray-600">{hideModal.platform}</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-2">{hideModal.caption}</p>
                              <div className="text-xs text-gray-500">
                                {new Date(hideModal.timestamp).toLocaleString()}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                              <h6 className="font-medium text-blue-800 mb-2">Hide Impact Preview</h6>
                              <div className="space-y-1 text-sm text-blue-700">
                                <p>• This action will immediately hide the content</p>
                                <p>• Similar content detection may take 24-48 hours</p>
                                <p>• You can reverse this action anytime</p>
                                <p>• Your feed will be refreshed automatically</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                                <p className="font-medium text-green-800">Posts Hidden</p>
                                <p className="text-lg font-bold text-green-600">{Math.floor(Math.random() * 50) + 10}</p>
                              </div>
                              <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                                <p className="font-medium text-purple-800">Feed Quality</p>
                                <p className="text-lg font-bold text-purple-600">{Math.floor(Math.random() * 20) + 80}%</p>
                              </div>
                            </div>

                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                              <h6 className="font-medium text-yellow-800 mb-2">Alternative Actions</h6>
                              <div className="space-y-2">
                                <Button size="sm" variant="outline" className="w-full border-yellow-300 text-yellow-700">
                                  <ThumbsDown className="w-4 h-4 mr-2" />
                                  Not Interested
                                </Button>
                                <Button size="sm" variant="outline" className="w-full border-yellow-300 text-yellow-700">
                                  <Minus className="w-4 h-4 mr-2" />
                                  Show Less Like This
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Duration & Timing Tab */}
                <TabsContent value="duration" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Clock className="w-5 h-5 mr-2" />
                          Hide Duration Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">How long should this be hidden?</h5>
                            <div className="space-y-3">
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="duration" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Permanently (until I unhide)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="duration" className="text-black" />
                                <span className="text-sm text-gray-700">For 1 week</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="duration" className="text-black" />
                                <span className="text-sm text-gray-700">For 1 month</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="duration" className="text-black" />
                                <span className="text-sm text-gray-700">For 3 months</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="duration" className="text-black" />
                                <span className="text-sm text-gray-700">Custom duration</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Custom Duration</h5>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">Start Date</label>
                                <input 
                                  type="date" 
                                  className="w-full p-2 border border-gray-300 rounded text-sm"
                                  defaultValue={new Date().toISOString().split('T')[0]}
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">End Date</label>
                                <input 
                                  type="date" 
                                  className="w-full p-2 border border-gray-300 rounded text-sm"
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Time-based Rules</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide during work hours (9AM-5PM)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide on weekends</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide during evening hours (6PM-11PM)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide on specific days of the week</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Auto-Expiry Settings</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Send notification when hide expires</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Auto-renew hide period</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Ask for confirmation before unhiding</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Schedule Management</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Active Hide Schedules</h5>
                            <div className="space-y-3">
                              {[
                                { content: 'Shopping posts during work', duration: 'Mon-Fri, 9AM-5PM', active: true },
                                { content: 'Party outfits on weekends', duration: 'Sat-Sun, All day', active: false },
                                { content: 'Luxury brands after 8PM', duration: 'Daily, 8PM-11PM', active: true },
                                { content: 'Red carpet looks', duration: 'Temporarily, 2 weeks', active: true }
                              ].map((schedule, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-black text-sm">{schedule.content}</span>
                                    <Badge className={schedule.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}>
                                      {schedule.active ? 'Active' : 'Paused'}
                                    </Badge>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-600">{schedule.duration}</span>
                                    <div className="flex space-x-1">
                                      <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 px-2 py-1 text-xs">
                                        Edit
                                      </Button>
                                      <Button size="sm" variant="outline" className="border-red-300 text-red-600 px-2 py-1 text-xs">
                                        Delete
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h6 className="font-medium text-purple-800 mb-2">Smart Scheduling</h6>
                            <p className="text-sm text-purple-700 mb-3">
                              AI can learn your preferences and automatically suggest hide schedules.
                            </p>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-600">Work productivity mode:</span>
                                <span className="font-medium text-purple-800">Enabled</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-600">Weekend relaxation:</span>
                                <span className="font-medium text-purple-800">Active</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-purple-600">Focus time detection:</span>
                                <span className="font-medium text-purple-800">Learning</span>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-blue-600 text-white">
                            <Calendar className="w-4 h-4 mr-2" />
                            Create New Schedule
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Content Preferences Tab */}
                <TabsContent value="preferences" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Filter className="w-5 h-5 mr-2" />
                          Content Filtering Preferences
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Fashion Categories to Hide</h5>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                'Formal Wear', 'Casual Outfits', 'Party Dresses', 'Work Attire',
                                'Sportswear', 'Luxury Items', 'Vintage Pieces', 'Accessories',
                                'Shoes', 'Jewelry', 'Bags', 'Swimwear'
                              ].map((category) => (
                                <label key={category} className="flex items-center space-x-2 text-sm">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-gray-700">{category}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Price Range Filters</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide luxury items ($1,000+)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide budget items (Under $50)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide mid-range items ($100-$500)</span>
                              </label>
                            </div>
                            <div className="mt-3">
                              <label className="block text-sm font-medium text-black mb-2">Custom Price Range</label>
                              <div className="grid grid-cols-2 gap-2">
                                <input 
                                  type="number" 
                                  placeholder="Min $"
                                  className="w-full p-2 border border-gray-300 rounded text-sm"
                                />
                                <input 
                                  type="number" 
                                  placeholder="Max $"
                                  className="w-full p-2 border border-gray-300 rounded text-sm"
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Color Preferences</h5>
                            <div className="grid grid-cols-4 gap-2">
                              {[
                                { color: 'bg-black', name: 'Black' },
                                { color: 'bg-white border', name: 'White' },
                                { color: 'bg-red-500', name: 'Red' },
                                { color: 'bg-blue-500', name: 'Blue' },
                                { color: 'bg-green-500', name: 'Green' },
                                { color: 'bg-yellow-500', name: 'Yellow' },
                                { color: 'bg-purple-500', name: 'Purple' },
                                { color: 'bg-pink-500', name: 'Pink' }
                              ].map((color) => (
                                <label key={color.name} className="flex flex-col items-center space-y-1 text-xs cursor-pointer">
                                  <input type="checkbox" className="text-black" />
                                  <div className={`w-6 h-6 rounded ${color.color}`}></div>
                                  <span className="text-gray-700">{color.name}</span>
                                </label>
                              ))}
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Hide posts featuring selected colors</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Advanced Filters</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Brand Exclusions</h5>
                            <div className="space-y-2">
                              <input 
                                type="text" 
                                placeholder="Search brands to hide..."
                                className="w-full p-2 border border-gray-300 rounded text-sm"
                              />
                              <div className="space-y-1">
                                {['Chanel', 'Gucci', 'Louis Vuitton', 'Prada', 'Hermès'].map((brand) => (
                                  <label key={brand} className="flex items-center space-x-2 text-sm">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-gray-700">{brand}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Occasion-based Filtering</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide red carpet looks</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide casual street style</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide workout gear</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide vacation outfits</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide business attire</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Seasonal Preferences</h5>
                            <div className="grid grid-cols-2 gap-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Spring/Summer</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Fall/Winter</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Holiday themed</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Resort wear</span>
                              </label>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h6 className="font-medium text-green-800 mb-2">AI Learning</h6>
                            <p className="text-sm text-green-700 mb-2">
                              Your preferences help our AI improve content recommendations.
                            </p>
                            <div className="text-xs text-green-600">
                              <p>• Learning accuracy: 87%</p>
                              <p>• Preferences applied: 12</p>
                              <p>• Feed improvement: +23%</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Algorithm Control Tab */}
                <TabsContent value="algorithms" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Zap className="w-5 h-5 mr-2" />
                          Feed Algorithm Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Algorithm Transparency</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800">Current Algorithm Focus</h6>
                                <div className="mt-2 space-y-1 text-sm text-blue-700">
                                  <div className="flex justify-between">
                                    <span>Engagement-based:</span>
                                    <span>40%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Interest matching:</span>
                                    <span>35%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Trending content:</span>
                                    <span>25%</span>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <h6 className="font-medium text-black mb-2">Algorithm Customization</h6>
                                <div className="space-y-3">
                                  <div>
                                    <label className="block text-sm text-gray-700 mb-1">
                                      Personal Interest Weight
                                    </label>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-xs text-gray-500">Low</span>
                                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '70%'}}></div>
                                      </div>
                                      <span className="text-xs text-gray-500">High</span>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-sm text-gray-700 mb-1">
                                      Trending Content Weight
                                    </label>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-xs text-gray-500">Low</span>
                                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                                        <div className="bg-green-600 h-2 rounded-full" style={{width: '40%'}}></div>
                                      </div>
                                      <span className="text-xs text-gray-500">High</span>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-sm text-gray-700 mb-1">
                                      Diversity Factor
                                    </label>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-xs text-gray-500">Low</span>
                                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                                        <div className="bg-purple-600 h-2 rounded-full" style={{width: '60%'}}></div>
                                      </div>
                                      <span className="text-xs text-gray-500">High</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Content Prioritization</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Prioritize recent posts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Prioritize high engagement content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Prioritize followed celebrities</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Prioritize saved brands</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Feed Intelligence</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Smart Hide Recommendations</h5>
                            <div className="space-y-3">
                              {[
                                {
                                  suggestion: 'Hide workout gear during work hours',
                                  reason: 'Based on your low engagement with fitness content weekdays 9-5',
                                  confidence: 89
                                },
                                {
                                  suggestion: 'Hide luxury items over $2000',
                                  reason: 'You rarely interact with very high-end fashion posts',
                                  confidence: 76
                                },
                                {
                                  suggestion: 'Hide party dresses on Mondays',
                                  reason: 'Your engagement with party content is lowest on Mondays',
                                  confidence: 82
                                }
                              ].map((rec, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-black text-sm">{rec.suggestion}</span>
                                    <div className="flex items-center space-x-2">
                                      <Badge className="bg-blue-100 text-blue-800 text-xs">
                                        {rec.confidence}% confident
                                      </Badge>
                                      <Button size="sm" variant="outline" className="border-green-300 text-green-700 px-2 py-1 text-xs">
                                        Apply
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="text-xs text-gray-600">{rec.reason}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h6 className="font-medium text-orange-800 mb-2">Learning Progress</h6>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-orange-600">Style preferences:</span>
                                <span className="font-medium text-orange-800">78% learned</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-orange-600">Brand preferences:</span>
                                <span className="font-medium text-orange-800">65% learned</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-orange-600">Time patterns:</span>
                                <span className="font-medium text-orange-800">91% learned</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-orange-600">Content types:</span>
                                <span className="font-medium text-orange-800">84% learned</span>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-purple-600 text-white">
                            <Brain className="w-4 h-4 mr-2" />
                            Reset AI Learning
                          </Button>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Download className="w-4 h-4 mr-2" />
                              Export Algorithm Data
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Upload className="w-4 h-4 mr-2" />
                              Import Preferences
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Hidden History Tab */}
                <TabsContent value="history" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <History className="w-5 h-5 mr-2" />
                          Recently Hidden Content
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            {
                              celebrity: 'Kim Kardashian',
                              action: 'Hidden all posts',
                              date: '2024-02-10',
                              reason: 'User request',
                              active: true
                            },
                            {
                              celebrity: 'Taylor Swift',
                              action: 'Hidden specific post',
                              date: '2024-02-08',
                              reason: 'Not interested',
                              active: true
                            },
                            {
                              celebrity: 'Rihanna',
                              action: 'Hidden brand content',
                              date: '2024-02-05',
                              reason: 'Price range filter',
                              active: false
                            },
                            {
                              celebrity: 'Zendaya',
                              action: 'Hidden similar content',
                              date: '2024-02-03',
                              reason: 'Style preference',
                              active: true
                            },
                            {
                              celebrity: 'Beyoncé',
                              action: 'Hidden platform content',
                              date: '2024-02-01',
                              reason: 'Time-based rule',
                              active: true
                            }
                          ].map((item, index) => (
                            <div key={index} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <p className="font-medium text-black text-sm">{item.celebrity}</p>
                                  <p className="text-xs text-gray-600">{item.action} • {item.date}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge className={item.active ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}>
                                    {item.active ? 'Hidden' : 'Expired'}
                                  </Badge>
                                  <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 px-2 py-1 text-xs">
                                    {item.active ? 'Unhide' : 'Restore'}
                                  </Button>
                                </div>
                              </div>
                              <p className="text-xs text-gray-500">{item.reason}</p>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <Button className="w-full bg-gray-600 text-white">
                            <Archive className="w-4 h-4 mr-2" />
                            View All Hidden Content
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Hide Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                              <p className="text-lg font-bold text-red-800">{Math.floor(Math.random() * 100) + 50}</p>
                              <p className="text-xs text-red-600">Items Hidden</p>
                            </div>
                            <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                              <p className="text-lg font-bold text-blue-800">{Math.floor(Math.random() * 20) + 10}</p>
                              <p className="text-xs text-blue-600">Celebrities Blocked</p>
                            </div>
                            <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                              <p className="text-lg font-bold text-green-800">{Math.floor(Math.random() * 30) + 20}%</p>
                              <p className="text-xs text-green-600">Feed Quality</p>
                            </div>
                            <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                              <p className="text-lg font-bold text-purple-800">{Math.floor(Math.random() * 10) + 5}</p>
                              <p className="text-xs text-purple-600">Rules Active</p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Hide Patterns</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Most hidden category:</span>
                                <span className="text-black">Luxury items</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Peak hide time:</span>
                                <span className="text-black">9-10 AM</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Most hidden platform:</span>
                                <span className="text-black">Instagram</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average hide duration:</span>
                                <span className="text-black">2.5 weeks</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Weekly Summary</h6>
                            <div className="space-y-1 text-sm text-yellow-700">
                              <p>• Hidden {Math.floor(Math.random() * 20) + 10} posts this week</p>
                              <p>• Unhidden {Math.floor(Math.random() * 5) + 2} posts</p>
                              <p>• {Math.floor(Math.random() * 3) + 1} new hide rules created</p>
                              <p>• Feed satisfaction: {Math.floor(Math.random() * 20) + 80}%</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-red-300 text-red-700">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Clear Hide History
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-green-300 text-green-700">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Unhide All Content
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Feed Optimization Tab */}
                <TabsContent value="recommendations" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Target className="w-5 h-5 mr-2" />
                          Feed Optimization Recommendations
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Current Feed Health Score</h6>
                            <div className="flex items-center justify-between">
                              <span className="text-3xl font-bold text-blue-600">87</span>
                              <div className="text-right">
                                <p className="text-sm text-blue-700">Excellent</p>
                                <p className="text-xs text-blue-600">+5 from last week</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Recommended Actions</h5>
                            <div className="space-y-3">
                              {[
                                {
                                  action: 'Hide workout posts during work hours',
                                  impact: 'High',
                                  effort: 'Low',
                                  description: 'You skip 90% of fitness content between 9-5 PM'
                                },
                                {
                                  action: 'Reduce luxury brand exposure by 30%',
                                  impact: 'Medium',
                                  effort: 'Low',
                                  description: 'Your engagement with high-end items has decreased'
                                },
                                {
                                  action: 'Hide weekend party content on weekdays',
                                  impact: 'Medium',
                                  effort: 'Low',
                                  description: 'Party outfits get 70% less engagement on weekdays'
                                },
                                {
                                  action: 'Filter seasonal content out of season',
                                  impact: 'Low',
                                  effort: 'Medium',
                                  description: 'Winter coats in summer get minimal interaction'
                                }
                              ].map((rec, index) => (
                                <div key={index} className="p-3 border border-gray-200 rounded">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-black text-sm">{rec.action}</span>
                                    <div className="flex space-x-1">
                                      <Badge className={
                                        rec.impact === 'High' ? 'bg-red-100 text-red-800' :
                                        rec.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-green-100 text-green-800'
                                      }>
                                        {rec.impact} Impact
                                      </Badge>
                                      <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 px-2 py-1 text-xs">
                                        Apply
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="text-xs text-gray-600">{rec.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <Button className="w-full bg-green-600 text-white">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Apply All Recommendations
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Personalization Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Your Content DNA</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                                <h6 className="font-medium text-purple-800 mb-2">Style Preferences</h6>
                                <div className="space-y-1 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-purple-600">Minimalist:</span>
                                    <span className="text-purple-800">65%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-600">Classic:</span>
                                    <span className="text-purple-800">45%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-600">Edgy:</span>
                                    <span className="text-purple-800">25%</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-purple-600">Romantic:</span>
                                    <span className="text-purple-800">15%</span>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                                <h6 className="font-medium text-orange-800 mb-2">Engagement Patterns</h6>
                                <div className="space-y-1 text-sm">
                                  <div className="flex justify-between">
                                    <span className="text-orange-600">Peak activity:</span>
                                    <span className="text-orange-800">7-9 PM</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-orange-600">Favorite day:</span>
                                    <span className="text-orange-800">Thursday</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-orange-600">Avg. session:</span>
                                    <span className="text-orange-800">23 min</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-orange-600">Save rate:</span>
                                    <span className="text-orange-800">31%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Feed Customization Tips</h5>
                            <div className="space-y-2 text-sm text-gray-700">
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                                <p>Use time-based hiding to reduce distractions during work hours</p>
                              </div>
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                                <p>Hide high-priced items to reduce impulse buying temptations</p>
                              </div>
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                                <p>Filter out-of-season content to stay current and relevant</p>
                              </div>
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
                                <p>Use brand filtering to discover new designers you might like</p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <BarChart3 className="w-4 h-4 mr-2" />
                              View Detailed Analytics
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Share2 className="w-4 h-4 mr-2" />
                              Export Preferences
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button className="bg-red-600 text-white px-8 py-3">
                      <EyeOff className="w-5 h-5 mr-2" />
                      Apply Hide Settings
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Block User Modal */}
      {blockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <ShieldX className="w-6 h-6 text-red-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Block {blockModal.celebrityName}</h2>
                  <p className="text-gray-600">
                    Comprehensive user blocking with privacy protection and content filtering
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setBlockModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="block-options" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="block-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Block Options
                  </TabsTrigger>
                  <TabsTrigger value="privacy" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Privacy & Security
                  </TabsTrigger>
                  <TabsTrigger value="content-filtering" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Content Filtering
                  </TabsTrigger>
                  <TabsTrigger value="communication" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Communication Control
                  </TabsTrigger>
                  <TabsTrigger value="blocked-history" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Blocked Users History
                  </TabsTrigger>
                  <TabsTrigger value="safety-tools" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Safety & Support
                  </TabsTrigger>
                </TabsList>

                {/* Block Options Tab */}
                <TabsContent value="block-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Shield className="w-5 h-5 mr-2" />
                          Blocking Severity Levels
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="block-level" className="mt-1" id="soft-block" defaultChecked />
                              <div className="flex-1">
                                <label htmlFor="soft-block" className="font-medium text-black cursor-pointer">
                                  Soft Block (Recommended)
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Hide {blockModal.celebrityName}'s content without them knowing
                                </p>
                                <div className="mt-2 p-2 bg-blue-50 rounded text-xs text-blue-700">
                                  • Hide all posts from your feed
                                  • Block direct messages
                                  • Prevent tags/mentions notifications
                                  • User won't be notified of the block
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="block-level" className="mt-1" id="hard-block" />
                              <div className="flex-1">
                                <label htmlFor="hard-block" className="font-medium text-black cursor-pointer">
                                  Hard Block
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Complete blocking with enhanced privacy protection
                                </p>
                                <div className="mt-2 p-2 bg-orange-50 rounded text-xs text-orange-700">
                                  • All soft block features
                                  • Block profile access
                                  • Prevent mutual friend visibility
                                  • Hide your activity from them
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="block-level" className="mt-1" id="shadow-block" />
                              <div className="flex-1">
                                <label htmlFor="shadow-block" className="font-medium text-black cursor-pointer">
                                  Shadow Block (Advanced)
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Invisible blocking with AI-powered protection
                                </p>
                                <div className="mt-2 p-2 bg-purple-50 rounded text-xs text-purple-700">
                                  • All hard block features
                                  • AI monitors for alternative accounts
                                  • Block similar content patterns
                                  • Enhanced harassment protection
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-gray-300 rounded-lg">
                            <div className="flex items-start space-x-3">
                              <input type="radio" name="block-level" className="mt-1" id="temp-block" />
                              <div className="flex-1">
                                <label htmlFor="temp-block" className="font-medium text-black cursor-pointer">
                                  Temporary Block
                                </label>
                                <p className="text-sm text-gray-600 mt-1">
                                  Block for a specified time period
                                </p>
                                <div className="mt-2 p-2 bg-yellow-50 rounded text-xs text-yellow-700">
                                  • Choose duration: 24h, 7 days, 30 days
                                  • Auto-unblock after time expires
                                  • Option to extend or make permanent
                                </div>
                                <div className="mt-2">
                                  <select className="w-full p-2 border border-gray-300 rounded text-sm">
                                    <option>24 hours</option>
                                    <option>7 days</option>
                                    <option>30 days</option>
                                    <option>3 months</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">User Profile & Impact</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <div className="p-4 bg-gray-50 border-b border-gray-200">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                                  <User className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-black">{blockModal.celebrityName}</h4>
                                  <p className="text-sm text-gray-600">@{blockModal.celebrityName.toLowerCase().replace(' ', '')}</p>
                                  <p className="text-xs text-gray-500">{blockModal.platform} • {blockModal.followers.toLocaleString()} followers</p>
                                </div>
                              </div>
                            </div>
                            <div className="p-4">
                              <h5 className="font-medium text-black mb-3">Blocking Impact Analysis</h5>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Posts you'll miss:</span>
                                  <span className="text-black">{Math.floor(Math.random() * 50) + 20}/month</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Feed improvement:</span>
                                  <span className="text-green-600">+{Math.floor(Math.random() * 15) + 5}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Similar accounts:</span>
                                  <span className="text-blue-600">{Math.floor(Math.random() * 10) + 3} found</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Mutual connections:</span>
                                  <span className="text-purple-600">{Math.floor(Math.random() * 5) + 1} affected</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-red-50 border border-red-200 rounded">
                            <h6 className="font-medium text-red-800 mb-2">Block Consequences</h6>
                            <div className="space-y-1 text-sm text-red-700">
                              <p>• You won't see their posts or stories</p>
                              <p>• They won't see your activity</p>
                              <p>• Direct messages will be blocked</p>
                              <p>• Mutual friend visibility may be limited</p>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Alternative Actions</h6>
                            <div className="space-y-2">
                              <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700">
                                <Volume2 className="w-4 h-4 mr-2" />
                                Mute Instead
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700">
                                <EyeOff className="w-4 h-4 mr-2" />
                                Hide Posts Only
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700">
                                <Settings className="w-4 h-4 mr-2" />
                                Limit Interactions
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Privacy & Security Tab */}
                <TabsContent value="privacy" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Lock className="w-5 h-5 mr-2" />
                          Privacy Protection Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Information Visibility</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Hide my profile from blocked user</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Hide my activity and posts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Hide mutual friend lists</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide online status/activity</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide location sharing</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Search & Discovery</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Remove from their search results</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Hide from "People you may know"</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block contact list discovery</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide from group member lists</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Data Protection</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Request data deletion from their device</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block screenshot notifications</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Encrypt communication history</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Security Monitoring</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Advanced Protection</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-green-50 border border-green-200 rounded">
                                <h6 className="font-medium text-green-800 mb-1">AI Monitoring</h6>
                                <p className="text-sm text-green-700">
                                  Our AI will monitor for potential alternative accounts or circumvention attempts.
                                </p>
                                <div className="mt-2">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" defaultChecked className="text-black" />
                                    <span className="text-xs text-green-600">Enable smart detection</span>
                                  </label>
                                </div>
                              </div>

                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800 mb-1">Network Protection</h6>
                                <p className="text-sm text-blue-700">
                                  Protect against coordinated harassment from associated accounts.
                                </p>
                                <div className="mt-2 space-y-1">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-blue-600">Block similar accounts</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-blue-600">Monitor mutual connections</span>
                                  </label>
                                </div>
                              </div>

                              <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                                <h6 className="font-medium text-purple-800 mb-1">Behavior Analysis</h6>
                                <p className="text-sm text-purple-700">
                                  Track patterns to improve blocking effectiveness.
                                </p>
                                <div className="mt-2 text-xs text-purple-600">
                                  <p>• Success rate: 94%</p>
                                  <p>• Average block duration: 3.2 months</p>
                                  <p>• Circumvention attempts: 0.8%</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Alert Preferences</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Notify of circumvention attempts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Weekly security reports</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Suspicious activity alerts</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Content Filtering Tab */}
                <TabsContent value="content-filtering" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Filter className="w-5 h-5 mr-2" />
                          Content Blocking Rules
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Direct Content Blocking</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block all posts and stories</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block live streams and videos</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block comments on mutual posts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block collaborative content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block shared media/links</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Fashion-Specific Blocking</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block fashion collabs featuring them</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide brand partnerships</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block outfit inspiration posts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide red carpet coverage</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block shopping recommendations</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Third-Party Content</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block mentions by others</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide news articles featuring them</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block fan accounts content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Hide paparazzi photos</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Smart Filtering</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">AI-Powered Detection</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800 mb-1">Content Recognition</h6>
                                <p className="text-sm text-blue-700 mb-2">
                                  AI automatically identifies and blocks content featuring this user.
                                </p>
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span className="text-blue-600">Image recognition:</span>
                                    <span className="text-blue-800">97% accurate</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-blue-600">Voice detection:</span>
                                    <span className="text-blue-800">94% accurate</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-blue-600">Text analysis:</span>
                                    <span className="text-blue-800">99% accurate</span>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-green-50 border border-green-200 rounded">
                                <h6 className="font-medium text-green-800 mb-1">Pattern Learning</h6>
                                <p className="text-sm text-green-700">
                                  System learns and adapts to improve blocking effectiveness over time.
                                </p>
                                <div className="mt-2 space-y-1">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" defaultChecked className="text-black" />
                                    <span className="text-xs text-green-600">Enable smart learning</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-green-600">Share patterns anonymously</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Filtering Statistics</h5>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                                <p className="font-medium text-red-800">Content Blocked</p>
                                <p className="text-lg font-bold text-red-600">{Math.floor(Math.random() * 1000) + 500}</p>
                              </div>
                              <div className="text-center p-3 bg-yellow-50 border border-yellow-200 rounded">
                                <p className="font-medium text-yellow-800">False Positives</p>
                                <p className="text-lg font-bold text-yellow-600">{Math.floor(Math.random() * 10) + 2}</p>
                              </div>
                              <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                                <p className="font-medium text-green-800">Accuracy Rate</p>
                                <p className="text-lg font-bold text-green-600">{Math.floor(Math.random() * 5) + 95}%</p>
                              </div>
                              <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                                <p className="font-medium text-blue-800">Time Saved</p>
                                <p className="text-lg font-bold text-blue-600">{Math.floor(Math.random() * 20) + 15}h</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Custom Filter Rules</h5>
                            <div className="space-y-2">
                              <input 
                                type="text" 
                                placeholder="Add custom keywords to block..."
                                className="w-full p-2 border border-gray-300 rounded text-sm"
                              />
                              <textarea 
                                placeholder="Advanced filtering rules (regex supported)"
                                className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                              />
                              <Button size="sm" className="w-full bg-purple-600 text-white">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Custom Rule
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Communication Control Tab */}
                <TabsContent value="communication" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <MessageSquareX className="w-5 h-5 mr-2" />
                          Message & Interaction Blocking
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Direct Communication</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block direct messages</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block video/voice calls</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block group invitations</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block event invitations</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block file sharing</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Social Interactions</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block mentions and tags</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Block comments on your posts</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block likes and reactions</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block sharing your content</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Block story views</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Platform-Specific Controls</h5>
                            <div className="space-y-2">
                              <div className="p-3 bg-gray-50 rounded">
                                <p className="font-medium text-black text-sm mb-1">Instagram</p>
                                <div className="space-y-1">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-gray-700">Block Instagram DMs</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-gray-700">Block story mentions</span>
                                  </label>
                                </div>
                              </div>
                              <div className="p-3 bg-gray-50 rounded">
                                <p className="font-medium text-black text-sm mb-1">TikTok</p>
                                <div className="space-y-1">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-gray-700">Block TikTok messages</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-gray-700">Block duet/stitch features</span>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Communication History</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Previous Interactions</h5>
                            <div className="space-y-3">
                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Direct Messages</span>
                                  <Badge className="bg-blue-100 text-blue-800">12 conversations</Badge>
                                </div>
                                <p className="text-xs text-gray-600 mb-2">Last message: 3 days ago</p>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline" className="border-red-300 text-red-700 text-xs px-2 py-1">
                                    Delete History
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs px-2 py-1">
                                    Archive
                                  </Button>
                                </div>
                              </div>

                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Comments & Mentions</span>
                                  <Badge className="bg-green-100 text-green-800">47 interactions</Badge>
                                </div>
                                <p className="text-xs text-gray-600 mb-2">Most recent: 1 week ago</p>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline" className="border-red-300 text-red-700 text-xs px-2 py-1">
                                    Hide All
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs px-2 py-1">
                                    Review
                                  </Button>
                                </div>
                              </div>

                              <div className="p-3 border border-gray-200 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm font-medium text-black">Shared Content</span>
                                  <Badge className="bg-purple-100 text-purple-800">8 items</Badge>
                                </div>
                                <p className="text-xs text-gray-600 mb-2">Last shared: 2 weeks ago</p>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline" className="border-orange-300 text-orange-700 text-xs px-2 py-1">
                                    Remove Access
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-gray-300 text-gray-600 text-xs px-2 py-1">
                                    View List
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Automated Responses</h5>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-black mb-1">Auto-reply Message</label>
                                <textarea 
                                  placeholder="Optional: Set an automatic response if they try to contact you"
                                  className="w-full p-2 border border-gray-300 rounded text-sm h-16 resize-none"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-sm text-gray-700">Send auto-reply once only</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-sm text-gray-700">Log contact attempts</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" defaultChecked className="text-black" />
                                  <span className="text-sm text-gray-700">Notify me of contact attempts</span>
                                </label>
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-red-600 text-white">
                            <MessageSquareX className="w-4 h-4 mr-2" />
                            Apply Communication Block
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Blocked Users History Tab */}
                <TabsContent value="blocked-history" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Users className="w-5 h-5 mr-2" />
                          Currently Blocked Users
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { name: 'Previous Celebrity', platform: 'Instagram', date: '2024-01-15', reason: 'Harassment', active: true },
                            { name: 'Another User', platform: 'TikTok', date: '2024-02-02', reason: 'Spam', active: true },
                            { name: 'Fashion Account', platform: 'Twitter', date: '2024-01-28', reason: 'Inappropriate content', active: false },
                            { name: 'Random User', platform: 'Instagram', date: '2024-02-05', reason: 'Privacy concerns', active: true },
                            { name: 'Brand Account', platform: 'Instagram', date: '2024-01-20', reason: 'Unwanted contact', active: true }
                          ].map((user, index) => (
                            <div key={index} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <p className="font-medium text-black text-sm">{user.name}</p>
                                  <p className="text-xs text-gray-600">{user.platform} • Blocked {user.date}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge className={user.active ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}>
                                    {user.active ? 'Blocked' : 'Unblocked'}
                                  </Badge>
                                  <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 px-2 py-1 text-xs">
                                    {user.active ? 'Unblock' : 'Re-block'}
                                  </Button>
                                </div>
                              </div>
                              <p className="text-xs text-gray-500">Reason: {user.reason}</p>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <Button className="w-full bg-gray-600 text-white">
                            <List className="w-4 h-4 mr-2" />
                            View All Blocked Users
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Blocking Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                              <p className="text-lg font-bold text-red-800">{Math.floor(Math.random() * 50) + 20}</p>
                              <p className="text-xs text-red-600">Total Blocked</p>
                            </div>
                            <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                              <p className="text-lg font-bold text-green-800">{Math.floor(Math.random() * 10) + 5}</p>
                              <p className="text-xs text-green-600">This Month</p>
                            </div>
                            <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                              <p className="text-lg font-bold text-blue-800">{Math.floor(Math.random() * 5) + 2}</p>
                              <p className="text-xs text-blue-600">Unblocked</p>
                            </div>
                            <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                              <p className="text-lg font-bold text-purple-800">{Math.floor(Math.random() * 15) + 85}%</p>
                              <p className="text-xs text-purple-600">Effective Rate</p>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Blocking Patterns</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Most common reason:</span>
                                <span className="text-black">Harassment</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average block duration:</span>
                                <span className="text-black">4.2 months</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Most blocked platform:</span>
                                <span className="text-black">Instagram</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Peak blocking time:</span>
                                <span className="text-black">Evening hours</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h6 className="font-medium text-yellow-800 mb-2">Weekly Summary</h6>
                            <div className="space-y-1 text-sm text-yellow-700">
                              <p>• Blocked {Math.floor(Math.random() * 3) + 1} new users this week</p>
                              <p>• Unblocked {Math.floor(Math.random() * 2)} users</p>
                              <p>• {Math.floor(Math.random() * 5) + 2} circumvention attempts detected</p>
                              <p>• Privacy protection: 98% effective</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Download className="w-4 h-4 mr-2" />
                              Export Block History
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-orange-300 text-orange-700">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Bulk Unblock Tool
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Safety & Support Tab */}
                <TabsContent value="safety-tools" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Shield className="w-5 h-5 mr-2" />
                          Safety Resources & Support
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Immediate Safety Actions</h5>
                            <div className="space-y-2">
                              <Button variant="outline" className="w-full border-red-300 text-red-700 justify-start">
                                <AlertTriangle className="w-4 h-4 mr-2" />
                                Report to Platform Support
                              </Button>
                              <Button variant="outline" className="w-full border-orange-300 text-orange-700 justify-start">
                                <Phone className="w-4 h-4 mr-2" />
                                Contact Emergency Services
                              </Button>
                              <Button variant="outline" className="w-full border-blue-300 text-blue-700 justify-start">
                                <MessageCircle className="w-4 h-4 mr-2" />
                                Chat with Support Agent
                              </Button>
                              <Button variant="outline" className="w-full border-purple-300 text-purple-700 justify-start">
                                <Heart className="w-4 h-4 mr-2" />
                                Access Mental Health Resources
                              </Button>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Documentation Tools</h5>
                            <div className="space-y-2">
                              <Button variant="outline" className="w-full border-gray-300 text-gray-700 justify-start">
                                <Camera className="w-4 h-4 mr-2" />
                                Screenshot Evidence
                              </Button>
                              <Button variant="outline" className="w-full border-gray-300 text-gray-700 justify-start">
                                <FileText className="w-4 h-4 mr-2" />
                                Generate Incident Report
                              </Button>
                              <Button variant="outline" className="w-full border-gray-300 text-gray-700 justify-start">
                                <Archive className="w-4 h-4 mr-2" />
                                Export Communication History
                              </Button>
                              <Button variant="outline" className="w-full border-gray-300 text-gray-700 justify-start">
                                <Clock className="w-4 h-4 mr-2" />
                                Create Timeline of Events
                              </Button>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Crisis Support</h6>
                            <p className="text-sm text-blue-700 mb-2">
                              If you're experiencing harassment or feel unsafe, we're here to help 24/7.
                            </p>
                            <div className="space-y-1 text-xs text-blue-600">
                              <p>• Crisis Hotline: 1-800-XXX-XXXX</p>
                              <p>• Online Chat: Available 24/7</p>
                              <p>• Email Support: safety@fashionsense.com</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Advanced Protection Options</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Enhanced Security Features</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-green-50 border border-green-200 rounded">
                                <h6 className="font-medium text-green-800 mb-1">Two-Factor Authentication</h6>
                                <p className="text-sm text-green-700 mb-2">
                                  Add extra security to prevent account compromise.
                                </p>
                                <Button size="sm" className="bg-green-600 text-white">
                                  Enable 2FA
                                </Button>
                              </div>

                              <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                                <h6 className="font-medium text-purple-800 mb-1">Privacy Mode</h6>
                                <p className="text-sm text-purple-700 mb-2">
                                  Enhanced privacy settings for maximum protection.
                                </p>
                                <div className="space-y-1">
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-purple-600">Private profile mode</span>
                                  </label>
                                  <label className="flex items-center space-x-2">
                                    <input type="checkbox" className="text-black" />
                                    <span className="text-xs text-purple-600">Limited data sharing</span>
                                  </label>
                                </div>
                              </div>

                              <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                                <h6 className="font-medium text-orange-800 mb-1">Legal Resources</h6>
                                <p className="text-sm text-orange-700 mb-2">
                                  Access to legal advice and documentation assistance.
                                </p>
                                <Button size="sm" variant="outline" className="border-orange-300 text-orange-700">
                                  <Scale className="w-3 h-3 mr-1" />
                                  Legal Help
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Community Resources</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                                <div>
                                  <p className="font-medium text-black">Support Groups</p>
                                  <p className="text-gray-600 text-xs">Connect with others who've experienced similar situations</p>
                                </div>
                              </div>
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                                <div>
                                  <p className="font-medium text-black">Educational Resources</p>
                                  <p className="text-gray-600 text-xs">Learn about digital safety and privacy protection</p>
                                </div>
                              </div>
                              <div className="flex items-start space-x-2">
                                <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                                <div>
                                  <p className="font-medium text-black">Professional Counseling</p>
                                  <p className="text-gray-600 text-xs">Access to licensed mental health professionals</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <BookOpen className="w-4 h-4 mr-2" />
                              Safety Guide
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Users className="w-4 h-4 mr-2" />
                              Join Support Community
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex justify-center pt-4">
                    <Button className="bg-red-600 text-white px-8 py-3">
                      <ShieldX className="w-5 h-5 mr-2" />
                      Block {blockModal.celebrityName}
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Copy Link Modal */}
      {copyLinkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Link2 className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Share {copyLinkModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Advanced link sharing with analytics, customization, and security features
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCopyLinkModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[70vh] overflow-y-auto">
              <Tabs defaultValue="basic-sharing" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="basic-sharing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Basic Sharing
                  </TabsTrigger>
                  <TabsTrigger value="custom-links" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Custom Links
                  </TabsTrigger>
                  <TabsTrigger value="social-platforms" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Social Platforms
                  </TabsTrigger>
                  <TabsTrigger value="embed-codes" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Embed & API
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Link Analytics
                  </TabsTrigger>
                  <TabsTrigger value="security" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Privacy & Security
                  </TabsTrigger>
                </TabsList>

                {/* Basic Sharing Tab */}
                <TabsContent value="basic-sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Copy className="w-5 h-5 mr-2" />
                          Quick Copy Links
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Standard Link</label>
                            <div className="flex space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/post/${copyLinkModal.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm bg-gray-50"
                              />
                              <Button size="sm" className="bg-blue-600 text-white px-4">
                                <Copy className="w-4 h-4 mr-1" />
                                Copy
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Short Link</label>
                            <div className="flex space-x-2">
                              <input 
                                type="text" 
                                value={`https://fash.ly/${copyLinkModal.id.substring(0, 8)}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm bg-gray-50"
                              />
                              <Button size="sm" className="bg-green-600 text-white px-4">
                                <Copy className="w-4 h-4 mr-1" />
                                Copy
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-1">QR Code Link</label>
                            <div className="flex items-center space-x-3">
                              <div className="w-20 h-20 bg-gray-200 rounded border-2 border-gray-300 flex items-center justify-center">
                                <QrCode className="w-8 h-8 text-gray-400" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm text-gray-600 mb-2">Scannable QR code for mobile sharing</p>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline" className="border-black text-black">
                                    <Download className="w-4 h-4 mr-1" />
                                    Download PNG
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-black text-black">
                                    <Share2 className="w-4 h-4 mr-1" />
                                    Share QR
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Post Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="border border-gray-300 rounded-lg overflow-hidden">
                            <img 
                              src={copyLinkModal.imageUrl}
                              alt={`${copyLinkModal.celebrityName} post preview`}
                              className="w-full h-48 object-cover"
                            />
                            <div className="p-3">
                              <h4 className="font-bold text-black mb-1">{copyLinkModal.celebrityName}</h4>
                              <p className="text-sm text-gray-600 mb-2">
                                {copyLinkModal.platform} • {new Date(copyLinkModal.timestamp).toLocaleDateString()}
                              </p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center space-x-1">
                                  <Heart className="w-4 h-4" />
                                  <span>{(copyLinkModal.engagement.likes / 1000).toFixed(1)}K</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MessageCircle className="w-4 h-4" />
                                  <span>{(copyLinkModal.engagement.comments / 1000).toFixed(1)}K</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Share2 className="w-4 h-4" />
                                  <span>{(copyLinkModal.engagement.shares / 1000).toFixed(1)}K</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h6 className="font-medium text-blue-800 mb-2">Share Settings</h6>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-blue-700">Include preview image</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-blue-700">Show engagement metrics</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-blue-700">Add attribution link</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Custom Links Tab */}
                <TabsContent value="custom-links" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Settings className="w-5 h-5 mr-2" />
                          Link Customization
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Slug</label>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-600">fashionsense.com/</span>
                              <input 
                                type="text" 
                                placeholder="custom-slug-here"
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Create a memorable, branded link</p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Campaign Tags</label>
                            <input 
                              type="text" 
                              placeholder="e.g., summer-2024, red-carpet"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                            <p className="text-xs text-gray-500 mt-1">Track performance with UTM parameters</p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Expiration Date</label>
                            <select className="w-full p-2 border border-gray-300 rounded text-sm">
                              <option>Never expires</option>
                              <option>24 hours</option>
                              <option>7 days</option>
                              <option>30 days</option>
                              <option>Custom date</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Access Control</label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="access" defaultChecked />
                                <span className="text-sm text-gray-700">Public (anyone can access)</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="access" />
                                <span className="text-sm text-gray-700">Password protected</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="radio" name="access" />
                                <span className="text-sm text-gray-700">Registered users only</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Link Preview Options</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Title</label>
                            <input 
                              type="text" 
                              defaultValue={`${copyLinkModal.celebrityName}'s Latest Look`}
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Description</label>
                            <textarea 
                              placeholder="Add a custom description for social media previews..."
                              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Preview Image</label>
                            <div className="flex space-x-3">
                              <div className="flex-1">
                                <select className="w-full p-2 border border-gray-300 rounded text-sm">
                                  <option>Original post image</option>
                                  <option>Custom thumbnail</option>
                                  <option>Logo overlay</option>
                                  <option>Collage view</option>
                                </select>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Upload className="w-4 h-4 mr-1" />
                                Upload
                              </Button>
                            </div>
                          </div>

                          <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                            <h6 className="font-medium text-black mb-2">Preview Example</h6>
                            <div className="space-y-2">
                              <div className="font-medium text-sm text-blue-600">
                                {copyLinkModal.celebrityName}'s Latest Look | FashionSense
                              </div>
                              <div className="text-sm text-gray-600">
                                Discover the complete outfit breakdown, shopping links, and style inspiration from this celebrity look.
                              </div>
                              <div className="text-xs text-green-600">
                                fashionsense.com
                              </div>
                            </div>
                          </div>

                          <Button className="w-full bg-purple-600 text-white">
                            <Wand2 className="w-4 h-4 mr-2" />
                            Generate Custom Link
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Social Platforms Tab */}
                <TabsContent value="social-platforms" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Share2 className="w-5 h-5 mr-2" />
                          Direct Platform Sharing
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { platform: 'Instagram Stories', icon: '📷', color: 'from-purple-400 to-pink-400', users: '2.4B' },
                            { platform: 'TikTok', icon: '🎵', color: 'from-black to-gray-800', users: '1.7B' },
                            { platform: 'Twitter/X', icon: '🐦', color: 'from-blue-400 to-blue-600', users: '550M' },
                            { platform: 'Facebook', icon: '👥', color: 'from-blue-600 to-blue-700', users: '3.0B' },
                            { platform: 'Pinterest', icon: '📌', color: 'from-red-500 to-red-600', users: '450M' },
                            { platform: 'LinkedIn', icon: '💼', color: 'from-blue-700 to-blue-800', users: '900M' }
                          ].map((social) => (
                            <div key={social.platform} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div className="flex items-center space-x-3">
                                <div className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center text-white text-lg`}>
                                  {social.icon}
                                </div>
                                <div>
                                  <p className="font-medium text-black text-sm">{social.platform}</p>
                                  <p className="text-xs text-gray-600">{social.users} users</p>
                                </div>
                              </div>
                              <Button size="sm" className="bg-black text-white">
                                Share
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Platform Optimization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Content Formatting</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Auto-add hashtags</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Optimize image sizes</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Add platform watermarks</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Include shopping tags</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Scheduling Options</h5>
                            <div className="space-y-2">
                              <select className="w-full p-2 border border-gray-300 rounded text-sm">
                                <option>Share immediately</option>
                                <option>Schedule for optimal time</option>
                                <option>Custom schedule</option>
                                <option>Save as draft</option>
                              </select>
                              <div className="flex space-x-2">
                                <input type="date" className="flex-1 p-2 border border-gray-300 rounded text-sm" />
                                <input type="time" className="flex-1 p-2 border border-gray-300 rounded text-sm" />
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h6 className="font-medium text-green-800 mb-2">Best Times to Post</h6>
                            <div className="space-y-1 text-sm text-green-700">
                              <p>• Instagram: 6-8 PM weekdays</p>
                              <p>• TikTok: 6-9 AM, 7-9 PM</p>
                              <p>• Twitter: 9 AM, 12-3 PM</p>
                              <p>• Pinterest: 8-11 PM</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Cross-Platform Campaign</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Multi-Platform Strategy</h5>
                            <div className="space-y-2">
                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800 mb-1">Coordinated Campaign</h6>
                                <p className="text-sm text-blue-700">Share across all platforms with optimized content for each</p>
                                <div className="mt-2">
                                  <Button size="sm" className="bg-blue-600 text-white">
                                    <Zap className="w-4 h-4 mr-1" />
                                    Launch Campaign
                                  </Button>
                                </div>
                              </div>

                              <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                                <h6 className="font-medium text-purple-800 mb-1">Sequential Rollout</h6>
                                <p className="text-sm text-purple-700">Staggered posting across platforms for maximum reach</p>
                                <div className="mt-2">
                                  <Button size="sm" variant="outline" className="border-purple-300 text-purple-700">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    Schedule Rollout
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Platform Performance</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Expected reach:</span>
                                <span className="text-black">847K users</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Engagement rate:</span>
                                <span className="text-green-600">4.2%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Best performing:</span>
                                <span className="text-purple-600">Instagram</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Content Variations</h5>
                            <div className="space-y-2">
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Image className="w-4 h-4 mr-2" />
                                Generate Platform Previews
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Type className="w-4 h-4 mr-2" />
                                Customize Captions
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Embed & API Tab */}
                <TabsContent value="embed-codes" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Code className="w-5 h-5 mr-2" />
                          Embed Code Generator
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Embed Options</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Show engagement metrics</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Include shopping links</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Auto-play videos</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Show related posts</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Embed Size</h5>
                            <div className="grid grid-cols-2 gap-2">
                              <button className="p-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                                Small (300×400)
                              </button>
                              <button className="p-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                                Medium (400×600)
                              </button>
                              <button className="p-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                                Large (500×750)
                              </button>
                              <button className="p-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                                Responsive
                              </button>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-2">Generated Code</h5>
                            <textarea 
                              value={`<iframe src="https://fashionsense.com/embed/post/${copyLinkModal.id}?metrics=true&shopping=true" width="400" height="600" frameborder="0" scrolling="no"></iframe>`}
                              readOnly
                              className="w-full p-3 border border-gray-300 rounded text-xs h-24 resize-none bg-gray-50 font-mono"
                            />
                            <div className="flex space-x-2 mt-2">
                              <Button size="sm" className="bg-blue-600 text-white flex-1">
                                <Copy className="w-4 h-4 mr-1" />
                                Copy Code
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Eye className="w-4 h-4 mr-1" />
                                Preview
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">API Integration</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">API Endpoints</h5>
                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm font-mono text-blue-600">GET /api/posts/{copyLinkModal.id}</code>
                                  <Badge className="bg-green-100 text-green-800">JSON</Badge>
                                </div>
                                <p className="text-xs text-gray-600">Retrieve post data and metadata</p>
                              </div>

                              <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm font-mono text-blue-600">GET /api/outfits/{copyLinkModal.id}</code>
                                  <Badge className="bg-blue-100 text-blue-800">JSON</Badge>
                                </div>
                                <p className="text-xs text-gray-600">Get detailed outfit breakdown and shopping links</p>
                              </div>

                              <div className="p-3 bg-gray-50 border border-gray-300 rounded">
                                <div className="flex items-center justify-between mb-2">
                                  <code className="text-sm font-mono text-blue-600">GET /api/analytics/{copyLinkModal.id}</code>
                                  <Badge className="bg-purple-100 text-purple-800">JSON</Badge>
                                </div>
                                <p className="text-xs text-gray-600">Access engagement and performance metrics</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">API Authentication</h5>
                            <div className="space-y-2">
                              <input 
                                type="text" 
                                placeholder="Your API key"
                                className="w-full p-2 border border-gray-300 rounded text-sm"
                              />
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline" className="border-green-300 text-green-700">
                                  <Key className="w-4 h-4 mr-1" />
                                  Generate Key
                                </Button>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
                                  <FileText className="w-4 h-4 mr-1" />
                                  View Docs
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Webhook Setup</h5>
                            <div className="space-y-2">
                              <input 
                                type="url" 
                                placeholder="https://your-site.com/webhook"
                                className="w-full p-2 border border-gray-300 rounded text-sm"
                              />
                              <div className="space-y-1">
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-sm text-gray-700">Engagement updates</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-sm text-gray-700">New comments</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                  <input type="checkbox" className="text-black" />
                                  <span className="text-sm text-gray-700">Price changes</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Link Analytics Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2" />
                          Link Performance
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                              <div className="text-lg font-bold text-blue-800">{Math.floor(Math.random() * 10000) + 5000}</div>
                              <div className="text-xs text-blue-600">Total Clicks</div>
                            </div>
                            <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                              <div className="text-lg font-bold text-green-800">{Math.floor(Math.random() * 5000) + 2000}</div>
                              <div className="text-xs text-green-600">Unique Visitors</div>
                            </div>
                            <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                              <div className="text-lg font-bold text-purple-800">{Math.floor(Math.random() * 20) + 60}%</div>
                              <div className="text-xs text-purple-600">Engagement Rate</div>
                            </div>
                            <div className="text-center p-3 bg-orange-50 border border-orange-200 rounded">
                              <div className="text-lg font-bold text-orange-800">{Math.floor(Math.random() * 10) + 15}%</div>
                              <div className="text-xs text-orange-600">Conversion Rate</div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Traffic Sources</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Instagram:</span>
                                <span className="text-black">{Math.floor(Math.random() * 30) + 40}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">TikTok:</span>
                                <span className="text-black">{Math.floor(Math.random() * 20) + 25}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Direct:</span>
                                <span className="text-black">{Math.floor(Math.random() * 15) + 15}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Other:</span>
                                <span className="text-black">{Math.floor(Math.random() * 10) + 10}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Geographic Distribution</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Top Countries</h5>
                            <div className="space-y-3">
                              {[
                                { country: 'United States', flag: '🇺🇸', percentage: Math.floor(Math.random() * 20) + 35 },
                                { country: 'United Kingdom', flag: '🇬🇧', percentage: Math.floor(Math.random() * 10) + 15 },
                                { country: 'Canada', flag: '🇨🇦', percentage: Math.floor(Math.random() * 8) + 10 },
                                { country: 'Australia', flag: '🇦🇺', percentage: Math.floor(Math.random() * 6) + 8 },
                                { country: 'Germany', flag: '🇩🇪', percentage: Math.floor(Math.random() * 5) + 6 }
                              ].map((location) => (
                                <div key={location.country} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-lg">{location.flag}</span>
                                    <span className="text-sm text-gray-700">{location.country}</span>
                                  </div>
                                  <span className="text-sm font-medium text-black">{location.percentage}%</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Device Breakdown</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Mobile:</span>
                                <span className="text-black">{Math.floor(Math.random() * 15) + 70}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Desktop:</span>
                                <span className="text-black">{Math.floor(Math.random() * 10) + 20}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tablet:</span>
                                <span className="text-black">{Math.floor(Math.random() * 5) + 5}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Time-Based Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Peak Activity Hours</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">9:00 AM:</span>
                                <span className="text-black">{Math.floor(Math.random() * 200) + 100} clicks</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">1:00 PM:</span>
                                <span className="text-black">{Math.floor(Math.random() * 300) + 200} clicks</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">6:00 PM:</span>
                                <span className="text-black">{Math.floor(Math.random() * 400) + 300} clicks</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">9:00 PM:</span>
                                <span className="text-black">{Math.floor(Math.random() * 250) + 150} clicks</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Weekly Trends</h5>
                            <div className="space-y-2">
                              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                                <div key={day} className="flex justify-between text-sm">
                                  <span className="text-gray-600">{day}:</span>
                                  <span className="text-black">{Math.floor(Math.random() * 1000) + 500} clicks</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button size="sm" variant="outline" className="w-full border-black text-black">
                              <Download className="w-4 h-4 mr-2" />
                              Export Report
                            </Button>
                            <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Refresh Data
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Privacy & Security Tab */}
                <TabsContent value="security" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Shield className="w-5 h-5 mr-2" />
                          Link Security Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Access Controls</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Password protection</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Geographic restrictions</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Time-based access limits</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">IP address filtering</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Privacy Options</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Hide from search engines</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Disable right-click protection</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Anonymous viewing mode</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">GDPR compliance mode</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Data Protection</h5>
                            <div className="space-y-2">
                              <div className="p-3 bg-green-50 border border-green-200 rounded">
                                <h6 className="font-medium text-green-800 mb-1">SSL Encryption</h6>
                                <p className="text-sm text-green-700">All data transmitted securely with 256-bit encryption</p>
                              </div>
                              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                                <h6 className="font-medium text-blue-800 mb-1">Data Retention</h6>
                                <p className="text-sm text-blue-700">Analytics data stored for 90 days maximum</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Link Management</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Link Status</h5>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded">
                                <div className="flex items-center space-x-2">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-sm font-medium text-green-800">Active</span>
                                </div>
                                <Badge className="bg-green-100 text-green-800">Live</Badge>
                              </div>
                              
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Created:</span>
                                  <span className="text-black">{new Date().toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Last accessed:</span>
                                  <span className="text-black">{Math.floor(Math.random() * 60)} minutes ago</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Expires:</span>
                                  <span className="text-black">Never</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Quick Actions</h5>
                            <div className="space-y-2">
                              <Button size="sm" variant="outline" className="w-full border-orange-300 text-orange-700">
                                <Pause className="w-4 h-4 mr-2" />
                                Temporarily Disable
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700">
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Regenerate Link
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-red-300 text-red-700">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Link
                              </Button>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Security Alerts</h5>
                            <div className="space-y-2">
                              <div className="p-2 bg-yellow-50 border border-yellow-200 rounded">
                                <div className="flex items-center space-x-2">
                                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                                  <span className="text-sm text-yellow-800">Unusual activity detected</span>
                                </div>
                                <p className="text-xs text-yellow-700 mt-1">High click rate from unknown sources</p>
                              </div>
                              
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline" className="border-yellow-300 text-yellow-700 flex-1">
                                  <Eye className="w-4 h-4 mr-1" />
                                  Investigate
                                </Button>
                                <Button size="sm" variant="outline" className="border-red-300 text-red-700 flex-1">
                                  <ShieldX className="w-4 h-4 mr-1" />
                                  Block
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Eye className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Preview {previewModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Interactive preview with multiple viewing modes, device simulations, and engagement insights
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPreviewModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="live-preview" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="live-preview" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Live Preview
                  </TabsTrigger>
                  <TabsTrigger value="device-views" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Device Views
                  </TabsTrigger>
                  <TabsTrigger value="embed-preview" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Embed Preview
                  </TabsTrigger>
                  <TabsTrigger value="social-formats" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Social Formats
                  </TabsTrigger>
                  <TabsTrigger value="engagement-sim" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Engagement Sim
                  </TabsTrigger>
                  <TabsTrigger value="analytics-view" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Analytics View
                  </TabsTrigger>
                </TabsList>

                {/* Live Preview Tab */}
                <TabsContent value="live-preview" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center justify-between">
                            Full-Size Preview
                            <div className="flex space-x-2">
                              <Badge className="bg-green-100 text-green-800">Live</Badge>
                              <Badge className="bg-blue-100 text-blue-800">Interactive</Badge>
                            </div>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="relative bg-white border border-gray-200 rounded-lg overflow-hidden" style={{height: '600px'}}>
                            <div className="absolute top-4 left-4 right-4 bg-white rounded-lg shadow-lg border-2 border-black p-4">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                                    <User className="w-6 h-6 text-gray-600" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-black">{previewModal.celebrityName}</h4>
                                    <p className="text-sm text-gray-600">@{previewModal.celebrityName.toLowerCase().replace(' ', '')}</p>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-500">
                                  {new Date(previewModal.timestamp).toLocaleString()}
                                </div>
                              </div>

                              <img 
                                src={previewModal.imageUrl}
                                alt={`${previewModal.celebrityName} post preview`}
                                className="w-full h-80 object-cover rounded-lg mb-3"
                              />

                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-6">
                                  <div className="flex items-center space-x-2">
                                    <Heart className="w-5 h-5 text-red-500" />
                                    <span className="text-sm font-medium">{(previewModal.engagement.likes / 1000).toFixed(1)}K</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <MessageCircle className="w-5 h-5 text-blue-500" />
                                    <span className="text-sm font-medium">{(previewModal.engagement.comments / 1000).toFixed(1)}K</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Share2 className="w-5 h-5 text-green-500" />
                                    <span className="text-sm font-medium">{(previewModal.engagement.shares / 1000).toFixed(1)}K</span>
                                  </div>
                                </div>
                                <Button size="sm" variant="outline" className="border-black text-black">
                                  <ShoppingBag className="w-4 h-4 mr-1" />
                                  Shop Look
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-4">
                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Preview Controls</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Theme Mode</label>
                            <div className="flex space-x-2">
                              <Button size="sm" className="bg-white text-black border border-black flex-1">Light</Button>
                              <Button size="sm" variant="outline" className="border-black text-black flex-1">Dark</Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Zoom Level</label>
                            <div className="grid grid-cols-3 gap-1">
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">75%</Button>
                              <Button size="sm" className="bg-black text-white text-xs">100%</Button>
                              <Button size="sm" variant="outline" className="border-black text-black text-xs">125%</Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Layout Options</label>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Show engagement</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" defaultChecked className="text-black" />
                                <span className="text-sm text-gray-700">Show timestamp</span>
                              </label>
                              <label className="flex items-center space-x-2">
                                <input type="checkbox" className="text-black" />
                                <span className="text-sm text-gray-700">Auto-refresh</span>
                              </label>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Download className="w-4 h-4 mr-2" />
                            Save Screenshot
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share Preview
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Open Original
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                {/* Device Views Tab */}
                <TabsContent value="device-views" className="p-6 space-y-6">
                  <div className="grid grid-cols-4 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Smartphone className="w-5 h-5 mr-2" />
                          Mobile View
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="bg-black rounded-2xl p-2" style={{aspectRatio: '9/16'}}>
                          <div className="bg-white rounded-xl h-full p-2 overflow-hidden">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                                <div>
                                  <div className="text-xs font-bold">{previewModal.celebrityName}</div>
                                  <div className="text-xs text-gray-500">2h</div>
                                </div>
                              </div>
                              <button className="text-xs">⋯</button>
                            </div>
                            <img 
                              src={previewModal.imageUrl}
                              alt="Mobile preview"
                              className="w-full h-32 object-cover rounded mb-2"
                            />
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex space-x-3">
                                <span>♥ {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                                <span>💬 {Math.floor(previewModal.engagement.comments / 1000)}K</span>
                                <span>↗ {Math.floor(previewModal.engagement.shares / 1000)}K</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Tablet className="w-5 h-5 mr-2" />
                          Tablet View
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="bg-black rounded-lg p-2" style={{aspectRatio: '4/3'}}>
                          <div className="bg-white rounded h-full p-3 overflow-hidden">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                                <div>
                                  <div className="text-sm font-bold">{previewModal.celebrityName}</div>
                                  <div className="text-xs text-gray-500">2 hours ago</div>
                                </div>
                              </div>
                            </div>
                            <img 
                              src={previewModal.imageUrl}
                              alt="Tablet preview"
                              className="w-full h-20 object-cover rounded mb-2"
                            />
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex space-x-4">
                                <span>❤ {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                                <span>💬 {Math.floor(previewModal.engagement.comments / 1000)}K</span>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black text-xs px-2 py-1">
                                Shop
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Monitor className="w-5 h-5 mr-2" />
                          Desktop View
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="bg-gray-200 rounded p-2" style={{aspectRatio: '16/10'}}>
                          <div className="bg-white rounded h-full p-2 overflow-hidden">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                                <div className="text-xs font-bold">{previewModal.celebrityName}</div>
                                <div className="text-xs text-gray-500">• 2h</div>
                              </div>
                              <div className="text-xs">⋯</div>
                            </div>
                            <img 
                              src={previewModal.imageUrl}
                              alt="Desktop preview"
                              className="w-full h-16 object-cover rounded mb-1"
                            />
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex space-x-2">
                                <span>👍 {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                                <span>💬 {Math.floor(previewModal.engagement.comments / 1000)}K</span>
                                <span>🔄 {Math.floor(previewModal.engagement.shares / 1000)}K</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Device Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center">
                          <div className="text-lg font-bold text-black">72%</div>
                          <div className="text-xs text-gray-600">Mobile Traffic</div>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Mobile:</span>
                            <span className="text-black">72%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Desktop:</span>
                            <span className="text-black">18%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tablet:</span>
                            <span className="text-black">10%</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full border-black text-black text-xs">
                          <BarChart3 className="w-3 h-3 mr-1" />
                          Full Report
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Embed Preview Tab */}
                <TabsContent value="embed-preview" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Small Embed (300x400)</CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="border-2 border-gray-300 rounded p-2" style={{width: '150px', height: '200px', fontSize: '8px'}}>
                          <div className="flex items-center space-x-1 mb-1">
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                            <div className="font-bold truncate">{previewModal.celebrityName}</div>
                          </div>
                          <img 
                            src={previewModal.imageUrl}
                            alt="Small embed preview"
                            className="w-full h-20 object-cover rounded mb-1"
                          />
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-2 text-xs">
                              <span>♥ {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                              <span>💬 {Math.floor(previewModal.engagement.comments / 100)}</span>
                            </div>
                            <button className="bg-black text-white px-1 rounded text-xs">Shop</button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Medium Embed (400x600)</CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="border-2 border-gray-300 rounded p-3" style={{width: '200px', height: '300px', fontSize: '10px'}}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                            <div>
                              <div className="font-bold">{previewModal.celebrityName}</div>
                              <div className="text-gray-500 text-xs">Fashion Inspiration</div>
                            </div>
                          </div>
                          <img 
                            src={previewModal.imageUrl}
                            alt="Medium embed preview"
                            className="w-full h-32 object-cover rounded mb-2"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex space-x-3">
                                <span>❤ {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                                <span>💬 {Math.floor(previewModal.engagement.comments / 1000)}K</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full bg-black text-white text-xs py-1">
                              <ShoppingBag className="w-3 h-3 mr-1" />
                              Shop This Look
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Large Embed (500x750)</CardTitle>
                      </CardHeader>
                      <CardContent className="p-2">
                        <div className="border-2 border-gray-300 rounded p-4" style={{width: '250px', height: '375px', fontSize: '11px'}}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                              <div>
                                <div className="font-bold">{previewModal.celebrityName}</div>
                                <div className="text-gray-500 text-xs">{new Date(previewModal.timestamp).toLocaleDateString()}</div>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">⋯</div>
                          </div>
                          <img 
                            src={previewModal.imageUrl}
                            alt="Large embed preview"
                            className="w-full h-40 object-cover rounded mb-3"
                          />
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex space-x-4">
                                <span>♥ {Math.floor(previewModal.engagement.likes / 1000)}K</span>
                                <span>💬 {Math.floor(previewModal.engagement.comments / 1000)}K</span>
                                <span>↗ {Math.floor(previewModal.engagement.shares / 1000)}K</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-600 mb-2">
                              Total outfit value: ${previewModal.totalOutfitValue.toLocaleString()}
                            </div>
                            <Button className="w-full bg-black text-white text-xs py-2">
                              <ShoppingBag className="w-3 h-3 mr-2" />
                              Shop Complete Look - ${previewModal.totalOutfitValue.toLocaleString()}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Embed Customization</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Border Style</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>None</option>
                            <option>Thin Border</option>
                            <option>Thick Border</option>
                            <option>Rounded Corners</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Color Theme</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Light</option>
                            <option>Dark</option>
                            <option>Brand Colors</option>
                            <option>Custom</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Button Style</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Standard</option>
                            <option>Minimal</option>
                            <option>Bold</option>
                            <option>Custom CTA</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Layout</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Vertical</option>
                            <option>Horizontal</option>
                            <option>Grid</option>
                            <option>Carousel</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex space-x-4">
                        <Button className="bg-purple-600 text-white">
                          <Wand2 className="w-4 h-4 mr-2" />
                          Generate Custom Embed
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Code className="w-4 h-4 mr-2" />
                          View Generated Code
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Download className="w-4 h-4 mr-2" />
                          Export All Sizes
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Social Formats Tab */}
                <TabsContent value="social-formats" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { platform: 'Instagram', size: 'Square (1080x1080)', color: 'from-purple-400 to-pink-400', icon: '📷' },
                      { platform: 'Instagram Stories', size: 'Vertical (1080x1920)', color: 'from-purple-600 to-pink-600', icon: '📱' },
                      { platform: 'TikTok', size: 'Vertical (1080x1920)', color: 'from-black to-gray-800', icon: '🎵' },
                      { platform: 'Twitter/X', size: 'Horizontal (1200x675)', color: 'from-blue-400 to-blue-600', icon: '🐦' },
                      { platform: 'Facebook', size: 'Multiple formats', color: 'from-blue-600 to-blue-700', icon: '👥' },
                      { platform: 'Pinterest', size: 'Pin (1000x1500)', color: 'from-red-500 to-red-600', icon: '📌' }
                    ].map((format) => (
                      <Card key={format.platform} className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <div className={`w-8 h-8 bg-gradient-to-r ${format.color} rounded-full flex items-center justify-center text-white mr-3`}>
                              {format.icon}
                            </div>
                            {format.platform}
                          </CardTitle>
                          <p className="text-sm text-gray-600">{format.size}</p>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="bg-gray-100 rounded p-2 aspect-square flex items-center justify-center">
                            <img 
                              src={previewModal.imageUrl}
                              alt={`${format.platform} format preview`}
                              className="w-full h-full object-cover rounded"
                              style={{
                                aspectRatio: format.platform.includes('Stories') || format.platform === 'TikTok' 
                                  ? '9/16' 
                                  : format.platform === 'Pinterest' 
                                  ? '2/3' 
                                  : format.platform === 'Twitter/X' 
                                  ? '16/9' 
                                  : '1/1'
                              }}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Engagement Rate:</span>
                              <span className="text-green-600">{(Math.random() * 5 + 2).toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Optimal Time:</span>
                              <span className="text-black">{Math.floor(Math.random() * 12 + 1)}:00 PM</span>
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="border-black text-black flex-1">
                              <Eye className="w-3 h-3 mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" variant="outline" className="border-black text-black flex-1">
                              <Download className="w-3 h-3 mr-1" />
                              Export
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Multi-Platform Campaign Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                          <div className="text-lg font-bold text-purple-800">{Math.floor(Math.random() * 500 + 200)}K</div>
                          <div className="text-xs text-purple-600">Instagram Reach</div>
                        </div>
                        <div className="text-center p-3 bg-black text-white rounded">
                          <div className="text-lg font-bold">{Math.floor(Math.random() * 300 + 150)}K</div>
                          <div className="text-xs">TikTok Views</div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                          <div className="text-lg font-bold text-blue-800">{Math.floor(Math.random() * 100 + 50)}K</div>
                          <div className="text-xs text-blue-600">Twitter Impressions</div>
                        </div>
                        <div className="text-center p-3 bg-red-50 border border-red-200 rounded">
                          <div className="text-lg font-bold text-red-800">{Math.floor(Math.random() * 80 + 40)}K</div>
                          <div className="text-xs text-red-600">Pinterest Saves</div>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-green-600 text-white">
                          <Zap className="w-4 h-4 mr-2" />
                          Launch Multi-Platform Campaign
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Posts
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Analytics Forecast
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Engagement Simulation Tab */}
                <TabsContent value="engagement-sim" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Live Engagement Simulator</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-gray-50 border border-gray-300 rounded p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-bold text-black">{previewModal.celebrityName}</h4>
                            <Badge className="bg-red-100 text-red-800">● LIVE</Badge>
                          </div>
                          
                          <img 
                            src={previewModal.imageUrl}
                            alt="Engagement simulation"
                            className="w-full h-40 object-cover rounded mb-4"
                          />

                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Heart className="w-5 h-5 text-red-500" />
                                  <span className="font-medium">{Math.floor(Math.random() * 50000 + previewModal.engagement.likes)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MessageCircle className="w-5 h-5 text-blue-500" />
                                  <span className="font-medium">{Math.floor(Math.random() * 5000 + previewModal.engagement.comments)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Share2 className="w-5 h-5 text-green-500" />
                                  <span className="font-medium">{Math.floor(Math.random() * 2000 + previewModal.engagement.shares)}</span>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Engagement Rate:</span>
                                <span className="text-green-600 font-medium">{(Math.random() * 3 + 4).toFixed(2)}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Growth Rate:</span>
                                <span className="text-blue-600 font-medium">+{(Math.random() * 15 + 5).toFixed(1)}%</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Viral Potential:</span>
                                <span className="text-purple-600 font-medium">{Math.floor(Math.random() * 40 + 60)}%</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Button size="sm" className="w-full bg-red-600 text-white">
                            <Play className="w-4 h-4 mr-2" />
                            Start Live Simulation
                          </Button>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="border-black text-black flex-1">
                              <RefreshCw className="w-4 h-4 mr-1" />
                              Reset
                            </Button>
                            <Button size="sm" variant="outline" className="border-black text-black flex-1">
                              <Pause className="w-4 h-4 mr-1" />
                              Pause
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Patterns</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Peak Engagement Times</h5>
                            <div className="space-y-2">
                              {[
                                { time: '9:00 AM', percentage: Math.floor(Math.random() * 20 + 70) },
                                { time: '1:00 PM', percentage: Math.floor(Math.random() * 25 + 75) },
                                { time: '6:00 PM', percentage: Math.floor(Math.random() * 30 + 80) },
                                { time: '9:00 PM', percentage: Math.floor(Math.random() * 25 + 75) }
                              ].map((time) => (
                                <div key={time.time} className="flex items-center justify-between">
                                  <span className="text-sm text-gray-600">{time.time}</span>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-20 h-2 bg-gray-200 rounded-full">
                                      <div 
                                        className="h-2 bg-blue-500 rounded-full"
                                        style={{ width: `${time.percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-sm font-medium">{time.percentage}%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Audience Demographics</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Age 18-24:</span>
                                <span className="text-black">32%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Age 25-34:</span>
                                <span className="text-black">45%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Age 35+:</span>
                                <span className="text-black">23%</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Interaction Types</h5>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Likes:</span>
                                <span className="text-red-600">68%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Comments:</span>
                                <span className="text-blue-600">22%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Shares:</span>
                                <span className="text-green-600">10%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">A/B Testing Simulation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Version A (Current)</h5>
                          <div className="p-3 border border-gray-300 rounded">
                            <img 
                              src={previewModal.imageUrl}
                              alt="Version A"
                              className="w-full h-24 object-cover rounded mb-2"
                            />
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Engagement:</span>
                                <span className="text-green-600">4.2%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Clicks:</span>
                                <span className="text-blue-600">1,247</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Version B (Alternative)</h5>
                          <div className="p-3 border border-gray-300 rounded">
                            <img 
                              src={previewModal.imageUrl}
                              alt="Version B"
                              className="w-full h-24 object-cover rounded mb-2 brightness-110"
                            />
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Engagement:</span>
                                <span className="text-green-600">5.1%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Clicks:</span>
                                <span className="text-blue-600">1,689</span>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 mt-2">+21% Better</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-purple-600 text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Run A/B Test
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Test Results
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Analytics View Tab */}
                <TabsContent value="analytics-view" className="p-6 space-y-6">
                  <div className="grid grid-cols-4 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-center p-3 bg-blue-50 border border-blue-200 rounded">
                          <div className="text-2xl font-bold text-blue-800">{Math.floor(Math.random() * 50000 + previewModal.engagement.likes)}</div>
                          <div className="text-sm text-blue-600">Total Likes</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                          <div className="text-2xl font-bold text-green-800">{Math.floor(Math.random() * 5000 + previewModal.engagement.comments)}</div>
                          <div className="text-sm text-green-600">Comments</div>
                        </div>
                        <div className="text-center p-3 bg-purple-50 border border-purple-200 rounded">
                          <div className="text-2xl font-bold text-purple-800">{Math.floor(Math.random() * 2000 + previewModal.engagement.shares)}</div>
                          <div className="text-sm text-purple-600">Shares</div>
                        </div>
                        <div className="text-center p-3 bg-orange-50 border border-orange-200 rounded">
                          <div className="text-2xl font-bold text-orange-800">{(Math.random() * 2 + 4).toFixed(1)}%</div>
                          <div className="text-sm text-orange-600">Engagement Rate</div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Audience Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h5 className="font-medium text-black mb-3">Top Countries</h5>
                          <div className="space-y-2">
                            {[
                              { country: 'United States', flag: '🇺🇸', percentage: Math.floor(Math.random() * 20 + 35) },
                              { country: 'United Kingdom', flag: '🇬🇧', percentage: Math.floor(Math.random() * 10 + 15) },
                              { country: 'Canada', flag: '🇨🇦', percentage: Math.floor(Math.random() * 8 + 10) },
                              { country: 'Australia', flag: '🇦🇺', percentage: Math.floor(Math.random() * 6 + 8) }
                            ].map((location) => (
                              <div key={location.country} className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <span>{location.flag}</span>
                                  <span className="text-sm text-gray-700">{location.country}</span>
                                </div>
                                <span className="text-sm font-medium">{location.percentage}%</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">Gender Split</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Female:</span>
                              <span className="text-pink-600">73%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Male:</span>
                              <span className="text-blue-600">25%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Other:</span>
                              <span className="text-gray-600">2%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Shopping Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center p-3 bg-green-50 border border-green-200 rounded">
                          <div className="text-xl font-bold text-green-800">${Math.floor(Math.random() * 50000 + 25000)}</div>
                          <div className="text-sm text-green-600">Sales Generated</div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Click-through rate:</span>
                            <span className="text-black">{(Math.random() * 5 + 3).toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Conversion rate:</span>
                            <span className="text-green-600">{(Math.random() * 2 + 1).toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Avg. order value:</span>
                            <span className="text-black">${Math.floor(Math.random() * 200 + 150)}</span>
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-2">Top Items</h5>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Shoes:</span>
                              <span className="text-black">34%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Dress:</span>
                              <span className="text-black">28%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Accessories:</span>
                              <span className="text-black">22%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Bag:</span>
                              <span className="text-black">16%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Trend Analysis</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h5 className="font-medium text-black mb-3">Virality Score</h5>
                          <div className="text-center p-4 bg-gradient-to-r from-yellow-100 to-orange-100 border border-orange-200 rounded">
                            <div className="text-3xl font-bold text-orange-800">{Math.floor(Math.random() * 30 + 70)}</div>
                            <div className="text-sm text-orange-600">Viral Potential</div>
                            <Badge className="bg-orange-100 text-orange-800 mt-2">High</Badge>
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium text-black mb-3">Trend Factors</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Celebrity popularity:</span>
                              <span className="text-green-600">95%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Outfit uniqueness:</span>
                              <span className="text-blue-600">87%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Timing relevance:</span>
                              <span className="text-purple-600">92%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Social momentum:</span>
                              <span className="text-orange-600">78%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Comprehensive Analytics Dashboard</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-5 gap-4">
                        <div className="text-center p-3 border border-gray-300 rounded">
                          <div className="text-lg font-bold text-black">{Math.floor(Math.random() * 1000000 + 500000)}</div>
                          <div className="text-xs text-gray-600">Total Impressions</div>
                        </div>
                        <div className="text-center p-3 border border-gray-300 rounded">
                          <div className="text-lg font-bold text-black">{Math.floor(Math.random() * 100000 + 50000)}</div>
                          <div className="text-xs text-gray-600">Unique Reach</div>
                        </div>
                        <div className="text-center p-3 border border-gray-300 rounded">
                          <div className="text-lg font-bold text-black">{Math.floor(Math.random() * 10000 + 5000)}</div>
                          <div className="text-xs text-gray-600">Profile Visits</div>
                        </div>
                        <div className="text-center p-3 border border-gray-300 rounded">
                          <div className="text-lg font-bold text-black">{Math.floor(Math.random() * 5000 + 2500)}</div>
                          <div className="text-xs text-gray-600">Website Clicks</div>
                        </div>
                        <div className="text-center p-3 border border-gray-300 rounded">
                          <div className="text-lg font-bold text-black">{Math.floor(Math.random() * 1000 + 500)}</div>
                          <div className="text-xs text-gray-600">Saves</div>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-blue-600 text-white">
                          <Download className="w-4 h-4 mr-2" />
                          Export Full Report
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          Advanced Analytics
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Bell className="w-4 h-4 mr-2" />
                          Set Performance Alerts
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Copy Code Modal */}
      {copyCodeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Code className="w-6 h-6 text-purple-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Copy Embed Code for {copyCodeModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Generate customizable embed codes, API snippets, and integration solutions for multiple platforms
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCopyCodeModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="embed-codes" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="embed-codes" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Embed Codes
                  </TabsTrigger>
                  <TabsTrigger value="api-snippets" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    API Snippets
                  </TabsTrigger>
                  <TabsTrigger value="widgets" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Custom Widgets
                  </TabsTrigger>
                  <TabsTrigger value="integrations" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Integrations
                  </TabsTrigger>
                  <TabsTrigger value="code-generator" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Code Generator
                  </TabsTrigger>
                  <TabsTrigger value="developer-tools" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Developer Tools
                  </TabsTrigger>
                </TabsList>

                {/* Embed Codes Tab */}
                <TabsContent value="embed-codes" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Basic Embed Codes</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">HTML iFrame</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`<iframe src="https://fashionsense.com/embed/${copyCodeModal.id}" width="400" height="600" frameborder="0" scrolling="no"></iframe>`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-20 resize-none bg-gray-50"
                            />
                            <Button 
                              size="sm" 
                              className="absolute top-2 right-2 bg-green-600 text-white"
                              onClick={() => navigator.clipboard.writeText(`<iframe src="https://fashionsense.com/embed/${copyCodeModal.id}" width="400" height="600" frameborder="0" scrolling="no"></iframe>`)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">WordPress Shortcode</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`[fashionsense_post id="${copyCodeModal.id}" width="400" height="600"]`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-16 resize-none bg-gray-50"
                            />
                            <Button 
                              size="sm" 
                              className="absolute top-2 right-2 bg-green-600 text-white"
                              onClick={() => navigator.clipboard.writeText(`[fashionsense_post id="${copyCodeModal.id}" width="400" height="600"]`)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">React Component</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`<FashionSenseEmbed 
  postId="${copyCodeModal.id}" 
  width={400} 
  height={600}
  showEngagement={true}
  theme="light"
/>`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-24 resize-none bg-gray-50"
                            />
                            <Button 
                              size="sm" 
                              className="absolute top-2 right-2 bg-green-600 text-white"
                              onClick={() => navigator.clipboard.writeText(`<FashionSenseEmbed postId="${copyCodeModal.id}" width={400} height={600} showEngagement={true} theme="light" />`)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">JavaScript SDK</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`FashionSense.embed('${copyCodeModal.id}', {
  container: '#fashion-post',
  width: 400,
  height: 600,
  responsive: true
});`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-24 resize-none bg-gray-50"
                            />
                            <Button 
                              size="sm" 
                              className="absolute top-2 right-2 bg-green-600 text-white"
                              onClick={() => navigator.clipboard.writeText(`FashionSense.embed('${copyCodeModal.id}', { container: '#fashion-post', width: 400, height: 600, responsive: true });`)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Embed Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Width</label>
                            <select className="w-full p-2 border border-gray-300 rounded text-sm">
                              <option>300px</option>
                              <option>400px</option>
                              <option>500px</option>
                              <option>100%</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Height</label>
                            <select className="w-full p-2 border border-gray-300 rounded text-sm">
                              <option>400px</option>
                              <option>500px</option>
                              <option>600px</option>
                              <option>Auto</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Display Options</label>
                          <div className="space-y-2">
                            {[
                              'Show engagement metrics',
                              'Show celebrity name',
                              'Show timestamp',
                              'Show shopping links',
                              'Enable responsive design',
                              'Dark mode compatible'
                            ].map((option) => (
                              <label key={option} className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Theme</label>
                          <div className="grid grid-cols-2 gap-2">
                            <Button size="sm" className="bg-white text-black border border-black">Light</Button>
                            <Button size="sm" variant="outline" className="border-black text-black">Dark</Button>
                            <Button size="sm" variant="outline" className="border-black text-black">Auto</Button>
                            <Button size="sm" variant="outline" className="border-black text-black">Custom</Button>
                          </div>
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <Wand2 className="w-4 h-4 mr-2" />
                          Generate Custom Embed
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* API Snippets Tab */}
                <TabsContent value="api-snippets" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">REST API Examples</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">GET Post Data</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`curl -X GET "https://api.fashionsense.com/v1/posts/${copyCodeModal.id}" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-20 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-blue-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">JavaScript Fetch</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`fetch('https://api.fashionsense.com/v1/posts/${copyCodeModal.id}', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-28 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-blue-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Python Requests</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`import requests

headers = {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
}

response = requests.get(
    f'https://api.fashionsense.com/v1/posts/${copyCodeModal.id}',
    headers=headers
)
data = response.json()`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-32 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-blue-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">GraphQL Queries</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Basic Query</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`query GetPost($id: ID!) {
  post(id: $id) {
    id
    celebrityName
    imageUrl
    timestamp
    platform
    engagement {
      likes
      comments
      shares
    }
    detectedItems {
      name
      brand
      price
      url
    }
  }
}`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-40 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-green-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Variables</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`{
  "id": "${copyCodeModal.id}"
}`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-16 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-green-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Apollo Client Example</label>
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={`import { gql, useQuery } from '@apollo/client';

const GET_POST = gql\`
  query GetPost($id: ID!) {
    post(id: $id) {
      id celebrityName imageUrl
      engagement { likes comments }
    }
  }
\`;

function PostComponent() {
  const { loading, error, data } = useQuery(GET_POST, {
    variables: { id: "${copyCodeModal.id}" }
  });
}`}
                              className="w-full p-3 border border-gray-300 rounded text-xs font-mono h-40 resize-none bg-gray-50"
                            />
                            <Button size="sm" className="absolute top-2 right-2 bg-green-600 text-white">
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Custom Widgets Tab */}
                <TabsContent value="widgets" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Compact Widget</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="bg-white border-2 border-gray-300 rounded p-3" style={{width: '200px', height: '150px'}}>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                            <span className="text-xs font-bold">{copyCodeModal.celebrityName}</span>
                          </div>
                          <img 
                            src={copyCodeModal.imageUrl}
                            alt="Compact widget"
                            className="w-full h-16 object-cover rounded mb-2"
                          />
                          <div className="text-xs text-center">
                            <span>❤ {Math.floor(copyCodeModal.engagement.likes / 1000)}K</span>
                            <Button size="sm" className="ml-2 bg-black text-white text-xs px-2 py-1">Shop</Button>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full border-black text-black">
                          <Copy className="w-3 h-3 mr-1" />
                          Copy Code
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Card Widget</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="bg-white border-2 border-gray-300 rounded-lg p-4" style={{width: '250px', height: '200px'}}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                              <div>
                                <div className="text-sm font-bold">{copyCodeModal.celebrityName}</div>
                                <div className="text-xs text-gray-500">{copyCodeModal.platform}</div>
                              </div>
                            </div>
                          </div>
                          <img 
                            src={copyCodeModal.imageUrl}
                            alt="Card widget"
                            className="w-full h-20 object-cover rounded mb-3"
                          />
                          <div className="flex justify-between items-center text-xs">
                            <div className="flex space-x-2">
                              <span>♥ {Math.floor(copyCodeModal.engagement.likes / 1000)}K</span>
                              <span>💬 {Math.floor(copyCodeModal.engagement.comments / 1000)}K</span>
                            </div>
                            <Button size="sm" className="bg-black text-white text-xs px-2 py-1">Shop Look</Button>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full border-black text-black">
                          <Copy className="w-3 h-3 mr-1" />
                          Copy Code
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Banner Widget</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="bg-white border-2 border-gray-300 rounded p-2" style={{width: '300px', height: '80px'}}>
                          <div className="flex items-center space-x-3 h-full">
                            <img 
                              src={copyCodeModal.imageUrl}
                              alt="Banner widget"
                              className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                              <div className="text-sm font-bold">{copyCodeModal.celebrityName}</div>
                              <div className="text-xs text-gray-600">Shop this look</div>
                              <div className="text-xs">
                                <span>❤ {Math.floor(copyCodeModal.engagement.likes / 1000)}K</span>
                                <span className="ml-2">💬 {Math.floor(copyCodeModal.engagement.comments / 1000)}K</span>
                              </div>
                            </div>
                            <Button size="sm" className="bg-black text-white text-xs">Shop</Button>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="w-full border-black text-black">
                          <Copy className="w-3 h-3 mr-1" />
                          Copy Code
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Widget Builder</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Widget Type</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Compact</option>
                            <option>Card</option>
                            <option>Banner</option>
                            <option>Carousel</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Color Scheme</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Light</option>
                            <option>Dark</option>
                            <option>Brand</option>
                            <option>Custom</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Border Style</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>None</option>
                            <option>Thin</option>
                            <option>Thick</option>
                            <option>Rounded</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Animation</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>None</option>
                            <option>Fade In</option>
                            <option>Slide Up</option>
                            <option>Scale</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-purple-600 text-white">
                          <Wand2 className="w-4 h-4 mr-2" />
                          Generate Widget Code
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Eye className="w-4 h-4 mr-2" />
                          Preview Widget
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Integrations Tab */}
                <TabsContent value="integrations" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { name: 'WordPress', icon: '🗜️', code: '[fashionsense_post id="' + copyCodeModal.id + '"]' },
                      { name: 'Shopify', icon: '🛍️', code: '{% render "fashionsense-embed", post_id: "' + copyCodeModal.id + '" %}' },
                      { name: 'Wix', icon: '🎨', code: '<div class="fashionsense-embed" data-post="' + copyCodeModal.id + '"></div>' },
                      { name: 'Squarespace', icon: '📐', code: '<div class="sqs-block-content"><div id="fs-embed-' + copyCodeModal.id + '"></div></div>' },
                      { name: 'Webflow', icon: '💫', code: '<div fs-post-id="' + copyCodeModal.id + '" class="fashionsense-embed"></div>' },
                      { name: 'Ghost', icon: '👻', code: '{{#fashionsense_post id="' + copyCodeModal.id + '"}}{{/fashionsense_post}}' }
                    ].map((platform) => (
                      <Card key={platform.name} className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <span className="text-2xl mr-3">{platform.icon}</span>
                            {platform.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="relative">
                            <textarea 
                              readOnly
                              value={platform.code}
                              className="w-full p-2 border border-gray-300 rounded text-xs font-mono h-16 resize-none bg-gray-50"
                            />
                            <Button 
                              size="sm" 
                              className="absolute top-1 right-1 bg-green-600 text-white"
                              onClick={() => navigator.clipboard.writeText(platform.code)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                          <div className="text-xs text-gray-600">
                            Compatible with {platform.name} themes and plugins
                          </div>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            View Integration Guide
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Custom Integration Builder</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Platform</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>Custom HTML/CSS</option>
                            <option>React/Vue/Angular</option>
                            <option>Django/Flask</option>
                            <option>Ruby on Rails</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Data Format</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>JSON</option>
                            <option>XML</option>
                            <option>GraphQL</option>
                            <option>RSS</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Auth Method</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>API Key</option>
                            <option>OAuth 2.0</option>
                            <option>JWT Token</option>
                            <option>Basic Auth</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-black mb-1">Cache Strategy</label>
                          <select className="w-full p-2 border border-gray-300 rounded text-sm">
                            <option>No Cache</option>
                            <option>5 minutes</option>
                            <option>1 hour</option>
                            <option>24 hours</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-blue-600 text-white">
                          <Wand2 className="w-4 h-4 mr-2" />
                          Generate Integration Code
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <FileText className="w-4 h-4 mr-2" />
                          Download Documentation
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Code Generator Tab */}
                <TabsContent value="code-generator" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Advanced Code Generator</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Framework</label>
                            <select className="w-full p-2 border border-gray-300 rounded text-sm">
                              <option>Vanilla JavaScript</option>
                              <option>React</option>
                              <option>Vue.js</option>
                              <option>Angular</option>
                              <option>Svelte</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-black mb-1">Language</label>
                            <select className="w-full p-2 border border-gray-300 rounded text-sm">
                              <option>JavaScript</option>
                              <option>TypeScript</option>
                              <option>Python</option>
                              <option>PHP</option>
                              <option>Ruby</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Features to Include</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              'Lazy loading',
                              'Error handling',
                              'Responsive design',
                              'Accessibility',
                              'SEO optimization',
                              'Analytics tracking'
                            ].map((feature) => (
                              <label key={feature} className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">{feature}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-black mb-2">Output Format</label>
                          <div className="space-y-2">
                            {['Single file', 'Component with styles', 'Full project structure', 'NPM package'].map((format) => (
                              <label key={format} className="flex items-center space-x-2 text-sm">
                                <input type="radio" name="output" defaultChecked={format === 'Single file'} className="rounded" />
                                <span className="text-gray-700">{format}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <Button className="w-full bg-green-600 text-white">
                          <Zap className="w-4 h-4 mr-2" />
                          Generate Complete Code
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Generated Code Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-xs h-64 overflow-y-auto">
                          {`// React Component Example
import React, { useState, useEffect } from 'react';

const FashionSenseEmbed = ({ 
  postId = "${copyCodeModal.id}",
  width = 400,
  height = 600,
  theme = "light" 
}) => {
  const [postData, setPostData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(\`https://api.fashionsense.com/v1/posts/\${postId}\`)
      .then(response => response.json())
      .then(data => {
        setPostData(data);
        setLoading(false);
      });
  }, [postId]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="fashionsense-embed" 
         style={{ width, height }}>
      <div className="post-header">
        <h3>{postData.celebrityName}</h3>
      </div>
      <img src={postData.imageUrl} 
           alt="Celebrity outfit" />
      <div className="engagement">
        ❤ {postData.engagement.likes}
      </div>
    </div>
  );
};

export default FashionSenseEmbed;`}
                        </div>

                        <div className="flex space-x-2">
                          <Button size="sm" className="bg-blue-600 text-white flex-1">
                            <Copy className="w-3 h-3 mr-1" />
                            Copy Code
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black flex-1">
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Template Library</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        {[
                          { name: 'E-commerce Integration', desc: 'Full shopping cart integration', lang: 'React/PHP' },
                          { name: 'Blog Post Widget', desc: 'Perfect for fashion blogs', lang: 'WordPress' },
                          { name: 'Social Media Feed', desc: 'Instagram-style display', lang: 'Vue.js' },
                          { name: 'Mobile App SDK', desc: 'Native mobile integration', lang: 'React Native' }
                        ].map((template) => (
                          <div key={template.name} className="p-3 border border-gray-300 rounded">
                            <h5 className="font-medium text-black text-sm mb-1">{template.name}</h5>
                            <p className="text-xs text-gray-600 mb-2">{template.desc}</p>
                            <Badge className="bg-blue-100 text-blue-800 text-xs">{template.lang}</Badge>
                            <Button size="sm" variant="outline" className="w-full mt-2 border-black text-black text-xs">
                              Use Template
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Developer Tools Tab */}
                <TabsContent value="developer-tools" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Testing Tools</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Target className="w-4 h-4 mr-2" />
                            Test Embed Responsiveness
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Zap className="w-4 h-4 mr-2" />
                            Load Performance Test
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Shield className="w-4 h-4 mr-2" />
                            Security Validation
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Settings className="w-4 h-4 mr-2" />
                            Browser Compatibility
                          </Button>
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black mb-2">Test Results</h5>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Performance:</span>
                              <span className="text-green-600">98/100</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Accessibility:</span>
                              <span className="text-green-600">95/100</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Security:</span>
                              <span className="text-green-600">100/100</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Debug Console</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-black text-green-400 p-3 rounded font-mono text-xs h-40 overflow-y-auto">
                          {`[INFO] Embed loaded successfully
[DEBUG] Post ID: ${copyCodeModal.id}
[DEBUG] Celebrity: ${copyCodeModal.celebrityName}
[DEBUG] Platform: ${copyCodeModal.platform}
[INFO] Engagement data loaded
[DEBUG] Likes: ${copyCodeModal.engagement.likes}
[DEBUG] Comments: ${copyCodeModal.engagement.comments}
[INFO] Shopping links initialized
[DEBUG] Items detected: ${copyCodeModal.detectedItems.length}
[SUCCESS] Embed ready for display`}
                        </div>

                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="border-black text-black flex-1">
                            <RefreshCw className="w-3 h-3 mr-1" />
                            Clear Log
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black flex-1">
                            <Download className="w-3 h-3 mr-1" />
                            Export Log
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">API Documentation</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-1">API Endpoint</h5>
                            <code className="text-xs text-blue-700">GET /v1/posts/{copyCodeModal.id}</code>
                          </div>
                          
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-1">Response Format</h5>
                            <code className="text-xs text-green-700">application/json</code>
                          </div>
                          
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-1">Rate Limits</h5>
                            <code className="text-xs text-purple-700">1000 req/hour</code>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <FileText className="w-4 h-4 mr-2" />
                            Full API Docs
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Key className="w-4 h-4 mr-2" />
                            Get API Key
                          </Button>
                          <Button size="sm" variant="outline" className="w-full border-black text-black">
                            <Phone className="w-4 h-4 mr-2" />
                            Developer Support
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">SDK Downloads & Resources</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        {[
                          { name: 'JavaScript SDK', size: '45KB', version: 'v2.1.0' },
                          { name: 'React Components', size: '78KB', version: 'v1.8.2' },
                          { name: 'WordPress Plugin', size: '156KB', version: 'v3.0.1' },
                          { name: 'Mobile SDK', size: '2.1MB', version: 'v1.5.0' }
                        ].map((sdk) => (
                          <div key={sdk.name} className="p-3 border border-gray-300 rounded text-center">
                            <h5 className="font-medium text-black text-sm mb-1">{sdk.name}</h5>
                            <p className="text-xs text-gray-600 mb-2">{sdk.size} • {sdk.version}</p>
                            <Button size="sm" className="w-full bg-blue-600 text-white text-xs">
                              <Download className="w-3 h-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-purple-600 text-white">
                          <Package className="w-4 h-4 mr-2" />
                          Download All SDKs
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Integration Guide
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Users className="w-4 h-4 mr-2" />
                          Developer Community
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Like Post Modal */}
      {likePostModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Heart className="w-6 h-6 text-red-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Like {likePostModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Express your appreciation with likes, reactions, and social engagement across platforms
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setLikePostModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="like-options" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="like-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Like Options
                  </TabsTrigger>
                  <TabsTrigger value="reactions" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Reactions
                  </TabsTrigger>
                  <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Engagement
                  </TabsTrigger>
                  <TabsTrigger value="social-sharing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Social Sharing
                  </TabsTrigger>
                  <TabsTrigger value="fan-community" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Fan Community
                  </TabsTrigger>
                  <TabsTrigger value="activity-tracking" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Activity Tracking
                  </TabsTrigger>
                </TabsList>

                {/* Like Options Tab */}
                <TabsContent value="like-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Post Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="relative">
                          <img 
                            src={likePostModal.imageUrl}
                            alt={`${likePostModal.celebrityName} post to like`}
                            className="w-full rounded-lg border-2 border-black object-cover"
                            style={{height: '300px'}}
                          />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-red-500 text-white">Ready to Like</Badge>
                          </div>
                          <div className="absolute bottom-3 right-3">
                            <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                              {new Date(likePostModal.timestamp).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Celebrity:</span>
                            <span className="text-gray-600">{likePostModal.celebrityName}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Platform:</span>
                            <span className="text-gray-600 capitalize">{likePostModal.platform}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Current Likes:</span>
                            <span className="text-red-500 font-bold">{likePostModal.engagement.likes.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Engagement Rate:</span>
                            <span className="text-green-600 font-medium">
                              {((likePostModal.engagement.likes / (likePostModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Like Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-red-500 text-white">
                            <Heart className="w-4 h-4 mr-2" />
                            Like Post
                          </Button>
                          <Button className="bg-pink-500 text-white">
                            <Heart className="w-4 h-4 mr-2 fill-current" />
                            Double Tap
                          </Button>
                          <Button variant="outline" className="border-red-500 text-red-500">
                            <ThumbsUp className="w-4 h-4 mr-2" />
                            Super Like
                          </Button>
                          <Button variant="outline" className="border-purple-500 text-purple-500">
                            <Star className="w-4 h-4 mr-2" />
                            Add to Favorites
                          </Button>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black">Like Settings:</h5>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Show in activity feed</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Notify celebrity</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" className="rounded" />
                              <span className="text-gray-700">Share to my story</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" className="rounded" />
                              <span className="text-gray-700">Add to liked collection</span>
                            </label>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black mb-2">Privacy Level:</h5>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" defaultChecked className="rounded" />
                              <span className="text-gray-700">Public like (visible to all)</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" className="rounded" />
                              <span className="text-gray-700">Friends only</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="radio" name="privacy" className="rounded" />
                              <span className="text-gray-700">Private like</span>
                            </label>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Reactions Tab */}
                <TabsContent value="reactions" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Emoji Reactions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-4 gap-3">
                          {[
                            { emoji: '❤️', name: 'Love', count: '2.3M' },
                            { emoji: '😍', name: 'Heart Eyes', count: '1.8M' },
                            { emoji: '🔥', name: 'Fire', count: '1.2M' },
                            { emoji: '✨', name: 'Sparkles', count: '890K' },
                            { emoji: '👑', name: 'Crown', count: '674K' },
                            { emoji: '💎', name: 'Diamond', count: '432K' },
                            { emoji: '🤩', name: 'Star Struck', count: '321K' },
                            { emoji: '💯', name: 'Perfect', count: '287K' }
                          ].map((reaction) => (
                            <button key={reaction.name} className="p-3 border-2 border-gray-300 rounded text-center hover:border-red-500 transition-colors">
                              <div className="text-2xl mb-1">{reaction.emoji}</div>
                              <div className="text-xs text-gray-600">{reaction.name}</div>
                              <div className="text-xs font-medium text-black">{reaction.count}</div>
                            </button>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black mb-2">Custom Reaction</h5>
                          <div className="flex space-x-2">
                            <input 
                              type="text" 
                              placeholder="Type your reaction..."
                              className="flex-1 p-2 border border-gray-300 rounded text-sm"
                            />
                            <Button size="sm" className="bg-purple-600 text-white">
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Reaction Analytics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">8.7M</div>
                            <div className="text-sm text-gray-600">Total Reactions</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">47</div>
                            <div className="text-sm text-gray-600">Reaction Types</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h5 className="font-medium text-black">Most Popular:</h5>
                          {[
                            { reaction: '❤️ Love', percentage: 34 },
                            { reaction: '😍 Heart Eyes', percentage: 28 },
                            { reaction: '🔥 Fire', percentage: 19 },
                            { reaction: '✨ Sparkles', percentage: 12 }
                          ].map((item) => (
                            <div key={item.reaction} className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">{item.reaction}</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="h-2 rounded-full bg-red-500"
                                    style={{ width: `${item.percentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-black font-medium">{item.percentage}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Trending Reactions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { emoji: '🤯', name: 'Mind Blown', trend: '+234%', new: true },
                            { emoji: '👸', name: 'Queen', trend: '+189%', new: false },
                            { emoji: '💫', name: 'Dizzy', trend: '+156%', new: true },
                            { emoji: '🎉', name: 'Party', trend: '+134%', new: false },
                            { emoji: '🌟', name: 'Star', trend: '+98%', new: false }
                          ].map((trend) => (
                            <div key={trend.name} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                              <div className="flex items-center space-x-3">
                                <span className="text-xl">{trend.emoji}</span>
                                <div>
                                  <div className="text-sm font-medium text-black">{trend.name}</div>
                                  {trend.new && <Badge className="bg-green-500 text-white text-xs">New</Badge>}
                                </div>
                              </div>
                              <div className="text-sm font-bold text-green-600">{trend.trend}</div>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Set Reaction Alert
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Engagement Tab */}
                <TabsContent value="engagement" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-blue-600 text-white">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Add Comment
                          </Button>
                          <Button className="bg-green-600 text-white">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share Post
                          </Button>
                          <Button variant="outline" className="border-purple-500 text-purple-500">
                            <Bookmark className="w-4 h-4 mr-2" />
                            Save to Collection
                          </Button>
                          <Button variant="outline" className="border-orange-500 text-orange-500">
                            <Bell className="w-4 h-4 mr-2" />
                            Turn on Notifications
                          </Button>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-gray-200">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Quick Comment</label>
                            <textarea 
                              placeholder="Write your comment about this amazing outfit..."
                              className="w-full p-2 border border-gray-300 rounded text-sm h-20 resize-none"
                            />
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-blue-600 text-white">
                              <Send className="w-4 h-4 mr-1" />
                              Post Comment
                            </Button>
                            <Button size="sm" variant="outline" className="border-black text-black">
                              <Eye className="w-4 h-4 mr-1" />
                              Preview
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black">Comment Templates:</h5>
                          {[
                            'Absolutely stunning! 😍',
                            'This look is everything! 🔥',
                            'Where is this outfit from?',
                            'You look amazing! ✨',
                            'Style goals! 👑'
                          ].map((template) => (
                            <button key={template} className="w-full text-left p-2 border border-gray-200 rounded text-sm hover:bg-gray-50">
                              {template}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">12.4M</div>
                            <div className="text-sm text-gray-600">Total Engagements</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">94.2%</div>
                            <div className="text-sm text-gray-600">Positive Sentiment</div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-medium text-black">Engagement Breakdown:</h5>
                          <div className="space-y-2">
                            {[
                              { type: 'Likes & Reactions', count: '8.7M', color: 'red' },
                              { type: 'Comments', count: '2.1M', color: 'blue' },
                              { type: 'Shares', count: '1.2M', color: 'green' },
                              { type: 'Saves', count: '456K', color: 'purple' }
                            ].map((item) => (
                              <div key={item.type} className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <div className={`w-3 h-3 bg-${item.color}-500 rounded-full`}></div>
                                  <span className="text-sm text-gray-600">{item.type}</span>
                                </div>
                                <span className="text-sm font-medium text-black">{item.count}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black">Peak Engagement Times:</h5>
                          <div className="space-y-2">
                            {[
                              { time: '8:00 PM - 10:00 PM', activity: 'Highest', percentage: 34 },
                              { time: '12:00 PM - 2:00 PM', activity: 'Moderate', percentage: 28 },
                              { time: '6:00 AM - 8:00 AM', activity: 'Low', percentage: 18 }
                            ].map((peak) => (
                              <div key={peak.time} className="flex items-center justify-between text-sm">
                                <span className="text-gray-600">{peak.time}</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-black">{peak.activity}</span>
                                  <span className="text-gray-500">({peak.percentage}%)</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Social Sharing Tab */}
                <TabsContent value="social-sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { platform: 'Instagram', icon: SiInstagram, color: 'pink', followers: '2.3M' },
                      { platform: 'TikTok', icon: SiTiktok, color: 'black', followers: '1.8M' },
                      { platform: 'Twitter', icon: SiX, color: 'blue', followers: '1.2M' }
                    ].map((social) => (
                      <Card key={social.platform} className="border-2 border-black">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <social.icon className="w-5 h-5 mr-2" />
                            {social.platform}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-black">{social.followers}</div>
                            <div className="text-sm text-gray-600">Your Followers</div>
                          </div>

                          <div className="space-y-3">
                            <Button className={`w-full bg-${social.color === 'black' ? 'gray-900' : social.color}-600 text-white`}>
                              <Share2 className="w-4 h-4 mr-2" />
                              Share to {social.platform}
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Share to Story
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <Send className="w-4 h-4 mr-2" />
                              Send Direct Message
                            </Button>
                          </div>

                          <div className="space-y-2 pt-3 border-t border-gray-200">
                            <h6 className="text-sm font-medium text-black">Share Options:</h6>
                            <div className="space-y-1">
                              <label className="flex items-center space-x-2 text-xs">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Include caption</span>
                              </label>
                              <label className="flex items-center space-x-2 text-xs">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Add your comment</span>
                              </label>
                              <label className="flex items-center space-x-2 text-xs">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Tag celebrity</span>
                              </label>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Cross-Platform Campaign</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center p-3 border border-gray-200 rounded">
                          <div className="text-lg font-bold text-black">5.2M</div>
                          <div className="text-xs text-gray-600">Total Reach</div>
                        </div>
                        <div className="text-center p-3 border border-gray-200 rounded">
                          <div className="text-lg font-bold text-black">847K</div>
                          <div className="text-xs text-gray-600">Engagements</div>
                        </div>
                        <div className="text-center p-3 border border-gray-200 rounded">
                          <div className="text-lg font-bold text-black">3.4%</div>
                          <div className="text-xs text-gray-600">CTR</div>
                        </div>
                        <div className="text-center p-3 border border-gray-200 rounded">
                          <div className="text-lg font-bold text-black">$2.47</div>
                          <div className="text-xs text-gray-600">CPE</div>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-purple-600 text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Launch Campaign
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Analytics
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Settings className="w-4 h-4 mr-2" />
                          Campaign Settings
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Fan Community Tab */}
                <TabsContent value="fan-community" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Fan Groups & Communities</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { name: 'Style Enthusiasts', members: '234K', activity: 'High', verified: true },
                            { name: 'Fashion Forward Fans', members: '189K', activity: 'Very High', verified: true },
                            { name: 'Celebrity Outfit Hunters', members: '156K', activity: 'Moderate', verified: false },
                            { name: 'Luxury Fashion Club', members: '98K', activity: 'High', verified: true },
                            { name: 'Red Carpet Reviews', members: '76K', activity: 'Low', verified: false }
                          ].map((group) => (
                            <div key={group.name} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                <div>
                                  <div className="flex items-center space-x-2">
                                    <h5 className="font-medium text-black text-sm">{group.name}</h5>
                                    {group.verified && <CheckCircle className="w-4 h-4 text-blue-600" />}
                                  </div>
                                  <p className="text-xs text-gray-600">{group.members} members • {group.activity} activity</p>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                Join
                              </Button>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full bg-blue-600 text-white">
                          <Users className="w-4 h-4 mr-2" />
                          Create Fan Group
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Community Discussions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { topic: 'Best red carpet looks this month', replies: 1234, recent: '2h ago', hot: true },
                            { topic: 'Where to buy similar outfits?', replies: 892, recent: '4h ago', hot: false },
                            { topic: 'Celebrity style evolution discussion', replies: 756, recent: '6h ago', hot: true },
                            { topic: 'Fashion trend predictions 2024', replies: 643, recent: '8h ago', hot: false },
                            { topic: 'Designer vs. affordable alternatives', replies: 521, recent: '12h ago', hot: false }
                          ].map((discussion) => (
                            <div key={discussion.topic} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h5 className="font-medium text-black text-sm">{discussion.topic}</h5>
                                    {discussion.hot && <Badge className="bg-red-500 text-white text-xs">Hot</Badge>}
                                  </div>
                                  <p className="text-xs text-gray-600">
                                    {discussion.replies} replies • Last activity {discussion.recent}
                                  </p>
                                </div>
                                <Button size="sm" variant="outline" className="border-black text-black ml-2">
                                  Join
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full bg-green-600 text-white">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Start Discussion
                        </Button>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black">Fan Achievements & Badges</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-6 gap-4">
                        {[
                          { badge: '👑', name: 'VIP Fan', earned: true, description: 'Top 1% most active fan' },
                          { badge: '⭐', name: 'Early Supporter', earned: true, description: 'Following since debut' },
                          { badge: '🔥', name: 'Trendsetter', earned: false, description: 'Share 100 posts' },
                          { badge: '💎', name: 'Diamond Member', earned: false, description: 'Premium fan status' },
                          { badge: '🎯', name: 'Influence Master', earned: true, description: '1M+ reach achieved' },
                          { badge: '🏆', name: 'Champion Fan', earned: false, description: 'Ultimate fan level' }
                        ].map((achievement) => (
                          <div key={achievement.name} className={`p-3 border-2 rounded text-center ${achievement.earned ? 'border-yellow-500 bg-yellow-50' : 'border-gray-300'}`}>
                            <div className={`text-2xl mb-1 ${achievement.earned ? '' : 'grayscale'}`}>{achievement.badge}</div>
                            <div className="text-xs font-medium text-black">{achievement.name}</div>
                            <div className="text-xs text-gray-600 mt-1">{achievement.description}</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button className="bg-yellow-600 text-white">
                          <Award className="w-4 h-4 mr-2" />
                          View All Achievements
                        </Button>
                        <Button variant="outline" className="border-black text-black">
                          <Target className="w-4 h-4 mr-2" />
                          Achievement Progress
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Activity Tracking Tab */}
                <TabsContent value="activity-tracking" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Your Activity Stats</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">2,347</div>
                            <div className="text-sm text-gray-600">Posts Liked</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">892</div>
                            <div className="text-sm text-gray-600">Comments Made</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-black">456</div>
                            <div className="text-sm text-gray-600">Posts Shared</div>
                          </div>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-black">This Week:</h5>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Likes given:</span>
                              <span className="text-black">127</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Comments posted:</span>
                              <span className="text-black">34</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Hours active:</span>
                              <span className="text-black">23.4h</span>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-blue-600 text-white">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          Detailed Analytics
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Like History</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { celebrity: 'Zendaya', outfit: 'Red carpet gown', time: '2 hours ago', platform: 'Instagram' },
                            { celebrity: 'Rihanna', outfit: 'Street style look', time: '6 hours ago', platform: 'TikTok' },
                            { celebrity: 'Beyoncé', outfit: 'Concert outfit', time: '1 day ago', platform: 'Instagram' },
                            { celebrity: 'Kim K', outfit: 'Business casual', time: '2 days ago', platform: 'Twitter' },
                            { celebrity: 'Lady Gaga', outfit: 'Avant-garde look', time: '3 days ago', platform: 'Instagram' }
                          ].map((like, index) => (
                            <div key={index} className="flex items-center space-x-3 p-2 border border-gray-200 rounded">
                              <div className="w-8 h-8 bg-gray-300 rounded"></div>
                              <div className="flex-1">
                                <div className="text-sm font-medium text-black">{like.celebrity}</div>
                                <div className="text-xs text-gray-600">{like.outfit} • {like.time}</div>
                                <div className="text-xs text-gray-500 capitalize">{like.platform}</div>
                              </div>
                              <Heart className="w-4 h-4 text-red-500 fill-current" />
                            </div>
                          ))}
                        </div>

                        <Button variant="outline" className="w-full border-black text-black">
                          <Clock className="w-4 h-4 mr-2" />
                          View Full History
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Preferences & Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">Your Favorite Style</h5>
                            <div className="text-sm text-purple-700">
                              <div>Red Carpet Glamour (34%)</div>
                              <div>Street Style Chic (28%)</div>
                              <div>Minimalist Fashion (19%)</div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Most Liked Celebrities</h5>
                            <div className="text-sm text-blue-700">
                              <div>1. Zendaya (89 likes)</div>
                              <div>2. Rihanna (76 likes)</div>
                              <div>3. Beyoncé (63 likes)</div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Peak Activity</h5>
                            <div className="text-sm text-green-700">
                              <div>Weekends: 67% more active</div>
                              <div>Evening: 8-10 PM peak</div>
                              <div>Fashion weeks: +234% activity</div>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <Settings className="w-4 h-4 mr-2" />
                          Customize Preferences
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Comment Modal */}
      {commentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <MessageCircle className="w-6 h-6 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Comment on {commentModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Engage with the community through comments, replies, and threaded discussions
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCommentModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="write-comment" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="write-comment" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Write Comment
                  </TabsTrigger>
                  <TabsTrigger value="comment-templates" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Templates
                  </TabsTrigger>
                  <TabsTrigger value="comment-threads" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Comment Threads
                  </TabsTrigger>
                  <TabsTrigger value="moderation" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Moderation
                  </TabsTrigger>
                  <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Analytics
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Settings
                  </TabsTrigger>
                </TabsList>

                {/* Write Comment Tab */}
                <TabsContent value="write-comment" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Post Context</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="relative">
                          <img 
                            src={commentModal.imageUrl}
                            alt={`${commentModal.celebrityName} post to comment on`}
                            className="w-full rounded-lg border-2 border-black object-cover"
                            style={{height: '300px'}}
                          />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-blue-500 text-white">Ready to Comment</Badge>
                          </div>
                          <div className="absolute bottom-3 right-3">
                            <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                              {new Date(commentModal.timestamp).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Celebrity:</span>
                            <span className="text-gray-600">{commentModal.celebrityName}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Platform:</span>
                            <span className="text-gray-600 capitalize">{commentModal.platform}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Current Comments:</span>
                            <span className="text-blue-500 font-bold">{commentModal.engagement.comments.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Comment Rate:</span>
                            <span className="text-green-600 font-medium">
                              {((commentModal.engagement.comments / (commentModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Write Your Comment</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <textarea 
                            placeholder="What do you think about this outfit? Share your thoughts..."
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-sm h-32 resize-none focus:border-blue-500 focus:outline-none"
                          />
                          
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>0 / 500 characters</span>
                            <div className="flex items-center space-x-2">
                              <span>✓ Positive tone</span>
                              <span>✓ Fashion focused</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black">Comment Features:</h5>
                          <div className="grid grid-cols-3 gap-2">
                            <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                              <Users className="w-4 h-4 mr-1" />
                              Tag Friends
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                              <Link className="w-4 h-4 mr-1" />
                              Add Link
                            </Button>
                            <Button size="sm" variant="outline" className="border-gray-300 text-gray-600">
                              <Image className="w-4 h-4 mr-1" />
                              Add Photo
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black">Privacy & Settings:</h5>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Notify me of replies</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" className="rounded" />
                              <span className="text-gray-700">Pin comment to top</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Allow reactions on comment</span>
                            </label>
                          </div>
                        </div>

                        <div className="flex space-x-3 pt-4">
                          <Button className="flex-1 bg-blue-600 text-white">
                            <Send className="w-4 h-4 mr-2" />
                            Post Comment
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <Eye className="w-4 h-4 mr-2" />
                            Preview
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Comment Templates Tab */}
                <TabsContent value="comment-templates" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Fashion Praise Templates</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {[
                          { template: "Absolutely stunning! This look is perfection! ✨", category: "General Praise" },
                          { template: "The way this outfit fits is incredible! Goals! 🔥", category: "Fit Appreciation" },
                          { template: "This color palette is everything! So sophisticated! 🎨", category: "Color Commentary" },
                          { template: "The styling details here are immaculate! 👌", category: "Styling Focus" },
                          { template: "This is why [Celebrity] is a fashion icon! 👑", category: "Icon Status" }
                        ].map((item, index) => (
                          <button key={index} className="w-full text-left p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                            <div className="text-sm text-black mb-1">{item.template}</div>
                            <div className="text-xs text-gray-500">{item.category}</div>
                          </button>
                        ))}
                        
                        <Button className="w-full bg-purple-600 text-white">
                          <Plus className="w-4 h-4 mr-2" />
                          Create Custom Template
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Shopping Inquiry Templates</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {[
                          { template: "Where is this amazing outfit from? Need details! 🛍️", category: "Source Request" },
                          { template: "Can you please share the designer info? Love this! ❤️", category: "Designer Inquiry" },
                          { template: "Is this available to shop? Drop the links please! 🔗", category: "Purchase Request" },
                          { template: "Any similar styles for a lower budget? Help a girl out! 💸", category: "Budget Alternative" },
                          { template: "What size are you wearing? Trying to order! 📐", category: "Sizing Question" }
                        ].map((item, index) => (
                          <button key={index} className="w-full text-left p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                            <div className="text-sm text-black mb-1">{item.template}</div>
                            <div className="text-xs text-gray-500">{item.category}</div>
                          </button>
                        ))}
                        
                        <Button className="w-full bg-green-600 text-white">
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Shopping Assistant
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Boosters</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {[
                          { template: "This or [other outfit]? Help me decide! 🤔", category: "Comparison" },
                          { template: "Who else is obsessed with this look? Tag below! 👇", category: "Community Engagement" },
                          { template: "Rate this outfit 1-10! I'm saying solid 10! 🔟", category: "Rating Request" },
                          { template: "This is giving me major [trend] vibes! Anyone else? 🌟", category: "Trend Connection" },
                          { template: "Recreating this look ASAP! Who's with me? 💪", category: "Inspiration Action" }
                        ].map((item, index) => (
                          <button key={index} className="w-full text-left p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                            <div className="text-sm text-black mb-1">{item.template}</div>
                            <div className="text-xs text-gray-500">{item.category}</div>
                          </button>
                        ))}
                        
                        <Button className="w-full bg-orange-600 text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Viral Comment Generator
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Comment Threads Tab */}
                <TabsContent value="comment-threads" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Recent Comments</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          {[
                            { user: '@fashionista_queen', comment: 'This outfit is absolutely divine! The way the colors complement each other is chef\'s kiss!', replies: 23, likes: 156, time: '2m ago', isVerified: true },
                            { user: '@style_hunter_99', comment: 'Can someone please tell me where I can get those shoes? I\'ve been searching everywhere!', replies: 8, likes: 67, time: '5m ago', isVerified: false },
                            { user: '@celeb_fashion_daily', comment: 'This is why she\'s the fashion icon of our generation! Every single detail is perfect!', replies: 45, likes: 234, time: '12m ago', isVerified: true },
                            { user: '@outfit_obsessed', comment: 'I\'m literally taking notes on this styling! The accessories game is too strong!', replies: 12, likes: 89, time: '18m ago', isVerified: false }
                          ].map((comment, index) => (
                            <div key={index} className="p-3 border border-gray-200 rounded">
                              <div className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <span className="font-medium text-black text-sm truncate">{comment.user}</span>
                                    {comment.isVerified && <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />}
                                    <span className="text-xs text-gray-500 flex-shrink-0">{comment.time}</span>
                                  </div>
                                  <p className="text-sm text-gray-700 mb-2 break-words">{comment.comment}</p>
                                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                                    <span className="flex items-center">
                                      <Heart className="w-3 h-3 mr-1" />
                                      {comment.likes}
                                    </span>
                                    <span className="flex items-center">
                                      <MessageCircle className="w-3 h-3 mr-1" />
                                      {comment.replies} replies
                                    </span>
                                    <button className="text-blue-600 hover:underline">Reply</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <Button className="w-full bg-blue-600 text-white">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Load More Comments
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Thread Management</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Active Threads</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Where to buy thread:</span>
                                <span className="text-blue-800">47 messages</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Styling tips thread:</span>
                                <span className="text-blue-800">23 messages</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Size recommendations:</span>
                                <span className="text-blue-800">18 messages</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Your Activity</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Comments posted:</span>
                                <span className="text-green-800">12 today</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Replies received:</span>
                                <span className="text-green-800">34 new</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Likes on comments:</span>
                                <span className="text-green-800">156 total</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button className="w-full bg-purple-600 text-white">
                              <Bell className="w-4 h-4 mr-2" />
                              Follow Thread
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <Flag className="w-4 h-4 mr-2" />
                              Report Thread
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Moderation Tab */}
                <TabsContent value="moderation" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Content Guidelines</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">✓ Allowed Content</h5>
                            <ul className="text-sm text-green-700 space-y-1">
                              <li>• Fashion compliments and appreciation</li>
                              <li>• Style advice and tips</li>
                              <li>• Shopping questions and recommendations</li>
                              <li>• Constructive fashion discussions</li>
                              <li>• Celebrity outfit analysis</li>
                            </ul>
                          </div>

                          <div className="p-3 bg-red-50 border border-red-200 rounded">
                            <h5 className="font-medium text-red-800 mb-2">✗ Prohibited Content</h5>
                            <ul className="text-sm text-red-700 space-y-1">
                              <li>• Personal attacks or harassment</li>
                              <li>• Spam or repetitive messages</li>
                              <li>• Off-topic discussions</li>
                              <li>• Inappropriate or offensive language</li>
                              <li>• Promotional content without permission</li>
                            </ul>
                          </div>
                        </div>

                        <Button className="w-full bg-blue-600 text-white">
                          <BookOpen className="w-4 h-4 mr-2" />
                          Full Community Guidelines
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">AI Content Filter</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 border border-gray-200 rounded">
                            <h5 className="font-medium text-black mb-2">Filter Status: Active</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Toxicity Detection:</span>
                                <Badge className="bg-green-500 text-white text-xs">ON</Badge>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Spam Prevention:</span>
                                <Badge className="bg-green-500 text-white text-xs">ON</Badge>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Language Filter:</span>
                                <Badge className="bg-green-500 text-white text-xs">ON</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <h5 className="font-medium text-yellow-800 mb-2">Recent Actions</h5>
                            <div className="text-sm text-yellow-700 space-y-1">
                              <div>• 12 comments auto-moderated today</div>
                              <div>• 3 spam messages blocked</div>
                              <div>• 1 inappropriate comment removed</div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Button className="w-full bg-orange-600 text-white">
                            <Shield className="w-4 h-4 mr-2" />
                            Moderation Settings
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black">
                            <Flag className="w-4 h-4 mr-2" />
                            Report Issue
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Community Scores</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-2xl font-bold text-green-600">94.2%</div>
                            <div className="text-sm text-gray-600">Positive Sentiment</div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Comment Quality:</span>
                              <span className="text-black font-medium">Excellent</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Engagement Level:</span>
                              <span className="text-black font-medium">Very High</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Toxicity Level:</span>
                              <span className="text-green-600 font-medium">Very Low</span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-gray-200">
                            <h5 className="font-medium text-black mb-2">Top Contributors</h5>
                            <div className="space-y-1">
                              {[
                                { user: '@fashionista_queen', score: 98 },
                                { user: '@style_maven_pro', score: 96 },
                                { user: '@celeb_fashion_daily', score: 94 }
                              ].map((contributor) => (
                                <div key={contributor.user} className="flex justify-between text-sm">
                                  <span className="text-gray-600">{contributor.user}:</span>
                                  <span className="text-green-600 font-medium">{contributor.score}%</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Analytics Tab */}
                <TabsContent value="analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Comment Performance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">{commentModal.engagement.comments.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total Comments</div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-lg font-bold text-black">23.4K</div>
                            <div className="text-sm text-gray-600">Comments Today</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-lg font-bold text-black">2.8%</div>
                            <div className="text-sm text-gray-600">Comment Rate</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Average length:</span>
                            <span className="text-black">47 words</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Reply rate:</span>
                            <span className="text-black">34.2%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Like per comment:</span>
                            <span className="text-black">12.4 avg</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Trending Topics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { topic: '#WhereToGetIt', mentions: 1247, trend: '+67%' },
                            { topic: '#OutfitGoals', mentions: 892, trend: '+45%' },
                            { topic: '#StylingTips', mentions: 634, trend: '+23%' },
                            { topic: '#FashionIcon', mentions: 521, trend: '+12%' },
                            { topic: '#BudgetVersion', mentions: 398, trend: '+8%' }
                          ].map((topic) => (
                            <div key={topic.topic} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                              <div>
                                <span className="font-medium text-black text-sm">{topic.topic}</span>
                                <div className="text-xs text-gray-600">{topic.mentions} mentions</div>
                              </div>
                              <Badge className="bg-green-500 text-white text-xs">{topic.trend}</Badge>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Trend Analysis
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Peak Comment Times</h5>
                            <div className="text-sm text-blue-700 space-y-1">
                              <div>• 8:00 PM - 10:00 PM (34%)</div>
                              <div>• 12:00 PM - 2:00 PM (28%)</div>
                              <div>• 6:00 AM - 8:00 AM (18%)</div>
                            </div>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Comment Categories</h5>
                            <div className="text-sm text-green-700 space-y-1">
                              <div>• Outfit praise: 52%</div>
                              <div>• Shopping questions: 28%</div>
                              <div>• Style advice: 12%</div>
                              <div>• General support: 8%</div>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-orange-600 text-white">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          Detailed Analytics
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Settings Tab */}
                <TabsContent value="settings" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Comment Preferences</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Notification Settings</h5>
                            <div className="space-y-2">
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Reply notifications</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Like notifications</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Mention notifications</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Thread follow notifications</span>
                                <input type="checkbox" className="rounded" />
                              </label>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black mb-3">Privacy Controls</h5>
                            <div className="space-y-2">
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Public comments</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Allow direct replies</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Show online status</span>
                                <input type="checkbox" className="rounded" />
                              </label>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-200">
                            <h5 className="font-medium text-black mb-3">Auto-moderation</h5>
                            <div className="space-y-2">
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Filter inappropriate language</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Block spam comments</span>
                                <input type="checkbox" defaultChecked className="rounded" />
                              </label>
                              <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-700">Require approval for links</span>
                                <input type="checkbox" className="rounded" />
                              </label>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Advanced Features</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">AI Comment Assistant</h5>
                            <p className="text-sm text-purple-700 mb-3">
                              Let AI help you write better comments with tone suggestions and engagement optimization.
                            </p>
                            <Button size="sm" className="bg-purple-600 text-white">
                              <Sparkles className="w-4 h-4 mr-2" />
                              Enable AI Assistant
                            </Button>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Smart Templates</h5>
                            <p className="text-sm text-blue-700 mb-3">
                              Create personalized comment templates based on your writing style and preferences.
                            </p>
                            <Button size="sm" className="bg-blue-600 text-white">
                              <Wand2 className="w-4 h-4 mr-2" />
                              Generate Templates
                            </Button>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Comment Scheduler</h5>
                            <p className="text-sm text-green-700 mb-3">
                              Schedule comments for optimal engagement times when your audience is most active.
                            </p>
                            <Button size="sm" className="bg-green-600 text-white">
                              <Calendar className="w-4 h-4 mr-2" />
                              Schedule Comments
                            </Button>
                          </div>

                          <div className="pt-3 border-t border-gray-200">
                            <Button className="w-full bg-black text-white">
                              <Settings className="w-4 h-4 mr-2" />
                              Advanced Settings
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <Share2 className="w-6 h-6 text-green-500" />
                <div>
                  <h2 className="text-2xl font-bold text-black">Share {shareModal.celebrityName}'s Post</h2>
                  <p className="text-gray-600">
                    Share this celebrity fashion post across platforms and with your network
                  </p>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShareModal(null)}
                className="border-black text-black"
              >
                ✕
              </Button>
            </div>
            
            <div className="h-[75vh] overflow-y-auto">
              <Tabs defaultValue="social-sharing" className="w-full">
                <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 m-4">
                  <TabsTrigger value="social-sharing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Social Sharing
                  </TabsTrigger>
                  <TabsTrigger value="link-management" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Link Management
                  </TabsTrigger>
                  <TabsTrigger value="embed-options" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Embed Options
                  </TabsTrigger>
                  <TabsTrigger value="share-analytics" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Share Analytics
                  </TabsTrigger>
                  <TabsTrigger value="collaboration" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Collaboration
                  </TabsTrigger>
                  <TabsTrigger value="advanced-sharing" className="text-black data-[state=active]:bg-white data-[state=active]:text-black">
                    Advanced Sharing
                  </TabsTrigger>
                </TabsList>

                {/* Social Sharing Tab */}
                <TabsContent value="social-sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share Preview</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="relative">
                          <img 
                            src={shareModal.imageUrl}
                            alt={`${shareModal.celebrityName} post to share`}
                            className="w-full rounded-lg border-2 border-black object-cover"
                            style={{height: '300px'}}
                          />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-green-500 text-white">Ready to Share</Badge>
                          </div>
                          <div className="absolute bottom-3 right-3">
                            <div className="bg-black/70 text-white px-2 py-1 rounded text-sm">
                              {shareModal.engagement.shares.toLocaleString()} shares
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Celebrity:</span>
                            <span className="text-gray-600">{shareModal.celebrityName}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Platform:</span>
                            <span className="text-gray-600 capitalize">{shareModal.platform}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Engagement:</span>
                            <span className="text-green-500 font-bold">
                              {(shareModal.engagement.likes + shareModal.engagement.comments + shareModal.engagement.shares).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-black">Share Rate:</span>
                            <span className="text-blue-600 font-medium">
                              {((shareModal.engagement.shares / (shareModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Social Platforms</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                            <SiInstagram className="w-4 h-4 mr-2" />
                            Instagram
                          </Button>
                          <Button className="bg-black text-white">
                            <SiTiktok className="w-4 h-4 mr-2" />
                            TikTok
                          </Button>
                          <Button className="bg-blue-500 text-white">
                            <SiX className="w-4 h-4 mr-2" />
                            Twitter/X
                          </Button>
                          <Button className="bg-blue-600 text-white">
                            <SiFacebook className="w-4 h-4 mr-2" />
                            Facebook
                          </Button>
                          <Button className="bg-blue-700 text-white">
                            <SiLinkedin className="w-4 h-4 mr-2" />
                            LinkedIn
                          </Button>
                          <Button className="bg-red-600 text-white">
                            <SiPinterest className="w-4 h-4 mr-2" />
                            Pinterest
                          </Button>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black">Messaging Platforms:</h5>
                          <div className="grid grid-cols-3 gap-2">
                            <Button size="sm" className="bg-green-600 text-white">
                              <MessageCircle className="w-4 h-4 mr-1" />
                              WhatsApp
                            </Button>
                            <Button size="sm" className="bg-blue-500 text-white">
                              <Send className="w-4 h-4 mr-1" />
                              Telegram
                            </Button>
                            <Button size="sm" className="bg-purple-600 text-white">
                              <Mail className="w-4 h-4 mr-1" />
                              Email
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-gray-200">
                          <h5 className="font-medium text-black">Share Options:</h5>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Include engagement metrics</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-gray-700">Add fashion analysis</span>
                            </label>
                            <label className="flex items-center space-x-2 text-sm">
                              <input type="checkbox" className="rounded" />
                              <span className="text-gray-700">Include shopping links</span>
                            </label>
                          </div>
                        </div>

                        <Button className="w-full bg-green-600 text-white">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Now
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Link Management Tab */}
                <TabsContent value="link-management" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Direct Links</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Standard Link</label>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/post/${shareModal.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Short Link</label>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="text" 
                                value={`https://fsns.co/${shareModal.id.slice(0,6)}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">QR Code Link</label>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="text" 
                                value={`https://fashionsense.com/qr/${shareModal.id}`}
                                readOnly
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <Button className="w-full bg-blue-600 text-white">
                            <Link className="w-4 h-4 mr-2" />
                            Generate Custom Link
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Link Tracking</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Link Performance</h5>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Total clicks:</span>
                                <span className="text-green-800 font-medium">2,847</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Unique visitors:</span>
                                <span className="text-green-800 font-medium">2,234</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-green-700">Click-through rate:</span>
                                <span className="text-green-800 font-medium">4.2%</span>
                              </div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Top Sources</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Instagram:</span>
                                <span className="text-blue-800">892 clicks</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">TikTok:</span>
                                <span className="text-blue-800">634 clicks</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Twitter:</span>
                                <span className="text-blue-800">456 clicks</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View Full Analytics
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Link Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Custom Alias</label>
                            <input 
                              type="text" 
                              placeholder="celebrity-fashion-look"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">UTM Campaign</label>
                            <input 
                              type="text" 
                              placeholder="fashion-share-2024"
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Expiration Date</label>
                            <input 
                              type="date" 
                              className="w-full p-2 border border-gray-300 rounded text-sm"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="flex items-center space-x-2 text-sm">
                            <input type="checkbox" className="rounded" />
                            <span className="text-gray-700">Password protected</span>
                          </label>
                          <label className="flex items-center space-x-2 text-sm">
                            <input type="checkbox" defaultChecked className="rounded" />
                            <span className="text-gray-700">Track clicks</span>
                          </label>
                          <label className="flex items-center space-x-2 text-sm">
                            <input type="checkbox" className="rounded" />
                            <span className="text-gray-700">Require registration</span>
                          </label>
                        </div>

                        <Button className="w-full bg-orange-600 text-white">
                          <Wand2 className="w-4 h-4 mr-2" />
                          Create Custom Link
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Embed Options Tab */}
                <TabsContent value="embed-options" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Embed Code Generator</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Standard Embed</label>
                            <textarea 
                              value={`<iframe src="https://fashionsense.com/embed/post/${shareModal.id}" width="400" height="600" frameborder="0"></iframe>`}
                              readOnly
                              className="w-full p-3 border border-gray-300 rounded text-xs h-20 resize-none bg-gray-50"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Responsive Embed</label>
                            <textarea 
                              value={`<div style="position: relative; width: 100%; height: 0; padding-bottom: 150%;"><iframe src="https://fashionsense.com/embed/post/${shareModal.id}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"></iframe></div>`}
                              readOnly
                              className="w-full p-3 border border-gray-300 rounded text-xs h-20 resize-none bg-gray-50"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-black mb-2">WordPress Shortcode</label>
                            <textarea 
                              value={`[fashionsense-post id="${shareModal.id}" width="400" height="600"]`}
                              readOnly
                              className="w-full p-3 border border-gray-300 rounded text-xs h-12 resize-none bg-gray-50"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Copy className="w-4 h-4 mr-1" />
                            Copy
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Eye className="w-4 h-4 mr-1" />
                            Preview
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Download className="w-4 h-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Embed Customization</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">Dimensions</h5>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs text-gray-600 mb-1">Width</label>
                                <input type="number" defaultValue="400" className="w-full p-2 border border-gray-300 rounded text-sm" />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-600 mb-1">Height</label>
                                <input type="number" defaultValue="600" className="w-full p-2 border border-gray-300 rounded text-sm" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Display Options</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Show engagement metrics</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Show celebrity name</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Show timestamp</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Enable auto-play</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Responsive design</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Theme</h5>
                            <div className="grid grid-cols-3 gap-2">
                              <button className="p-2 border-2 border-black rounded text-xs bg-white text-black">
                                Light
                              </button>
                              <button className="p-2 border border-gray-300 rounded text-xs bg-black text-white">
                                Dark
                              </button>
                              <button className="p-2 border border-gray-300 rounded text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                Gradient
                              </button>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-blue-600 text-white">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Generate Custom Embed
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Share Analytics Tab */}
                <TabsContent value="share-analytics" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share Performance</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600">{shareModal.engagement.shares.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">Total Shares</div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-lg font-bold text-black">1.2K</div>
                            <div className="text-sm text-gray-600">Shares Today</div>
                          </div>
                          <div className="text-center p-3 border border-gray-200 rounded">
                            <div className="text-lg font-bold text-black">
                              {((shareModal.engagement.shares / (shareModal.engagement.views || 1000000)) * 100).toFixed(2)}%
                            </div>
                            <div className="text-sm text-gray-600">Share Rate</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Viral coefficient:</span>
                            <span className="text-black">2.3x</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Reshare rate:</span>
                            <span className="text-black">15.4%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Cross-platform:</span>
                            <span className="text-black">67%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Platform Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          {[
                            { platform: 'Instagram', shares: 4234, percentage: 42, color: 'bg-pink-500' },
                            { platform: 'TikTok', shares: 3187, percentage: 32, color: 'bg-black' },
                            { platform: 'Twitter', shares: 1592, percentage: 16, color: 'bg-blue-500' },
                            { platform: 'Facebook', shares: 796, percentage: 8, color: 'bg-blue-600' },
                            { platform: 'Other', shares: 199, percentage: 2, color: 'bg-gray-500' }
                          ].map((item) => (
                            <div key={item.platform} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-black">{item.platform}</span>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-black">{item.shares.toLocaleString()}</div>
                                  <div className="text-xs text-gray-500">{item.percentage}%</div>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${item.color}`}
                                  style={{ width: `${item.percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <Button className="w-full bg-purple-600 text-white">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Platform Analysis
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Share Insights</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Peak Share Times</h5>
                            <div className="text-sm text-green-700 space-y-1">
                              <div>• 7:00 PM - 9:00 PM (38%)</div>
                              <div>• 11:00 AM - 1:00 PM (24%)</div>
                              <div>• 8:00 AM - 10:00 AM (22%)</div>
                            </div>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Share Demographics</h5>
                            <div className="text-sm text-blue-700 space-y-1">
                              <div>• Female: 74%</div>
                              <div>• Age 18-34: 68%</div>
                              <div>• Fashion enthusiasts: 89%</div>
                            </div>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h5 className="font-medium text-orange-800 mb-2">Geographic Data</h5>
                            <div className="text-sm text-orange-700 space-y-1">
                              <div>• North America: 45%</div>
                              <div>• Europe: 32%</div>
                              <div>• Asia Pacific: 23%</div>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-orange-600 text-white">
                          <Globe className="w-4 h-4 mr-2" />
                          Geographic Analysis
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Collaboration Tab */}
                <TabsContent value="collaboration" className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Team Sharing</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-black mb-2">Share with Team</label>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="email" 
                                placeholder="teammate@company.com"
                                className="flex-1 p-2 border border-gray-300 rounded text-sm"
                              />
                              <Button size="sm" className="bg-blue-600 text-white">
                                <UserPlus className="w-4 h-4 mr-1" />
                                Add
                              </Button>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h5 className="font-medium text-black">Team Members</h5>
                            {[
                              { name: 'Sarah Johnson', role: 'Content Manager', email: 'sarah@team.com' },
                              { name: 'Mike Chen', role: 'Social Media Lead', email: 'mike@team.com' },
                              { name: 'Emma Davis', role: 'Brand Strategist', email: 'emma@team.com' }
                            ].map((member, index) => (
                              <div key={index} className="flex items-center justify-between p-2 border border-gray-200 rounded">
                                <div>
                                  <div className="text-sm font-medium text-black">{member.name}</div>
                                  <div className="text-xs text-gray-500">{member.role}</div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge className="bg-green-500 text-white text-xs">Can Edit</Badge>
                                  <Button size="sm" variant="outline" className="border-gray-300">
                                    <MoreHorizontal className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200">
                          <Button className="w-full bg-green-600 text-white">
                            <Users className="w-4 h-4 mr-2" />
                            Manage Team Access
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Collaboration Features</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Shared Collections</h5>
                            <p className="text-sm text-blue-700 mb-3">
                              Create shared collections of celebrity posts for team collaboration and content planning.
                            </p>
                            <Button size="sm" className="bg-blue-600 text-white">
                              <FolderPlus className="w-4 h-4 mr-2" />
                              Create Collection
                            </Button>
                          </div>

                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">Comment & Review</h5>
                            <p className="text-sm text-purple-700 mb-3">
                              Allow team members to leave comments and reviews before sharing content publicly.
                            </p>
                            <Button size="sm" className="bg-purple-600 text-white">
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Enable Reviews
                            </Button>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Approval Workflow</h5>
                            <p className="text-sm text-green-700 mb-3">
                              Set up approval processes for content sharing across your organization's social channels.
                            </p>
                            <Button size="sm" className="bg-green-600 text-white">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Setup Workflow
                            </Button>
                          </div>

                          <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                            <h5 className="font-medium text-orange-800 mb-2">Activity Feed</h5>
                            <p className="text-sm text-orange-700 mb-3">
                              Track all team sharing activities and collaborations in real-time.
                            </p>
                            <Button size="sm" className="bg-orange-600 text-white">
                              <Activity className="w-4 h-4 mr-2" />
                              View Activity
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Advanced Sharing Tab */}
                <TabsContent value="advanced-sharing" className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6">
                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Automated Sharing</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <h5 className="font-medium text-purple-800 mb-2">AI-Powered Scheduling</h5>
                            <p className="text-sm text-purple-700 mb-3">
                              Let AI determine the optimal sharing times across all platforms for maximum engagement.
                            </p>
                            <Button size="sm" className="bg-purple-600 text-white">
                              <Sparkles className="w-4 h-4 mr-2" />
                              Enable AI Scheduling
                            </Button>
                          </div>

                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <h5 className="font-medium text-blue-800 mb-2">Cross-Platform Sync</h5>
                            <p className="text-sm text-blue-700 mb-3">
                              Automatically share content across multiple platforms with platform-specific optimizations.
                            </p>
                            <Button size="sm" className="bg-blue-600 text-white">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Setup Sync
                            </Button>
                          </div>

                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <h5 className="font-medium text-green-800 mb-2">Trending Alerts</h5>
                            <p className="text-sm text-green-700 mb-3">
                              Get notified when posts start trending so you can share them at the perfect moment.
                            </p>
                            <Button size="sm" className="bg-green-600 text-white">
                              <Bell className="w-4 h-4 mr-2" />
                              Enable Alerts
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Custom Workflows</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div>
                            <h5 className="font-medium text-black mb-2">Share Rules</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Auto-share trending posts</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Share only verified celebrities</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Skip duplicate outfits</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-2">Content Filters</h5>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <label className="text-sm text-gray-700">Min engagement:</label>
                                <input type="number" defaultValue="10000" className="flex-1 p-1 border border-gray-300 rounded text-xs" />
                              </div>
                              <div className="flex items-center space-x-2">
                                <label className="text-sm text-gray-700">Post age limit:</label>
                                <select className="flex-1 p-1 border border-gray-300 rounded text-xs">
                                  <option>24 hours</option>
                                  <option>48 hours</option>
                                  <option>1 week</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-2">Platform Priority</h5>
                            <div className="space-y-1">
                              {['Instagram', 'TikTok', 'Twitter', 'Facebook'].map((platform, index) => (
                                <div key={platform} className="flex justify-between items-center text-sm">
                                  <span className="text-gray-700">{platform}:</span>
                                  <select className="text-xs border border-gray-300 rounded p-1">
                                    <option>High</option>
                                    <option>Medium</option>
                                    <option>Low</option>
                                  </select>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-orange-600 text-white">
                          <Settings className="w-4 h-4 mr-2" />
                          Save Workflow
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-black">
                      <CardHeader>
                        <CardTitle className="text-black">Advanced Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-medium text-black mb-3">API Integration</h5>
                            <div className="p-3 border border-gray-200 rounded">
                              <div className="text-sm text-gray-600 mb-2">Connect external platforms:</div>
                              <div className="space-y-2">
                                <Button size="sm" variant="outline" className="w-full border-gray-300 text-gray-600">
                                  <Webhook className="w-4 h-4 mr-2" />
                                  Setup Webhooks
                                </Button>
                                <Button size="sm" variant="outline" className="w-full border-gray-300 text-gray-600">
                                  <Code className="w-4 h-4 mr-2" />
                                  API Documentation
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Privacy & Security</h5>
                            <div className="space-y-2">
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Secure sharing links</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" className="rounded" />
                                <span className="text-gray-700">Require authentication</span>
                              </label>
                              <label className="flex items-center space-x-2 text-sm">
                                <input type="checkbox" defaultChecked className="rounded" />
                                <span className="text-gray-700">Audit sharing activity</span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium text-black mb-3">Export & Backup</h5>
                            <div className="space-y-2">
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Download className="w-4 h-4 mr-2" />
                                Export Share Data
                              </Button>
                              <Button size="sm" variant="outline" className="w-full border-black text-black">
                                <Archive className="w-4 h-4 mr-2" />
                                Backup Settings
                              </Button>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-black text-white">
                          <Shield className="w-4 h-4 mr-2" />
                          Advanced Security
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}