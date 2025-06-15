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
        type: "visual_discovery_save",
        data: { 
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