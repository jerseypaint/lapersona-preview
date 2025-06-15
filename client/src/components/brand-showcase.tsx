import { useQuery } from "@tanstack/react-query";
import { Brand } from "@/lib/types";

export default function BrandShowcase() {
  const { data: brands = [] } = useQuery({
    queryKey: ["/api/brands"],
  });

  const featuredBrands = (brands as Brand[]).filter(brand => brand.isLuxury).slice(0, 6);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
            Premium Brands
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the world's most coveted fashion brands, all in one place
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {featuredBrands.map((brand) => (
            <div
              key={brand.id}
              className="brand-logo text-2xl font-bold text-gray-800 hover:text-premium-gold transition-colors cursor-pointer"
            >
              {brand.name.toUpperCase()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
