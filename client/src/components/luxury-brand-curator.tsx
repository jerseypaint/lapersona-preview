import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  Crown,
  Sparkles,
  Star,
  Award,
  Globe,
  Plus,
  Edit,
  Eye,
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  Zap,
  Settings,
  Image,
  Upload,
  Check,
  X,
  Filter,
  Search,
  Calendar,
  Tag,
  Heart,
  Share2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LuxuryBrand {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo: string;
  website: string;
  founded: number;
  heritage: string;
  specialty: string[];
  exclusivityLevel: 'Ultra Luxury' | 'High Luxury' | 'Accessible Luxury';
  productCount: number;
  avgPrice: string;
  commissionRate: number;
  featured: boolean;
  verified: boolean;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    tiktok?: string;
  };
  brandStory?: string;
  targetDemographic?: string[];
  priceRange: {
    min: number;
    max: number;
  };
  sustainability?: {
    score: number;
    certifications: string[];
  };
  trendingScore: number;
  customerRating: number;
  totalReviews: number;
}

interface BrandFormData {
  name: string;
  description: string;
  website: string;
  founded: number;
  heritage: string;
  specialty: string[];
  exclusivityLevel: string;
  brandStory: string;
  targetDemographic: string[];
  minPrice: number;
  maxPrice: number;
  sustainabilityScore: number;
  certifications: string[];
  instagram: string;
  twitter: string;
  tiktok: string;
}

