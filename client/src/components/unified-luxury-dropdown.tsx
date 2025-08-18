import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  ChevronDown,
  ChevronRight,
  Search,
  Crown,
  Sparkles,
  Star,
  TrendingUp,
  Globe,
  Eye,
  Heart,
  ShoppingBag,
  Zap,
  Filter,
  Grid,
  ArrowRight,
  Gem,
  Award,
  Users,
  Clock,
  Tag,
  DollarSign,
  Store,
  Shirt,
  Palette,
  Scissors,
  Diamond,
  Watch,
  Glasses,
  BarChart3,
  Link
} from "lucide-react";
import { useLocation, Link as RouterLink } from "wouter";

interface LuxuryCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  itemCount: number;
  priceRange: string;
  topBrands: string[];
  trending: boolean;
  exclusivityLevel: 'Ultra Luxury' | 'High Luxury' | 'Accessible Luxury';
  subcategories: LuxurySubcategory[];
  designerCollections: DesignerCollection[];
  featured: boolean;
  newArrivals: number;
  saleItems: number;
  avgPrice: string;
  growthRate: string;
}

interface LuxurySubcategory {
  id: string;
  name: string;
  path: string;
  itemCount: number;
  trending: boolean;
  featured: boolean;
  priceRange: string;
  avgDiscount?: string;
}

interface DesignerCollection {
  id: string;
  name: string;
  designer: string;
  season: string;
  year: number;
  path: string;
  itemCount: number;
  priceRange: string;
  exclusivity: string;
  availability: 'In Stock' | 'Limited' | 'Sold Out' | 'Pre-Order';
  featured: boolean;
  trending: boolean;
  image: string;
}

interface LuxuryBrand {
  id: string;
  name: string;
  heritage: string;
  specialty: string[];
  exclusivityLevel: 'Ultra Luxury' | 'High Luxury' | 'Accessible Luxury';
  featured: boolean;
  verified: boolean;
  path: string;
  logo: string;
  itemCount: number;
  avgPrice: string;
  trendingScore: number;
}

