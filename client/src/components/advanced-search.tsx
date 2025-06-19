import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X, Star, Palette, Ruler, Tag } from "lucide-react";

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  onClose: () => void;
}

interface SearchFilters {
  query?: string;
  priceRange: [number, number];
  brands: string[];
  categories: string[];
  colors: string[];
  sizes: string[];
  rating: number;
  availability: string;
  sortBy: string;
  gender: string;
  season: string;
  occasion: string;
  sustainability: boolean;
  trending: boolean;
}

const BRANDS = [
  "Gucci", "Chanel", "Louis Vuitton", "Hermès", "Prada", "Balenciaga", 
  "Saint Laurent", "Bottega Veneta", "Dior", "Valentino", "Versace", "Armani"
];

const CATEGORIES = [
  "Dresses", "Tops", "Bottoms", "Outerwear", "Shoes", "Bags", 
  "Jewelry", "Accessories", "Watches", "Sunglasses", "Scarves", "Belts"
];

const COLORS = [
  "Black", "White", "Gray", "Brown", "Navy", "Beige", "Red", 
  "Pink", "Purple", "Blue", "Green", "Yellow", "Orange", "Multi"
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

export function AdvancedSearch({ onSearch, onClose }: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    priceRange: [0, 10000],
    brands: [],
    categories: [],
    colors: [],
    sizes: [],
    rating: 0,
    availability: "all",
    sortBy: "relevance",
    gender: "all",
    season: "all",
    occasion: "all",
    sustainability: false,
    trending: false
  });

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  const handleCategoryToggle = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleColorToggle = (color: string) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const handleSizeToggle = (size: string) => {
    setFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleApplyFilters = () => {
    onSearch(filters);
    onClose();
  };

  const clearAllFilters = () => {
    setFilters({
      priceRange: [0, 10000],
      brands: [],
      categories: [],
      colors: [],
      sizes: [],
      rating: 0,
      availability: "all",
      sortBy: "relevance",
      gender: "all",
      season: "all",
      occasion: "all",
      sustainability: false,
      trending: false
    });
  };

  return (
    <Card className="w-full max-w-4xl bg-white border border-black/10">
      <CardHeader className="border-b border-black/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <CardTitle className="text-lg font-medium">Advanced Search</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Search Query */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">Search Query</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search products, brands, styles..."
              value={filters.query || ""}
              onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
              className="pl-10"
            />
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Price Range</Label>
          <div className="px-3">
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value as [number, number] }))}
              max={10000}
              min={0}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Gender</Label>
            <Select value={filters.gender} onValueChange={(value) => setFilters(prev => ({ ...prev, gender: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="women">Women</SelectItem>
                <SelectItem value="men">Men</SelectItem>
                <SelectItem value="unisex">Unisex</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Sort By</Label>
            <Select value={filters.sortBy} onValueChange={(value) => setFilters(prev => ({ ...prev, sortBy: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="price_low">Price: Low to High</SelectItem>
                <SelectItem value="price_high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Availability</Label>
            <Select value={filters.availability} onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="in_stock">In Stock Only</SelectItem>
                <SelectItem value="sale">On Sale</SelectItem>
                <SelectItem value="new">New Arrivals</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Special Options */}
        <div className="grid grid-cols-2 gap-6">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="sustainability"
              checked={filters.sustainability}
              onCheckedChange={(checked) => setFilters(prev => ({ ...prev, sustainability: !!checked }))}
            />
            <Label htmlFor="sustainability" className="text-sm">Sustainable & Eco-Friendly</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="trending"
              checked={filters.trending}
              onCheckedChange={(checked) => setFilters(prev => ({ ...prev, trending: !!checked }))}
            />
            <Label htmlFor="trending" className="text-sm">Trending Now</Label>
          </div>
        </div>

        {/* Brands */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center">
            <Tag className="h-4 w-4 mr-1" />
            Brands
          </Label>
          <div className="flex flex-wrap gap-2">
            {BRANDS.map((brand) => (
              <Badge
                key={brand}
                variant={filters.brands.includes(brand) ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  filters.brands.includes(brand) 
                    ? "bg-black text-white hover:bg-gray-800" 
                    : "hover:bg-gray-100"
                }`}
                onClick={() => handleBrandToggle(brand)}
              >
                {brand}
              </Badge>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Categories</Label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Badge
                key={category}
                variant={filters.categories.includes(category) ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  filters.categories.includes(category) 
                    ? "bg-black text-white hover:bg-gray-800" 
                    : "hover:bg-gray-100"
                }`}
                onClick={() => handleCategoryToggle(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center">
            <Palette className="h-4 w-4 mr-1" />
            Colors
          </Label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <Badge
                key={color}
                variant={filters.colors.includes(color) ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  filters.colors.includes(color) 
                    ? "bg-black text-white hover:bg-gray-800" 
                    : "hover:bg-gray-100"
                }`}
                onClick={() => handleColorToggle(color)}
              >
                {color}
              </Badge>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center">
            <Ruler className="h-4 w-4 mr-1" />
            Sizes
          </Label>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <Badge
                key={size}
                variant={filters.sizes.includes(size) ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  filters.sizes.includes(size) 
                    ? "bg-black text-white hover:bg-gray-800" 
                    : "hover:bg-gray-100"
                }`}
                onClick={() => handleSizeToggle(size)}
              >
                {size}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-4 border-t border-black/10">
          <Button variant="outline" onClick={clearAllFilters}>
            Clear All
          </Button>
          <div className="space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleApplyFilters} className="bg-black text-white hover:bg-gray-800">
              Apply Filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}