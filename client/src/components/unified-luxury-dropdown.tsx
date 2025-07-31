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
  Palette,
  Scissors,
  Diamond,
  Watch,
  Glasses,
  Shirt
} from "lucide-react";
import { useLocation } from "wouter";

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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-auto px-0 text-sm font-medium text-gray-700 hover:text-black focus:outline-none transition-colors duration-200 tracking-wide">
          <span className="flex items-center space-x-1">
            <span>LUXURY COLLECTIONS</span>
            <ChevronDown className="h-3 w-3" />
          </span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="w-[900px] p-0" align="start">
        <div className="flex">
          {/* Left Sidebar - Categories & Brands */}
          <div className="w-80 bg-gray-50 border-r">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search luxury items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-9"
                />
              </div>
              
              <div className="flex gap-1 mt-3 flex-wrap">
                <Button 
                  variant={selectedFilter === "all" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("all")}
                  className="h-7 px-2 text-xs"
                >
                  All
                </Button>
                <Button 
                  variant={selectedFilter === "trending" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("trending")}
                  className="h-7 px-2 text-xs"
                >
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Trending
                </Button>
                <Button 
                  variant={selectedFilter === "featured" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("featured")}
                  className="h-7 px-2 text-xs"
                >
                  <Star className="h-3 w-3 mr-1" />
                  Featured
                </Button>
                <Button 
                  variant={selectedFilter === "ultra-luxury" ? "default" : "outline"} 
                  size="sm" 
                  onClick={() => setSelectedFilter("ultra-luxury")}
                  className="h-7 px-2 text-xs"
                >
                  <Crown className="h-3 w-3 mr-1" />
                  Ultra
                </Button>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className={`p-3 border-b hover:bg-white cursor-pointer transition-colors ${
                    hoveredCategory === category.id ? 'bg-white' : ''
                  }`}
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onClick={() => handleCategoryClick(`/luxury-collections?category=${category.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <category.icon className="h-5 w-5 text-gray-600" />
                      <div>
                        <div className="font-medium text-sm flex items-center gap-2">
                          {category.name}
                          {category.trending && (
                            <Badge className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5">
                              <TrendingUp className="h-2.5 w-2.5 mr-1" />
                              Hot
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">
                          {category.itemCount.toLocaleString()} items • {category.avgPrice} avg
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </div>
                  
                  <Badge className={`mt-2 text-xs ${getExclusivityColor(category.exclusivityLevel)}`}>
                    {category.exclusivityLevel}
                  </Badge>
                </div>
              ))}
            </div>

            <Separator />

            {/* Top Luxury Brands */}
            <div className="p-4">
              <div className="font-medium text-sm mb-3 flex items-center gap-2">
                <Award className="h-4 w-4 text-yellow-600" />
                Featured Brands
              </div>
              <div className="space-y-2">
                {luxuryBrands.slice(0, 4).map((brand) => (
                  <div
                    key={brand.id}
                    onClick={() => handleCategoryClick(brand.path)}
                    className="flex items-center gap-3 p-2 rounded hover:bg-white cursor-pointer transition-colors"
                  >
                    <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                      <img src={brand.logo} alt={brand.name} className="max-w-6 max-h-6 object-contain" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-xs">{brand.name}</div>
                      <div className="text-xs text-gray-500">{brand.itemCount} items</div>
                    </div>
                    {brand.verified && (
                      <Award className="h-3 w-3 text-green-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Category Details */}
          <div className="flex-1 p-6">
            {hoveredCategory ? (
              <div>
                {(() => {
                  const category = filteredCategories.find(c => c.id === hoveredCategory);
                  if (!category) return null;

                  return (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-lg flex items-center gap-2">
                            <category.icon className="h-5 w-5 text-gray-600" />
                            {category.name}
                            {category.trending && (
                              <Badge className="bg-green-100 text-green-700">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Trending {category.growthRate}
                              </Badge>
                            )}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                        </div>
                        <Badge className={getExclusivityColor(category.exclusivityLevel)}>
                          {category.exclusivityLevel}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="font-semibold text-lg">{category.itemCount.toLocaleString()}</div>
                          <div className="text-xs text-gray-600">Total Items</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="font-semibold text-lg text-green-700">{category.newArrivals}</div>
                          <div className="text-xs text-gray-600">New Arrivals</div>
                        </div>
                        <div className="text-center p-3 bg-red-50 rounded-lg">
                          <div className="font-semibold text-lg text-red-700">{category.saleItems}</div>
                          <div className="text-xs text-gray-600">On Sale</div>
                        </div>
                      </div>

                      <Tabs defaultValue="subcategories" className="space-y-4">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="subcategories" className="text-xs">Categories</TabsTrigger>
                          <TabsTrigger value="collections" className="text-xs">Collections</TabsTrigger>
                          <TabsTrigger value="brands" className="text-xs">Top Brands</TabsTrigger>
                        </TabsList>

                        <TabsContent value="subcategories" className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            {category.subcategories.map((sub) => (
                              <div
                                key={sub.id}
                                onClick={() => handleCategoryClick(sub.path)}
                                className="p-3 border rounded-lg hover:border-gray-300 cursor-pointer transition-colors group"
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="font-medium text-sm group-hover:text-blue-600 transition-colors">
                                    {sub.name}
                                  </div>
                                  {sub.trending && (
                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                  )}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {sub.itemCount.toLocaleString()} items • {sub.priceRange}
                                </div>
                                {sub.avgDiscount && (
                                  <Badge variant="outline" className="text-xs mt-2 text-red-600 border-red-200">
                                    Up to {sub.avgDiscount} off
                                  </Badge>
                                )}
                              </div>
                            ))}
                          </div>
                        </TabsContent>

                        <TabsContent value="collections" className="space-y-3">
                          {category.designerCollections.length > 0 ? (
                            <div className="space-y-3">
                              {category.designerCollections.map((collection) => (
                                <div
                                  key={collection.id}
                                  onClick={() => handleCategoryClick(collection.path)}
                                  className="flex items-center gap-4 p-3 border rounded-lg hover:border-gray-300 cursor-pointer transition-colors"
                                >
                                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                                    <img
                                      src={collection.image}
                                      alt={collection.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <div className="font-medium text-sm flex items-center gap-2">
                                      {collection.name}
                                      {collection.trending && (
                                        <Badge className="bg-green-100 text-green-700 text-xs">
                                          Trending
                                        </Badge>
                                      )}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                      {collection.designer} • {collection.season} {collection.year}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-1">
                                      {collection.itemCount} pieces • {collection.priceRange}
                                    </div>
                                    <Badge variant="outline" className="text-xs mt-1">
                                      {collection.exclusivity}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-6 text-gray-500">
                              <Globe className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                              <div className="text-sm">No designer collections available</div>
                              <div className="text-xs">Check back soon for new arrivals</div>
                            </div>
                          )}
                        </TabsContent>

                        <TabsContent value="brands" className="space-y-3">
                          <div className="space-y-3">
                            {category.topBrands.map((brandName, index) => {
                              const brand = luxuryBrands.find(b => b.name === brandName);
                              return (
                                <div
                                  key={index}
                                  onClick={() => brand && handleCategoryClick(brand.path)}
                                  className="flex items-center justify-between p-3 border rounded-lg hover:border-gray-300 cursor-pointer transition-colors"
                                >
                                  <div className="flex items-center gap-3">
                                    {brand && (
                                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                                        <img src={brand.logo} alt={brand.name} className="max-w-8 max-h-8 object-contain" />
                                      </div>
                                    )}
                                    <div>
                                      <div className="font-medium text-sm">{brandName}</div>
                                      {brand && (
                                        <div className="text-xs text-gray-500">
                                          {brand.heritage} • {brand.itemCount} items
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  {brand && brand.verified && (
                                    <Award className="h-4 w-4 text-green-600" />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </TabsContent>
                      </Tabs>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="text-center py-12">
                <Sparkles className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Discover Luxury Collections</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Hover over a category to explore curated luxury items, designer collections, and exclusive brands
                </p>
                
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleCategoryClick('/luxury-collections')}
                    className="flex items-center gap-2"
                  >
                    <Grid className="h-4 w-4" />
                    Browse All
                  </Button>
                  <Dialog open={showAdvancedSearch} onOpenChange={setShowAdvancedSearch}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        Advanced Search
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Advanced Luxury Search</DialogTitle>
                        <DialogDescription>
                          Find exactly what you're looking for with our advanced filters
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">Price Range</label>
                            <div className="flex gap-2 mt-1">
                              <Input placeholder="Min" />
                              <Input placeholder="Max" />
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Exclusivity Level</label>
                            <select className="w-full mt-1 p-2 border rounded">
                              <option>All Levels</option>
                              <option>Ultra Luxury</option>
                              <option>High Luxury</option>
                              <option>Accessible Luxury</option>
                            </select>
                          </div>
                        </div>
                        <Button className="w-full">Search Luxury Items</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="mt-8 text-xs text-gray-500">
                  <div className="flex items-center justify-center gap-4">
                    <span>{luxuryCategories.reduce((acc, cat) => acc + cat.itemCount, 0).toLocaleString()} luxury items</span>
                    <span>•</span>
                    <span>{luxuryBrands.length} premium brands</span>
                    <span>•</span>
                    <span>Updated daily</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}