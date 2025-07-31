import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter,
  Sparkles,
  Crown,
  Star,
  TrendingUp,
  Eye,
  Heart,
  ShoppingBag,
  Clock,
  ArrowRight,
  Gem,
  Award,
  Globe,
  Users,
  Zap,
  ChevronRight,
  Grid,
  List,
  SortAsc
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LuxuryBrand {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo: string;
  isLuxury: boolean;
  website: string;
  founded: number;
  heritage: string;
  specialty: string[];
  priceRange: string;
  exclusivityLevel: 'Ultra Luxury' | 'High Luxury' | 'Accessible Luxury';
  productCount: number;
  avgPrice: string;
  commissionRate: number;
  featured: boolean;
}

interface LuxuryCollection {
  id: number;
  name: string;
  brand: string;
  season: string;
  year: number;
  description: string;
  images: string[];
  itemCount: number;
  priceRange: string;
  exclusivity: string;
  availability: 'In Stock' | 'Limited' | 'Sold Out' | 'Pre-Order';
  tags: string[];
  featured: boolean;
}

interface LuxuryCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  itemCount: number;
  priceRange: string;
  topBrands: string[];
  trending: boolean;
  subcategories: string[];
}

export default function LuxuryCollections() {
  const [selectedTab, setSelectedTab] = useState("brands");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedExclusivity, setSelectedExclusivity] = useState("all");
  const { toast } = useToast();

  const luxuryCategories: LuxuryCategory[] = [
    {
      id: "handbags",
      name: "Luxury Handbags",
      description: "Iconic bags from the world's most prestigious fashion houses",
      icon: "👜",
      itemCount: 2847,
      priceRange: "$1,200 - $45,000",
      topBrands: ["Hermès", "Chanel", "Louis Vuitton", "Bottega Veneta"],
      trending: true,
      subcategories: ["Shoulder Bags", "Totes", "Clutches", "Backpacks", "Evening Bags"]
    },
    {
      id: "haute-couture",
      name: "Haute Couture",
      description: "Made-to-measure masterpieces from Paris couture houses",
      icon: "👗",
      itemCount: 567,
      priceRange: "$15,000 - $200,000",
      topBrands: ["Dior", "Chanel", "Valentino", "Elie Saab"],
      trending: true,
      subcategories: ["Evening Gowns", "Cocktail Dresses", "Bridal", "Red Carpet"]
    },
    {
      id: "fine-jewelry",
      name: "Fine Jewelry",
      description: "Precious metals and gems crafted by master jewelers",
      icon: "💎",
      itemCount: 1234,
      priceRange: "$2,500 - $1,500,000",
      topBrands: ["Cartier", "Tiffany & Co.", "Van Cleef & Arpels", "Bulgari"],
      trending: false,
      subcategories: ["Rings", "Necklaces", "Bracelets", "Earrings", "Watches"]
    },
    {
      id: "luxury-footwear",
      name: "Luxury Footwear",
      description: "Handcrafted shoes from heritage and contemporary brands",
      icon: "👠",
      itemCount: 1856,
      priceRange: "$600 - $8,000",
      topBrands: ["Christian Louboutin", "Manolo Blahnik", "Jimmy Choo", "Berluti"],
      trending: true,
      subcategories: ["Pumps", "Boots", "Sneakers", "Loafers", "Sandals"]
    },
    {
      id: "menswear",
      name: "Luxury Menswear",
      description: "Sophisticated tailoring and contemporary designs for men",
      icon: "🤵",
      itemCount: 2103,
      priceRange: "$800 - $25,000",
      topBrands: ["Tom Ford", "Brioni", "Ermenegildo Zegna", "Loro Piana"],
      trending: false,
      subcategories: ["Suits", "Casual Wear", "Outerwear", "Knitwear", "Accessories"]
    },
    {
      id: "timepieces",
      name: "Luxury Timepieces",
      description: "Swiss and artisan watchmaking at its finest",
      icon: "⌚",
      itemCount: 892,
      priceRange: "$5,000 - $2,000,000",
      topBrands: ["Rolex", "Patek Philippe", "Audemars Piguet", "Richard Mille"],
      trending: true,
      subcategories: ["Sport Watches", "Dress Watches", "Complications", "Limited Editions"]
    }
  ];

  const luxuryBrands: LuxuryBrand[] = [
    {
      id: 1,
      name: "Hermès",
      slug: "hermes",
      description: "French luxury goods manufacturer specializing in leather goods, perfumery, and ready-to-wear",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Hermes-Logo.png",
      isLuxury: true,
      website: "https://www.hermes.com",
      founded: 1837,
      heritage: "186 years of French craftsmanship",
      specialty: ["Leather Goods", "Silk Scarves", "Equestrian", "Perfume"],
      priceRange: "$500 - $500,000",
      exclusivityLevel: "Ultra Luxury",
      productCount: 1247,
      avgPrice: "$8,500",
      commissionRate: 10.5,
      featured: true
    },
    {
      id: 2,
      name: "Chanel",
      slug: "chanel",
      description: "Iconic French fashion house known for timeless elegance and innovation",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Chanel-Logo.png",
      isLuxury: true,
      website: "https://www.chanel.com",
      founded: 1910,
      heritage: "113 years of Parisian sophistication",
      specialty: ["Ready-to-Wear", "Handbags", "Fragrance", "Haute Couture"],
      priceRange: "$200 - $300,000",
      exclusivityLevel: "Ultra Luxury",
      productCount: 2156,
      avgPrice: "$4,200",
      commissionRate: 8.5,
      featured: true
    },
    {
      id: 3,
      name: "Louis Vuitton",
      slug: "louis-vuitton",
      description: "The world's most valuable luxury brand, synonymous with travel and craftsmanship",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Louis-Vuitton-Logo.png",
      isLuxury: true,
      website: "https://www.louisvuitton.com",
      founded: 1854,
      heritage: "169 years of luxury travel goods",
      specialty: ["Leather Goods", "Ready-to-Wear", "Shoes", "Accessories"],
      priceRange: "$300 - $200,000",
      exclusivityLevel: "Ultra Luxury",
      productCount: 3421,
      avgPrice: "$3,800",
      commissionRate: 7.5,
      featured: true
    },
    {
      id: 4,
      name: "Gucci",
      slug: "gucci",
      description: "Italian luxury fashion house known for eclectic and contemporary designs",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Gucci-Logo.png",
      isLuxury: true,
      website: "https://www.gucci.com",
      founded: 1921,
      heritage: "102 years of Italian glamour",
      specialty: ["Ready-to-Wear", "Handbags", "Shoes", "Jewelry"],
      priceRange: "$250 - $50,000",
      exclusivityLevel: "High Luxury",
      productCount: 4127,
      avgPrice: "$1,900",
      commissionRate: 8.0,
      featured: true
    },
    {
      id: 5,
      name: "Bottega Veneta",
      slug: "bottega-veneta",
      description: "Italian luxury goods house known for its leather craftsmanship and 'intrecciato' weave",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Bottega-Veneta-Logo.png",
      isLuxury: true,
      website: "https://www.bottegaveneta.com",
      founded: 1966,
      heritage: "57 years of Italian leather mastery",
      specialty: ["Leather Goods", "Ready-to-Wear", "Shoes", "Jewelry"],
      priceRange: "$400 - $80,000",
      exclusivityLevel: "High Luxury",
      productCount: 1834,
      avgPrice: "$2,400",
      commissionRate: 9.2,
      featured: true
    },
    {
      id: 6,
      name: "Dior",
      slug: "dior",
      description: "French luxury fashion house renowned for haute couture and sophisticated ready-to-wear",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Dior-Logo.png",
      isLuxury: true,
      website: "https://www.dior.com",
      founded: 1946,
      heritage: "77 years of French elegance",
      specialty: ["Haute Couture", "Ready-to-Wear", "Handbags", "Beauty"],
      priceRange: "$150 - $150,000",
      exclusivityLevel: "Ultra Luxury",
      productCount: 2687,
      avgPrice: "$3,200",
      commissionRate: 8.7,
      featured: false
    }
  ];

  const luxuryCollections: LuxuryCollection[] = [
    {
      id: 1,
      name: "Spring/Summer 2024 Runway Collection",
      brand: "Chanel",
      season: "Spring/Summer",
      year: 2024,
      description: "Karl Lagerfeld's final vision brought to life with contemporary twists",
      images: [
        "https://images.unsplash.com/photo-1566479179817-c75d2e8b8b7c?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1000&fit=crop"
      ],
      itemCount: 84,
      priceRange: "$1,200 - $25,000",
      exclusivity: "Limited Runway Pieces",
      availability: "Limited",
      tags: ["Runway", "Exclusive", "Spring 2024"],
      featured: true
    },
    {
      id: 2,
      name: "Birkin Heritage Collection",
      brand: "Hermès",
      season: "Timeless",
      year: 2024,
      description: "The most coveted handbag collection featuring rare leathers and custom hardware",
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1591348122428-16c0c895f2a3?w=800&h=1000&fit=crop"
      ],
      itemCount: 28,
      priceRange: "$12,000 - $500,000",
      exclusivity: "Invitation Only",
      availability: "Pre-Order",
      tags: ["Heritage", "Handbags", "Investment Pieces"],
      featured: true
    },
    {
      id: 3,
      name: "Monogram Masters Collection",
      brand: "Louis Vuitton",
      season: "Fall/Winter",
      year: 2024,
      description: "Artist collaborations reimagining the iconic monogram canvas",
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=1000&fit=crop"
      ],
      itemCount: 156,
      priceRange: "$800 - $15,000",
      exclusivity: "Artist Collaboration",
      availability: "In Stock",
      tags: ["Collaboration", "Monogram", "Limited Edition"],
      featured: true
    }
  ];

  const getFilteredBrands = () => {
    let filtered = luxuryBrands;

    if (searchQuery) {
      filtered = filtered.filter(brand => 
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.specialty.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedExclusivity !== "all") {
      filtered = filtered.filter(brand => brand.exclusivityLevel === selectedExclusivity);
    }

    if (priceFilter !== "all") {
      // Price filtering logic based on avgPrice
      const avgPrice = (brand: LuxuryBrand) => parseInt(brand.avgPrice.replace(/[$,]/g, ""));
      filtered = filtered.filter(brand => {
        const price = avgPrice(brand);
        if (priceFilter === "under-1k") return price < 1000;
        if (priceFilter === "1k-5k") return price >= 1000 && price < 5000;
        if (priceFilter === "5k-10k") return price >= 5000 && price < 10000;
        if (priceFilter === "over-10k") return price >= 10000;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === "featured") return Number(b.featured) - Number(a.featured);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "heritage") return b.founded - a.founded;
      if (sortBy === "products") return b.productCount - a.productCount;
      return 0;
    });

    return filtered;
  };

  const getFilteredCollections = () => {
    let filtered = luxuryCollections;

    if (searchQuery) {
      filtered = filtered.filter(collection => 
        collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        collection.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        collection.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Luxury Hero Section */}
      <div className="relative bg-black text-white py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-yellow-500/20 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-purple-500/20 rounded-full animate-ping"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-4 mb-8">
            <Crown className="h-16 w-16 text-yellow-500 animate-pulse" />
            <h1 className="text-7xl font-bold">
              LUXURY COLLECTIONS
            </h1>
            <Gem className="h-16 w-16 text-purple-400 animate-bounce" />
          </div>
          
          <p className="text-2xl text-gray-300 mb-12 max-w-4xl mx-auto">
            Discover the world's most prestigious fashion houses, exclusive collections, 
            and luxury categories curated for the discerning connoisseur
          </p>

          <div className="flex items-center justify-center gap-8 mb-12 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">AUTHENTICATED LUXURY</span>
            </div>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-6 py-3 text-lg">
              <Award className="h-5 w-5 mr-2" />
              100% Authentic Guarantee
            </Badge>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <span className="text-sm">Global Luxury Network</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-500">150+</div>
              <div className="text-sm text-gray-400">Luxury Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">$2.8B</div>
              <div className="text-sm text-gray-400">Collection Value</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">50K+</div>
              <div className="text-sm text-gray-400">Luxury Items</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">98%</div>
              <div className="text-sm text-gray-400">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        
        {/* Enhanced Search & Filter Bar */}
        <div className="mb-12">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search luxury brands, collections, or categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg bg-white border-gray-300 text-black"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-4 flex-wrap">
                <Select value={selectedExclusivity} onValueChange={setSelectedExclusivity}>
                  <SelectTrigger className="w-48 h-12 bg-white border-gray-300">
                    <SelectValue placeholder="Exclusivity Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Ultra Luxury">Ultra Luxury</SelectItem>
                    <SelectItem value="High Luxury">High Luxury</SelectItem>
                    <SelectItem value="Accessible Luxury">Accessible Luxury</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="w-48 h-12 bg-white border-gray-300">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="under-1k">Under $1K</SelectItem>
                    <SelectItem value="1k-5k">$1K - $5K</SelectItem>
                    <SelectItem value="5k-10k">$5K - $10K</SelectItem>
                    <SelectItem value="over-10k">Over $10K</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 h-12 bg-white border-gray-300">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured First</SelectItem>
                    <SelectItem value="name">Brand Name</SelectItem>
                    <SelectItem value="heritage">Heritage</SelectItem>
                    <SelectItem value="products">Product Count</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="h-12 px-4"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="h-12 px-4"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 h-16 bg-gray-100">
            <TabsTrigger value="categories" className="text-lg h-full">
              <Sparkles className="h-5 w-5 mr-2" />
              Luxury Categories
            </TabsTrigger>
            <TabsTrigger value="brands" className="text-lg h-full">
              <Crown className="h-5 w-5 mr-2" />
              Premium Brands
            </TabsTrigger>
            <TabsTrigger value="collections" className="text-lg h-full">
              <Star className="h-5 w-5 mr-2" />
              Exclusive Collections
            </TabsTrigger>
          </TabsList>

          {/* Luxury Categories Tab */}
          <TabsContent value="categories" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Luxury Fashion Categories</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore curated categories featuring the finest pieces from prestigious fashion houses
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {luxuryCategories.map((category) => (
                <Card key={category.id} className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-black">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-5xl">{category.icon}</div>
                      {category.trending && (
                        <Badge className="bg-red-100 text-red-700 animate-pulse">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          TRENDING
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl group-hover:text-purple-600 transition-colors">
                      {category.name}
                    </CardTitle>
                    <p className="text-gray-600 leading-relaxed">{category.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Items Available</span>
                        <span className="font-semibold">{category.itemCount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Price Range</span>
                        <span className="font-semibold">{category.priceRange}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Top Brands</p>
                      <div className="flex flex-wrap gap-1">
                        {category.topBrands.slice(0, 3).map((brand) => (
                          <Badge key={brand} variant="outline" className="text-xs">
                            {brand}
                          </Badge>
                        ))}
                        {category.topBrands.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{category.topBrands.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Subcategories</p>
                      <div className="flex flex-wrap gap-1">
                        {category.subcategories.slice(0, 4).map((sub) => (
                          <Badge key={sub} className="bg-gray-100 text-gray-700 text-xs">
                            {sub}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full mt-6 bg-black hover:bg-gray-800 text-white group-hover:bg-purple-600">
                      Explore Category
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Premium Brands Tab */}
          <TabsContent value="brands" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Premium Fashion Houses</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover heritage brands and contemporary luxury labels that define fashion excellence
              </p>
            </div>

            <div className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {getFilteredBrands().map((brand) => (
                <Card key={brand.id} className={`group hover:shadow-2xl transition-all duration-300 ${brand.featured ? 'ring-2 ring-yellow-400' : ''} ${viewMode === "list" ? "flex flex-row" : ""}`}>
                  {brand.featured && (
                    <div className="absolute -top-2 -right-2 z-10">
                      <Badge className="bg-yellow-400 text-black animate-pulse">
                        <Star className="h-3 w-3 mr-1" />
                        FEATURED
                      </Badge>
                    </div>
                  )}

                  <div className={viewMode === "list" ? "w-32 flex-shrink-0" : ""}>
                    <div className={`${viewMode === "list" ? "h-32 w-32" : "h-48"} bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4`}>
                      <img 
                        src={brand.logo} 
                        alt={brand.name}
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <CardHeader className={viewMode === "list" ? "pb-2" : "pb-4"}>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-2xl group-hover:text-purple-600 transition-colors">
                          {brand.name}
                        </CardTitle>
                        <Badge className="bg-purple-100 text-purple-700">
                          {brand.exclusivityLevel}
                        </Badge>
                      </div>
                      <p className="text-gray-600">{brand.description}</p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Founded</span>
                          <div className="font-semibold">{brand.founded}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Products</span>
                          <div className="font-semibold">{brand.productCount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Avg Price</span>
                          <div className="font-semibold">{brand.avgPrice}</div>
                        </div>
                        <div>
                          <span className="text-gray-500">Commission</span>
                          <div className="font-semibold">{brand.commissionRate}%</div>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-2">Specialties</p>
                        <div className="flex flex-wrap gap-1">
                          {brand.specialty.map((spec) => (
                            <Badge key={spec} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1 bg-black hover:bg-gray-800 text-white">
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Shop Brand
                        </Button>
                        <Button variant="outline" size="sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Exclusive Collections Tab */}
          <TabsContent value="collections" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Exclusive Collections</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Limited edition releases and seasonal collections from the world's most coveted fashion houses
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {getFilteredCollections().map((collection) => (
                <Card key={collection.id} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  {collection.featured && (
                    <div className="absolute top-4 left-4 z-10">
                      <Badge className="bg-red-500 text-white animate-pulse">
                        <Zap className="h-3 w-3 mr-1" />
                        EXCLUSIVE
                      </Badge>
                    </div>
                  )}

                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={collection.images[0]} 
                      alt={collection.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                    <div className="absolute bottom-4 right-4">
                      <Badge className="bg-white/90 text-black">
                        {collection.itemCount} items
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className="bg-gray-100 text-gray-700">
                        {collection.brand}
                      </Badge>
                      <Badge className={`${
                        collection.availability === 'In Stock' ? 'bg-green-100 text-green-700' :
                        collection.availability === 'Limited' ? 'bg-yellow-100 text-yellow-700' :
                        collection.availability === 'Pre-Order' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {collection.availability}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">
                      {collection.name}
                    </CardTitle>
                    <p className="text-gray-600">{collection.description}</p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Season</span>
                        <div className="font-semibold">{collection.season} {collection.year}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Price Range</span>
                        <div className="font-semibold">{collection.priceRange}</div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Exclusivity</p>
                      <Badge className="bg-purple-100 text-purple-700">
                        {collection.exclusivity}
                      </Badge>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1">
                        {collection.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1 bg-black hover:bg-gray-800 text-white">
                        <Eye className="h-4 w-4 mr-2" />
                        View Collection
                      </Button>
                      <Button variant="outline" size="sm">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action Section */}
        <div className="mt-20 bg-gradient-to-r from-black via-purple-900 to-black text-white rounded-3xl p-12 text-center">
          <Crown className="h-16 w-16 mx-auto mb-6 text-yellow-500" />
          <h2 className="text-4xl font-bold mb-4">Join the Luxury Experience</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get exclusive access to private sales, early releases, and personalized styling from luxury fashion experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-4">
              <Users className="h-5 w-5 mr-2" />
              Become a VIP Member
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-4">
              <Sparkles className="h-5 w-5 mr-2" />
              Explore Luxury Marketplace
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}