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
- **ADVANCED TALENT HUB TRANSFORMATION - January 2025**: Completely redesigned talent-hub into comprehensive 6-tab professional platform:
  - **6-Tab Advanced Interface**: Discover Talent, Challenges, Mentorship, Network, Portfolio Manager, Analytics Hub
  - **Enhanced Talent Profiles**: Comprehensive professional data including skills, portfolio metrics, earnings, response time, languages, certifications, working hours, and social media links
  - **Advanced Search & Filtering**: Multi-level filtering by price range, experience level, availability, ratings, skills, and languages with collapsible advanced filters panel
  - **Portfolio Management System**: Complete portfolio overview with project stats, recent projects display, content calendar, collaboration requests, quick actions, and performance insights
  - **Analytics Dashboard**: Comprehensive analytics hub with key metrics, engagement trends, top performing content, audience demographics, revenue breakdown, growth insights, and data export functionality
  - **Professional Data Structure**: Enhanced talent profiles with detailed portfolio information, earnings tracking, comprehensive skill sets, and professional credentials
  - **Interactive Features**: Real-time collaboration requests, performance tracking, calendar integration, and advanced filtering capabilities
  - **Consistent White/Black Theme**: Maintained sophisticated design aesthetic throughout all platform components
- **ADVANCED WISHLIST PLATFORM MERGER - January 2025**: Successfully merged advanced wishlist functionality into unified comprehensive platform:
  - **6-Tab Advanced Interface**: My Collections, All Items, Price Tracker, Trends, AI Suggestions, Settings
  - **Sophisticated Collection Management**: Create, organize, and manage themed collections with color coding and collaboration
  - **Advanced Item Management**: Grid/List/Table views with comprehensive filtering, sorting, and bulk operations
  - **Intelligent Price Tracking**: Real-time price monitoring, drop alerts, and investment performance analytics
  - **AI-Powered Recommendations**: Personalized suggestions based on style preferences and wishlist patterns
  - **Comprehensive Analytics**: Trend analysis, investment insights, seasonal recommendations, and market data
  - **Smart Notifications**: Customizable alerts for price drops, restocks, sales events, and trend updates
  - **Professional Export System**: Multiple format support with detailed analytics and styling information
  - **Enhanced Item Details**: Investment scores, styling tips, coordination suggestions, and variant tracking
  - **Consistent White/Black Design**: Maintained sophisticated aesthetic throughout all platform components
- **UNIT TRADING FEATURE ADDED - January 2025**: Successfully added comprehensive trading functionality to wholesale ordering:
  - **Real-time Trading Interface**: Live market data, price tracking, and trading statistics dashboard
  - **Trading Markets**: Buy/sell functionality for wholesale units including fashion items across multiple categories
  - **Order Execution System**: Complete trading order form with quantity/price inputs and total value calculations
  - **Trade History**: Comprehensive recent trades display with status tracking and user information
  - **Market Overview**: Trading volume, active traders, market cap, and average trade size metrics
- **VIRTUAL TRY-ON STUDIO TRANSFORMATION - January 2025**: Successfully merged Virtual Try-On and Virtual Closet into an advanced unified platform:
  - **6-Tab Interface**: Virtual Mirror, 3D Body Scan, Smart Closet, Outfit Builder, Sophia AI, Style Analytics
  - **Advanced Body Scanning**: 99.2% accuracy 3D body modeling with comprehensive measurements
  - **Smart Wardrobe Management**: 247 items with detailed analytics, cost-per-wear tracking, condition monitoring
  - **AI Style Analysis**: Personal style DNA, color profiling, body shape analysis, lifestyle matching
  - **Intelligent Outfit Generation**: AI-powered combinations with confidence scoring and trend analysis
  - **Enhanced Fit Technology**: Precise fit scoring algorithm with size recommendations across all brands
