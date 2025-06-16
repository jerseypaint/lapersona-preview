import { useQuery } from "@tanstack/react-query";
import { Brand } from "@/lib/types";

export default function BrandShowcase() {
  const { data: brands = [] } = useQuery({
    queryKey: ["/api/brands"],
  });

  const featuredBrands = (brands as Brand[]).filter(brand => brand.isLuxury).slice(0, 6);

  return (
    <section className="py-20 bg-gradient-to-br from-warm-beige via-white to-soft-gray dark:from-deep-charcoal dark:via-gray-900 dark:to-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="elegant-heading text-4xl md:text-5xl text-gray-900 dark:text-white mb-6 text-shadow-lg">
            Premium Brands
          </h2>
          <p className="premium-text text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover the world's most coveted fashion brands, curated for discerning taste
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {featuredBrands.map((brand, index) => (
            <div
              key={brand.id}
              className="luxury-card p-6 rounded-xl hover-lift cursor-pointer group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="brand-logo text-2xl font-bold text-gray-800 dark:text-white group-hover:text-premium-gold transition-all duration-500 text-center text-shadow">
                {brand.name.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
