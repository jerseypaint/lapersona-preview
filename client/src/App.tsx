import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/header";
import { lazy, Suspense, useEffect } from "react";
import { PWAInstallPrompt } from "@/components/pwa-install-prompt";
import { OfflineIndicator } from "@/components/offline-indicator";
import { EnhancedErrorBoundary } from "@/components/EnhancedErrorBoundary";
import { performanceMonitor } from "@/lib/performanceMonitor";

// Lazy load components for better performance
const Home = lazy(() => import("@/pages/home"));
const Products = lazy(() => import("@/pages/products"));
const ProductDetail = lazy(() => import("@/pages/product-detail"));
const Landing = lazy(() => import("@/pages/landing"));
const Profile = lazy(() => import("@/pages/profile"));
const Wishlist = lazy(() => import("@/pages/wishlist"));

const NotFound = lazy(() => import("@/pages/not-found"));
const VirtualCloset = lazy(() => import("@/pages/virtual-closet"));
const VirtualTryOn = lazy(() => import("@/pages/virtual-tryon"));
const VirtualTryOnStudio = lazy(() => import("@/pages/virtual-tryon-studio"));
const SocialFeed = lazy(() => import("@/pages/social-feed"));
const RevenueOptimization = lazy(() => import("@/pages/revenue-optimization"));
const AffiliateDashboard = lazy(() => import("@/pages/affiliate-dashboard"));
const RevenueDashboard = lazy(() => import("@/pages/RevenueDashboard"));
const VisualSearch = lazy(() => import("@/pages/visual-search"));
const ThreeDFashionStudio = lazy(() => import("@/pages/3d-fashion-studio"));

const LiveFashionShows = lazy(() => import("@/pages/live-fashion-shows"));
const CulturalTrends = lazy(() => import("@/pages/cultural-trends"));
const FashionAuthorityLive = lazy(() => import("@/pages/fashion-authority-live"));

const SocialImpactFashion = lazy(() => import("@/pages/social-impact-fashion"));
import FashionAuthority from "@/pages/fashion-authority-fixed";
import VideoTest from "@/pages/video-test";
import Categories from "@/pages/categories";
import CelebrityOutfitScanner from "@/pages/celebrity-outfit-scanner-static";
import UltimateFashionPlatform from "@/pages/UltimateFashionPlatform";
import CelebritySocialAnalysis from "@/pages/CelebritySocialAnalysis";
import ChatRooms from "@/pages/ChatRooms";
import LiveStreams from "@/pages/LiveStreams";
// Lazy load remaining components
const DesignerShowcase = lazy(() => import("@/pages/DesignerShowcase"));
const Guide = lazy(() => import("@/pages/guide"));

