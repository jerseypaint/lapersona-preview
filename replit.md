# FashionSense - Advanced Luxury Fashion Marketplace

## Overview
FashionSense is a sophisticated full-stack fashion marketplace application that combines AI-powered product discovery, affiliate monetization, and luxury brand integration. The platform serves as a comprehensive fashion ecosystem featuring celebrity outfit scanning, trend prediction, social commerce, and wholesale purchasing capabilities. Its business vision includes generating revenue through affiliate marketing, premium AI features, a wholesale platform, celebrity outfit analysis, and an advertising dashboard.

## User Preferences
Preferred communication style: Simple, everyday language.
Development mode: Auto-login enabled for faster development (bypasses authentication in non-production environments).
Design approach: User absolutely requires clean, static designs without ANY animations or hover effects whatsoever.
Color scheme: Black backgrounds with white text and white accents consistently applied across all platform components.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, using Vite
- **Routing**: Wouter
- **State Management**: TanStack Query
- **UI Components**: Shadcn/UI with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM (Neon serverless)
- **Session Management**: express-session with PostgreSQL store
- **Authentication**: OpenID Connect with Replit Auth

### Database Schema
Core entities include brands, products, categories, retailers, and users. Commerce-related tables manage product retailers, price history, wishlists, and price alerts. Social features involve user interactions, outfit suggestions, and sessions. Revenue generation is supported by affiliate programs, transactions, and analytics. Wholesale operations include agreements, orders, and pricing.

### AI-Powered Features
- **Celebrity Outfit Scanner**: Visual AI for identifying clothing items from social media.
- **Trend Prediction Service**: Market analysis and fashion forecasting with comprehensive 6-tab interface including analytics dashboard, presale opportunities, market insights, interactive timeline, and prediction vault.
- **Revenue Optimization**: Dynamic pricing and commission optimization.
- **Product Aggregation**: Multi-source product data collection.
- **Visual Search**: Image-based product discovery.
- **Sophia AI Style Consultant**: Advanced AI styling assistant providing personalized recommendations, style DNA analysis, fit scoring, and comprehensive wardrobe management across virtual try-on experiences.

## Recent Changes
- **MASSIVE THEME TRANSFORMATION**: Completed comprehensive transformation of multiple pages to WHITE background with BLACK text and black accents:
  - **Wishlist Page**: Fully transformed from black background to white theme across all components
  - **Brand Creator Marketplace**: Completely converted main container, navigation tabs, search/filter sections, creator stats cards, and creator cards grid
  - **Creator Rewards Platform**: Fully transformed from dark theme including main container, header, navigation tabs, dashboard overview stats, reward tiers, top performers section, earnings tab, revenue streams, and reward cards
  - **Advertising Dashboard**: Completely transformed all sections including main container, header, navigation tabs, performance metrics cards, active campaigns overview, brand partners section, campaigns tab, partners tab, and analytics tab
  - **Fashion Jobs Platform**: COMPLETELY transformed comprehensive 8-tab jobs platform from dark theme to white/black theme including:
    - Main navigation tabs and search/filter systems
    - Job statistics cards and listings with all metadata
    - Analytics tab with career performance metrics and skills tracking
    - Companies tab with partner cards and ratings
    - Salary Intelligence tab with comprehensive industry data
    - Skills Development tab with progress tracking and learning paths
    - Professional Networking tab with connection management
    - Applications tab with timeline tracking and status management
    - Career Guide tab with path navigation and success strategies
    - Application modal with job requirements and submission workflow
  - **Celebrity Raffles Platform**: COMPLETELY transformed comprehensive raffle platform from dark theme to white/black theme including:
    - Hero section with search bars and filter systems
    - Advanced filter panel with 10+ filtering categories and dropdown menus
    - Statistics cards and main content sections
    - Raffle cards with all metadata and progress indicators
    - Tab navigation and view mode controls
    - Modal dialogs for live streaming and how it works
    - All badges, buttons, and interactive elements
  - **Watch Parties Platform**: COMPLETELY transformed comprehensive watch parties platform from gradient/dark theme to white/black theme including:
    - Main container background changed from gradient to solid white
    - Header buttons with ALL hover effects removed
    - Real-time stats bar with black borders and static indicators
    - Navigation tabs with black borders and consistent theming
    - Enhanced sidebar cards with black borders and static styling
    - Categories panel with black borders and static button states
    - Live parties cards with black borders and removed animations
    - Trending hosts section with black borders and static styling
    - Quick filters with black borders and static button states
    - Watch party cards with ALL hover effects, animations, and colored badges removed
    - Modal dialogs with black borders and static styling
    - Live chat interface with black borders and static elements
  - **Celebrity Auctions Platform**: COMPLETELY transformed celebrity auction cards and interface from hover-based interactions to static white/black theme including:
    - Complete removal of ALL hover effects, animations, and transitions from auction cards
    - Redesigned overlay layout with always-visible status badges and celebrity information
    - Fixed auction information overlay with timer, stats, pricing, and action buttons
    - Enhanced button functionality with comprehensive detailed modals
    - Professional watchlist modal with 4-tab interface (Current Watches, Collections, Price Alerts, Settings)
    - Advanced analytics modal with 6-tab interface (Overview, Price Trends, Celebrity Stats, Bidding Patterns, AI Predictions, Market Insights)
    - Improved visual hierarchy and alignment throughout card components
    - Consistent white/black theme implementation across all elements
