import { useState, useCallback, useMemo, lazy, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { VirtualizedGrid } from "@/components/VirtualizedList";
import { LazyImage } from "@/components/LazyImage";
import { usePerformance, useLazyLoad, useNetworkStatus, usePageVisibility } from "@/hooks/usePerformance";
import { debounce } from "@/lib/performance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, TrendingUp, Grid, List } from "lucide-react";
import type { ProductWithDetails } from "@shared/schema";

// Lazy load the product card component
const ProductCard = lazy(() => import("@/components/product-card"));

export default function OptimizedProducts() {
  // Performance tracking
  const { startInteraction, getMetrics } = usePerformance({
    componentName: "OptimizedProducts",
    trackRender: true,
    trackInteractions: true,
  });

  // Network and visibility monitoring
  const { isOnline, connectionType } = useNetworkStatus();
  const isPageVisible = usePageVisibility();

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch products with optimized query
  const { data: products = [], isLoading, isFetching } = useQuery({
    queryKey: ["/api/products", { search: searchTerm, sort: sortBy, category: selectedCategory }],
    enabled: isOnline && isPageVisible, // Only fetch when online and page is visible
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });

  // Debounced search handler
  const handleSearch = useMemo(
    () =>
      debounce((value: string) => {
        const endInteraction = startInteraction("search");
        setSearchTerm(value);
        endInteraction?.();
      }, 300),
    [startInteraction]
  );

  // Memoized filtered products
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products as ProductWithDetails[];
    
    const lowerSearch = searchTerm.toLowerCase();
    return (products as ProductWithDetails[]).filter(
      (product) =>
        product.name.toLowerCase().includes(lowerSearch) ||
        product.brand.name.toLowerCase().includes(lowerSearch)
    );
  }, [products, searchTerm]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => parseFloat(a.minPrice) - parseFloat(b.minPrice));
      case "price-high":
        return sorted.sort((a, b) => parseFloat(b.minPrice) - parseFloat(a.minPrice));
      case "newest":
        return sorted.filter((p) => p.isNew);
      case "trending":
        return sorted.filter((p) => p.isTrending);
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  // Render product item for virtualized list
  const renderProduct = useCallback(
    (product: ProductWithDetails, index: number) => (
      <Suspense
        key={product.id}
        fallback={
          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
            <Skeleton className="w-full aspect-[3/4]" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
            </div>
          </div>
        }
      >
        <ProductCard product={product} />
      </Suspense>
    ),
    []
  );

  // Hero section with lazy loading
  const { ref: heroRef, isInView: heroInView } = useLazyLoad({ triggerOnce: true });

  // Column configuration for responsive grid
  const gridColumns = useMemo(() => ({
    sm: 1,
    md: 2,
    lg: 3,
    xl: 4,
  }), []);

  // Log performance metrics in development
  if (process.env.NODE_ENV === "development") {
    const metrics = getMetrics();
    if (metrics.length > 0) {
      console.log("[Performance Metrics]", metrics);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Lazy Loading */}
      <div ref={heroRef} className="relative h-[40vh] bg-black overflow-hidden">
        {heroInView && (
          <LazyImage
            src="/api/placeholder/1920/800"
            alt="Products Hero"
            className="w-full h-full object-cover opacity-70"
            priority // Critical image
            fadeIn
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Optimized Products</h1>
            <p className="text-xl">Experience lightning-fast performance</p>
          </div>
        </div>
      </div>

      {/* Network Status Indicator */}
      {!isOnline && (
        <div className="bg-yellow-100 border-b border-yellow-200 p-3 text-center">
          <p className="text-sm text-yellow-800">
            You're offline. Showing cached products only.
          </p>
        </div>
      )}

      {connectionType === "slow-2g" && (
        <div className="bg-blue-50 border-b border-blue-200 p-3 text-center">
          <p className="text-sm text-blue-800">
            Slow connection detected. Images may load slowly.
          </p>
        </div>
      )}

      {/* Filters and Search */}
      <div className="sticky top-0 z-10 bg-white shadow-sm p-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search Input */}
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search products..."
                className="pl-10"
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>

            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="trending">Trending</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="shoes">Shoes</SelectItem>
                <SelectItem value="bags">Bags</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Results Count and Performance Indicators */}
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="secondary">
              {sortedProducts.length} products
            </Badge>
            {isFetching && (
              <Badge variant="outline" className="animate-pulse">
                <TrendingUp className="w-3 h-3 mr-1" />
                Updating...
              </Badge>
            )}
            {connectionType && (
              <Badge variant="outline">
                Connection: {connectionType}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid with Virtualization */}
      <div className="container mx-auto p-4">
        {isLoading ? (
          // Loading skeleton
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm">
                <Skeleton className="w-full aspect-[3/4]" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-6 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : sortedProducts.length === 0 ? (
          // Empty state
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms
            </p>
          </div>
        ) : viewMode === "grid" ? (
          // Virtualized Grid View
          <div style={{ height: "calc(100vh - 300px)" }}>
            <VirtualizedGrid
              items={sortedProducts}
              columns={gridColumns}
              itemHeight={400}
              gap={24}
              renderItem={renderProduct}
              overscan={2}
              getItemKey={(product) => product.id}
            />
          </div>
        ) : (
          // List View (can also be virtualized)
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <Suspense
                key={product.id}
                fallback={
                  <div className="bg-white rounded-lg p-4 flex gap-4">
                    <Skeleton className="w-32 h-32" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-1/2" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                }
              >
                <div className="bg-white rounded-lg p-4 flex gap-4 hover:shadow-md transition-shadow">
                  <LazyImage
                    src={product.images?.[0] || "/api/placeholder/150/150"}
                    alt={product.name}
                    className="w-32 h-32 object-cover rounded"
                    sizes="150px"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="text-gray-600">{product.brand.name}</p>
                    <p className="text-2xl font-bold mt-2">${product.minPrice}</p>
                    <div className="flex gap-2 mt-3">
                      {product.isTrending && (
                        <Badge className="bg-black text-white">Trending</Badge>
                      )}
                      {product.isNew && <Badge variant="outline">New</Badge>}
                    </div>
                  </div>
                </div>
              </Suspense>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}