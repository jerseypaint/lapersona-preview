import Header from "@/components/header";
import Hero from "@/components/hero";
import FeaturesBanner from "@/components/features-banner";
import BrandShowcase from "@/components/brand-showcase";
import TrendingProducts from "@/components/trending-products";
import CategoryShowcase from "@/components/category-showcase";
import Recommendations from "@/components/recommendations";
import PriceAlerts from "@/components/price-alerts";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FeaturesBanner />
        <BrandShowcase />
        <TrendingProducts />
        <CategoryShowcase />
        <Recommendations />
        <PriceAlerts />
      </main>
      <Footer />
    </div>
  );
}
