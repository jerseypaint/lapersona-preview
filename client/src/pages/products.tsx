import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchFiltersComponent from "@/components/search-filters";
import { ProductWithDetails, SearchFilters } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Grid, List, Loader2, Sparkles, Zap, Heart } from "lucide-react";
import { GlassCard, HolographicCard } from "@/components/glass-card";
import { FuturisticProductCard } from "@/components/futuristic-product-card";
import { SEOHead } from "@/components/seo-head";
import { motion } from "framer-motion";

export default function Products() {
  const [location] = useLocation();
  const [filters, setFilters] = useState<SearchFilters>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Parse URL parameters on mount and when location changes
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1] || '');
    const urlFilters: SearchFilters = {};

    // Parse individual parameters
    if (params.get('query')) urlFilters.query = params.get('query')!;
    if (params.get('gender')) urlFilters.gender = params.get('gender')!;
    if (params.get('brandIds')) urlFilters.brandIds = params.get('brandIds')!.split(',').map(Number);
    if (params.get('categoryIds')) urlFilters.categoryIds = params.get('categoryIds')!.split(',').map(Number);
    if (params.get('colors')) urlFilters.colors = params.get('colors')!.split(',');
    if (params.get('sizes')) urlFilters.sizes = params.get('sizes')!.split(',');
    if (params.get('minPrice')) urlFilters.minPrice = Number(params.get('minPrice'));
    if (params.get('maxPrice')) urlFilters.maxPrice = Number(params.get('maxPrice'));
    if (params.get('isNew') === 'true') urlFilters.isNew = true;
    if (params.get('isTrending') === 'true') urlFilters.isTrending = true;
    if (params.get('onSale') === 'true') urlFilters.onSale = true;
    if (params.get('sortBy')) urlFilters.sortBy = params.get('sortBy') as SearchFilters['sortBy'];
    
    // Handle category filtering by slug
    if (params.get('category')) {
      const categorySlug = params.get('category')!;
      // We'll need to map the category slug to ID via the categories query
      urlFilters.categorySlug = categorySlug;
    }

    setFilters(urlFilters);
  }, [location]);

  // Build query string from filters
  const buildQueryString = (filters: SearchFilters) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value) && value.length > 0) {
          params.set(key, value.join(','));
        } else if (typeof value === 'boolean' && value) {
          params.set(key, 'true');
        } else if (typeof value === 'string' || typeof value === 'number') {
          params.set(key, value.toString());
        }
      }
    });

    return params.toString();
  };

  const queryString = buildQueryString(filters);
  
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["/api/products", queryString],
    queryFn: async () => {
      const response = await fetch(`/api/products?${queryString}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    
    // Update URL without causing navigation
    const queryString = buildQueryString(newFilters);
    const newUrl = queryString ? `/products?${queryString}` : '/products';
    window.history.replaceState({}, '', newUrl);
  };

  const handleClearFilters = () => {
    setFilters({});
    window.history.replaceState({}, '', '/products');
  };

  const handleSearch = (query: string) => {
    const newFilters = { ...filters, query: query || undefined };
    handleFiltersChange(newFilters);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Header onSearch={handleSearch} />
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Products</h2>
            <p className="text-gray-600">Please try again later.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="Luxury Fashion Products - Designer Brands & Collections | FashionSense"
        description="Discover thousands of luxury fashion products from top designer brands. Shop the latest collections from Gucci, Chanel, Louis Vuitton, and more premium fashion retailers."
        keywords="luxury fashion, designer products, fashion marketplace, premium brands, fashion search, designer shopping"
      />

      <Header onSearch={handleSearch} />
      
      {/* Hero Section */}
      <div className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-light mb-4 tracking-wide">LUXURY FASHION</h1>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto">
            Discover the world's most coveted designer pieces from premier fashion houses
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Pills Row */}
        <div className="flex items-center gap-3 mb-6">
          <Button variant="outline" size="sm" className="rounded-full bg-black text-white border-black hover:bg-gray-800">
            Sale
          </Button>
          <Button variant="outline" size="sm" className="rounded-full text-gray-700 border-gray-300 hover:bg-gray-50">
            Brands ▼
          </Button>
          <Button variant="outline" size="sm" className="rounded-full bg-gray-100 text-gray-700 border-gray-300">
            Category ●
          </Button>
          <Button variant="outline" size="sm" className="rounded-full text-gray-700 border-gray-300 hover:bg-gray-50">
            Size ▼
          </Button>
          <Button variant="outline" size="sm" className="rounded-full text-gray-700 border-gray-300 hover:bg-gray-50">
            Price ▼
          </Button>
          <Button variant="outline" size="sm" className="rounded-full text-gray-700 border-gray-300 hover:bg-gray-50">
            Color ▼
          </Button>
          <Button variant="outline" size="sm" className="rounded-full text-gray-700 border-gray-300 hover:bg-gray-50 ml-4">
            More Filters ≡
          </Button>
          <Button variant="link" size="sm" className="text-gray-500 underline ml-2" onClick={handleClearFilters}>
            Clear all
          </Button>
        </div>

        {/* Sort and Results */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-sm text-gray-600">
            Sort by: <span className="font-medium">Recommended ▼</span>
          </div>
          {!isLoading && (
            <div className="text-sm text-gray-600">
              {(products as ProductWithDetails[]).length}+ results
            </div>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400 mb-4" />
            <span className="text-gray-600 font-medium">Loading products...</span>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && (products as ProductWithDetails[]).length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {(products as ProductWithDetails[]).map((product, index) => (
              <div key={product.id} className="group cursor-pointer">
                {/* Product Image */}
                <div className="aspect-[3/4] relative bg-gray-100 mb-3 overflow-hidden">
                  <img
                    src={product.images?.[0] || '/api/placeholder/400/600'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = '/api/placeholder/400/600';
                    }}
                  />
                  
                  {/* Heart Icon */}
                  <div className="absolute top-3 right-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-8 h-8 rounded-full bg-white/80 hover:bg-white p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Wishlist toggle:', product.id);
                      }}
                    >
                      <Heart className="h-4 w-4 text-gray-600" />
                    </Button>
                  </div>
                  
                  {/* Sale Badge */}
                  {Math.random() > 0.7 && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                        SALE
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-1">
                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-black">
                      ${Number(product.minPrice).toLocaleString()}
                    </span>
                    {Math.random() > 0.7 && (
                      <span className="text-sm text-red-500 font-medium line-through">
                        ${(Number(product.minPrice) * 1.3).toFixed(0)}
                      </span>
                    )}
                  </div>

                  {/* Brand */}
                  <div className="text-sm text-gray-600 font-medium">
                    {product.brand?.name || 'Unknown Brand'}
                  </div>

                  {/* Product Name */}
                  <div className="text-sm text-gray-800 line-clamp-2">
                    {product.name}
                  </div>

                  {/* From Brand */}
                  <div className="text-xs text-gray-500">
                    From {product.brand?.name || 'Unknown Brand'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (products as ProductWithDetails[]).length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-black mb-4">
              No products found
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              We couldn't find any products matching your search criteria. Try adjusting your filters.
            </p>
            <Button 
              onClick={handleClearFilters} 
              className="bg-black text-white hover:bg-gray-800"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
