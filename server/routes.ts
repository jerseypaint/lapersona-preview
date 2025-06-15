import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { z } from "zod";
import { 
  insertProductSchema, 
  insertUserSchema,
  insertWishlistSchema,
  insertPriceAlertSchema,
  insertUserInteractionSchema,
  insertOutfitSuggestionSchema,
  SearchFilters,
  AIRecommendationRequest
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User profile route
  app.get('/api/user/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profile = await storage.getUserProfile(userId);
      res.json(profile);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      res.status(500).json({ message: "Failed to fetch user profile" });
    }
  });

  // Brands
  app.get("/api/brands", async (req, res) => {
    try {
      const brands = await storage.getBrands();
      res.json(brands);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brands" });
    }
  });

  app.get("/api/brands/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const brand = await storage.getBrand(id);
      if (!brand) {
        return res.status(404).json({ message: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brand" });
    }
  });

  app.get("/api/brands/:id/products", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const userId = (req as any).user?.claims?.sub;
      const products = await storage.getProductsByBrand(id, userId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch brand products" });
    }
  });

  // Retailers
  app.get("/api/retailers", async (req, res) => {
    try {
      const retailers = await storage.getRetailers();
      res.json(retailers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch retailers" });
    }
  });

  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const category = await storage.getCategory(id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  app.get("/api/categories/:id/products", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const userId = (req as any).user?.claims?.sub;
      const products = await storage.getProductsByCategory(id, userId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category products" });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const filters: SearchFilters = {};
      
      // Parse query parameters
      if (req.query.query) filters.query = req.query.query as string;
      if (req.query.brandIds) {
        filters.brandIds = (req.query.brandIds as string).split(',').map(Number);
      }
      if (req.query.categoryIds) {
        filters.categoryIds = (req.query.categoryIds as string).split(',').map(Number);
      }
      if (req.query.gender) filters.gender = req.query.gender as string;
      if (req.query.minPrice) filters.minPrice = parseFloat(req.query.minPrice as string);
      if (req.query.maxPrice) filters.maxPrice = parseFloat(req.query.maxPrice as string);
      if (req.query.colors) {
        filters.colors = (req.query.colors as string).split(',');
      }
      if (req.query.sizes) {
        filters.sizes = (req.query.sizes as string).split(',');
      }
      if (req.query.isNew) filters.isNew = req.query.isNew === 'true';
      if (req.query.isTrending) filters.isTrending = req.query.isTrending === 'true';
      if (req.query.onSale) filters.onSale = req.query.onSale === 'true';
      if (req.query.sortBy) {
        filters.sortBy = req.query.sortBy as SearchFilters['sortBy'];
      }
      if (req.query.page) filters.page = parseInt(req.query.page as string);
      if (req.query.limit) filters.limit = parseInt(req.query.limit as string);

      const products = await storage.getProducts(filters, userId);
      res.json(products);
    } catch (error) {
      console.error('Products API error:', error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/trending", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const products = await storage.getTrendingProducts(userId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch trending products" });
    }
  });

  app.get("/api/products/new", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const products = await storage.getNewProducts(userId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch new products" });
    }
  });

  app.get("/api/products/recommended", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const products = await storage.getRecommendedProducts(userId, limit);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recommended products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const userId = (req as any).user?.claims?.sub;
      const product = await storage.getProduct(id, userId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.get("/api/products/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const userId = (req as any).user?.claims?.sub;
      const product = await storage.getProductBySlug(slug, userId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.get("/api/products/:id/retailers", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const retailers = await storage.getProductRetailers(id);
      res.json(retailers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product retailers" });
    }
  });

  app.get("/api/products/:id/price-history/:retailerId", async (req, res) => {
    try {
      const productRetailerId = parseInt(req.params.retailerId);
      const history = await storage.getPriceHistory(productRetailerId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch price history" });
    }
  });

  // Wishlist routes
  app.get("/api/wishlist", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const wishlist = await storage.getWishlist(userId);
      res.json(wishlist);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wishlist" });
    }
  });

  app.post("/api/wishlist", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const productId = parseInt(req.body.productId);
      
      const wishlistItem = await storage.addToWishlist({
        userId,
        productId
      });
      
      res.json(wishlistItem);
    } catch (error) {
      console.error('Wishlist add error:', error);
      res.status(500).json({ message: "Failed to add to wishlist" });
    }
  });

  app.delete("/api/wishlist/:productId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const productId = parseInt(req.params.productId);
      
      const removed = await storage.removeFromWishlist(userId, productId);
      
      if (!removed) {
        return res.status(404).json({ message: "Wishlist item not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove from wishlist" });
    }
  });

  // Price alerts routes
  app.get("/api/price-alerts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const alerts = await storage.getPriceAlerts(userId);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch price alerts" });
    }
  });

  app.post("/api/price-alerts", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId, targetPrice } = req.body;
      
      const alert = await storage.createPriceAlert({
        userId,
        productId: parseInt(productId),
        targetPrice: targetPrice.toString()
      });
      
      res.json(alert);
    } catch (error) {
      res.status(500).json({ message: "Failed to create price alert" });
    }
  });

  app.delete("/api/price-alerts/:id", isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const removed = await storage.removePriceAlert(id);
      
      if (!removed) {
        return res.status(404).json({ message: "Price alert not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to remove price alert" });
    }
  });

  // User interactions
  app.post("/api/interactions", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "User not authenticated" });
      }

      const interaction = await storage.recordInteraction({
        userId,
        productId: parseInt(req.body.productId),
        interactionType: req.body.interactionType,
        duration: req.body.duration || 0,
        metadata: req.body.metadata
      });
      
      res.json(interaction);
    } catch (error) {
      res.status(500).json({ message: "Failed to record interaction" });
    }
  });

  // Outfit suggestions
  app.get("/api/outfits", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const outfits = await storage.getOutfitSuggestions(userId);
      res.json(outfits);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch outfit suggestions" });
    }
  });

  app.post("/api/outfits", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { name, description, productIds, occasion, season } = req.body;
      
      const outfit = await storage.createOutfitSuggestion({
        userId,
        name,
        description,
        productIds,
        occasion,
        season,
        aiGenerated: false
      });
      
      res.json(outfit);
    } catch (error) {
      res.status(500).json({ message: "Failed to create outfit suggestion" });
    }
  });

  // AI recommendations
  app.post("/api/recommendations", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const request: AIRecommendationRequest = {
        userId,
        ...req.body
      };
      
      const recommendations = await storage.generateAIRecommendations(request);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate AI recommendations" });
    }
  });

  // Visual Item Discovery routes
  app.post("/api/visual-item-discovery/analyze", isAuthenticated, async (req: any, res) => {
    try {
      const { imageUrl, imageData } = req.body;
      const userId = req.user.claims.sub;

      // Record user interaction
      await storage.recordInteraction({
        userId,
        type: "visual_item_discovery",
        data: { imageUrl: imageUrl || "uploaded_file" }
      });

      // Get sample products for realistic mock responses
      const allProducts = await storage.getProducts({}, userId);
      const sampleProducts = allProducts.slice(0, 9); // Get 9 products for 3 items with 3 matches each

      // Realistic mock analysis based on common fashion items
      const detectedItems = [
        {
          id: 1,
          name: "Designer Sunglasses",
          brand: "Ray-Ban",
          confidence: 94,
          boundingBox: { x: 120, y: 80, width: 80, height: 40 },
          category: "Accessories",
          estimatedPrice: "$189",
          matchedProducts: sampleProducts.slice(0, 3).map((product, index) => ({
            id: product.id,
            name: product.name,
            price: product.minPrice,
            image: "/api/placeholder/150/150",
            similarity: 95 - index * 3,
            brand: product.brand.name
          }))
        },
        {
          id: 2,
          name: "Leather Handbag",
          brand: "Coach",
          confidence: 89,
          boundingBox: { x: 200, y: 150, width: 120, height: 100 },
          category: "Bags",
          estimatedPrice: "$350",
          matchedProducts: sampleProducts.slice(3, 6).map((product, index) => ({
            id: product.id,
            name: product.name,
            price: product.minPrice,
            image: "/api/placeholder/150/150",
            similarity: 92 - index * 4,
            brand: product.brand.name
          }))
        },
        {
          id: 3,
          name: "Silk Blouse",
          brand: "Theory",
          confidence: 87,
          boundingBox: { x: 80, y: 120, width: 140, height: 180 },
          category: "Tops",
          estimatedPrice: "$295",
          matchedProducts: sampleProducts.slice(6, 9).map((product, index) => ({
            id: product.id,
            name: product.name,
            price: product.minPrice,
            image: "/api/placeholder/150/150",
            similarity: 89 - index * 5,
            brand: product.brand.name
          }))
        }
      ];

      res.json({ 
        success: true, 
        items: detectedItems,
        analysisTime: "2.3s",
        totalItems: detectedItems.length
      });
    } catch (error) {
      console.error("Visual item discovery error:", error);
      res.status(500).json({ message: "Failed to analyze image" });
    }
  });

  app.post("/api/visual-item-discovery/save-result", isAuthenticated, async (req: any, res) => {
    try {
      const { imageUrl, detectedItems } = req.body;
      const userId = req.user.claims.sub;

      // Save the analysis result for the user
      await storage.recordInteraction({
        userId,
        interactionType: "visual_discovery_save",
        productId: 0,
        metadata: { 
          imageUrl, 
          itemCount: detectedItems.length,
          items: detectedItems.map((item: any) => ({
            name: item.name,
            brand: item.brand,
            confidence: item.confidence
          }))
        }
      });

      res.json({ success: true, message: "Analysis saved to your history" });
    } catch (error) {
      console.error("Save visual discovery result error:", error);
      res.status(500).json({ message: "Failed to save analysis result" });
    }
  });

  // Advertising and monetization routes
  app.post("/api/advertising/campaigns", isAuthenticated, async (req: any, res) => {
    try {
      const campaignData = req.body;
      campaignData.userId = req.user.claims.sub;
      
      // Mock campaign creation with realistic data
      const newCampaign = {
        id: Math.floor(Math.random() * 10000),
        ...campaignData,
        spent: "0",
        impressions: 0,
        clicks: 0,
        conversions: 0,
        revenue: "0",
        status: "active",
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      res.json(newCampaign);
    } catch (error) {
      console.error("Campaign creation error:", error);
      res.status(500).json({ message: "Failed to create campaign" });
    }
  });

  app.get("/api/advertising/campaigns", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Mock campaigns data with realistic metrics
      const campaigns = [
        {
          id: 1,
          name: "Luxury Spring Collection",
          brandId: 1,
          budget: "50000",
          spent: "23450",
          impressions: 2400000,
          clicks: 45200,
          conversions: 1234,
          revenue: "185670",
          status: "active",
          startDate: new Date("2024-06-01"),
          endDate: new Date("2024-07-15"),
          targetAudience: { demographics: "luxury shoppers", interests: "high fashion" },
          adPlacements: ["homepage", "product_pages"],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: "Sustainable Fashion Week",
          brandId: 2,
          budget: "35000",
          spent: "31200",
          impressions: 1800000,
          clicks: 32100,
          conversions: 987,
          revenue: "142340",
          status: "active",
          startDate: new Date("2024-06-10"),
          endDate: new Date("2024-07-20"),
          targetAudience: { demographics: "eco-conscious", interests: "sustainability" },
          adPlacements: ["social_feed", "search_results"],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      
      res.json(campaigns);
    } catch (error) {
      console.error("Get campaigns error:", error);
      res.status(500).json({ message: "Failed to get campaigns" });
    }
  });

  app.get("/api/advertising/analytics", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Mock analytics data with comprehensive metrics
      const analytics = {
        totalRevenue: 173690,
        totalImpressions: 7300000,
        totalClicks: 145100,
        totalConversions: 4366,
        averageCTR: 2.85,
        averageConversionRate: 4.12,
        revenueBySource: {
          affiliate: 45230,
          sponsored: 32890,
          display: 28450,
          subscriptions: 67120
        },
        topPerformingCampaigns: [
          { id: 3, name: "Summer Accessories Drive", roi: 417, revenue: 324580 },
          { id: 2, name: "Sustainable Fashion Week", roi: 356, revenue: 142340 },
          { id: 1, name: "Luxury Spring Collection", roi: 273, revenue: 185670 }
        ],
        audienceDemographics: {
          luxuryShoppers: 35,
          fashionEnthusiasts: 28,
          trendFollowers: 22,
          sustainableFashion: 15
        },
        monthlyGrowth: 32
      };
      
      res.json(analytics);
    } catch (error) {
      console.error("Get analytics error:", error);
      res.status(500).json({ message: "Failed to get analytics" });
    }
  });

  app.get("/api/advertising/affiliate-programs", isAuthenticated, async (req: any, res) => {
    try {
      const affiliatePrograms = [
        {
          id: 1,
          partnerId: 1,
          partnerName: "Amazon Fashion",
          commissionRate: "10.0",
          status: "active",
          revenue: "15420",
          trackingCode: "AF_AMZ_001"
        },
        {
          id: 2,
          partnerId: 2,
          partnerName: "Nordstrom",
          commissionRate: "12.5",
          status: "active",
          revenue: "12890",
          trackingCode: "AF_NOR_002"
        },
        {
          id: 3,
          partnerId: 3,
          partnerName: "Net-a-Porter",
          commissionRate: "15.0",
          status: "active",
          revenue: "8940",
          trackingCode: "AF_NAP_003"
        }
      ];
      
      res.json(affiliatePrograms);
    } catch (error) {
      console.error("Get affiliate programs error:", error);
      res.status(500).json({ message: "Failed to get affiliate programs" });
    }
  });

  app.get("/api/advertising/ad-placements", isAuthenticated, async (req: any, res) => {
    try {
      const adPlacements = [
        {
          id: 1,
          name: "Homepage Hero Banner",
          location: "homepage",
          size: "1200x400",
          basePrice: "500.00",
          impressions: 2450000,
          clicks: 78400,
          revenue: "12450",
          isActive: true,
          ctr: 3.2
        },
        {
          id: 2,
          name: "Product Carousel Spots",
          location: "product_pages",
          size: "300x250",
          basePrice: "200.00",
          impressions: 1890000,
          clicks: 52920,
          revenue: "8920",
          isActive: true,
          ctr: 2.8
        },
        {
          id: 3,
          name: "Social Feed Native Ads",
          location: "social_timeline",
          size: "400x300",
          basePrice: "150.00",
          impressions: 1567000,
          clicks: 64247,
          revenue: "7340",
          isActive: true,
          ctr: 4.1
        }
      ];
      
      res.json(adPlacements);
    } catch (error) {
      console.error("Get ad placements error:", error);
      res.status(500).json({ message: "Failed to get ad placements" });
    }
  });

  app.get("/api/advertising/premium-subscriptions", isAuthenticated, async (req: any, res) => {
    try {
      const subscriptions = [
        {
          tier: "FashionSense Pro",
          price: "19.00",
          subscribers: 2847,
          monthlyRevenue: 54093,
          features: ["AI Styling", "Early Access", "Price Alerts"],
          churnRate: 3.2
        },
        {
          tier: "Style Expert",
          price: "39.00",
          subscribers: 1203,
          monthlyRevenue: 46917,
          features: ["Personal Consultant", "VIP Events", "Exclusive Content"],
          churnRate: 2.1
        },
        {
          tier: "VIP Access",
          price: "99.00",
          subscribers: 456,
          monthlyRevenue: 45144,
          features: ["Exclusive Drops", "Private Sales", "Concierge Service"],
          churnRate: 1.5
        }
      ];
      
      res.json(subscriptions);
    } catch (error) {
      console.error("Get premium subscriptions error:", error);
      res.status(500).json({ message: "Failed to get premium subscriptions" });
    }
  });

  // Stripe payment and subscription routes
  app.post("/api/create-subscription", isAuthenticated, async (req: any, res) => {
    try {
      const { tier, price } = req.body;
      const userId = req.user.claims.sub;
      const userEmail = req.user.claims.email;

      // Mock subscription creation response for development
      const mockSubscription = {
        id: `sub_${Math.random().toString(36).substr(2, 9)}`,
        clientSecret: `pi_${Math.random().toString(36).substr(2, 24)}_secret_${Math.random().toString(36).substr(2, 10)}`,
        status: "requires_payment_method",
        tier,
        price,
        userId,
        userEmail
      };

      res.json(mockSubscription);
    } catch (error) {
      console.error("Create subscription error:", error);
      res.status(500).json({ message: "Failed to create subscription" });
    }
  });

  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, currency = "usd", metadata = {} } = req.body;
      
      // Mock payment intent creation for development
      const mockPaymentIntent = {
        id: `pi_${Math.random().toString(36).substr(2, 24)}`,
        clientSecret: `pi_${Math.random().toString(36).substr(2, 24)}_secret_${Math.random().toString(36).substr(2, 10)}`,
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        status: "requires_payment_method",
        metadata
      };

      res.json(mockPaymentIntent);
    } catch (error) {
      console.error("Create payment intent error:", error);
      res.status(500).json({ message: "Failed to create payment intent" });
    }
  });

  app.post("/api/affiliate/payout", isAuthenticated, async (req: any, res) => {
    try {
      const { affiliateId, amount, method = "bank_transfer" } = req.body;
      const userId = req.user.claims.sub;

      // Mock affiliate payout processing
      const payout = {
        id: `payout_${Math.random().toString(36).substr(2, 9)}`,
        affiliateId,
        amount,
        method,
        status: "processing",
        estimatedArrival: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days
        fees: Math.round(amount * 0.029), // 2.9% processing fee
        netAmount: Math.round(amount * 0.971),
        createdAt: new Date().toISOString()
      };

      res.json(payout);
    } catch (error) {
      console.error("Affiliate payout error:", error);
      res.status(500).json({ message: "Failed to process affiliate payout" });
    }
  });

  app.get("/api/revenue/dashboard", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Comprehensive revenue dashboard data
      const revenueData = {
        totalRevenue: 847620,
        monthlyGrowth: 32.4,
        revenueStreams: {
          subscriptions: {
            revenue: 346154,
            growth: 42.1,
            subscribers: 4506,
            arpu: 76.85 // Average Revenue Per User
          },
          affiliate: {
            revenue: 234890,
            growth: 28.7,
            partners: 47,
            avgCommission: 11.3
          },
          advertising: {
            revenue: 156234,
            growth: 19.8,
            campaigns: 23,
            avgCPM: 15.40
          },
          sponsored: {
            revenue: 110342,
            growth: 35.2,
            posts: 89,
            avgRate: 1240
          }
        },
        topPerformers: {
          affiliatePartners: [
            { name: "Amazon Fashion", revenue: 67890, commission: "12%" },
            { name: "Nordstrom", revenue: 54321, commission: "15%" },
            { name: "Net-a-Porter", revenue: 43210, commission: "18%" }
          ],
          adCampaigns: [
            { name: "Luxury Spring Collection", revenue: 45670, roi: 340 },
            { name: "Designer Accessories", revenue: 34589, roi: 280 },
            { name: "Sustainable Fashion", revenue: 23456, roi: 245 }
          ]
        },
        payouts: {
          pending: 34567,
          scheduled: 78901,
          completed: 456789
        },
        metrics: {
          conversionRate: 4.8,
          averageOrderValue: 287.50,
          customerLifetimeValue: 1247.30,
          churnRate: 2.1
        }
      };

      res.json(revenueData);
    } catch (error) {
      console.error("Revenue dashboard error:", error);
      res.status(500).json({ message: "Failed to get revenue dashboard" });
    }
  });

  // Search route
  app.get("/api/search", async (req, res) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const query = req.query.q as string;
      
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }

      const filters: SearchFilters = {
        query,
        limit: 20
      };

      const products = await storage.getProducts(filters, userId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to perform search" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}