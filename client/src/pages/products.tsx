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

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-80 flex-shrink-0">
            <div className="bg-gray-50 p-8 rounded-lg sticky top-8">
              <h3 className="text-xl font-medium text-black mb-6">Refine Search</h3>
              <SearchFiltersComponent
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-medium text-black mb-2">
                  {filters.query ? `Results for "${filters.query}"` : 'All Products'}
                </h2>
                {!isLoading && (
                  <p className="text-gray-600">
                    {(products as ProductWithDetails[]).length} products found
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="bg-transparent border-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="bg-transparent border-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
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
              <div className={`grid gap-8 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}>
                {(products as ProductWithDetails[]).map((product, index) => (
                  viewMode === 'grid' ? (
                    <div key={product.id} className="group">
                      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
                        <div className="aspect-[3/4] relative bg-gray-100">
                          <img
                            src={product.images?.[0] || '/api/placeholder/400/600'}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.currentTarget.src = '/api/placeholder/400/600';
                            }}
                          />
                          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-10 h-10 rounded-full bg-white/90 border-gray-200"
                              onClick={() => console.log('Wishlist toggle:', product.id)}
                            >
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="mb-4">
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">
                              {product.brand?.name || 'Unknown Brand'}
                            </p>
                            <h3 className="text-lg font-medium text-black leading-tight line-clamp-2">
                              {product.name}
                            </h3>
                          </div>
                          <div className="space-y-3">
                            <div className="text-2xl font-bold text-black">
                              {product.minPrice === product.maxPrice ? 
                                `$${Number(product.minPrice).toLocaleString()}` : 
                                `$${Number(product.minPrice).toLocaleString()} - $${Number(product.maxPrice).toLocaleString()}`
                              }
                            </div>
                            <Button 
                              className="w-full bg-black text-white hover:bg-gray-800 transition-colors duration-200 font-medium tracking-wide"
                              onClick={() => window.location.href = `/products/${product.id}`}
                            >
                              VIEW PRODUCT
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div key={product.id} className="flex bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="w-48 h-48 bg-gray-100 flex-shrink-0">
                        <img
                          src={product.images?.[0] || '/api/placeholder/400/600'}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = '/api/placeholder/400/600';
                          }}
                        />
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div className="mb-6">
                          <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">
                            {product.brand?.name || 'Unknown Brand'}
                          </p>
                          <h3 className="text-2xl font-medium text-black mb-3 leading-tight">
                            {product.name}
                          </h3>
                          <p className="text-gray-600 text-lg">
                            {product.category?.name || 'Uncategorized'}
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="text-3xl font-bold text-black">
                            {product.minPrice === product.maxPrice ? 
                              `$${Number(product.minPrice).toLocaleString()}` : 
                              `$${Number(product.minPrice).toLocaleString()} - $${Number(product.maxPrice).toLocaleString()}`
                            }
                          </div>
                          <div className="flex space-x-3">
                            <Button
                              variant="outline"
                              size="lg"
                              className="border-gray-300 hover:border-gray-400"
                              onClick={() => console.log('Wishlist toggle:', product.id)}
                            >
                              <Heart className="h-5 w-5" />
                            </Button>
                            <Button 
                              size="lg"
                              className="flex-1 bg-black text-white hover:bg-gray-800 font-medium tracking-wide"
                              onClick={() => window.location.href = `/products/${product.id}`}
                            >
                              VIEW PRODUCT
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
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
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
