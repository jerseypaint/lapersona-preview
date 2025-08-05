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
- **MAJOR THEME CHANGE**: Completely transformed wishlist page (wishlist.tsx) from black background to WHITE background with BLACK text and black accents throughout all components
- Updated all wishlist page elements: main background, analytics cards, tabs navigation, product cards, empty states, filters, controls, share modal, and all dialog components
- Maintained removal of ALL hover effects and animations from wishlist page as per user requirements
- Fixed critical visibility issues in header.tsx Badge component (line 134) - changed from white text on white background to black background with white text
- Updated search input field styling to use black text with gray placeholders instead of invisible white text
- Systematically removing ALL hover effects and animations from social-fashion-challenges.tsx and other pages per user's strong preference
- Applied consistent black/white theme across multiple pages including DesignerShowcase.tsx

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