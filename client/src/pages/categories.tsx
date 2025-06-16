import ModernCategoryShowcase from "@/components/modern-category-showcase";
import { SEOHead } from "@/components/seo-head";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Categories() {
  return (
    <>
      <SEOHead 
        title="Luxury Categories - FashionSense"
        description="Explore curated luxury fashion categories. From haute couture to avant-garde designs, discover premium collections."
      />
      
      <div className="min-h-screen bg-white">
        <Header />
        <ModernCategoryShowcase />
        <Footer />
      </div>
    </>
  );
}