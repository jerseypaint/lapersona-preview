import { useQuery } from "@tanstack/react-query";
import { Brand } from "@/lib/types";

export default function BrandShowcase() {
  const { data: brands = [] } = useQuery({
    queryKey: ["/api/brands"],
  });

  const featuredBrands = (brands as Brand[]).filter(brand => brand.isLuxury).slice(0, 6);

  return (
    <section className="py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="modern-heading text-5xl md:text-6xl gradient-text mb-6">
            Premium Brands
          </h2>
          <p className="sleek-text text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the world's most coveted fashion brands, curated for discerning taste
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
          {featuredBrands.map((brand, index) => (
            <div
              key={brand.id}
              className="vibrant-card p-8 interactive-glow cursor-pointer group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="font-playfair text-xl font-bold text-gray-800 group-hover:gradient-text transition-all duration-500 text-center text-shadow-modern">
                {brand.name.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
