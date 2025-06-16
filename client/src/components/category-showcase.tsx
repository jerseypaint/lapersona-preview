import { useQuery } from "@tanstack/react-query";
import { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CategoryShowcase() {
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const mainCategories = (categories as Category[]).filter(cat => !cat.parentId).slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-br from-white via-warm-beige to-soft-gray dark:from-black dark:via-deep-charcoal dark:to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="elegant-heading text-4xl md:text-5xl text-gray-900 dark:text-white mb-6 text-shadow-lg">
            Shop by Category
          </h2>
          <p className="premium-text text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover your unique style across our curated collections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mainCategories.map((category, index) => (
            <div
              key={category.id}
              className="group relative h-96 rounded-3xl overflow-hidden luxury-card hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <img
                src={category.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3"}
                alt={`${category.name} fashion`}
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="elegant-heading text-3xl text-white mb-3 text-shadow-lg">
                  {category.name}
                </h3>
                <p className="premium-text text-white/90 mb-6 leading-relaxed">
                  {category.name === "Women" && "Exquisite dresses, designer shoes, luxury bags & more"}
                  {category.name === "Men" && "Tailored suits, premium sneakers, sophisticated accessories"}
                  {category.name === "Accessories" && "Fine jewelry, luxury watches, designer belts"}
                </p>
                <Link href={`/products?categoryIds=${category.id}`}>
                  <Button className="glassmorphism text-white border-2 border-white/30 hover:border-premium-gold hover:bg-premium-gold/20 rounded-full px-8 py-3 font-poppins font-medium text-shadow hover-glow transition-all duration-300">
                    Shop Collection
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
