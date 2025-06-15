import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchFiltersComponent from "@/components/search-filters";
import { ProductWithDetails, SearchFilters } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Grid, List, Loader2, Sparkles, Zap } from "lucide-react";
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
    <div className="min-h-screen bg-black relative overflow-hidden">
      <SEOHead 
        title="Luxury Fashion Products - Designer Brands & Collections | FashionSense"
        description="Discover thousands of luxury fashion products from top designer brands. Shop the latest collections from Gucci, Chanel, Louis Vuitton, and more premium fashion retailers."
        keywords="luxury fashion, designer products, fashion marketplace, premium brands, fashion search, designer shopping"
      />
      
      {/* Futuristic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      
      {/* Animated Grid Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          repeatType: "reverse" 
        }}
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px"
        }}
      />

      <Header onSearch={handleSearch} />
      
      <main className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-thin text-white mb-8 tracking-[0.2em]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            NEURAL DISCOVERY
          </motion.h1>
          <motion.h2 
            className="text-2xl md:text-3xl font-extralight text-gray-300 mb-8 tracking-[0.3em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            QUANTUM FASHION INTELLIGENCE
          </motion.h2>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-12"></div>
          <motion.p 
            className="text-xl text-gray-300 max-w-4xl mx-auto font-extralight leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Experience luxury fashion discovery through impossible neural networks that transcend traditional boundaries of style and imagination
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Neural Filters Sidebar */}
          <aside className="lg:w-96 flex-shrink-0">
            <HolographicCard className="p-8 bg-black/60 backdrop-blur-2xl border border-white/20 hover:border-white/40 transition-all duration-500">
              <div className="mb-8">
                <h3 className="text-2xl font-extralight text-white mb-4 tracking-wide">Neural Filters</h3>
                <div className="w-16 h-px bg-gradient-to-r from-white via-white/60 to-transparent mb-6"></div>
                <p className="text-gray-400 text-sm font-light">Quantum-powered search refinement</p>
              </div>
              <SearchFiltersComponent
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />
            </HolographicCard>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-playfair font-bold text-gray-900">
                  {filters.query ? `Search results for "${filters.query}"` : 'All Products'}
                </h1>
                {!isLoading && (
                  <p className="text-gray-600 mt-1">
                    {(products as ProductWithDetails[]).length} products found
                  </p>
                )}
              </div>

              {/* View Toggle */}
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-premium-gold" />
                <span className="ml-2 text-gray-600">Loading products...</span>
              </div>
            )}

            {/* Products Grid */}
            {!isLoading && (products as ProductWithDetails[]).length > 0 && (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {(products as ProductWithDetails[]).map((product, index) => (
                  <FuturisticProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onWishlistToggle={(productId) => {
                      // Handle wishlist toggle
                      console.log('Toggle wishlist for product:', productId);
                    }}
                    onQuickView={(product) => {
                      // Handle quick view
                      console.log('Quick view product:', product);
                    }}
                  />
                ))}
              </motion.div>
            )}

            {/* Empty State */}
            {!isLoading && (products as ProductWithDetails[]).length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search terms
                </p>
                <Button onClick={handleClearFilters} variant="outline">
                  Clear All Filters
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
