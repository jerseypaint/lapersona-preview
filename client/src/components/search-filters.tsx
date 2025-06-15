import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Brand, Category, SearchFilters } from "@/lib/types";

interface SearchFiltersProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onClearFilters: () => void;
}

export default function SearchFiltersComponent({ 
  filters, 
  onFiltersChange, 
  onClearFilters 
}: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);

  const { data: brands = [] } = useQuery({ queryKey: ["/api/brands"] });
  const { data: categories = [] } = useQuery({ queryKey: ["/api/categories"] });

  // Predefined filter options
  const colors = ["Black", "White", "Red", "Blue", "Green", "Pink", "Brown", "Gray"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "36", "37", "38", "39", "40", "41", "42", "43", "44"];

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleArrayFilter = (key: keyof SearchFilters, value: string | number, checked: boolean) => {
    const currentArray = (filters[key] as any[]) || [];
    const newArray = checked 
      ? [...currentArray, value]
      : currentArray.filter(item => item !== value);
    
    handleFilterChange(key, newArray.length > 0 ? newArray : undefined);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.query) count++;
    if (filters.brandIds?.length) count += filters.brandIds.length;
    if (filters.categoryIds?.length) count += filters.categoryIds.length;
    if (filters.gender) count++;
    if (filters.colors?.length) count += filters.colors.length;
    if (filters.sizes?.length) count += filters.sizes.length;
    if (filters.isNew) count++;
    if (filters.isTrending) count++;
    if (filters.onSale) count++;
    if (filters.minPrice || filters.maxPrice) count++;
    return count;
  };

  const mainCategories = (categories as Category[]).filter(cat => !cat.parentId);

  return (
    <div className="relative">
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between"
        >
          <div className="flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {getActiveFiltersCount() > 0 && (
              <Badge variant="secondary" className="ml-2">
                {getActiveFiltersCount()}
              </Badge>
            )}
          </div>
        </Button>
      </div>

      {/* Filter Panel */}
      <div className={`space-y-6 ${isOpen ? 'block' : 'hidden'} lg:block`}>
        {/* Active Filters */}
        {getActiveFiltersCount() > 0 && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Active Filters</span>
                <Button variant="ghost" size="sm" onClick={onClearFilters}>
                  Clear All
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.query && (
                  <Badge variant="secondary">
                    "{filters.query}"
                    <X 
                      className="h-3 w-3 ml-1 cursor-pointer" 
                      onClick={() => handleFilterChange('query', undefined)}
                    />
                  </Badge>
                )}
                {filters.gender && (
                  <Badge variant="secondary">
                    {filters.gender}
                    <X 
                      className="h-3 w-3 ml-1 cursor-pointer" 
                      onClick={() => handleFilterChange('gender', undefined)}
                    />
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Search</CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Search products..."
              value={filters.query || ""}
              onChange={(e) => handleFilterChange('query', e.target.value || undefined)}
            />
          </CardContent>
        </Card>

        {/* Sort */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sort By</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={filters.sortBy || "relevance"}
              onValueChange={(value) => handleFilterChange('sortBy', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Gender */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Gender</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={filters.gender || "all"}
              onValueChange={(value) => handleFilterChange('gender', value === "all" ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Genders" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genders</SelectItem>
                <SelectItem value="Women">Women</SelectItem>
                <SelectItem value="Men">Men</SelectItem>
                <SelectItem value="Unisex">Unisex</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Price Range */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Price Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Slider
                min={0}
                max={5000}
                step={50}
                value={[filters.minPrice || 0, filters.maxPrice || 5000]}
                onValueChange={([min, max]) => {
                  handleFilterChange('minPrice', min > 0 ? min : undefined);
                  handleFilterChange('maxPrice', max < 5000 ? max : undefined);
                }}
                className="w-full"
              />
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>${filters.minPrice || 0}</span>
                <span>-</span>
                <span>${filters.maxPrice || 5000}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mainCategories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={filters.categoryIds?.includes(category.id) || false}
                    onCheckedChange={(checked) => 
                      handleArrayFilter('categoryIds', category.id, checked as boolean)
                    }
                  />
                  <Label htmlFor={`category-${category.id}`} className="text-sm">
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Brands */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Brands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {(brands as Brand[]).map((brand) => (
                <div key={brand.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`brand-${brand.id}`}
                    checked={filters.brandIds?.includes(brand.id) || false}
                    onCheckedChange={(checked) => 
                      handleArrayFilter('brandIds', brand.id, checked as boolean)
                    }
                  />
                  <Label htmlFor={`brand-${brand.id}`} className="text-sm">
                    {brand.name}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Colors */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Colors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {colors.map((color) => (
                <div key={color} className="flex items-center space-x-2">
                  <Checkbox
                    id={`color-${color}`}
                    checked={filters.colors?.includes(color) || false}
                    onCheckedChange={(checked) => 
                      handleArrayFilter('colors', color, checked as boolean)
                    }
                  />
                  <Label htmlFor={`color-${color}`} className="text-sm">
                    {color}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sizes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sizes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={filters.sizes?.includes(size) || false}
                    onCheckedChange={(checked) => 
                      handleArrayFilter('sizes', size, checked as boolean)
                    }
                  />
                  <Label htmlFor={`size-${size}`} className="text-sm">
                    {size}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Special Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Special</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="new"
                  checked={filters.isNew || false}
                  onCheckedChange={(checked) => handleFilterChange('isNew', checked || undefined)}
                />
                <Label htmlFor="new" className="text-sm">New Arrivals</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="trending"
                  checked={filters.isTrending || false}
                  onCheckedChange={(checked) => handleFilterChange('isTrending', checked || undefined)}
                />
                <Label htmlFor="trending" className="text-sm">Trending</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sale"
                  checked={filters.onSale || false}
                  onCheckedChange={(checked) => handleFilterChange('onSale', checked || undefined)}
                />
                <Label htmlFor="sale" className="text-sm">On Sale</Label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
