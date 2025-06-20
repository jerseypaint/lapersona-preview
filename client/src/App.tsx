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
import ThreeDFashionStudio from "@/pages/3d-fashion-studio";
import BlockchainAuth from "@/pages/blockchain-auth";
import LiveFashionShows from "@/pages/live-fashion-shows";
import CulturalTrends from "@/pages/cultural-trends";
import FashionAILab from "@/pages/fashion-ai-lab";
import MetaverseFashion from "@/pages/metaverse-fashion";
import SocialImpactFashion from "@/pages/social-impact-fashion";
import FashionAuthority from "@/pages/fashion-authority-fixed";
import VideoTest from "@/pages/video-test";
import Categories from "@/pages/categories";
import CelebrityOutfitScanner from "@/pages/celebrity-outfit-scanner-static";
import UltimateFashionPlatform from "@/pages/UltimateFashionPlatform";
import CelebritySocialAnalysis from "@/pages/CelebritySocialAnalysis";
import ChatRooms from "@/pages/ChatRooms";
import LiveStreams from "@/pages/LiveStreams";
import DesignerShowcase from "@/pages/DesignerShowcase";
import Guide from "@/pages/guide";
import { WishlistManager } from "@/components/wishlist-manager";
import { PriceTracker } from "@/components/price-tracker";
import { UserProfile } from "@/components/user-profile";
import { AIStylingAssistant } from "@/components/ai-styling-assistant";
import SocialFashionChallenges from "@/pages/social-fashion-challenges";
import GroupBuying from "@/pages/group-buying";
import FashionInvestmentTracker from "@/pages/fashion-investment-tracker";
import WeatherStyling from "@/pages/weather-styling";
import BodyTypeAnalysis from "@/pages/body-type-analysis";
import FashionMentorship from "@/pages/fashion-mentorship";
import StreetStyleScanner from "@/pages/street-style-scanner";
import FashionHistoryTimeline from "@/pages/fashion-history-timeline";
import LiveStyleSessions from "@/pages/live-style-sessions";
import WholesaleOrdering from "@/pages/wholesale-ordering";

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
    <div className="min-h-screen bg-white">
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
          <Route path="/chat-rooms" component={ChatRooms} />
          <Route path="/live-streams" component={LiveStreams} />
          <Route path="/designer-showcase" component={DesignerShowcase} />
          <Route path="/guide" component={Guide} />
          <Route path="/wishlist-manager" component={WishlistManager} />
          <Route path="/price-tracker" component={PriceTracker} />
          <Route path="/user-profile" component={UserProfile} />
          <Route path="/ai-styling" component={AIStylingAssistant} />
          <Route path="/social-fashion-challenges" component={SocialFashionChallenges} />
          <Route path="/3d-fashion-studio" component={ThreeDFashionStudio} />
          <Route path="/blockchain-auth" component={BlockchainAuth} />
          <Route path="/live-fashion-shows" component={LiveFashionShows} />
          <Route path="/cultural-trends" component={CulturalTrends} />
          <Route path="/fashion-ai-lab" component={FashionAILab} />
          <Route path="/metaverse-fashion" component={MetaverseFashion} />
          <Route path="/social-impact-fashion" component={SocialImpactFashion} />
          <Route path="/fashion-authority" component={FashionAuthority} />
          <Route path="/group-buying" component={GroupBuying} />
          <Route path="/fashion-investment-tracker" component={FashionInvestmentTracker} />
          <Route path="/weather-styling" component={WeatherStyling} />
          <Route path="/body-type-analysis" component={BodyTypeAnalysis} />
          <Route path="/fashion-mentorship" component={FashionMentorship} />
          <Route path="/street-style-scanner" component={StreetStyleScanner} />
          <Route path="/fashion-history-timeline" component={FashionHistoryTimeline} />
          <Route path="/live-style-sessions" component={LiveStyleSessions} />
          <Route path="/wholesale-ordering" component={WholesaleOrdering} />
          <Route path="/video-test" component={VideoTest} />
          <Route component={NotFound} />
          </Switch>
      </main>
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
