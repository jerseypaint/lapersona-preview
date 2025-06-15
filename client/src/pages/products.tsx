import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductCard from "@/components/product-card";
import SearchFiltersComponent from "@/components/search-filters";
import { ProductWithDetails, SearchFilters } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Grid, List, Loader2 } from "lucide-react";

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
      <Header onSearch={handleSearch} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            <SearchFiltersComponent
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
            />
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
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}>
                {(products as ProductWithDetails[]).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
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
