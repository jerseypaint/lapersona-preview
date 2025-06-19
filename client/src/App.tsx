import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/header";
import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Landing from "@/pages/landing";
import Profile from "@/pages/profile";
import Wishlist from "@/pages/wishlist";
import PriceAlerts from "@/pages/price-alerts";
import NotFound from "@/pages/not-found";
import VirtualCloset from "@/pages/virtual-closet";
import VirtualTryOn from "@/pages/virtual-tryon";
import SocialFeed from "@/pages/social-feed";
// Temporarily disabled to fix import errors
// import VisualSearch from "@/pages/visual-search";
// import SmartFabricScanner from "@/pages/smart-fabric-scanner";
// import BlockchainAuth from "@/pages/blockchain-auth";
// import AIStylist from "@/pages/ai-stylist";
// import VisualItemDiscovery from "@/pages/visual-item-discovery";
// import AdvertisingDashboard from "@/pages/advertising-dashboard";
// import SubscriptionCheckout from "@/pages/subscription-checkout";
// import LiveFashionShows from "@/pages/live-fashion-shows";
// import MarketIntelligence from "@/pages/market-intelligence";
import RevenueOptimization from "@/pages/revenue-optimization";
import AffiliateDashboard from "@/pages/affiliate-dashboard";
import RevenueDashboard from "@/pages/RevenueDashboard";
import VisualSearch from "@/pages/visual-search";
// import SocialFashionChallenges from "@/pages/social-fashion-challenges";
// import ThreeDFashionStudio from "@/pages/3d-fashion-studio";
import VideoTest from "@/pages/video-test";
import Categories from "@/pages/categories";
import CelebrityOutfitScanner from "@/pages/celebrity-outfit-scanner-static";
import UltimateFashionPlatform from "@/pages/UltimateFashionPlatform";
import CelebritySocialAnalysis from "@/pages/CelebritySocialAnalysis";

function Router() {
  // Temporarily disable auth to fix infinite loop
  const isAuthenticated = false;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600 font-light">Loading FashionSense...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen holographic-bg relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/30"></div>
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-full liquid-morph"></div>
      <div className="absolute bottom-32 right-32 w-48 h-48 bg-gradient-to-br from-blue-500/10 to-cyan-400/10 rounded-full liquid-morph"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-br from-green-400/10 to-blue-500/10 rounded-full liquid-morph"></div>
      
      <div className="relative z-10">
        <Header />
        <main>
          <Switch>
            {!isAuthenticated ? (
            <Route path="/" component={CelebritySocialAnalysis} />
          ) : (
            <>
              <Route path="/" component={Home} />
              <Route path="/profile" component={Profile} />
              <Route path="/wishlist" component={Wishlist} />
              <Route path="/price-alerts" component={PriceAlerts} />
            </>
          )}
          <Route path="/products" component={Products} />
          <Route path="/products/:slug" component={ProductDetail} />
          <Route path="/virtual-closet" component={VirtualCloset} />
          <Route path="/virtual-tryon" component={VirtualTryOn} />
          <Route path="/social-feed" component={SocialFeed} />
          <Route path="/visual-search" component={VisualSearch} />
          <Route path="/categories" component={Categories} />
          {/* <Route path="/smart-fabric-scanner" component={SmartFabricScanner} /> */}
          {/* <Route path="/blockchain-auth" component={BlockchainAuth} /> */}
          {/* <Route path="/ai-stylist" component={AIStylist} /> */}
          {/* <Route path="/visual-item-discovery" component={VisualItemDiscovery} /> */}
          {/* <Route path="/advertising-dashboard" component={AdvertisingDashboard} /> */}
          {/* <Route path="/subscription-checkout" component={SubscriptionCheckout} /> */}
          {/* <Route path="/live-fashion-shows" component={LiveFashionShows} /> */}
          {/* <Route path="/market-intelligence" component={MarketIntelligence} /> */}
          <Route path="/revenue-optimization" component={RevenueOptimization} />
          <Route path="/affiliate-dashboard" component={AffiliateDashboard} />
          <Route path="/revenue-dashboard" component={RevenueDashboard} />
          <Route path="/celebrity-outfit-scanner" component={CelebrityOutfitScanner} />
          <Route path="/ultimate-fashion" component={UltimateFashionPlatform} />
          <Route path="/celebrity-social-analysis" component={CelebritySocialAnalysis} />
          {/* <Route path="/social-fashion-challenges" component={SocialFashionChallenges} /> */}
          {/* <Route path="/3d-fashion-studio" component={ThreeDFashionStudio} /> */}
          <Route path="/video-test" component={VideoTest} />
          <Route component={NotFound} />
          </Switch>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
