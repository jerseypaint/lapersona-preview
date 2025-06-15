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
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600">Discover your style across all categories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainCategories.map((category) => (
            <div
              key={category.id}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={category.image || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3"}
                alt={`${category.name} fashion`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-playfair font-bold text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-white/80 mb-4">
                  {category.name === "Women" && "Dresses, shoes, bags & more"}
                  {category.name === "Men" && "Suits, sneakers, accessories"}
                  {category.name === "Accessories" && "Jewelry, watches, belts"}
                </p>
                <Link href={`/products?categoryIds=${category.id}`}>
                  <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6">
                    Shop Now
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
