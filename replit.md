# FashionSense - Advanced Luxury Fashion Marketplace

## Overview

FashionSense is a sophisticated full-stack fashion marketplace application that combines AI-powered product discovery, affiliate monetization, and luxury brand integration. The platform serves as a comprehensive fashion ecosystem featuring celebrity outfit scanning, trend prediction, social commerce, and wholesale purchasing capabilities.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite for build tooling
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Shadcn/UI with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for advanced animations

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Connection**: Neon serverless PostgreSQL
- **Session Management**: express-session with PostgreSQL store
- **Authentication**: OpenID Connect with Replit Auth

## Key Components

### Database Schema
- **Core Entities**: brands, products, categories, retailers, users
- **Commerce**: productRetailers, priceHistoryLog, wishlist, priceAlerts
- **Social**: userInteractions, outfitSuggestions, sessions
- **Revenue**: affiliatePrograms, affiliateTransactions, revenueAnalytics
- **Wholesale**: wholesaleAgreements, wholesaleOrders, wholesalePricing

### Revenue Generation Systems
1. **Affiliate Marketing**: Commission-based revenue from partner retailers
2. **Premium Features**: AI-powered styling and trend prediction services
3. **Wholesale Platform**: Bulk purchasing agreements with brands
4. **Celebrity Outfit Analysis**: Real-time outfit identification and shopping links
5. **Advertising Dashboard**: Brand partnerships and sponsored content

### AI-Powered Features
- **Celebrity Outfit Scanner**: Visual AI to identify clothing items from social media
- **Trend Prediction Service**: Market analysis and fashion forecasting
- **Revenue Optimization**: Dynamic pricing and commission optimization
- **Product Aggregation**: Multi-source product data collection
- **Visual Search**: Image-based product discovery

## Data Flow

### Product Discovery Flow
1. User searches or browses products
2. Cache system checks for recent data
3. Database queries with Drizzle ORM filtering
4. Results enriched with affiliate links and pricing data
5. Real-time revenue tracking for clicks and conversions

### Affiliate Revenue Flow
1. User clicks product link to retailer
2. Affiliate transaction recorded with commission tracking
3. Revenue analytics updated in real-time
4. Performance metrics calculated for optimization

### Celebrity Outfit Analysis Flow
1. Social media content ingested via APIs
2. AI vision models identify clothing items
3. Product matching against database inventory
4. Purchase links generated with affiliate tracking
5. Results cached for performance

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL (serverless)
- **Authentication**: Replit OpenID Connect
- **File Storage**: Local filesystem with plans for cloud storage
- **CDN**: Static asset serving via Express

### AI and Data Services
- **Anthropic AI**: Claude API for natural language processing
- **Product APIs**: Integration framework for retailer data feeds
- **Image Processing**: Built-in computer vision capabilities
- **Caching**: In-memory caching with TTL management

### Payment and Commerce
- **Stripe**: Payment processing infrastructure
- **Affiliate Networks**: Integration with major fashion retailers
- **Wholesale Partners**: Direct brand relationships

## Deployment Strategy

### Development Environment
- **Platform**: Replit with automatic deployment
- **Database**: PostgreSQL 16 module
- **Hot Reload**: Vite HMR for frontend, tsx for backend
- **Port Configuration**: Frontend on 5000, auto-scaling enabled

### Production Deployment
- **Build Process**: Vite build for frontend, esbuild for backend
- **Deployment Target**: Autoscale deployment on Replit
- **Database Migration**: Drizzle-kit for schema management
- **Environment Variables**: DATABASE_URL, SESSION_SECRET, API keys

### Performance Optimization
- **Caching Strategy**: Multi-layer caching with TTL
- **Database Pooling**: Connection pooling with health checks
- **Code Splitting**: Lazy-loaded React components
- **Static Assets**: Optimized serving with proper headers

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

