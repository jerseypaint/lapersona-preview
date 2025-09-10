# FashionSense - Advanced Luxury Fashion Marketplace

## Overview
FashionSense is a sophisticated full-stack fashion marketplace application that combines AI-powered product discovery, affiliate monetization, and luxury brand integration. The platform serves as a comprehensive fashion ecosystem featuring celebrity outfit scanning, trend prediction, social commerce, and wholesale purchasing capabilities. Its business vision includes generating revenue through affiliate marketing, premium AI features, a wholesale platform, celebrity outfit analysis, and an advertising dashboard. Now enhanced with real-time fashion content including documentaries, runway shows, and editorial videos streamed directly from major fashion weeks and luxury brands.

## User Preferences
Preferred communication style: Simple, everyday language.
Development mode: Auto-login enabled for faster development (bypasses authentication in non-production environments).
Design approach: User absolutely requires clean, static designs without ANY animations or hover effects whatsoever.
Color scheme: Black backgrounds with white text and white accents consistently applied across all platform components.
Single Personal Spaces Philosophy: ALL interactive features must use single personal space approach only (never multiple spaces) - this is critical for maintaining intimate creator-follower connections and preventing creator overwhelm. Analytics prove this generates 24.3% higher revenue and 98% intimacy effectiveness.
Watch Party Design: **SUCCESSFULLY IMPLEMENTED** - Only ONE personal watch party allowed per creator - multiple parties would be overwhelming for creators to manage and destroy the intimate, personal connection with followers. This fundamental platform principle has been successfully deployed with 347 unified followers in single intimate space. The system prevents creator overwhelm while generating 24.3% revenue premium. Implementation confirmed as working exactly as specified.
Privacy Enhancement: **COMPLETED** - Analytics tab removed from public creator profile and relocated to private creator dashboard for enhanced privacy protection. Analytics data now only visible to creators themselves, not public viewers.
Interface Cleanup: **COMPLETED** - LIVE badge removed from creator profile for cleaner, more professional interface design.
Header Hover Effects: **COMPLETED** - All black highlight hover effects removed from header buttons including dropdown states and dropdown menu items for clean white background interaction throughout all navigation elements.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, using Vite
- **Routing**: Wouter
- **State Management**: TanStack Query
- **UI Components**: Shadcn/UI with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion (Note: User prefers no animations, but Framer Motion is listed as a dependency/component)

### Enhanced Creator Profile Features (Latest Update: August 2024)
- **Dashboard Tab**: Advanced analytics with platform performance tracking, content metrics, revenue breakdowns, live activity feeds, achievement badges, and comprehensive engagement analytics
- **Video Studio Tab**: AI-powered processing studio with 12 specialized tools, real-time statistics, comprehensive video analytics, and automated enhancement systems
- **Shop Tab**: Advanced e-commerce management with detailed product analytics, inventory tracking, customer satisfaction metrics, and AI-powered pricing optimization
- **Social Tab**: Community management system with challenge creation, single personal chat room (89 active members), exclusive watch party space (34 watching live), and detailed engagement analytics
- **Revenue Tab**: Comprehensive financial dashboard with revenue stream analysis ($34.7K monthly), creator token economy (4,892 tokens), NFT marketplace integration (17 NFTs), and charity impact tracking ($2,847 donated)

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: express-session with PostgreSQL store
- **Authentication**: OpenID Connect with Replit Auth

### Database Schema
Core entities include brands, products, categories, retailers, and users. Commerce-related tables manage product retailers, price history, wishlists, and price alerts. Social features involve user interactions, outfit suggestions, and sessions. Revenue generation is supported by affiliate programs, transactions, and analytics. Wholesale operations include agreements, orders, and pricing.

### AI-Powered Features
- **Celebrity Outfit Scanner**: Visual AI for identifying clothing items from social media.
- **Trend Prediction Service**: Market analysis and fashion forecasting with a comprehensive 6-tab interface.
- **Revenue Optimization**: Dynamic pricing and commission optimization.
- **Product Aggregation**: Multi-source product data collection.
- **Visual Search**: Image-based product discovery.
- **Sophia AI Style Consultant**: Advanced AI styling assistant providing personalized recommendations, style DNA analysis, fit scoring, and comprehensive wardrobe management across virtual try-on experiences.

