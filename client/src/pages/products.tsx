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
      <div className="holographic-bg text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/30"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-full liquid-morph"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full liquid-morph"></div>
        
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-6xl font-extralight mb-6 tracking-[0.3em] iridescent-text floating">
            LUXURY FASHION
          </h1>
          <p className="text-2xl text-white/80 font-light max-w-3xl mx-auto leading-relaxed">
            Discover the world's most coveted designer pieces from premier fashion houses
          </p>
          <div className="mt-8 w-32 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent mx-auto"></div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Pills Row */}
        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <Button className="filter-pill active premium-button rounded-full px-6 py-2 text-sm font-medium">
            Sale
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium">
            Brands ▼
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium glass-morphism">
            Category ●
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium">
            Size ▼
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium">
            Price ▼
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium">
            Color ▼
          </Button>
          <Button className="filter-pill rounded-full px-6 py-2 text-sm font-medium ml-4 glass-card">
            More Filters ≡
          </Button>
          <Button variant="link" className="text-gray-500 hover:text-black transition-colors ml-4 text-sm underline" onClick={handleClearFilters}>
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {(products as ProductWithDetails[]).map((product, index) => (
              <div key={product.id} className="luxury-card group cursor-pointer floating" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Product Image */}
                <div className="aspect-[3/4] relative bg-gradient-to-br from-gray-50 to-gray-100 mb-4 overflow-hidden rounded-t-lg">
                  <img
                    src={product.images?.[0] || '/api/placeholder/400/600'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
                    onError={(e) => {
                      e.currentTarget.src = '/api/placeholder/400/600';
                    }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Heart Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-10 h-10 rounded-full glass-morphism backdrop-blur-md hover:scale-110 transition-transform duration-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Wishlist toggle:', product.id);
                      }}
                    >
                      <Heart className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  
                  {/* Sale Badge */}
                  {Math.random() > 0.7 && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-semibold tracking-wide shimmer">
                        SALE
                      </span>
                    </div>
                  )}

                  {/* Luxury Badge */}
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span className="glass-card text-white text-xs px-3 py-1 rounded-full font-medium tracking-widest backdrop-blur-sm">
                      LUXURY
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-3">
                  {/* Price */}
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold gradient-text-luxury">
                      ${Number(product.minPrice).toLocaleString()}
                    </span>
                    {Math.random() > 0.7 && (
                      <span className="text-sm text-red-400 font-medium line-through opacity-70">
                        ${(Number(product.minPrice) * 1.3).toFixed(0)}
                      </span>
                    )}
                  </div>

                  {/* Brand */}
                  <div className="text-xs text-gray-500 uppercase tracking-[0.2em] font-semibold">
                    {product.brand?.name || 'Unknown Brand'}
                  </div>

                  {/* Product Name */}
                  <div className="text-sm text-gray-800 line-clamp-2 leading-relaxed font-medium">
                    {product.name}
                  </div>

                  {/* From Brand */}
                  <div className="text-xs text-gray-400 font-light">
                    From {product.brand?.name || 'Unknown Brand'}
                  </div>

                  {/* Premium Action Button */}
                  <div className="pt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Button className="premium-button w-full rounded-lg text-sm tracking-wide">
                      VIEW PRODUCT
                    </Button>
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