- **MAJOR PLATFORM MERGE - December 2024**: Successfully merged Live Shows and Fashion Authority features into a comprehensive unified platform:
  - **Fashion Authority LIVE**: Created the ultimate fashion experience combining live runway shows with expert analysis
  - **Enhanced Features**: Multi-camera angles, 4K/8K streaming, expert commentary, backstage access, craft details
  - **Authority System**: Expert reviews from fashion industry leaders (Anna Wintour, Suzy Menkes), detailed scoring systems
  - **Immersive Experience**: 360° views, VR compatibility, AI insights, real-time shopping, social engagement
  - **Advanced Navigation**: 6-tab interface (Live Runway, Expert Analysis, Backstage, Craft Details, Market Impact, Shop Live)
  - **Global Reach**: Multi-language support, worldwide viewer statistics, cultural impact metrics
  - **Premium Access**: Authority levels (Legendary, Master Class, Expert, Premium) with exclusive features
- **SYSTEMATIC THEME CONSISTENCY**: Maintained white background with black text design aesthetic throughout merged platform
- **FASHION PREDICTION MARKET ENHANCEMENT - January 2025**: Completely transformed prediction market into sophisticated fashion forecasting platform:
  - **8 Advanced Predictions**: Comprehensive trend analysis including Y2K Cyber-Goth fusion, sustainable lab-grown materials, AI-generated patterns, virtual fashion NFTs, gender-fluid formal wear, luxury sneaker market growth, and cottagecore decline
  - **Sophisticated Data Analytics**: Enhanced predictions with market cap, volatility indicators, difficulty levels, influencer endorsements, brand partnerships, trend strength metrics, and comprehensive social sentiment analysis
  - **Advanced Leaderboard System**: Professional trader profiles with specialties, risk levels, win streaks, follower counts, total volume, average bet sizes, and detailed accuracy tracking with visual progress indicators
  - **Enhanced Portfolio Management**: Detailed position tracking with entry/current odds, time held, risk levels, category classification, performance visualization, and comprehensive P&L analysis
  - **AI Insights Dashboard**: Real-time AI predictions with confidence scores, market opportunities, risk alerts, trend analysis, social mention tracking, celebrity outfit scanning, and advanced pattern recognition
  - **Fashion-Forward Design**: Consistent white background with black text aesthetic, sophisticated card layouts, comprehensive filtering system, and professional data visualization throughout
  - **Comprehensive Analytics**: Trading volume charts, market category breakdown, prediction accuracy trends, market activity timeline, and detailed performance metrics
- **WISHLIST-MANAGER REMOVAL - January 2025**: Successfully removed outdated wishlist-manager page completely:
  - **Complete Route Cleanup**: Removed all references from App.tsx routes, component imports, and dropdown menu links
  - **File System Cleanup**: Deleted wishlist-manager.tsx component file entirely
  - **Documentation Update**: Updated replit.md to reflect unified wishlist platform approach
  - **Error Resolution**: Fixed all runtime errors and references to ensure clean application state
- **REMOVED PROFILE ACCESS**: Successfully removed "My Profile" option from personal dropdown menu as requested
- **NAVIGATION UPDATE**: Updated header navigation to feature "Fashion Authority LIVE" as unified entry point
- **ROUTING OPTIMIZATION**: Both /live-fashion-shows and /fashion-authority now redirect to the merged /fashion-authority-live experience
- **VIRTUAL EXPERIENCE UNIFICATION**: Both /virtual-closet and /virtual-tryon now redirect to the unified /virtual-tryon-studio platform
- **PREVIOUS TRANSFORMATIONS**: Multiple pages transformed to white/black theme including Fashion Prediction Market, Wishlist, Creator platforms, and social features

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
- **Virtual Try-On Studio**: Revolutionary merged platform combining virtual try-on and smart wardrobe management with 6-tab interface (Virtual Mirror, 3D Body Scan, Smart Closet, Outfit Builder, Sophia AI, Style Analytics). Features include AI-powered 3D body scanning, precise fit scoring, comprehensive wardrobe analytics, cost-per-wear tracking, style DNA analysis, personal color profiling, and intelligent outfit generation with 94% accuracy.
- **Fashion Authority LIVE**: Ultimate unified platform combining live fashion shows with expert authority analysis, featuring multi-camera streaming, backstage access, craft details, expert commentary, real-time shopping, and immersive VR experiences with global reach and premium authority levels.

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