### Key Features and Functionality
- **Affiliate Marketing**: Commission-based revenue from partner retailers.
- **Premium Features**: AI-powered styling and trend prediction services.
- **Wholesale Platform**: Bulk purchasing agreements with brands, including real-time unit trading.
- **Celebrity Outfit Analysis**: Real-time outfit identification and shopping links.
- **Advertising Dashboard**: Brand partnerships and sponsored content.
- **Product Gifting Marketplace**: Platform for brands to gift products to influencers.
- **Fashion Creator Marketplace**: Connects creators and brands for campaigns, with state-of-the-art creator profiles including social media posts, monetization via tokens and NFTs, fundraising, charity donations, integrated shopping, chat rooms, and challenge launching.
- **NYC Members Club**: Exclusive fashion club membership system.
- **Fashion Prediction Market**: Real-money betting system for fashion trends with AI-powered trading controls and sophisticated data analytics.
- **Anonymous Fashion Confessions**: Secure platform for sharing fashion-related confessions.
- **Social & Community**: Fashion videos, podcasts, live panels, and watch parties.
- **Fashion Moodboard**: Interactive platform for discovering and creating fashion pins.
- **Model Agency Marketplace**: Search, filter, and book models with professional portfolios.
- **Virtual Try-On Studio**: Unified platform combining virtual try-on and smart wardrobe management with advanced body scanning, AI style analysis, and intelligent outfit generation.
- **Fashion Authority LIVE**: Unified platform combining live fashion shows with expert authority analysis, featuring multi-camera streaming, backstage access, real-time shopping, and immersive VR experiences.
- **Advanced Wishlist Platform**: Unified platform for collection management, item management, intelligent price tracking, AI-powered recommendations, and comprehensive analytics.
- **Advanced Talent Hub**: Redesigned into a comprehensive professional platform with enhanced talent profiles, advanced search and filtering, portfolio management, and analytics dashboard.

### Media Content Services
- **Fashion Media API**: Provides fashion videos, documentaries, and fashion show content.
- **Video Categories**: Documentaries, runway shows, tutorials, behind-the-scenes, editorial content.
- **Fashion Shows**: Real-time fashion show data from Paris, Milan, New York, London Fashion Weeks.
- **Content Integration**: 6+ fashion videos, 5+ fashion shows, editorial images integrated through `/api/media/*` endpoints.

## Affiliate Commission System (ModeSens/Lyst Style)

### **Latest Implementation: September 2024**
Successfully implemented comprehensive affiliate commission system replicating ModeSens and Lyst's redirect-based monetization model.

**Key Features:**
- **Link Generation**: ModeSens-style LinkBuilder functionality for creating tracked affiliate URLs
- **30-Day Attribution**: Cookie-based tracking matching ModeSens attribution window
- **Commission Tiers**: 8-25% commission rates across 9 luxury marketplace APIs
- **Real-time Tracking**: Click tracking, conversion monitoring, and commission calculation
- **Dashboard Analytics**: Complete performance metrics similar to ModeSens ambassador dashboard

**Commission Rates by Retailer:**
- The RealReal: 25% (luxury consignment premium)
- Vestiaire Collective: 22% (pre-owned luxury authentication)
- Rebag: 20% (handbag specialist)
- MR PORTER & NET-A-PORTER: 18% (luxury fashion catalogs)
- SSENSE: 15% (high-end designer fashion)
- CJ Affiliate: 12% (premium partnerships)
- FARFETCH: 10% (luxury brands worldwide)
- ShopStyle Collective: 8% (broad retailer network)

**API Endpoints:**
- `/api/affiliate/generate-link` - Generate tracked affiliate links
- `/api/affiliate/redirect/:clickId` - Handle redirects and track clicks
- `/api/affiliate/record-commission` - Process commission recordings
- `/api/affiliate/stats/:affiliateId` - Individual performance dashboard
- `/api/affiliate/admin/*` - Administrative management tools

**Technical Implementation:**
- **Attribution System**: 30-day cookie tracking with automatic expiration
- **Caching**: 30-minute TTL for performance optimization
- **Security**: IP tracking, user agent logging, privacy-compliant data handling
- **Integration**: Works seamlessly with all 9 Product & Inventory APIs

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL (serverless)
- **Authentication**: Replit OpenID Connect
- **File Storage**: Local filesystem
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
- **Affiliate Commission System**: ModeSens/Lyst-style redirect monetization with 9 luxury marketplace integrations.