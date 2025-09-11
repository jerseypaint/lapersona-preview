import { useQuery } from "@tanstack/react-query";
import { memo, useMemo } from "react";
import { ProductWithDetails } from "@shared/schema";
import ProductCard from "./product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

function TrendingProductsComponent() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products/trending"],
  });

  // Memoize loading skeleton to prevent re-renders
  const loadingSkeleton = useMemo(() => (
    <section className="py-16 bg-soft-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Skeleton className="h-10 w-48 mb-2" />
          <Skeleton className="h-6 w-64" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm">
              <Skeleton className="w-full aspect-[3/4]" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-6 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  ), []);

  if (isLoading) {
    return loadingSkeleton;
  }

  return (
    <section className="py-16 bg-soft-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-2">
              Trending Now
            </h2>
            <p className="text-lg text-gray-600">Most wanted items this week</p>
          </div>
          <Link href="/products?isTrending=true">
            <Button variant="ghost" className="text-premium-gold font-semibold hover:underline">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(products as ProductWithDetails[]).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Memoize the component to prevent unnecessary re-renders
const TrendingProducts = memo(TrendingProductsComponent);
export default TrendingProducts;