✓ January 31, 2025 - Consolidated and Enhanced Luxury Categories & Designer Collections:
  - Built comprehensive Luxury Collections page with advanced brand management system
  - Created sophisticated luxury brand curator with AI-powered analytics and segmentation
  - Implemented advanced luxury management service with pricing optimization algorithms
  - Added luxury analytics dashboard with performance metrics and trend prediction
  - Features multi-tier exclusivity system (Ultra Luxury, High Luxury, Accessible Luxury)
  - Integrated luxury brand authentication and verification systems
  - Built dynamic pricing engine for luxury items based on exclusivity, demand, and rarity
  - Created customer segmentation system for Ultra VIP Collectors, Luxury Enthusiasts, etc.
  - Added inventory optimization specifically designed for luxury goods management
  - Comprehensive filtering by exclusivity level, price range, heritage, and performance metrics
  - Real-time luxury market analytics with AI-powered recommendations for strategic decisions

✓ January 13, 2025 - Implemented Celebrity Fashion Raffles:
  - Built transparent celebrity/influencer fashion item raffle system under Social & Community
  - Features blockchain-verified random winner selection with complete transparency
  - Multiple entry methods: follow social media, share content, comment, make purchases, premium membership perks
  - Real-time entry tracking with progress bars and chance calculations
  - Live-streamed drawings with celebrity presence for authenticity
  - Comprehensive verification system with transaction hashes and blockchain records
  - Past winner history with verification proofs and draw recordings
  - Entry management system tracking user participation across all active raffles
  - Integrated "How It Works" guide explaining transparency measures
  - Features celebrities like Bella Hadid, A$AP Rocky, and Zendaya with authentic fashion items
  - Values ranging from $12,000 to $45,000 with multiple winner support
  - Zero commission model - 100% proceeds to celebrity or charity

✓ January 4, 2025 - Implemented Product Gifting Marketplace:
  - Built comprehensive product gifting platform where brands can gift products to influencers
  - Features sophisticated application system based on follower count and engagement metrics
  - Includes optional post requirements where brands can request story posts or gift without obligations
  - Advanced filtering by category, minimum followers, and post requirements
  - Application management with pending/approved/rejected/shipped status tracking
  - Integrated shipping address collection system with privacy-focused secure handling
  - Real-time metrics dashboard showing active campaigns, total value, and success rates
  - Comprehensive "How It Works" guide for both influencers and brands
  - Features verified brand system with product values ranging from $48 to $445
  - Supports multiple platforms (Instagram, TikTok, YouTube) for influencer metrics
  - Located under Business Tools navigation alongside Fashion Creator Marketplace

✓ January 3, 2025 - Created Fashion Creator Marketplace platform:
  - Built comprehensive creator-brand connection marketplace for fashion industry
  - Features campaign discovery with advanced filtering by platform, budget, and payment model
  - Includes real-time analytics dashboard tracking reach, engagement, CTR, and conversions
  - Integrated payment tracking system with available balance, pending payments, and transaction history
  - Added community hub with creator forums, live workshops, and monthly awards
  - Campaign management tools showing active campaigns, progress tracking, and content deadlines
  - Performance analytics by platform (Instagram, TikTok, YouTube) with detailed metrics
  - Application system allowing creators to apply for brand campaigns with proposals
  - Supports multiple payment models: fixed, performance-based, and hybrid compensation
  - Features verified brand system, exclusive campaigns, and bonus perks (Fashion Week tickets, product gifting)
  - Integrated under Business Tools navigation for easy access

✓ January 2, 2025 - Created NYC Members Club registration system:
  - Built exclusive fashion club membership page similar to Soho House model
  - Single annual membership fee of $2,500 with $250 application fee
  - Located in SoHo NYC with 5,000 sq ft private club space
  - Features co-working spaces, private dining, fashion library, and event venues
  - Includes monthly designer showcases, networking dinners, and Fashion Week parties
  - Application process for fashion industry professionals and creative enthusiasts
  - Integrated membership access into profile dropdown navigation