export function LuxuryBrandCurator() {
  const [brands, setBrands] = useState<LuxuryBrand[]>([]);
  const [filteredBrands, setFilteredBrands] = useState<LuxuryBrand[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingBrand, setEditingBrand] = useState<LuxuryBrand | null>(null);
  const [formData, setFormData] = useState<BrandFormData>({
    name: "",
    description: "",
    website: "",
    founded: 2024,
    heritage: "",
    specialty: [],
    exclusivityLevel: "Accessible Luxury",
    brandStory: "",
    targetDemographic: [],
    minPrice: 0,
    maxPrice: 0,
    sustainabilityScore: 50,
    certifications: [],
    instagram: "",
    twitter: "",
    tiktok: ""
  });
  const { toast } = useToast();

  // Initialize with sample luxury brands
  useEffect(() => {
    const sampleBrands: LuxuryBrand[] = [
      {
        id: 1,
        name: "Hermès",
        slug: "hermes",
        description: "French luxury goods manufacturer specializing in leather goods, perfumery, and ready-to-wear",
        logo: "https://logos-world.net/wp-content/uploads/2020/04/Hermes-Logo.png",
        website: "https://www.hermes.com",
        founded: 1837,
        heritage: "186 years of French craftsmanship and equestrian tradition",
        specialty: ["Leather Goods", "Silk Scarves", "Equestrian", "Perfume", "Ready-to-Wear"],
        exclusivityLevel: "Ultra Luxury",
        productCount: 1247,
        avgPrice: "$8,500",
        commissionRate: 10.5,
        featured: true,
        verified: true,
        socialLinks: {
          instagram: "@hermes",
          twitter: "@hermes",
        },
        brandStory: "Founded in 1837 by Thierry Hermès, the house began as a harness and saddle maker for European nobility. Today, Hermès represents the pinnacle of luxury craftsmanship.",
        targetDemographic: ["Ultra High Net Worth", "Collectors", "Heritage Enthusiasts"],
        priceRange: { min: 500, max: 500000 },
        sustainability: {
          score: 78,
          certifications: ["LVMH Environmental Charter", "Leather Working Group"]
        },
        trendingScore: 94,
        customerRating: 4.8,
        totalReviews: 2847
      },
      {
        id: 2,
        name: "Chanel",
        slug: "chanel",
        description: "Iconic French fashion house known for timeless elegance and innovation",
        logo: "https://logos-world.net/wp-content/uploads/2020/04/Chanel-Logo.png",
        website: "https://www.chanel.com",
        founded: 1910,
        heritage: "113 years of Parisian sophistication and feminine empowerment",
        specialty: ["Ready-to-Wear", "Handbags", "Fragrance", "Haute Couture", "Jewelry"],
        exclusivityLevel: "Ultra Luxury",
        productCount: 2156,
        avgPrice: "$4,200",
        commissionRate: 8.5,
        featured: true,
        verified: true,
        socialLinks: {
          instagram: "@chanel",
          twitter: "@chanel",
          tiktok: "@chanel"
        },
        brandStory: "Gabrielle 'Coco' Chanel revolutionized women's fashion by liberating them from constraining corsets and introducing elegant simplicity.",
        targetDemographic: ["Fashion-Forward Women", "Luxury Collectors", "Classic Style Enthusiasts"],
        priceRange: { min: 200, max: 300000 },
        sustainability: {
          score: 72,
          certifications: ["Mission 1.5°C", "Ellen MacArthur Foundation"]
        },
        trendingScore: 89,
        customerRating: 4.7,
        totalReviews: 5246
      },
      {
        id: 3,
        name: "Bottega Veneta",
        slug: "bottega-veneta",
        description: "Italian luxury goods house known for its leather craftsmanship and 'intrecciato' weave",
        logo: "https://logos-world.net/wp-content/uploads/2020/04/Bottega-Veneta-Logo.png",
        website: "https://www.bottegaveneta.com",
        founded: 1966,
        heritage: "57 years of Italian leather mastery and artisanal excellence",
        specialty: ["Leather Goods", "Ready-to-Wear", "Shoes", "Jewelry", "Accessories"],
        exclusivityLevel: "High Luxury",
        productCount: 1834,
        avgPrice: "$2,400",
        commissionRate: 9.2,
        featured: true,
        verified: true,
        socialLinks: {
          instagram: "@bottegaveneta",
        },
        brandStory: "Known for discreet luxury and the motto 'When your own initials are enough,' Bottega Veneta embodies understated elegance.",
        targetDemographic: ["Understated Luxury", "Craft Appreciators", "Modern Professionals"],
        priceRange: { min: 400, max: 80000 },
        sustainability: {
          score: 65,
          certifications: ["Kering Environmental Standards"]
        },
        trendingScore: 82,
        customerRating: 4.6,
        totalReviews: 1923
      }
    ];

    setBrands(sampleBrands);
    setFilteredBrands(sampleBrands);
  }, []);

  // Filter and sort brands
  useEffect(() => {
    let filtered = brands;

    if (searchQuery) {
      filtered = filtered.filter(brand =>
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.specialty.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedLevel !== "all") {
      filtered = filtered.filter(brand => brand.exclusivityLevel === selectedLevel);
    }

    // Sort brands
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "featured":
          return Number(b.featured) - Number(a.featured);
        case "name":
          return a.name.localeCompare(b.name);
        case "founded":
          return a.founded - b.founded;
        case "trending":
          return b.trendingScore - a.trendingScore;
        case "rating":
          return b.customerRating - a.customerRating;
        default:
          return 0;
      }
    });

    setFilteredBrands(filtered);
  }, [brands, searchQuery, selectedLevel, sortBy]);

  const handleCreateBrand = () => {
    const newBrand: LuxuryBrand = {
      id: Date.now(),
      name: formData.name,
      slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
      description: formData.description,
      logo: "https://via.placeholder.com/200x100?text=" + formData.name,
      website: formData.website,
      founded: formData.founded,
      heritage: formData.heritage,
      specialty: formData.specialty,
      exclusivityLevel: formData.exclusivityLevel as any,
      productCount: 0,
      avgPrice: `$${((formData.minPrice + formData.maxPrice) / 2).toLocaleString()}`,
      commissionRate: 8.0,
      featured: false,
      verified: false,
      socialLinks: {
        instagram: formData.instagram,
        twitter: formData.twitter,
        tiktok: formData.tiktok
      },
      brandStory: formData.brandStory,
      targetDemographic: formData.targetDemographic,
      priceRange: {
        min: formData.minPrice,
        max: formData.maxPrice
      },
      sustainability: {
        score: formData.sustainabilityScore,
        certifications: formData.certifications
      },
      trendingScore: 50,
      customerRating: 0,
      totalReviews: 0
    };

    setBrands([...brands, newBrand]);
    setShowCreateDialog(false);
    resetForm();
    
    toast({
      title: "Brand Created",
      description: `${formData.name} has been added to the luxury brands collection.`,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      website: "",
      founded: 2024,
      heritage: "",
      specialty: [],
      exclusivityLevel: "Accessible Luxury",
      brandStory: "",
      targetDemographic: [],
      minPrice: 0,
      maxPrice: 0,
      sustainabilityScore: 50,
      certifications: [],
      instagram: "",
      twitter: "",
      tiktok: ""
    });
  };

  const toggleFeatured = (brandId: number) => {
    setBrands(brands.map(brand =>
      brand.id === brandId ? { ...brand, featured: !brand.featured } : brand
    ));
  };

  const toggleVerified = (brandId: number) => {
    setBrands(brands.map(brand =>
      brand.id === brandId ? { ...brand, verified: !brand.verified } : brand
    ));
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Crown className="h-8 w-8 text-yellow-500" />
            Luxury Brand Curator
          </h2>
          <p className="text-gray-600 mt-2">
            Manage and curate premium fashion brands for the luxury marketplace
          </p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-black hover:bg-gray-800 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Luxury Brand
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Luxury Brand</DialogTitle>
              <DialogDescription>
                Add a new luxury brand to the curated collection
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="basic" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="brand">Brand Story</TabsTrigger>
                <TabsTrigger value="pricing">Pricing & Target</TabsTrigger>
                <TabsTrigger value="social">Social & Sustainability</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Brand Name</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter brand name"
                    />
                  </div>
                  <div>
                    <Label>Website</Label>
                    <Input
                      value={formData.website}
                      onChange={(e) => setFormData({...formData, website: e.target.value})}
                      placeholder="https://brand.com"
                    />
                  </div>
                </div>

                <div>
                  <Label>Brand Description</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe the brand's essence and positioning"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Founded Year</Label>
                    <Input
                      type="number"
                      value={formData.founded}
                      onChange={(e) => setFormData({...formData, founded: parseInt(e.target.value)})}
                      min="1800"
                      max="2024"
                    />
                  </div>
                  <div>
                    <Label>Exclusivity Level</Label>
                    <Select value={formData.exclusivityLevel} onValueChange={(value) => setFormData({...formData, exclusivityLevel: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Accessible Luxury">Accessible Luxury</SelectItem>
                        <SelectItem value="High Luxury">High Luxury</SelectItem>
                        <SelectItem value="Ultra Luxury">Ultra Luxury</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="brand" className="space-y-4">
                <div>
                  <Label>Heritage Story</Label>
                  <Textarea
                    value={formData.heritage}
                    onChange={(e) => setFormData({...formData, heritage: e.target.value})}
                    placeholder="Years of tradition, heritage, and craftsmanship"
                    rows={2}
                  />
                </div>

                <div>
                  <Label>Brand Story</Label>
                  <Textarea
                    value={formData.brandStory}
                    onChange={(e) => setFormData({...formData, brandStory: e.target.value})}
                    placeholder="The compelling story behind the brand's founding and mission"
                    rows={4}
                  />
                </div>
              </TabsContent>

              <TabsContent value="pricing" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Minimum Price ($)</Label>
                    <Input
                      type="number"
                      value={formData.minPrice}
                      onChange={(e) => setFormData({...formData, minPrice: parseInt(e.target.value)})}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label>Maximum Price ($)</Label>
                    <Input
                      type="number"
                      value={formData.maxPrice}
                      onChange={(e) => setFormData({...formData, maxPrice: parseInt(e.target.value)})}
                      min="0"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="social" className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Instagram Handle</Label>
                    <Input
                      value={formData.instagram}
                      onChange={(e) => setFormData({...formData, instagram: e.target.value})}
                      placeholder="@brandname"
                    />
                  </div>
                  <div>
                    <Label>Twitter Handle</Label>
                    <Input
                      value={formData.twitter}
                      onChange={(e) => setFormData({...formData, twitter: e.target.value})}
                      placeholder="@brandname"
                    />
                  </div>
                  <div>
                    <Label>TikTok Handle</Label>
                    <Input
                      value={formData.tiktok}
                      onChange={(e) => setFormData({...formData, tiktok: e.target.value})}
                      placeholder="@brandname"
                    />
                  </div>
                </div>

                <div>
                  <Label>Sustainability Score: {formData.sustainabilityScore}/100</Label>
                  <Progress value={formData.sustainabilityScore} className="mt-2" />
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.sustainabilityScore}
                    onChange={(e) => setFormData({...formData, sustainabilityScore: parseInt(e.target.value)})}
                    className="mt-2"
                  />
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateBrand} className="bg-black hover:bg-gray-800">
                Create Brand
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters and Search */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search luxury brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          
          <div className="flex gap-4">
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-48 bg-white">
                <SelectValue placeholder="Exclusivity Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Ultra Luxury">Ultra Luxury</SelectItem>
                <SelectItem value="High Luxury">High Luxury</SelectItem>
                <SelectItem value="Accessible Luxury">Accessible Luxury</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-white">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured First</SelectItem>
                <SelectItem value="name">Brand Name</SelectItem>
                <SelectItem value="founded">Founded Year</SelectItem>
                <SelectItem value="trending">Trending Score</SelectItem>
                <SelectItem value="rating">Customer Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Brand Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Brands</p>
                <p className="text-2xl font-bold">{brands.length}</p>
              </div>
              <Crown className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Featured Brands</p>
                <p className="text-2xl font-bold">{brands.filter(b => b.featured).length}</p>
              </div>
              <Star className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Verified Brands</p>
                <p className="text-2xl font-bold">{brands.filter(b => b.verified).length}</p>
              </div>
              <Award className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Rating</p>
                <p className="text-2xl font-bold">
                  {(brands.reduce((sum, b) => sum + b.customerRating, 0) / brands.length).toFixed(1)}
                </p>
              </div>
              <Sparkles className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Brand Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBrands.map((brand) => (
          <Card key={brand.id} className={`hover:shadow-lg transition-all duration-300 ${brand.featured ? 'ring-2 ring-yellow-400' : ''}`}>
            {brand.featured && (
              <div className="absolute -top-2 -right-2 z-10">
                <Badge className="bg-yellow-400 text-black">
                  <Star className="h-3 w-3 mr-1" />
                  FEATURED
                </Badge>
              </div>
            )}

            <CardHeader className="pb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-24 bg-gray-100 rounded flex items-center justify-center">
                  <img src={brand.logo} alt={brand.name} className="max-h-8 max-w-20 object-contain" />
                </div>
                <div className="flex items-center gap-1">
                  {brand.verified && (
                    <Badge className="bg-green-100 text-green-700">
                      <Check className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  <Badge className={getExclusivityColor(brand.exclusivityLevel)}>
                    {brand.exclusivityLevel}
                  </Badge>
                </div>
              </div>

              <CardTitle className="text-xl">{brand.name}</CardTitle>
              <p className="text-gray-600 text-sm line-clamp-2">{brand.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Founded {brand.founded}</span>
                <span>•</span>
                <span>{brand.productCount} products</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Avg Price</span>
                  <div className="font-semibold">{brand.avgPrice}</div>
                </div>
                <div>
                  <span className="text-gray-500">Commission</span>
                  <div className="font-semibold">{brand.commissionRate}%</div>
                </div>
                <div>
                  <span className="text-gray-500">Trending</span>
                  <div className="font-semibold">{brand.trendingScore}/100</div>
                </div>
                <div>
                  <span className="text-gray-500">Rating</span>
                  <div className="font-semibold flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    {brand.customerRating}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Specialties</p>
                <div className="flex flex-wrap gap-1">
                  {brand.specialty.slice(0, 3).map((spec) => (
                    <Badge key={spec} variant="outline" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                  {brand.specialty.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{brand.specialty.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleFeatured(brand.id)}
                  className="flex-1"
                >
                  {brand.featured ? <Star className="h-3 w-3 mr-1 fill-current" /> : <Star className="h-3 w-3 mr-1" />}
                  {brand.featured ? 'Unfeature' : 'Feature'}
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleVerified(brand.id)}
                  className="flex-1"
                >
                  {brand.verified ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                  {brand.verified ? 'Verified' : 'Verify'}
                </Button>
              </div>

              <div className="flex gap-1">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredBrands.length === 0 && (
        <div className="text-center py-12">
          <Crown className="h-16 w-16 mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No brands found</h3>
          <p className="text-gray-500">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}