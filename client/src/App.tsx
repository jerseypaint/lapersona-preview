import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/header";
import { AppModeProvider } from "@/contexts/AppModeContext";
import { ModeIndicator } from "@/components/ModeIndicator";
import RoleBasedApp from "@/components/RoleBasedApp";
import { lazy, Suspense } from "react";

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
const FashionEducation = lazy(() => import("@/pages/fashion-education"));
const PlatformEntry = lazy(() => import("@/pages/platform-entry"));
const FashionJobs = lazy(() => import("@/pages/fashion-jobs"));
const TalentHub = lazy(() => import("@/pages/talent-hub"));
const CelebrityAuctions = lazy(() => import("@/pages/celebrity-auctions"));
const UserPreferences = lazy(() => import("@/pages/user-preferences"));
const ModelAgency = lazy(() => import("@/pages/model-agency"));
const FashionMoodboard = lazy(() => import("@/pages/fashion-moodboard"));
const FashionVideos = lazy(() => import("@/pages/fashion-videos"));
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
const ModeDemo = lazy(() => import("@/pages/mode-demo"));
const ModeAwareCreatorProfile = lazy(() => import("@/pages/mode-aware-creator-profile"));
const SubscriberCreatorProfile = lazy(() => import("@/pages/subscriber-creator-profile"));

// Loading component for Suspense
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
  </div>
);

function Router() {
  // Always use role-based app for demo
  return <RoleBasedApp />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppModeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AppModeProvider>
    </QueryClientProvider>
  );
}

export default App;