export function UnifiedLuxuryDropdown() {
  const [location, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const luxuryCategories: LuxuryCategory[] = [
    {
      id: "handbags",
      name: "Luxury Handbags",
      description: "Iconic bags from prestigious fashion houses",
      icon: ShoppingBag,
      itemCount: 3247,
      priceRange: "$1,200 - $450,000",
      topBrands: ["Hermès", "Chanel", "Louis Vuitton", "Bottega Veneta"],
      trending: true,
      exclusivityLevel: "Ultra Luxury",
      featured: true,
      newArrivals: 89,
      saleItems: 156,
      avgPrice: "$8,500",
      growthRate: "+23%",
      subcategories: [
        { id: "shoulder-bags", name: "Shoulder Bags", path: "/products?category=shoulder-bags", itemCount: 856, trending: true, featured: true, priceRange: "$1,200 - $25,000" },
        { id: "totes", name: "Tote Bags", path: "/products?category=totes", itemCount: 634, trending: false, featured: true, priceRange: "$800 - $15,000" },
        { id: "clutches", name: "Clutches", path: "/products?category=clutches", itemCount: 423, trending: true, featured: false, priceRange: "$600 - $8,000" },
        { id: "evening-bags", name: "Evening Bags", path: "/products?category=evening-bags", itemCount: 289, trending: false, featured: true, priceRange: "$1,500 - $35,000" },
        { id: "backpacks", name: "Luxury Backpacks", path: "/products?category=backpacks", itemCount: 156, trending: true, featured: false, priceRange: "$900 - $12,000" },
        { id: "crossbody", name: "Crossbody Bags", path: "/products?category=crossbody", itemCount: 567, trending: true, featured: true, priceRange: "$700 - $18,000" },
        { id: "bucket-bags", name: "Bucket Bags", path: "/products?category=bucket-bags", itemCount: 234, trending: false, featured: false, priceRange: "$1,100 - $22,000" },
        { id: "mini-bags", name: "Mini Bags", path: "/products?category=mini-bags", itemCount: 345, trending: true, featured: true, priceRange: "$800 - $15,000", avgDiscount: "15%" }
      ],
      designerCollections: [
        {
          id: "chanel-22-bag",
          name: "Chanel 22 Collection",
          designer: "Chanel",
          season: "Timeless",
          year: 2024,
          path: "/collections/chanel-22",
          itemCount: 24,
          priceRange: "$4,900 - $8,200",
          exclusivity: "Boutique Exclusive",
          availability: "Limited",
          featured: true,
          trending: true,
          image: "https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=400&h=400&fit=crop"
        },
        {
          id: "hermes-birkin-heritage",
          name: "Birkin Heritage Series",
          designer: "Hermès",
          season: "Timeless",
          year: 2024,
          path: "/collections/birkin-heritage",
          itemCount: 18,
          priceRange: "$12,000 - $500,000",
          exclusivity: "Invitation Only",
          availability: "Pre-Order",
          featured: true,
          trending: true,
          image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop"
        }
      ]
    },
    {
      id: "haute-couture",
      name: "Haute Couture",
      description: "Made-to-measure masterpieces from Paris",
      icon: Shirt,
      itemCount: 1567,
      priceRange: "$15,000 - $500,000",
      topBrands: ["Dior", "Chanel", "Valentino", "Elie Saab"],
      trending: true,
      exclusivityLevel: "Ultra Luxury",
      featured: true,
      newArrivals: 45,
      saleItems: 23,
      avgPrice: "$65,000",
      growthRate: "+18%",
      subcategories: [
        { id: "evening-gowns", name: "Evening Gowns", path: "/products?category=evening-gowns", itemCount: 456, trending: true, featured: true, priceRange: "$25,000 - $200,000" },
        { id: "cocktail-dresses", name: "Cocktail Dresses", path: "/products?category=cocktail-dresses", itemCount: 289, trending: true, featured: true, priceRange: "$15,000 - $80,000" },
        { id: "bridal-couture", name: "Bridal Couture", path: "/products?category=bridal-couture", itemCount: 167, trending: false, featured: true, priceRange: "$30,000 - $150,000" },
        { id: "red-carpet", name: "Red Carpet", path: "/products?category=red-carpet", itemCount: 123, trending: true, featured: true, priceRange: "$40,000 - $300,000" },
        { id: "suits-couture", name: "Couture Suits", path: "/products?category=suits-couture", itemCount: 234, trending: false, featured: false, priceRange: "$20,000 - $120,000" },
        { id: "daywear-couture", name: "Couture Daywear", path: "/products?category=daywear-couture", itemCount: 298, trending: true, featured: true, priceRange: "$18,000 - $95,000" }
      ],
      designerCollections: [
        {
          id: "dior-spring-2024",
          name: "Dior Spring Couture 2024",
          designer: "Christian Dior",
          season: "Spring/Summer",
          year: 2024,
          path: "/collections/dior-spring-2024",
          itemCount: 35,
          priceRange: "$25,000 - $180,000",
          exclusivity: "Couture House Exclusive",
          availability: "In Stock",
          featured: true,
          trending: true,
          image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=400&fit=crop"
        }
      ]
    },
    {
      id: "fine-jewelry",
      name: "Fine Jewelry",
      description: "Precious gems and master craftsmanship",
      icon: Diamond,
      itemCount: 2134,
      priceRange: "$2,500 - $2,500,000",
      topBrands: ["Cartier", "Tiffany & Co.", "Van Cleef & Arpels", "Bulgari"],
      trending: false,
      exclusivityLevel: "High Luxury",
      featured: true,
      newArrivals: 76,
      saleItems: 89,
      avgPrice: "$15,000",
      growthRate: "+12%",
      subcategories: [
        { id: "engagement-rings", name: "Engagement Rings", path: "/products?category=engagement-rings", itemCount: 567, trending: true, featured: true, priceRange: "$5,000 - $500,000" },
        { id: "necklaces", name: "Necklaces", path: "/products?category=necklaces", itemCount: 445, trending: true, featured: true, priceRange: "$2,500 - $1,200,000" },
        { id: "bracelets", name: "Bracelets", path: "/products?category=bracelets", itemCount: 389, trending: false, featured: true, priceRange: "$3,000 - $800,000" },
        { id: "earrings", name: "Earrings", path: "/products?category=earrings", itemCount: 456, trending: true, featured: true, priceRange: "$1,500 - $450,000" },
        { id: "rings", name: "Fashion Rings", path: "/products?category=rings", itemCount: 234, trending: false, featured: false, priceRange: "$2,000 - $350,000" },
        { id: "brooches", name: "Brooches", path: "/products?category=brooches", itemCount: 43, trending: false, featured: false, priceRange: "$4,000 - $180,000" }
      ],
      designerCollections: [
        {
          id: "cartier-panthere",
          name: "Panthère de Cartier",
          designer: "Cartier",
          season: "Timeless",
          year: 2024,
          path: "/collections/cartier-panthere",
          itemCount: 28,
          priceRange: "$8,500 - $2,500,000",
          exclusivity: "Maison Exclusive",
          availability: "In Stock",
          featured: true,
          trending: true,
          image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop"
        }
      ]
    },
    {
      id: "luxury-watches",
      name: "Luxury Watches",
      description: "Swiss precision and horological artistry",
      icon: Watch,
      itemCount: 1456,
      priceRange: "$8,000 - $3,500,000",
      topBrands: ["Rolex", "Patek Philippe", "Audemars Piguet", "Richard Mille"],
      trending: true,
      exclusivityLevel: "Ultra Luxury",
      featured: true,
      newArrivals: 34,
      saleItems: 67,
      avgPrice: "$45,000",
      growthRate: "+28%",
      subcategories: [
        { id: "sports-watches", name: "Sports Watches", path: "/products?category=sports-watches", itemCount: 456, trending: true, featured: true, priceRange: "$8,000 - $180,000" },
        { id: "dress-watches", name: "Dress Watches", path: "/products?category=dress-watches", itemCount: 289, trending: false, featured: true, priceRange: "$12,000 - $850,000" },
        { id: "complications", name: "Complications", path: "/products?category=complications", itemCount: 167, trending: true, featured: true, priceRange: "$25,000 - $3,500,000" },
        { id: "vintage-watches", name: "Vintage Watches", path: "/products?category=vintage-watches", itemCount: 234, trending: true, featured: false, priceRange: "$15,000 - $2,200,000" },
        { id: "limited-editions", name: "Limited Editions", path: "/products?category=limited-editions", itemCount: 89, trending: true, featured: true, priceRange: "$35,000 - $1,800,000" }
      ],
      designerCollections: [
        {
          id: "rolex-submariner-heritage",
          name: "Submariner Heritage Collection",
          designer: "Rolex",
          season: "Timeless",
          year: 2024,
          path: "/collections/rolex-submariner",
          itemCount: 12,
          priceRange: "$15,000 - $85,000",
          exclusivity: "Authorized Dealer Exclusive",
          availability: "Limited",
          featured: true,
          trending: true,
          image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400&h=400&fit=crop"
        }
      ]
    },
    {
      id: "luxury-footwear",
      name: "Luxury Footwear", 
      description: "Handcrafted shoes from heritage brands",
      icon: Crown,
      itemCount: 1856,
      priceRange: "$600 - $45,000",
      topBrands: ["Christian Louboutin", "Manolo Blahnik", "Jimmy Choo", "Berluti"],
      trending: true,
      exclusivityLevel: "High Luxury",
      featured: true,
      newArrivals: 123,
      saleItems: 267,
      avgPrice: "$1,850",
      growthRate: "+15%",
      subcategories: [
        { id: "heels", name: "Designer Heels", path: "/products?category=heels", itemCount: 567, trending: true, featured: true, priceRange: "$600 - $8,500" },
        { id: "sneakers-luxury", name: "Luxury Sneakers", path: "/products?category=luxury-sneakers", itemCount: 445, trending: true, featured: true, priceRange: "$800 - $15,000" },
        { id: "boots", name: "Designer Boots", path: "/products?category=boots", itemCount: 334, trending: false, featured: true, priceRange: "$1,200 - $12,000" },
        { id: "flats", name: "Designer Flats", path: "/products?category=flats", itemCount: 289, trending: false, featured: false, priceRange: "$500 - $5,500" },
        { id: "sandals", name: "Luxury Sandals", path: "/products?category=sandals", itemCount: 221, trending: true, featured: true, priceRange: "$450 - $4,200", avgDiscount: "20%" }
      ],
      designerCollections: []
    },
    {
      id: "designer-eyewear",
      name: "Designer Eyewear",
      description: "Luxury sunglasses and optical frames",
      icon: Glasses,
      itemCount: 967,
      priceRange: "$300 - $12,000",
      topBrands: ["Tom Ford", "Oliver Peoples", "Cartier", "Chrome Hearts"],
      trending: false,
      exclusivityLevel: "Accessible Luxury",
      featured: false,
      newArrivals: 67,
      saleItems: 156,
      avgPrice: "$850",
      growthRate: "+8%",
      subcategories: [
        { id: "sunglasses", name: "Sunglasses", path: "/products?category=sunglasses", itemCount: 567, trending: true, featured: true, priceRange: "$300 - $8,500" },
        { id: "optical", name: "Optical Frames", path: "/products?category=optical", itemCount: 400, trending: false, featured: true, priceRange: "$400 - $5,500" }
      ],
      designerCollections: []
    }
  ];

  const luxuryBrands: LuxuryBrand[] = [
    {
      id: "hermes",
      name: "Hermès",
      heritage: "187 years of French craftsmanship",
      specialty: ["Leather Goods", "Silk Scarves", "Equestrian"],
      exclusivityLevel: "Ultra Luxury",
      featured: true,
      verified: true,
      path: "/brands/hermes",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Hermes-Logo.png",
      itemCount: 1247,
      avgPrice: "$8,500",
      trendingScore: 94
    },
    {
      id: "chanel",
      name: "Chanel",
      heritage: "113 years of Parisian elegance",
      specialty: ["Ready-to-Wear", "Handbags", "Fragrance"],
      exclusivityLevel: "Ultra Luxury",
      featured: true,
      verified: true,
      path: "/brands/chanel",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Chanel-Logo.png",
      itemCount: 2156,
      avgPrice: "$4,200",
      trendingScore: 89
    },
    {
      id: "louis-vuitton",
      name: "Louis Vuitton",
      heritage: "169 years of travel luxury",
      specialty: ["Leather Goods", "Travel", "Ready-to-Wear"],
      exclusivityLevel: "High Luxury",
      featured: true,
      verified: true,
      path: "/brands/louis-vuitton",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Louis-Vuitton-Logo.png",
      itemCount: 2847,
      avgPrice: "$2,800",
      trendingScore: 85
    },
    {
      id: "bottega-veneta",
      name: "Bottega Veneta",
      heritage: "57 years of Italian leather mastery",
      specialty: ["Leather Goods", "Ready-to-Wear", "Shoes"],
      exclusivityLevel: "High Luxury",
      featured: true,
      verified: true,
      path: "/brands/bottega-veneta",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Bottega-Veneta-Logo.png",
      itemCount: 1834,
      avgPrice: "$2,400",
      trendingScore: 82
    }
  ];

  const filteredCategories = luxuryCategories.filter(category => {
    if (selectedFilter === "trending") return category.trending;
    if (selectedFilter === "featured") return category.featured;
    if (selectedFilter === "ultra-luxury") return category.exclusivityLevel === "Ultra Luxury";
    if (selectedFilter === "high-luxury") return category.exclusivityLevel === "High Luxury";
    if (selectedFilter === "accessible-luxury") return category.exclusivityLevel === "Accessible Luxury";
    return true;
  });

  const handleCategoryClick = (path: string) => {
    navigate(path);
  };

  const getExclusivityColor = (level: string) => {
    switch (level) {
      case 'Ultra Luxury':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'High Luxury':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Accessible Luxury':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="h-auto px-0 text-sm font-medium text-gray-700 hover:text-gray-700 hover:bg-transparent focus:outline-none focus:bg-transparent data-[state=open]:bg-transparent active:bg-transparent tracking-wide">
          <span className="flex items-center space-x-1">
            <span>SHOP</span>
            <ChevronDown className="h-3 w-3" />
          </span>
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-[1200px] p-0" align="start">
        <div className="flex">
          {/* Left Sidebar - Shop Categories & Platforms */}
          <div className="w-96 bg-gradient-to-b from-black to-gray-900 text-white border-r">
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-white rounded-lg">
                  <ShoppingBag className="h-5 w-5 text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Shop</h3>
                  <p className="text-xs text-gray-300">Multi-Platform Affiliate Hub</p>
                </div>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search across all platforms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-9 bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
              
              {/* Platform Selection */}
              <div className="flex gap-1 mt-3 flex-wrap">
                <Button 
                  variant={selectedFilter === "all" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("all")}
                  className="h-7 px-2 text-xs bg-white text-black hover:bg-gray-100"
                >
                  All Platforms
                </Button>
                <Button 
                  variant={selectedFilter === "trending" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("trending")}
                  className="h-7 px-2 text-xs bg-green-600 text-white hover:bg-green-700"
                >
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Hot Deals
                </Button>
                <Button 
                  variant={selectedFilter === "featured" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("featured")}
                  className="h-7 px-2 text-xs bg-purple-600 text-white hover:bg-purple-700"
                >
                  <Star className="h-3 w-3 mr-1" />
                  High Commission
                </Button>
                <Button 
                  variant={selectedFilter === "ultra-luxury" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("ultra-luxury")}
                  className="h-7 px-2 text-xs bg-yellow-600 text-white hover:bg-yellow-700"
                >
                  <Crown className="h-3 w-3 mr-1" />
                  Premium
                </Button>
              </div>
              
              {/* Commission Tracker */}
              <div className="mt-4 p-3 bg-gray-800 rounded-lg border border-gray-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">Today's Earnings</span>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-3 w-3 text-green-400" />
                    <span className="text-sm font-bold text-green-400">$847.50</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>32 clicks • 8 conversions</span>
                  <span className="text-green-400">+24% vs yesterday</span>
                </div>
              </div>
            </div>

            {/* Affiliate Platform Integrations */}
            <div className="max-h-96 overflow-y-auto">
              {[
                {
                  id: 'amazon',
                  name: 'Amazon Associates',
                  icon: ShoppingBag,
                  commission: '8-12%',
                  items: '500M+',
                  status: 'active',
                  earnings: '$2,847',
                  color: 'bg-orange-500'
                },
                {
                  id: 'shopify',
                  name: 'Shopify Partners',
                  icon: Store,
                  commission: '15-25%',
                  items: '2M+',
                  status: 'active',
                  earnings: '$1,234',
                  color: 'bg-green-500'
                },
                {
                  id: 'fashion-nova',
                  name: 'Fashion Nova',
                  icon: Sparkles,
                  commission: '20%',
                  items: '50K+',
                  status: 'trending',
                  earnings: '$890',
                  color: 'bg-pink-500'
                },
                {
                  id: 'nordstrom',
                  name: 'Nordstrom Affiliate',
                  icon: Crown,
                  commission: '12-18%',
                  items: '100K+',
                  status: 'active',
                  earnings: '$567',
                  color: 'bg-blue-500'
                },
                {
                  id: 'asos',
                  name: 'ASOS Partner',
                  icon: Shirt,
                  commission: '6-10%',
                  items: '80K+',
                  status: 'active',
                  earnings: '$445',
                  color: 'bg-purple-500'
                },
                {
                  id: 'revolve',
                  name: 'Revolve Collective',
                  icon: Star,
                  commission: '15-20%',
                  items: '45K+',
                  status: 'premium',
                  earnings: '$1,123',
                  color: 'bg-yellow-500'
                }
              ].map((platform) => (
                <div
                  key={platform.id}
                  className={`p-3 border-b border-gray-700 hover:bg-gray-800 cursor-pointer transition-all duration-200 ${
                    hoveredCategory === platform.id ? 'bg-gray-800 shadow-lg' : ''
                  }`}
                  onMouseEnter={() => setHoveredCategory(platform.id)}
                  onClick={() => handleCategoryClick(`/shop/${platform.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 ${platform.color} rounded-lg`}>
                        <platform.icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-sm flex items-center gap-2 text-white">
                          {platform.name}
                          {platform.status === 'trending' && (
                            <Badge className="bg-red-600 text-white text-xs px-1.5 py-0.5">
                              <TrendingUp className="h-2.5 w-2.5 mr-1" />
                              Hot
                            </Badge>
                          )}
                          {platform.status === 'premium' && (
                            <Badge className="bg-yellow-600 text-white text-xs px-1.5 py-0.5">
                              <Crown className="h-2.5 w-2.5 mr-1" />
                              VIP
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-gray-300">
                          {platform.items} items • {platform.commission} commission
                        </div>
                        <div className="text-xs text-green-400 mt-1">
                          Today: {platform.earnings}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>

            <Separator className="border-gray-600" />

            {/* Quick Actions */}
            <div className="p-4 space-y-3">
              <div className="font-medium text-sm mb-3 flex items-center gap-2 text-white">
                <Zap className="h-4 w-4 text-yellow-400" />
                Quick Actions
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white h-8 text-xs"
                onClick={() => handleCategoryClick('/shop/trending-deals')}
              >
                <TrendingUp className="h-3 w-3 mr-2" />
                View Hot Deals (50% commission boost)
              </Button>
              
              <Button 
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white h-8 text-xs"
                onClick={() => handleCategoryClick('/shop/affiliate-dashboard')}
              >
                <Award className="h-3 w-3 mr-2" />
                Affiliate Dashboard
              </Button>
              
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white h-8 text-xs"
                onClick={() => handleCategoryClick('/shop/link-generator')}
              >
                <Link className="h-3 w-3 mr-2" />
                Generate Affiliate Links
              </Button>
            </div>
          </div>

          {/* Right Content - Affiliate Shopping Hub */}
          <div className="flex-1 p-6 bg-gradient-to-br from-white to-gray-50">
            {hoveredCategory ? (
              <div>
                {(() => {
                  // Show platform-specific content based on hovered platform
                  const platformData = {
                    'amazon': {
                      name: 'Amazon Associates',
                      color: 'orange',
                      commission: '8-12%',
                      todayEarnings: '$2,847',
                      specialOffers: [
                        { name: 'Prime Day Fashion Boost', rate: '+5% commission', expires: '2 days' },
                        { name: 'Electronics Category', rate: '12% flat rate', expires: '7 days' }
                      ],
                      topProducts: [
                        { name: 'Apple AirPods Pro', price: '$249', commission: '$24.90', clicks: 847 },
                        { name: 'Nike Air Force 1', price: '$90', commission: '$9.00', clicks: 623 },
                        { name: 'Levi\'s 501 Jeans', price: '$69', commission: '$6.90', clicks: 445 }
                      ]
                    },
                    'shopify': {
                      name: 'Shopify Partners',
                      color: 'green',
                      commission: '15-25%',
                      todayEarnings: '$1,234',
                      specialOffers: [
                        { name: 'Fashion Store Partnership', rate: '25% commission', expires: '14 days' },
                        { name: 'Beauty Brands Collab', rate: '20% flat rate', expires: '30 days' }
                      ],
                      topProducts: [
                        { name: 'Minimalist Watch Co.', price: '$199', commission: '$49.75', clicks: 234 },
                        { name: 'Eco-Friendly Tote', price: '$45', commission: '$11.25', clicks: 189 },
                        { name: 'Handcrafted Jewelry', price: '$129', commission: '$32.25', clicks: 156 }
                      ]
                    },
                    'fashion-nova': {
                      name: 'Fashion Nova',
                      color: 'pink',
                      commission: '20%',
                      todayEarnings: '$890',
                      specialOffers: [
                        { name: 'Influencer Bonus Program', rate: '+10% extra', expires: '5 days' },
                        { name: 'New Collection Launch', rate: '30% limited time', expires: '3 days' }
                      ],
                      topProducts: [
                        { name: 'Bodycon Dress', price: '$29.99', commission: '$6.00', clicks: 567 },
                        { name: 'High-Waist Jeans', price: '$39.99', commission: '$8.00', clicks: 423 },
                        { name: 'Crop Top Set', price: '$24.99', commission: '$5.00', clicks: 345 }
                      ]
                    }
                  };

                  const platform = platformData[hoveredCategory as keyof typeof platformData];
                  if (!platform) return null;

                  return (
                    <>
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3 className="font-bold text-2xl flex items-center gap-3">
                            <div className={`p-3 bg-${platform.color}-500 rounded-xl`}>
                              <ShoppingBag className="h-6 w-6 text-white" />
                            </div>
                            {platform.name}
                            <Badge className="bg-green-100 text-green-800 px-3 py-1">
                              <DollarSign className="h-3 w-3 mr-1" />
                              {platform.commission} commission
                            </Badge>
                          </h3>
                          <p className="text-gray-600 mt-2">Multi-platform affiliate integration with real-time tracking</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">{platform.todayEarnings}</div>
                          <div className="text-sm text-gray-500">Today's earnings</div>
                        </div>
                      </div>

                      {/* Special Offers & Boosts */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {platform.specialOffers.map((offer, index) => (
                          <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border-2 border-yellow-200">
                            <div className="flex items-center gap-2 mb-2">
                              <Zap className="h-4 w-4 text-yellow-600" />
                              <span className="font-semibold text-yellow-800">Special Offer</span>
                              <Badge className="bg-red-600 text-white text-xs">
                                {offer.expires} left
                              </Badge>
                            </div>
                            <h4 className="font-bold text-gray-800">{offer.name}</h4>
                            <p className="text-sm text-gray-600 mb-3">Earn {offer.rate} on all qualifying purchases</p>
                            <Button 
                              size="sm" 
                              className="bg-yellow-600 hover:bg-yellow-700 text-white"
                              onClick={() => handleCategoryClick(`/shop/${hoveredCategory}/activate-offer`)}
                            >
                              <Star className="h-3 w-3 mr-1" />
                              Activate Now
                            </Button>
                          </div>
                        ))}
                      </div>

                      {/* Performance Analytics */}
                      <div className="bg-white p-4 rounded-xl border-2 border-gray-200 mb-6">
                        <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-blue-600" />
                          Performance Analytics
                        </h4>
                        <div className="grid grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">156</div>
                            <div className="text-xs text-gray-600">Clicks Today</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">23</div>
                            <div className="text-xs text-gray-600">Conversions</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">14.7%</div>
                            <div className="text-xs text-gray-600">Conversion Rate</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-600">$18.25</div>
                            <div className="text-xs text-gray-600">Avg. Commission</div>
                          </div>
                        </div>
                      </div>

                      {/* Top Performing Products */}
                      <div className="bg-white rounded-xl border-2 border-gray-200">
                        <div className="p-4 border-b border-gray-200">
                          <h4 className="font-bold text-lg flex items-center gap-2">
                            <Crown className="h-5 w-5 text-yellow-600" />
                            Top Performing Products
                          </h4>
                        </div>
                        <div className="p-4 space-y-3">
                          {platform.topProducts.map((product, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                                  <ShoppingBag className="h-6 w-6 text-gray-600" />
                                </div>
                                <div>
                                  <div className="font-medium">{product.name}</div>
                                  <div className="text-sm text-gray-600">{product.price} • {product.clicks} clicks today</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-green-600">{product.commission}</div>
                                <Button 
                                  size="sm" 
                                  className="bg-black hover:bg-gray-800 text-white mt-1"
                                  onClick={() => handleCategoryClick(`/shop/${hoveredCategory}/product/${product.name}`)}
                                >
                                  <Link className="h-3 w-3 mr-1" />
                                  Get Link
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-gradient-to-r from-black to-gray-800 p-8 rounded-2xl text-white mb-8">
                  <ShoppingBag className="h-16 w-16 mx-auto text-white mb-4" />
                  <h3 className="font-bold text-2xl mb-2">Multi-Platform Affiliate Shop</h3>
                  <p className="text-gray-300 text-sm mb-6">
                    Generate affiliate links across multiple platforms and earn commission on every sale. 
                    Hover over a platform to see detailed analytics and top-performing products.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6">
                    <Button 
                      className="bg-white text-black hover:bg-gray-100"
                      size="sm"
                      onClick={() => handleCategoryClick('/shop/all-platforms')}
                    >
                      <Grid className="h-4 w-4 mr-2" />
                      Browse All Platforms
                    </Button>
                    <Button 
                      className="bg-green-600 hover:bg-green-700 text-white"
                      size="sm"
                      onClick={() => handleCategoryClick('/shop/link-generator')}
                    >
                      <Link className="h-4 w-4 mr-2" />
                      Generate Links
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-400">$12,847</div>
                      <div className="text-xs text-gray-300">Total Earnings</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-400">2,156</div>
                      <div className="text-xs text-gray-300">Active Links</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">15.7%</div>
                      <div className="text-xs text-gray-300">Avg. Conversion</div>
                    </div>
                  </div>
                </div>

                {/* Featured Platform Integrations */}
                <div className="space-y-4">
                  <h4 className="font-bold text-lg text-center mb-4">Available Platform Integrations</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { name: 'Amazon Associates', logo: '🛒', commission: '8-12%', color: 'bg-orange-100 text-orange-800' },
                      { name: 'Shopify Partners', logo: '🏪', commission: '15-25%', color: 'bg-green-100 text-green-800' },
                      { name: 'Fashion Nova', logo: '👗', commission: '20%', color: 'bg-pink-100 text-pink-800' },
                      { name: 'Nordstrom', logo: '👜', commission: '12-18%', color: 'bg-blue-100 text-blue-800' },
                      { name: 'ASOS Partner', logo: '👕', commission: '6-10%', color: 'bg-purple-100 text-purple-800' },
                      { name: 'Revolve', logo: '✨', commission: '15-20%', color: 'bg-yellow-100 text-yellow-800' }
                    ].map((platform, index) => (
                      <div key={index} className={`p-3 rounded-lg border-2 ${platform.color} text-center`}>
                        <div className="text-2xl mb-1">{platform.logo}</div>
                        <div className="font-medium text-sm">{platform.name}</div>
                        <div className="text-xs">{platform.commission} commission</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 text-xs text-gray-500 text-center">
                  <div className="flex items-center justify-center gap-4">
                    <span>6 platform integrations active</span>
                    <span>•</span>
                    <span>Real-time commission tracking</span>
                    <span>•</span>
                    <span>Auto-redirected affiliate links</span>
                  </div>
                </div>
                
                {/* Shop All Products Button */}
                <div className="mt-6 text-center">
                  <RouterLink to="/shop">
                    <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-sm font-medium">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Shop All Products
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </RouterLink>
                </div>
              </div>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};