- **SYSTEMATIC REMOVAL**: Eliminated ALL hover effects, animations, gradients, and colored themes across transformed pages per user's absolute requirements
- **CONSISTENT STYLING**: Applied uniform white backgrounds, black text, black borders, and gray accents throughout all transformed sections
- Fixed critical visibility issues in header.tsx Badge component - changed from white text on white background to black background with white text
- Updated search input field styling to use black text with gray placeholders instead of invisible white text

### Key Features and Functionality
- **Affiliate Marketing**: Commission-based revenue from partner retailers.
- **Premium Features**: AI-powered styling and trend prediction services.
- **Wholesale Platform**: Bulk purchasing agreements with brands.
- **Celebrity Outfit Analysis**: Real-time outfit identification and shopping links.
- **Advertising Dashboard**: Brand partnerships and sponsored content.
- **Product Gifting Marketplace**: Platform for brands to gift products to influencers.
- **Fashion Creator Marketplace**: Connects creators and brands for campaigns.
- **NYC Members Club**: Exclusive fashion club membership system.
- **Fashion Prediction Market**: Real-money betting system for fashion trends with AI-powered trading controls.
- **Anonymous Fashion Confessions**: Secure platform for sharing fashion-related confessions.
- **Social & Community**: Fashion videos, podcasts, live panels, and watch parties.
- **Fashion Moodboard**: Interactive platform for discovering and creating fashion pins.
- **Model Agency Marketplace**: Search, filter, and book models with professional portfolios.
- **Creator Profile System**: State-of-the-art creator profiles with Instagram/TikTok/YouTube-like functionality including social media posts, monetization through custom tokens and wallets, NFT creation, fundraising capabilities, charity donations, integrated shopping, chat rooms, and challenge launching. Personal creator profile page at `/my-creator-profile` showcases all features with comprehensive tabs for posts, shop, NFTs, tokens, fundraisers, challenges, chat rooms, rewards, and charity initiatives.
- **Advanced Virtual Try-On Studio**: Comprehensive 6-tab virtual fitting experience including AI-powered virtual mirror with 3D/AR/360° views, body scanning technology, Sophia AI style consultant, smart outfit builder, detailed style analytics, and enhanced virtual wardrobe collection management with fit scoring and purchase tracking.

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL (serverless)
- **Authentication**: Replit OpenID Connect
- **File Storage**: Local filesystem (with plans for cloud storage)
- **CDN**: Express for static asset serving

### AI and Data Services
- **Anthropic AI**: Claude API for natural language processing.
- **Product APIs**: Framework for retailer data feeds.
- **Image Processing**: Built-in computer vision capabilities.
- **Caching**: In-memory caching with TTL management.

### Payment and Commerce
- **Stripe**: Payment processing infrastructure.
- **Affiliate Networks**: Integration with major fashion retailers.
- **Wholesale Partners**: Direct brand relationships.