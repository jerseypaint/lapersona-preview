import { Express } from "express";
import { LuxuryManagementService } from "../luxuryManagementService";

const luxuryService = LuxuryManagementService.getInstance();

export function registerLuxuryRoutes(app: Express) {
  // Get luxury tiers and categories
  app.get("/api/luxury/tiers", async (req, res) => {
    try {
      const tiers = luxuryService.getAllLuxuryTiers();
      res.json(tiers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch luxury tiers" });
    }
  });

  // Get brand analytics
  app.get("/api/luxury/brands/:brandId/analytics", async (req, res) => {
    try {
      const brandId = parseInt(req.params.brandId);
      const analytics = await luxuryService.analyzeLuxuryBrandPerformance(brandId);
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch brand analytics" });
    }
  });

  // Calculate luxury pricing
  app.post("/api/luxury/pricing/calculate", async (req, res) => {
    try {
      const { basePrice, factors } = req.body;
      const pricing = luxuryService.calculateLuxuryPricing(basePrice, factors);
      res.json(pricing);
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate luxury pricing" });
    }
  });

  // Customer segmentation
  app.post("/api/luxury/customers/segment", async (req, res) => {
    try {
      const customerData = req.body;
      const segmentation = luxuryService.segmentLuxuryCustomers(customerData);
      res.json(segmentation);
    } catch (error) {
      res.status(500).json({ error: "Failed to segment customer" });
    }
  });

  // Trend prediction
  app.post("/api/luxury/trends/predict", async (req, res) => {
    try {
      const categoryData = req.body;
      const trends = luxuryService.predictLuxuryTrends(categoryData);
      res.json(trends);
    } catch (error) {
      res.status(500).json({ error: "Failed to predict trends" });
    }
  });

  // Inventory optimization
  app.post("/api/luxury/inventory/optimize", async (req, res) => {
    try {
      const productData = req.body;
      const optimization = luxuryService.optimizeLuxuryInventory(productData);
      res.json(optimization);
    } catch (error) {
      res.status(500).json({ error: "Failed to optimize inventory" });
    }
  });

  // Authenticate luxury product
  app.post("/api/luxury/products/:productId/authenticate", async (req, res) => {
    try {
      const productId = parseInt(req.params.productId);
      const { authenticationType, authenticatedBy, documentUrl } = req.body;
      
      const authentication = await luxuryService.authenticateProduct(
        productId,
        authenticationType,
        authenticatedBy,
        documentUrl
      );
      
      res.json(authentication);
    } catch (error) {
      res.status(500).json({ error: "Failed to authenticate product" });
    }
  });

  // Create luxury collection
  app.post("/api/luxury/collections", async (req, res) => {
    try {
      const collectionData = req.body;
      const collection = await luxuryService.createLuxuryCollection(collectionData);
      res.json(collection);
    } catch (error) {
      res.status(500).json({ error: "Failed to create luxury collection" });
    }
  });

  // Get luxury tier by price
  app.get("/api/luxury/tiers/by-price/:price", async (req, res) => {
    try {
      const price = parseFloat(req.params.price);
      const tier = luxuryService.getLuxuryTierByPrice(price);
      res.json(tier);
    } catch (error) {
      res.status(500).json({ error: "Failed to get luxury tier" });
    }
  });
}