✓ January 2, 2025 - Enhanced Fashion Prediction Market with revolutionary AI-powered features:
  - Implemented AI-powered trading controls with auto-trading, risk level adjustments, and quantum analysis
  - Added comprehensive AI analysis panels with confidence scores, predictions, and data point reasoning
  - Created multi-dimensional betting interface with social sentiment indicators and expert endorsements
  - Integrated real-time market data with price movements, volume changes, and momentum scoring
  - Built advanced social buzz analytics with Twitter, Instagram, and TikTok metrics
  - Added expert opinion panels with confidence ratings and professional predictions
  - Enhanced market creation tools with AI suggestions and performance projections
  - Implemented creator revenue tracking with PERSONA token integration
  - Added live data feeds, social sentiment analysis, and portfolio management modes
  - Created revolutionary betting mechanics that surpass all existing prediction market platforms

✓ January 2, 2025 - Created revolutionary Fashion Prediction Market platform:
  - Built comprehensive prediction market for fashion trends, celebrity choices, and brand performance
  - Implemented real-money betting system with multiple prediction categories (trends, celebrity, brand, events, crypto)
  - Added sophisticated reward systems with multiplier odds (up to 6.5x returns)
  - Created gamified achievement system with badges and streak bonuses
  - Integrated PERSONA token rewards for participation and accuracy
  - Built market creation tools allowing users to create custom prediction markets
  - Added advanced analytics with volume tracking, participant metrics, and performance indicators
  - Features dedicated sections for featured markets, active markets, and market creation

✓ December 26, 2025 - Implemented Anonymous Fashion Confessions platform:
  - Created secure anonymous confession system for fashion mistakes and guilty pleasures
  - Built comprehensive categorization (mistakes, guilty pleasures, obsessions, shopping addiction, regrets, crushes)
  - Added mood tracking with emoji indicators (embarrassed, proud, regretful, shameless, confused)
  - Implemented advanced filtering by category, mood, age range, and location
  - Added safety features with complete anonymity and no data tracking
  - Created dark theme interface for intimate confession sharing
  - Added social features with hearts, comments, and anonymous support system

✓ December 26, 2025 - Expanded Social & Community with four new features:
  - Fashion Videos & Documentaries: Curated content from famous and emerging designers
  - Fashion Podcasts: Industry conversations and designer interviews
  - Live Panels: User-created fashion discussion events
  - Watch Parties: Synchronized viewing for fashion shows and events

✓ June 25, 2025 - Completely redesigned Fashion Moodboard with full functionality:
  - Rebuilt entire page layout with modern card-based design for better usability
  - Implemented working dropdown filters (Category, Mood, Season, Sort By) using native HTML selects
  - Added functional search system that filters pins by title, description, and tags in real-time
  - Created working quick filter buttons with proper toggle states and visual feedback
  - Built three-tab system: Discover, Create Pin, and Trending sections
  - Designed interactive pin cards with hover effects, stats, creator info, and color palettes
  - Added view mode switching between grid and masonry layouts
  - All filtering controls now work seamlessly together with toast notifications

✓ June 25, 2025 - Created comprehensive Model Agency marketplace with:
  - Advanced search and filtering system for model discovery
  - Professional portfolio galleries with booking system
  - Brand-model connection platform with detailed analytics
  - Integrated into Business Tools navigation menu

✓ June 25, 2025 - Fixed button text visibility issue in Creator Studio
  - Changed button text from gray to white for better contrast
  - Added hover effects for improved user interaction

✓ June 24, 2025 - Removed Revolutionary Control Center section
  - Cleaned up UltimateFashionPlatform layout
  - Streamlined user experience by removing mode selection interface

✓ June 24, 2025 - Completed comprehensive platform rebranding
  - Changed from LTK/ShopLTK to "Stylepicks" across all components
  - Standardized currency from pounds (£) to dollars ($)
  - Fixed /user-profile/preferences 404 error with complete preferences page

## Changelog

Changelog:
- June 24, 2025. Initial setup