const PriceTracker = lazy(() => import("@/components/price-tracker").then(m => ({ default: m.PriceTracker })));
const UserProfile = lazy(() => import("@/components/user-profile").then(m => ({ default: m.UserProfile })));
const AIStylingAssistant = lazy(() => import("@/components/ai-styling-assistant").then(m => ({ default: m.AIStylingAssistant })));
const SocialFashionChallenges = lazy(() => import("@/pages/social-fashion-challenges"));
const GroupBuying = lazy(() => import("@/pages/group-buying"));
const FashionInvestmentTracker = lazy(() => import("@/pages/fashion-investment-tracker"));
const Membership = lazy(() => import("@/pages/membership"));
const FutureTrends = lazy(() => import("@/pages/future-trends"));
const WeatherStyling = lazy(() => import("@/pages/weather-styling"));
const BodyTypeAnalysis = lazy(() => import("@/pages/body-type-analysis"));
const FashionMentorship = lazy(() => import("@/pages/fashion-mentorship"));
const StreetStyleScanner = lazy(() => import("@/pages/street-style-scanner"));
const FashionHistoryTimeline = lazy(() => import("@/pages/fashion-history-timeline"));
const LiveStyleSessions = lazy(() => import("@/pages/live-style-sessions"));
const WholesaleOrdering = lazy(() => import("@/pages/wholesale-ordering"));
const BrandCreatorMarketplace = lazy(() => import("@/pages/brand-creator-marketplace"));
const StoryCommerce = lazy(() => import("@/pages/story-commerce"));
const CreatorRewardsPlatform = lazy(() => import("@/pages/creator-rewards-platform"));
const CreatorUpload = lazy(() => import("@/pages/creator-upload"));
const FashionNewsEditorial = lazy(() => import("@/pages/fashion-news-editorial-white"));
const FashionNews = lazy(() => import("@/pages/fashion-news"));
const FashionNewsLive = lazy(() => import("@/pages/fashion-news-live"));
const FashionEducation = lazy(() => import("@/pages/fashion-education"));
const PlatformEntry = lazy(() => import("@/pages/platform-entry"));
const FashionJobs = lazy(() => import("@/pages/fashion-jobs"));
const TalentHub = lazy(() => import("@/pages/talent-hub"));
const CelebrityAuctions = lazy(() => import("@/pages/celebrity-auctions"));
const UserPreferences = lazy(() => import("@/pages/user-preferences"));
const ModelAgency = lazy(() => import("@/pages/model-agency"));
const FashionMoodboard = lazy(() => import("@/pages/fashion-moodboard"));
const FashionVideos = lazy(() => import("@/pages/fashion-videos"));
const FashionVideosDisplay = lazy(() => import("@/pages/fashion-videos-display"));
const FashionPodcasts = lazy(() => import("@/pages/fashion-podcasts"));
const EnhancedContentStudio = lazy(() => import("@/pages/enhanced-content-studio"));
const CreatorAnalyticsDashboard = lazy(() => import("@/pages/creator-analytics-dashboard"));
const EnhancedShopManager = lazy(() => import("@/pages/enhanced-shop-manager"));
const LivePanels = lazy(() => import("@/pages/live-panels"));
const FashionPredictionMarket = lazy(() => import("@/pages/fashion-prediction-market"));
const GamingRewardsPlatform = lazy(() => import("@/pages/gaming-rewards-platform"));
const CreatorProfile = lazy(() => import("@/pages/creator-profile"));
const CreatorDirectory = lazy(() => import("@/pages/creator-directory"));
const MyCreatorProfile = lazy(() => import("@/pages/my-creator-profile-enhanced"));
const WatchParties = lazy(() => import("@/pages/watch-parties"));
const FashionConfessions = lazy(() => import("@/pages/fashion-confessions"));
const FashionCreatorMarketplace = lazy(() => import("@/pages/fashion-creator-marketplace"));
const ProductGifting = lazy(() => import("@/pages/product-gifting"));
const CreativeDirectorPortfolio = lazy(() => import("@/pages/creative-director-portfolio"));
const CelebrityRaffles = lazy(() => import("@/pages/celebrity-raffles"));
const CelebrityRafflesEnhanced = lazy(() => import("@/pages/celebrity-raffles-enhanced"));
const LuxuryCollections = lazy(() => import("@/pages/luxury-collections"));

const AdvertisingDashboard = lazy(() => import("@/pages/advertising-dashboard"));
const Shop = lazy(() => import("@/pages/shop"));
const LuxuryMarketplace = lazy(() => import("@/pages/luxury-marketplace"));
const AdvancedRevenueDashboard = lazy(() => import("@/pages/advanced-revenue-dashboard"));
const AICreatorOptimization = lazy(() => import("@/pages/ai-creator-optimization"));
const SingleSpaceAnalytics = lazy(() => import("@/pages/single-space-analytics"));
const CreatorMonetizationHub = lazy(() => import("@/pages/creator-monetization-hub"));
const SingleSpaceWatchParty = lazy(() => import("@/pages/single-space-watch-party"));
const SingleSpacePhilosophy = lazy(() => import("@/pages/single-space-philosophy"));
const SingleSpaceConfirmation = lazy(() => import("@/pages/single-space-confirmation"));
const WatchPartyStatus = lazy(() => import("@/pages/watch-party-status"));
const ApiKeyCollection = lazy(() => import("@/pages/api-key-collection"));

// Loading component for Suspense
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
  </div>
);

function Router() {
  // Temporarily disable auth to fix infinite loop
  const isAuthenticated = false;
  const isLoading = false;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600 font-light">Loading Persona...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Suspense fallback={<LoadingSpinner />}>
          <Switch>
            <Route path="/entry" component={PlatformEntry} />
            {!isAuthenticated ? (
            <Route path="/" component={CelebritySocialAnalysis} />
          ) : (
            <>
              <Route path="/" component={Home} />
              <Route path="/profile" component={Profile} />

            </>
          )}
          <Route path="/wishlist" component={Wishlist} />
          <Route path="/shop" component={Shop} />
          <Route path="/luxury-marketplace" component={LuxuryMarketplace} />
          <Route path="/products" component={Products} />
          <Route path="/products/:slug" component={ProductDetail} />
          <Route path="/virtual-tryon-studio" component={VirtualTryOnStudio} />
          <Route path="/virtual-closet" component={VirtualTryOnStudio} />
          <Route path="/virtual-tryon" component={VirtualTryOnStudio} />
          <Route path="/social-feed" component={SocialFeed} />
          <Route path="/visual-search" component={VisualSearch} />
          <Route path="/categories" component={Categories} />
          {/* <Route path="/smart-fabric-scanner" component={SmartFabricScanner} /> */}

          {/* <Route path="/ai-stylist" component={AIStylist} /> */}
          {/* <Route path="/visual-item-discovery" component={VisualItemDiscovery} /> */}
          <Route path="/advertising-dashboard" component={AdvertisingDashboard} />
          {/* <Route path="/subscription-checkout" component={SubscriptionCheckout} /> */}
          {/* <Route path="/live-fashion-shows" component={LiveFashionShows} /> */}

          <Route path="/revenue-optimization" component={RevenueOptimization} />
          <Route path="/affiliate-dashboard" component={AffiliateDashboard} />
          <Route path="/revenue-dashboard" component={RevenueDashboard} />
          <Route path="/advanced-revenue" component={AdvancedRevenueDashboard} />
          <Route path="/ai-optimization" component={AICreatorOptimization} />
          <Route path="/single-space-analytics" component={SingleSpaceAnalytics} />
          <Route path="/monetization-hub" component={CreatorMonetizationHub} />
          <Route path="/watch-party" component={SingleSpaceWatchParty} />
          <Route path="/single-space-philosophy" component={SingleSpacePhilosophy} />
          <Route path="/single-space-confirmation" component={SingleSpaceConfirmation} />
          <Route path="/watch-party-status" component={WatchPartyStatus} />
        <Route path="/enhanced-content-studio" component={EnhancedContentStudio} />
        <Route path="/creator-analytics-dashboard" component={CreatorAnalyticsDashboard} />
        <Route path="/enhanced-shop-manager" component={EnhancedShopManager} />
          <Route path="/celebrity-outfit-scanner" component={CelebrityOutfitScanner} />
          <Route path="/ultimate-fashion" component={UltimateFashionPlatform} />
          <Route path="/ultimate-fashion-platform" component={UltimateFashionPlatform} />
          <Route path="/celebrity-social-analysis" component={CelebritySocialAnalysis} />
          <Route path="/chat-rooms" component={ChatRooms} />
          <Route path="/live-streams" component={LiveStreams} />
          <Route path="/designer-showcase" component={DesignerShowcase} />
          <Route path="/guide" component={Guide} />

          <Route path="/price-tracker" component={PriceTracker} />
          <Route path="/user-profile" component={UserProfile} />
          <Route path="/ai-styling" component={AIStylingAssistant} />
          <Route path="/social-fashion-challenges" component={SocialFashionChallenges} />
          <Route path="/3d-fashion-studio" component={ThreeDFashionStudio} />
          <Route path="/fashion-authority-live" component={FashionAuthorityLive} />
          <Route path="/live-fashion-shows" component={FashionAuthorityLive} />
          <Route path="/fashion-authority" component={FashionAuthorityLive} />
          <Route path="/cultural-trends" component={CulturalTrends} />


          <Route path="/social-impact-fashion" component={SocialImpactFashion} />
          <Route path="/group-buying" component={GroupBuying} />
          <Route path="/fashion-investment-tracker" component={FashionInvestmentTracker} />
          <Route path="/weather-styling" component={WeatherStyling} />
          <Route path="/body-type-analysis" component={BodyTypeAnalysis} />
          <Route path="/fashion-mentorship" component={FashionMentorship} />
          <Route path="/street-style-scanner" component={StreetStyleScanner} />
          <Route path="/fashion-history-timeline" component={FashionHistoryTimeline} />
          <Route path="/live-style-sessions" component={LiveStyleSessions} />
          <Route path="/wholesale-ordering" component={WholesaleOrdering} />
          <Route path="/future-trends" component={FutureTrends} />
          <Route path="/brand-creator-marketplace" component={BrandCreatorMarketplace} />
          <Route path="/story-commerce" component={StoryCommerce} />
          <Route path="/creator-rewards-platform" component={CreatorRewardsPlatform} />
          <Route path="/creator-upload" component={CreatorUpload} />
          <Route path="/fashion-news" component={FashionNews} />
          <Route path="/fashion-news-editorial" component={FashionNewsEditorial} />
          <Route path="/fashion-news-live" component={FashionNewsLive} />
          <Route path="/fashion-education" component={FashionEducation} />
          <Route path="/fashion-jobs" component={FashionJobs} />
          <Route path="/talent-hub" component={TalentHub} />
          <Route path="/celebrity-auctions" component={CelebrityAuctions} />
          <Route path="/user-profile/preferences" component={UserPreferences} />
          <Route path="/model-agency" component={ModelAgency} />
          <Route path="/fashion-moodboard" component={FashionMoodboard} />
          <Route path="/fashion-videos" component={FashionVideos} />
          <Route path="/fashion-videos-display" component={FashionVideosDisplay} />
          <Route path="/fashion-podcasts" component={FashionPodcasts} />
          <Route path="/live-panels" component={LivePanels} />
          <Route path="/watch-parties" component={WatchParties} />
          <Route path="/fashion-confessions" component={FashionConfessions} />
          <Route path="/fashion-prediction-market" component={FashionPredictionMarket} />
          <Route path="/gaming-rewards-platform" component={GamingRewardsPlatform} />
          <Route path="/fashion-creator-marketplace" component={FashionCreatorMarketplace} />
          <Route path="/product-gifting" component={ProductGifting} />
          <Route path="/creative-director-portfolio" component={CreativeDirectorPortfolio} />
          <Route path="/celebrity-raffles" component={CelebrityRafflesEnhanced} />
          <Route path="/celebrity-raffles-enhanced" component={CelebrityRafflesEnhanced} />
          <Route path="/luxury-collections" component={LuxuryCollections} />
          <Route path="/membership" component={Membership} />
          <Route path="/my-creator-profile" component={MyCreatorProfile} />
          <Route path="/my-creator-profile-enhanced" component={MyCreatorProfile} />
          <Route path="/creator-directory" component={CreatorDirectory} />
          <Route path="/creator/:username" component={CreatorProfile} />
          <Route path="/api-keys" component={ApiKeyCollection} />
          <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
    </div>
  );
}

function App() {
  // Initialize performance monitoring
  useEffect(() => {
    performanceMonitor.startMonitoring();
    
    // Log critical performance events
    performanceMonitor.on('criticalThreshold', (data) => {
      console.error('Critical performance threshold exceeded:', data);
    });
    
    performanceMonitor.on('slowApiCall', (data) => {
      console.warn('Slow API call detected:', data);
    });
    
    return () => {
      performanceMonitor.stopMonitoring();
    };
  }, []);

  return (
    <EnhancedErrorBoundary level="critical" componentName="Application">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <EnhancedErrorBoundary level="page" componentName="Router">
            <Toaster />
            <Router />
            <PWAInstallPrompt />
            <OfflineIndicator />
          </EnhancedErrorBoundary>
        </TooltipProvider>
      </QueryClientProvider>
    </EnhancedErrorBoundary>
  );
}

export default App;
