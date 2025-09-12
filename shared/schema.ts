import { pgTable, text, serial, integer, boolean, decimal, timestamp, json, varchar, index, real, jsonb } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: json("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  logo: text("logo"),
  description: text("description"),
  isLuxury: boolean("is_luxury").default(false),
  website: text("website"),
  apiIntegration: json("api_integration").$type<{
    provider?: string;
    apiKey?: string;
    endpoint?: string;
    enabled?: boolean;
  }>(),
});

export const retailers = pgTable("retailers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  website: text("website").notNull(),
  logo: text("logo"),
  isPartner: boolean("is_partner").default(true),
  apiIntegration: json("api_integration").$type<{
    provider?: string;
    apiKey?: string;
    endpoint?: string;
    enabled?: boolean;
    commission?: number;
  }>(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  parentId: integer("parent_id"),
  image: text("image"),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  brandId: integer("brand_id").notNull(),
  categoryId: integer("category_id").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  images: json("images").$type<string[]>().default([]),
  colors: json("colors").$type<string[]>().default([]),
  sizes: json("sizes").$type<string[]>().default([]),
  gender: text("gender"),
  material: text("material"),
  careInstructions: text("care_instructions"),
  sustainabilityRating: integer("sustainability_rating"),
  affiliateUrl: text("affiliate_url"),
  externalId: text("external_id"),
  isNew: boolean("is_new").default(false),
  isTrending: boolean("is_trending").default(false),
  isOnSale: boolean("is_on_sale").default(false),
  inStock: boolean("in_stock").default(true),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  reviewCount: integer("review_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  // AI recommendation fields
  styleVector: json("style_vector").$type<number[]>(),
  tags: json("tags").$type<string[]>().default([]),
  materials: json("materials").$type<string[]>().default([]),
});

export const productRetailers = pgTable("product_retailers", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  retailerId: integer("retailer_id").notNull(),
  retailerProductId: text("retailer_product_id"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  isOnSale: boolean("is_on_sale").default(false),
  inStock: boolean("in_stock").default(true),
  url: text("url").notNull(),
  shippingInfo: text("shipping_info"),
  lastUpdated: timestamp("last_updated").defaultNow(),
  // Price tracking
  priceHistory: json("price_history").$type<Array<{ price: string; date: string }>>().default([]),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  preferences: json("preferences").$type<{
    categories?: string[];
    brands?: string[];
    priceRange?: { min: number; max: number };
    sizes?: string[];
    colors?: string[];
    styleProfile?: number[];
  }>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userSessions = pgTable("user_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  sessionData: json("session_data"),
  deviceInfo: text("device_info"),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
  lastActive: timestamp("last_active").defaultNow(),
});

export const userInteractions = pgTable("user_interactions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  interactionType: text("interaction_type").notNull(), // view, like, share, purchase, etc.
  duration: integer("duration"), // time spent on product page
  metadata: json("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userPurchaseHistory = pgTable("user_purchase_history", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  retailerId: integer("retailer_id").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  size: text("size"),
  color: text("color"),
  purchaseDate: timestamp("purchase_date").defaultNow(),
  orderStatus: text("order_status").default("pending"),
  trackingNumber: text("tracking_number"),
});

export const outfitSuggestions = pgTable("outfit_suggestions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  productIds: json("product_ids").$type<number[]>().notNull(),
  occasion: text("occasion"),
  season: text("season"),
  styleScore: decimal("style_score", { precision: 3, scale: 2 }),
  aiGenerated: boolean("ai_generated").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const wishlist = pgTable("wishlist", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const priceAlerts = pgTable("price_alerts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  targetPrice: decimal("target_price", { precision: 10, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
  alertSent: boolean("alert_sent").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const priceHistoryLog = pgTable("price_history_log", {
  id: serial("id").primaryKey(),
  productRetailerId: integer("product_retailer_id").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  isOnSale: boolean("is_on_sale").default(false),
  inStock: boolean("in_stock").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiRecommendations = pgTable("ai_recommendations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  recommendationType: text("recommendation_type").notNull(), // similar_style, trending, price_drop, etc.
  score: decimal("score", { precision: 3, scale: 2 }).notNull(),
  reason: text("reason"),
  metadata: json("metadata"),
  shown: boolean("shown").default(false),
  clicked: boolean("clicked").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Advertising and monetization tables
export const advertisingCampaigns = pgTable("advertising_campaigns", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  brandId: integer("brand_id").notNull(),
  budget: decimal("budget", { precision: 10, scale: 2 }).notNull(),
  spent: decimal("spent", { precision: 10, scale: 2 }).default("0"),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  conversions: integer("conversions").default(0),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).default("0"),
  status: varchar("status").notNull().default("active"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  targetAudience: json("target_audience"),
  adPlacements: text("ad_placements").array(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const affiliatePrograms = pgTable("affiliate_programs", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  partnerId: integer("partner_id").notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).notNull(),
  premiumCommissionRate: decimal("premium_commission_rate", { precision: 5, scale: 2 }),
  trackingCode: varchar("tracking_code").unique().notNull(),
  status: varchar("status").notNull().default("active"),
  tier: varchar("tier", { length: 50 }).default("standard"),
  apiEndpoint: varchar("api_endpoint", { length: 500 }),
  trackingMethod: varchar("tracking_method", { length: 50 }).default("pixel"),
  averageOrderValue: decimal("average_order_value", { precision: 10, scale: 2 }),
  conversionRate: decimal("conversion_rate", { precision: 5, scale: 3 }),
  cookieWindow: integer("cookie_window").default(30),
  volumeBonuses: json("volume_bonuses"),
  exclusivePerks: json("exclusive_perks"),
  terms: text("terms"),
  paymentSchedule: varchar("payment_schedule").notNull(),
  minimumPayout: decimal("minimum_payout", { precision: 8, scale: 2 }),
  lastOptimized: timestamp("last_optimized"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const affiliateTransactions = pgTable("affiliate_transactions", {
  id: serial("id").primaryKey(),
  affiliateProgramId: integer("affiliate_program_id").notNull(),
  productId: integer("product_id").notNull(),
  userId: varchar("user_id"),
  saleAmount: decimal("sale_amount", { precision: 10, scale: 2 }).notNull(),
  commissionAmount: decimal("commission_amount", { precision: 8, scale: 2 }).notNull(),
  transactionId: varchar("transaction_id").unique().notNull(),
  status: varchar("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const premiumSubscriptions = pgTable("premium_subscriptions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  tier: varchar("tier").notNull(),
  price: decimal("price", { precision: 8, scale: 2 }).notNull(),
  status: varchar("status").notNull().default("active"),
  stripeSubscriptionId: varchar("stripe_subscription_id").unique(),
  currentPeriodStart: timestamp("current_period_start").notNull(),
  currentPeriodEnd: timestamp("current_period_end").notNull(),
  features: json("features"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const adPlacements = pgTable("ad_placements", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  location: varchar("location").notNull(),
  size: varchar("size").notNull(),
  basePrice: decimal("base_price", { precision: 8, scale: 2 }).notNull(),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).default("0"),
  isActive: boolean("is_active").default(true),
  targetingOptions: json("targeting_options"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sponsoredContent = pgTable("sponsored_content", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id").notNull(),
  contentType: varchar("content_type").notNull(),
  title: varchar("title").notNull(),
  description: text("description"),
  imageUrl: varchar("image_url"),
  targetUrl: varchar("target_url").notNull(),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  engagements: integer("engagements").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const revenueAnalytics = pgTable("revenue_analytics", {
  id: serial("id").primaryKey(),
  date: timestamp("date").notNull(),
  source: varchar("source").notNull(),
  revenue: decimal("revenue", { precision: 10, scale: 2 }).notNull(),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  conversions: integer("conversions").default(0),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas
export const insertBrandSchema = createInsertSchema(brands).omit({ id: true });
export const insertRetailerSchema = createInsertSchema(retailers).omit({ id: true });
export const insertCategorySchema = createInsertSchema(categories).omit({ id: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export const insertProductRetailerSchema = createInsertSchema(productRetailers).omit({ id: true, lastUpdated: true });
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWishlistSchema = createInsertSchema(wishlist).omit({ id: true, createdAt: true });
export const insertPriceAlertSchema = createInsertSchema(priceAlerts).omit({ id: true, createdAt: true });
export const insertUserInteractionSchema = createInsertSchema(userInteractions).omit({ id: true, createdAt: true });
export const insertOutfitSuggestionSchema = createInsertSchema(outfitSuggestions).omit({ id: true, createdAt: true });
export const insertAdvertisingCampaignSchema = createInsertSchema(advertisingCampaigns).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAffiliateProgramSchema = createInsertSchema(affiliatePrograms).omit({ id: true, createdAt: true });
export const insertAffiliateTransactionSchema = createInsertSchema(affiliateTransactions).omit({ id: true, createdAt: true });
export const insertPremiumSubscriptionSchema = createInsertSchema(premiumSubscriptions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAdPlacementSchema = createInsertSchema(adPlacements).omit({ id: true, createdAt: true });
export const insertSponsoredContentSchema = createInsertSchema(sponsoredContent).omit({ id: true, createdAt: true });
export const insertRevenueAnalyticsSchema = createInsertSchema(revenueAnalytics).omit({ id: true, createdAt: true });

// User authentication types
export type UpsertUser = typeof users.$inferInsert;

// Types
export type Brand = typeof brands.$inferSelect;
export type InsertBrand = z.infer<typeof insertBrandSchema>;
export type Retailer = typeof retailers.$inferSelect;
export type InsertRetailer = z.infer<typeof insertRetailerSchema>;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type ProductRetailer = typeof productRetailers.$inferSelect;
export type InsertProductRetailer = z.infer<typeof insertProductRetailerSchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Wishlist = typeof wishlist.$inferSelect;
export type InsertWishlist = z.infer<typeof insertWishlistSchema>;
export type PriceAlert = typeof priceAlerts.$inferSelect;
export type InsertPriceAlert = z.infer<typeof insertPriceAlertSchema>;
export type UserInteraction = typeof userInteractions.$inferSelect;
export type InsertUserInteraction = z.infer<typeof insertUserInteractionSchema>;
export type OutfitSuggestion = typeof outfitSuggestions.$inferSelect;
export type InsertOutfitSuggestion = z.infer<typeof insertOutfitSuggestionSchema>;
export type UserPurchaseHistory = typeof userPurchaseHistory.$inferSelect;
export type PriceHistoryLog = typeof priceHistoryLog.$inferSelect;
export type AIRecommendation = typeof aiRecommendations.$inferSelect;

// Advertising and monetization types
export type AdvertisingCampaign = typeof advertisingCampaigns.$inferSelect;
export type InsertAdvertisingCampaign = z.infer<typeof insertAdvertisingCampaignSchema>;
export type AffiliateProgram = typeof affiliatePrograms.$inferSelect;
export type InsertAffiliateProgram = z.infer<typeof insertAffiliateProgramSchema>;
export type AffiliateTransaction = typeof affiliateTransactions.$inferSelect;
export type InsertAffiliateTransaction = z.infer<typeof insertAffiliateTransactionSchema>;
export type PremiumSubscription = typeof premiumSubscriptions.$inferSelect;
export type InsertPremiumSubscription = z.infer<typeof insertPremiumSubscriptionSchema>;
export type AdPlacement = typeof adPlacements.$inferSelect;
export type InsertAdPlacement = z.infer<typeof insertAdPlacementSchema>;
export type SponsoredContent = typeof sponsoredContent.$inferSelect;
export type InsertSponsoredContent = z.infer<typeof insertSponsoredContentSchema>;
export type RevenueAnalytics = typeof revenueAnalytics.$inferSelect;
export type InsertRevenueAnalytics = z.infer<typeof insertRevenueAnalyticsSchema>;

// Enhanced types for API responses
export type ProductWithDetails = Product & {
  brand: Brand;
  category: Category;
  retailers: (ProductRetailer & { retailer: Retailer })[];
  minPrice: string;
  maxPrice: string;
  isWishlisted?: boolean;
  hasPriceAlert?: boolean;
  priceHistory?: Array<{ price: string; date: string }>;
  recommendationScore?: number;
  similarProducts?: ProductWithDetails[];
};

export type OutfitWithProducts = OutfitSuggestion & {
  products: ProductWithDetails[];
};

export type UserProfile = User & {
  purchaseHistory?: UserPurchaseHistory[];
  wishlistCount?: number;
  priceAlertsCount?: number;
  outfitsCount?: number;
  styleProfile?: {
    topBrands: string[];
    favoriteCategories: string[];
    averageSpend: number;
    preferredColors: string[];
  };
};

export type SearchFilters = {
  query?: string;
  brandIds?: number[];
  categoryIds?: number[];
  categorySlug?: string;
  gender?: string;
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  sizes?: string[];
  isNew?: boolean;
  isTrending?: boolean;
  onSale?: boolean;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'recommended';
  page?: number;
  limit?: number;
};

export type AIRecommendationRequest = {
  userId?: string;
  productId?: number;
  occasion?: string;
  season?: string;
  budget?: { min: number; max: number };
  includeOutfits?: boolean;
};

// Wholesale bulk purchasing tables
export const wholesaleAgreements = pgTable("wholesale_agreements", {
  id: serial("id").primaryKey(),
  brandId: integer("brand_id").notNull(),
  retailerId: integer("retailer_id"),
  agreementName: text("agreement_name").notNull(),
  status: text("status").notNull().default("active"), // active, inactive, pending
  minimumOrderQuantity: integer("minimum_order_quantity").notNull().default(10),
  minimumOrderValue: decimal("minimum_order_value", { precision: 10, scale: 2 }).notNull(),
  paymentTerms: text("payment_terms").notNull().default("net_30"), // net_30, net_60, prepaid, credit_card
  shippingTerms: text("shipping_terms").notNull().default("fob"), // fob, delivered, pickup
  discountPercentage: decimal("discount_percentage", { precision: 5, scale: 2 }).notNull().default("0"),
  volumeDiscounts: json("volume_discounts").$type<Array<{
    quantity: number;
    discount: number;
    description: string;
  }>>().default([]),
  allowedCategories: json("allowed_categories").$type<string[]>().default([]),
  excludedProducts: json("excluded_products").$type<number[]>().default([]),
  seasonalDiscounts: json("seasonal_discounts").$type<Array<{
    season: string;
    startDate: string;
    endDate: string;
    discount: number;
  }>>().default([]),
  contractStartDate: timestamp("contract_start_date").notNull(),
  contractEndDate: timestamp("contract_end_date"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const wholesaleOrders = pgTable("wholesale_orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  buyerId: varchar("buyer_id").notNull(),
  agreementId: integer("agreement_id").notNull(),
  brandId: integer("brand_id").notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, processing, shipped, delivered, cancelled
  totalQuantity: integer("total_quantity").notNull(),
  subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
  discountAmount: decimal("discount_amount", { precision: 12, scale: 2 }).default("0"),
  shippingCost: decimal("shipping_cost", { precision: 12, scale: 2 }).default("0"),
  taxAmount: decimal("tax_amount", { precision: 12, scale: 2 }).default("0"),
  totalAmount: decimal("total_amount", { precision: 12, scale: 2 }).notNull(),
  paymentStatus: text("payment_status").notNull().default("pending"), // pending, paid, partial, overdue
  paymentMethod: text("payment_method"), // credit_card, bank_transfer, net_terms, crypto
  shippingAddress: json("shipping_address").$type<{
    company: string;
    address1: string;
    address2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone?: string;
  }>().notNull(),
  billingAddress: json("billing_address").$type<{
    company: string;
    address1: string;
    address2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone?: string;
  }>().notNull(),
  requestedDeliveryDate: timestamp("requested_delivery_date"),
  estimatedShipDate: timestamp("estimated_ship_date"),
  actualShipDate: timestamp("actual_ship_date"),
  trackingNumber: text("tracking_number"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const wholesaleOrderItems = pgTable("wholesale_order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  discountPercentage: decimal("discount_percentage", { precision: 5, scale: 2 }).default("0"),
  lineTotal: decimal("line_total", { precision: 12, scale: 2 }).notNull(),
  size: text("size"),
  color: text("color"),
  sku: text("sku"),
  notes: text("notes"),
});

export const wholesalePricing = pgTable("wholesale_pricing", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  agreementId: integer("agreement_id").notNull(),
  tierName: text("tier_name").notNull(), // standard, silver, gold, platinum
  minimumQuantity: integer("minimum_quantity").notNull(),
  maximumQuantity: integer("maximum_quantity"),
  wholesalePrice: decimal("wholesale_price", { precision: 10, scale: 2 }).notNull(),
  retailPrice: decimal("retail_price", { precision: 10, scale: 2 }).notNull(),
  discountPercentage: decimal("discount_percentage", { precision: 5, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
  effectiveDate: timestamp("effective_date").notNull(),
  expirationDate: timestamp("expiration_date"),
});

// Insert schemas for wholesale tables
export const insertWholesaleAgreementSchema = createInsertSchema(wholesaleAgreements).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWholesaleOrderSchema = createInsertSchema(wholesaleOrders).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWholesaleOrderItemSchema = createInsertSchema(wholesaleOrderItems).omit({ id: true });
export const insertWholesalePricingSchema = createInsertSchema(wholesalePricing).omit({ id: true });

// Types for wholesale tables
export type WholesaleAgreement = typeof wholesaleAgreements.$inferSelect;
export type InsertWholesaleAgreement = z.infer<typeof insertWholesaleAgreementSchema>;
export type WholesaleOrder = typeof wholesaleOrders.$inferSelect;
export type InsertWholesaleOrder = z.infer<typeof insertWholesaleOrderSchema>;
export type WholesaleOrderItem = typeof wholesaleOrderItems.$inferSelect;
export type InsertWholesaleOrderItem = z.infer<typeof insertWholesaleOrderItemSchema>;
export type WholesalePricing = typeof wholesalePricing.$inferSelect;
export type InsertWholesalePricing = z.infer<typeof insertWholesalePricingSchema>;

// Enhanced types for wholesale API responses
export type WholesaleAgreementWithDetails = WholesaleAgreement & {
  brand: Brand;
  retailer?: Retailer;
  activePricingTiers: WholesalePricing[];
  orderHistory: WholesaleOrder[];
};

export type WholesaleOrderWithDetails = WholesaleOrder & {
  agreement: WholesaleAgreement;
  brand: Brand;
  items: (WholesaleOrderItem & { product: Product })[];
  buyer: User;
};

export type WholesaleQuoteRequest = {
  brandId: number;
  items: Array<{
    productId: number;
    quantity: number;
    size?: string;
    color?: string;
  }>;
  requestedDeliveryDate?: string;
  shippingAddress: {
    company: string;
    address1: string;
    address2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone?: string;
  };
  notes?: string;
};

// Creative Director Portfolio schemas
export const creativeDirectorProfiles = pgTable("creative_director_profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).references(() => users.id).unique().notNull(),
  name: text("name").notNull(),
  portfolio_url: text("portfolio_url"),
  bio: text("bio"),
  specialties: text("specialties").array(),
  years_experience: integer("years_experience"),
  location: text("location"),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const creativeSubmissions = pgTable("creative_submissions", {
  id: serial("id").primaryKey(),
  directorId: integer("director_id").references(() => creativeDirectorProfiles.id).notNull(),
  title: text("title").notNull(),
  type: text("type").notNull(), // 'video', 'design', 'campaign'
  description: text("description").notNull(),
  video_url: text("video_url"),
  design_urls: text("design_urls").array(),
  target_brands: text("target_brands").array(),
  campaign_budget: text("campaign_budget"),
  duration: text("duration"),
  status: text("status").default("pending"), // pending, reviewed, shortlisted, hired
  views: integer("views").default(0),
  likes: integer("likes").default(0),
  brandInterest: text("brand_interest").array(), // brands that showed interest
  createdAt: timestamp("created_at").defaultNow(),
});

export const brandReviews = pgTable("brand_reviews", {
  id: serial("id").primaryKey(),
  submissionId: integer("submission_id").references(() => creativeSubmissions.id).notNull(),
  brandId: integer("brand_id").references(() => brands.id).notNull(),
  reviewerName: text("reviewer_name"),
  rating: integer("rating"),
  feedback: text("feedback"),
  interested: boolean("interested").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas for creative director tables
export const insertCreativeDirectorProfileSchema = createInsertSchema(creativeDirectorProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export const insertCreativeSubmissionSchema = createInsertSchema(creativeSubmissions).omit({ id: true, createdAt: true });
export const insertBrandReviewSchema = createInsertSchema(brandReviews).omit({ id: true, createdAt: true });

// Types for creative director tables
export type CreativeDirectorProfile = typeof creativeDirectorProfiles.$inferSelect;
export type InsertCreativeDirectorProfile = z.infer<typeof insertCreativeDirectorProfileSchema>;
export type CreativeSubmission = typeof creativeSubmissions.$inferSelect;
export type InsertCreativeSubmission = z.infer<typeof insertCreativeSubmissionSchema>;
export type BrandReview = typeof brandReviews.$inferSelect;
export type InsertBrandReview = z.infer<typeof insertBrandReviewSchema>;

// Creator Profile and Content Tables
export const creatorProfiles = pgTable('creator_profiles', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  userId: text('user_id').references(() => users.id).notNull(),
  username: varchar('username', { length: 50 }).unique().notNull(),
  displayName: varchar('display_name', { length: 100 }).notNull(),
  bio: text('bio'),
  profileImageUrl: text('profile_image_url'),
  coverImageUrl: text('cover_image_url'),
  isVerified: boolean('is_verified').default(false),
  followersCount: integer('followers_count').default(0),
  followingCount: integer('following_count').default(0),
  postsCount: integer('posts_count').default(0),
  tokenAddress: text('token_address'),
  tokenSymbol: varchar('token_symbol', { length: 10 }),
  tokenName: varchar('token_name', { length: 100 }),
  walletAddress: text('wallet_address'),
  totalEarnings: real('total_earnings').default(0),
  charityWalletAddress: text('charity_wallet_address'),
  charityName: varchar('charity_name', { length: 200 }),
  charityPercentage: integer('charity_percentage').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const creatorPosts = pgTable('creator_posts', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  type: varchar('type', { length: 20 }).notNull(), // 'image', 'video', 'reel', 'story'
  title: varchar('title', { length: 200 }),
  description: text('description'),
  mediaUrls: text('media_urls').array(),
  thumbnailUrl: text('thumbnail_url'),
  likesCount: integer('likes_count').default(0),
  commentsCount: integer('comments_count').default(0),
  sharesCount: integer('shares_count').default(0),
  viewsCount: integer('views_count').default(0),
  isMonetized: boolean('is_monetized').default(false),
  price: real('price'),
  nftTokenId: text('nft_token_id'),
  nftContractAddress: text('nft_contract_address'),
  shoppableProducts: jsonb('shoppable_products'), // Array of product IDs and positions
  challengeId: text('challenge_id'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const creatorFollowers = pgTable('creator_followers', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  followerId: text('follower_id').references(() => users.id).notNull(),
  isTokenHolder: boolean('is_token_holder').default(false),
  tokenBalance: real('token_balance').default(0),
  tier: varchar('tier', { length: 20 }), // 'bronze', 'silver', 'gold', 'platinum'
  followedAt: timestamp('followed_at').defaultNow()
});

export const creatorTokens = pgTable('creator_tokens', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  tokenAddress: text('token_address').notNull().unique(),
  tokenSymbol: varchar('token_symbol', { length: 10 }).notNull(),
  tokenName: varchar('token_name', { length: 100 }).notNull(),
  totalSupply: real('total_supply').notNull(),
  currentPrice: real('current_price').notNull(),
  marketCap: real('market_cap').notNull(),
  holdersCount: integer('holders_count').default(0),
  transactionsCount: integer('transactions_count').default(0),
  createdAt: timestamp('created_at').defaultNow()
});

export const tokenTransactions = pgTable('token_transactions', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  tokenId: text('token_id').references(() => creatorTokens.id).notNull(),
  fromUserId: text('from_user_id').references(() => users.id),
  toUserId: text('to_user_id').references(() => users.id),
  type: varchar('type', { length: 20 }).notNull(), // 'buy', 'sell', 'gift', 'reward'
  amount: real('amount').notNull(),
  price: real('price').notNull(),
  totalValue: real('total_value').notNull(),
  transactionHash: text('transaction_hash'),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorRewards = pgTable('creator_rewards', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  type: varchar('type', { length: 50 }).notNull(), // 'discount', 'exclusive_content', 'merchandise', 'experience'
  requiredTokenAmount: real('required_token_amount').notNull(),
  discountPercentage: integer('discount_percentage'),
  expiresAt: timestamp('expires_at'),
  maxRedemptions: integer('max_redemptions'),
  currentRedemptions: integer('current_redemptions').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorShops = pgTable('creator_shops', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  shopName: varchar('shop_name', { length: 100 }).notNull(),
  description: text('description'),
  isActive: boolean('is_active').default(true),
  totalSales: integer('total_sales').default(0),
  totalRevenue: real('total_revenue').default(0),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorProducts = pgTable('creator_products', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  shopId: text('shop_id').references(() => creatorShops.id).notNull(),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  name: varchar('name', { length: 200 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 50 }).notNull(),
  price: real('price').notNull(),
  tokenPrice: real('token_price'), // Price in creator tokens
  images: text('images').array(),
  sizes: text('sizes').array(),
  colors: text('colors').array(),
  stock: integer('stock').default(0),
  soldCount: integer('sold_count').default(0),
  isNft: boolean('is_nft').default(false),
  nftTokenId: text('nft_token_id'),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorFundraisers = pgTable('creator_fundraisers', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  category: varchar('category', { length: 50 }).notNull(), // 'startup', 'product', 'charity', 'creative'
  goalAmount: real('goal_amount').notNull(),
  currentAmount: real('current_amount').default(0),
  backerCount: integer('backer_count').default(0),
  endDate: timestamp('end_date').notNull(),
  rewardTiers: jsonb('reward_tiers'), // Array of rewards for different contribution levels
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorChatRooms = pgTable('creator_chat_rooms', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  isTokenGated: boolean('is_token_gated').default(false),
  requiredTokenAmount: real('required_token_amount'),
  memberCount: integer('member_count').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

export const creatorChallenges = pgTable('creator_challenges', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  description: text('description'),
  hashtag: varchar('hashtag', { length: 50 }).notNull(),
  rules: text('rules'),
  prizes: jsonb('prizes'), // Array of prizes and rewards
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  participantCount: integer('participant_count').default(0),
  viewsCount: integer('views_count').default(0),
  isSponsored: boolean('is_sponsored').default(false),
  sponsorBrandId: integer('sponsor_brand_id').references(() => brands.id),
  createdAt: timestamp('created_at').defaultNow()
});

export const postInteractions = pgTable('post_interactions', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  postId: text('post_id').references(() => creatorPosts.id).notNull(),
  userId: text('user_id').references(() => users.id).notNull(),
  type: varchar('type', { length: 20 }).notNull(), // 'like', 'comment', 'share', 'save'
  comment: text('comment'),
  createdAt: timestamp('created_at').defaultNow()
});

export const charityDonations = pgTable('charity_donations', {
  id: text('id').primaryKey().default(sql`gen_random_uuid()`),
  creatorId: text('creator_id').references(() => creatorProfiles.id).notNull(),
  donorId: text('donor_id').references(() => users.id).notNull(),
  charityName: varchar('charity_name', { length: 200 }).notNull(),
  amount: real('amount').notNull(),
  tokenAmount: real('token_amount'),
  transactionHash: text('transaction_hash'),
  message: text('message'),
  isAnonymous: boolean('is_anonymous').default(false),
  createdAt: timestamp('created_at').defaultNow()
});

// Insert schemas for creator tables
export const insertCreatorProfileSchema = createInsertSchema(creatorProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export const insertCreatorPostSchema = createInsertSchema(creatorPosts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertCreatorFollowerSchema = createInsertSchema(creatorFollowers).omit({ id: true, followedAt: true });
export const insertCreatorTokenSchema = createInsertSchema(creatorTokens).omit({ id: true, createdAt: true });
export const insertTokenTransactionSchema = createInsertSchema(tokenTransactions).omit({ id: true, createdAt: true });
export const insertCreatorRewardSchema = createInsertSchema(creatorRewards).omit({ id: true, createdAt: true });
export const insertCreatorShopSchema = createInsertSchema(creatorShops).omit({ id: true, createdAt: true });
export const insertCreatorProductSchema = createInsertSchema(creatorProducts).omit({ id: true, createdAt: true });
export const insertCreatorFundraiserSchema = createInsertSchema(creatorFundraisers).omit({ id: true, createdAt: true });
export const insertCreatorChatRoomSchema = createInsertSchema(creatorChatRooms).omit({ id: true, createdAt: true });
export const insertCreatorChallengeSchema = createInsertSchema(creatorChallenges).omit({ id: true, createdAt: true });
export const insertPostInteractionSchema = createInsertSchema(postInteractions).omit({ id: true, createdAt: true });
export const insertCharityDonationSchema = createInsertSchema(charityDonations).omit({ id: true, createdAt: true });

// Types for creator tables
export type CreatorProfile = typeof creatorProfiles.$inferSelect;
export type InsertCreatorProfile = z.infer<typeof insertCreatorProfileSchema>;
export type CreatorPost = typeof creatorPosts.$inferSelect;
export type InsertCreatorPost = z.infer<typeof insertCreatorPostSchema>;
export type CreatorFollower = typeof creatorFollowers.$inferSelect;
export type InsertCreatorFollower = z.infer<typeof insertCreatorFollowerSchema>;
export type CreatorToken = typeof creatorTokens.$inferSelect;
export type InsertCreatorToken = z.infer<typeof insertCreatorTokenSchema>;
export type TokenTransaction = typeof tokenTransactions.$inferSelect;
export type InsertTokenTransaction = z.infer<typeof insertTokenTransactionSchema>;
export type CreatorReward = typeof creatorRewards.$inferSelect;
export type InsertCreatorReward = z.infer<typeof insertCreatorRewardSchema>;
export type CreatorShop = typeof creatorShops.$inferSelect;
export type InsertCreatorShop = z.infer<typeof insertCreatorShopSchema>;
export type CreatorProduct = typeof creatorProducts.$inferSelect;
export type InsertCreatorProduct = z.infer<typeof insertCreatorProductSchema>;
export type CreatorFundraiser = typeof creatorFundraisers.$inferSelect;
export type InsertCreatorFundraiser = z.infer<typeof insertCreatorFundraiserSchema>;
export type CreatorChatRoom = typeof creatorChatRooms.$inferSelect;
export type InsertCreatorChatRoom = z.infer<typeof insertCreatorChatRoomSchema>;
export type CreatorChallenge = typeof creatorChallenges.$inferSelect;
export type InsertCreatorChallenge = z.infer<typeof insertCreatorChallengeSchema>;
export type PostInteraction = typeof postInteractions.$inferSelect;
export type InsertPostInteraction = z.infer<typeof insertPostInteractionSchema>;
export type CharityDonation = typeof charityDonations.$inferSelect;
export type InsertCharityDonation = z.infer<typeof insertCharityDonationSchema>;

// Product reservation tables for pre-order functionality
export const productReservations = pgTable("product_reservations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  productId: integer("product_id").notNull(),
  brandId: integer("brand_id").notNull(),
  reservationType: text("reservation_type").notNull(), // pre_order, early_access, limited_release
  status: text("status").notNull().default("active"), // active, confirmed, cancelled, fulfilled
  reservationDate: timestamp("reservation_date").defaultNow(),
  releaseDate: timestamp("release_date").notNull(),
  notifyDate: timestamp("notify_date"), // when to notify user about release
  quantity: integer("quantity").notNull().default(1),
  reservationFee: decimal("reservation_fee", { precision: 10, scale: 2 }).default("0"),
  estimatedPrice: decimal("estimated_price", { precision: 10, scale: 2 }),
  actualPrice: decimal("actual_price", { precision: 10, scale: 2 }),
  size: text("size"),
  color: text("color"),
  preferredRetailer: integer("preferred_retailer_id"),
  paymentMethod: text("payment_method"), // hold, partial, full
  depositAmount: decimal("deposit_amount", { precision: 10, scale: 2 }).default("0"),
  priorityLevel: integer("priority_level").default(1), // 1=highest, 5=lowest
  notificationPreferences: json("notification_preferences").$type<{
    email?: boolean;
    sms?: boolean;
    push?: boolean;
    channels?: string[];
  }>().default({}),
  specialRequests: text("special_requests"),
  metadata: json("metadata").$type<{
    brandTier?: string;
    loyaltyStatus?: string;
    waitlistPosition?: number;
    referralCode?: string;
  }>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const preOrderProducts = pgTable("pre_order_products", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  brandId: integer("brand_id").notNull(),
  preOrderType: text("pre_order_type").notNull(), // upcoming_release, limited_edition, seasonal_collection
  status: text("status").notNull().default("announced"), // announced, accepting_orders, sold_out, released
  title: text("title").notNull(),
  description: text("description"),
  teaserImages: json("teaser_images").$type<string[]>().default([]),
  releaseDate: timestamp("release_date").notNull(),
  preOrderStartDate: timestamp("pre_order_start_date").notNull(),
  preOrderEndDate: timestamp("pre_order_end_date"),
  estimatedPrice: decimal("estimated_price", { precision: 10, scale: 2 }),
  reservationFee: decimal("reservation_fee", { precision: 10, scale: 2 }).default("0"),
  maxReservations: integer("max_reservations"),
  currentReservations: integer("current_reservations").default(0),
  availableSizes: json("available_sizes").$type<string[]>().default([]),
  availableColors: json("available_colors").$type<string[]>().default([]),
  exclusiveFeatures: json("exclusive_features").$type<string[]>().default([]),
  collaborationDetails: json("collaboration_details").$type<{
    collaborator?: string;
    collectionName?: string;
    specialEdition?: boolean;
  }>(),
  marketingAssets: json("marketing_assets").$type<{
    videoUrl?: string;
    lookbookImages?: string[];
    campaignImages?: string[];
  }>().default({}),
  celebrityEndorsements: json("celebrity_endorsements").$type<string[]>().default([]),
  fashionWeekFeature: boolean("fashion_week_feature").default(false),
  influencerPreviews: json("influencer_previews").$type<Array<{
    influencerId: string;
    previewDate: string;
    platform: string;
  }>>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const brandFollowers = pgTable("brand_followers", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  brandId: integer("brand_id").notNull(),
  followDate: timestamp("follow_date").defaultNow(),
  notificationLevel: text("notification_level").default("all"), // all, releases_only, major_events, off
  vipStatus: boolean("vip_status").default(false),
  loyaltyTier: text("loyalty_tier").default("standard"), // standard, silver, gold, platinum, elite
  totalSpent: decimal("total_spent", { precision: 12, scale: 2 }).default("0"),
  preOrderPriority: integer("pre_order_priority").default(3), // 1=highest, 5=lowest
});

export const reservationNotifications = pgTable("reservation_notifications", {
  id: serial("id").primaryKey(),
  reservationId: integer("reservation_id").notNull(),
  userId: varchar("user_id").notNull(),
  notificationType: text("notification_type").notNull(), // release_reminder, price_update, availability_alert
  scheduledDate: timestamp("scheduled_date").notNull(),
  sentDate: timestamp("sent_date"),
  status: text("status").default("pending"), // pending, sent, failed
  message: text("message"),
  channels: json("channels").$type<string[]>().default([]),
  metadata: json("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas for reservation tables
export const insertProductReservationSchema = createInsertSchema(productReservations).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPreOrderProductSchema = createInsertSchema(preOrderProducts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBrandFollowerSchema = createInsertSchema(brandFollowers).omit({ id: true, followDate: true });
export const insertReservationNotificationSchema = createInsertSchema(reservationNotifications).omit({ id: true, createdAt: true });

// Types for reservation tables
export type ProductReservation = typeof productReservations.$inferSelect;
export type InsertProductReservation = z.infer<typeof insertProductReservationSchema>;
export type PreOrderProduct = typeof preOrderProducts.$inferSelect;
export type InsertPreOrderProduct = z.infer<typeof insertPreOrderProductSchema>;
export type BrandFollower = typeof brandFollowers.$inferSelect;
export type InsertBrandFollower = z.infer<typeof insertBrandFollowerSchema>;
export type ReservationNotification = typeof reservationNotifications.$inferSelect;
export type InsertReservationNotification = z.infer<typeof insertReservationNotificationSchema>;

// ================================
// PODCAST PLATFORM SCHEMA
// ================================

// Podcast categories
export const podcastCategories = pgTable("podcast_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  image: text("image"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Main podcasts table
export const podcasts = pgTable("podcasts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  host: text("host").notNull(),
  coHosts: json("co_hosts").$type<string[]>().default([]),
  description: text("description"),
  categoryId: integer("category_id").notNull(),
  coverImage: text("cover_image"),
  bannerImage: text("banner_image"),
  isVerified: boolean("is_verified").default(false),
  isPremium: boolean("is_premium").default(false),
  isActive: boolean("is_active").default(true),
  episodeCount: integer("episode_count").default(0),
  subscribers: integer("subscribers").default(0),
  totalListens: integer("total_listens").default(0),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  ratingCount: integer("rating_count").default(0),
  language: text("language").default("en"),
  country: text("country").default("US"),
  updateFrequency: text("update_frequency").default("Weekly"), // Daily, Weekly, Biweekly, Monthly, Irregular
  website: text("website"),
  socialMedia: json("social_media").$type<{
    instagram?: string;
    twitter?: string;
    youtube?: string;
    spotify?: string;
    apple?: string;
  }>().default({}),
  tags: json("tags").$type<string[]>().default([]),
  network: text("network"),
  sponsors: json("sponsors").$type<string[]>().default([]),
  achievements: json("achievements").$type<string[]>().default([]),
  specialFeatures: json("special_features").$type<string[]>().default([]),
  monetization: json("monetization").$type<{
    totalRevenue?: number;
    subscribers?: number;
    premiumSubscribers?: number;
    adRevenue?: number;
    sponsorshipDeals?: number;
  }>().default({}),
  artworkData: json("artwork_data").$type<{
    imageResolutionStatus?: 'unverified' | 'verified' | 'failed' | 'processing';
    imageSource?: 'itunes' | 'rss' | 'manual' | 'fallback';
    sourceId?: string;
    rssUrl?: string;
    lastVerifiedAt?: string;
    canonicalImageUrl?: string;
    confidenceScore?: number;
    backupImageUrls?: string[];
    originalImageUrl?: string;
  }>(),
  rssUrl: text("rss_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  lastEpisodeDate: timestamp("last_episode_date"),
  createdBy: varchar("created_by"), // User ID who uploaded/created
});

// Podcast episodes
export const podcastEpisodes = pgTable("podcast_episodes", {
  id: serial("id").primaryKey(),
  podcastId: integer("podcast_id").notNull(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  guest: text("guest"),
  duration: text("duration"), // Format: "HH:MM:SS"
  durationSeconds: integer("duration_seconds"), // For calculations
  releaseDate: timestamp("release_date").defaultNow(),
  audioUrl: text("audio_url").notNull(),
  transcript: text("transcript"),
  coverImage: text("cover_image"),
  listens: integer("listens").default(0),
  likes: integer("likes").default(0),
  comments: integer("comments").default(0),
  shares: integer("shares").default(0),
  saves: integer("saves").default(0),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  ratingCount: integer("rating_count").default(0),
  isExclusive: boolean("is_exclusive").default(false),
  isPremium: boolean("is_premium").default(false),
  isLive: boolean("is_live").default(false),
  isActive: boolean("is_active").default(true),
  ageRating: text("age_rating").default("G"), // G, PG, PG-13, R
  language: text("language").default("en"),
  subtitles: json("subtitles").$type<string[]>().default([]),
  quality: text("quality").default("Standard"), // Standard, High, Lossless
  seasonNumber: integer("season_number"),
  episodeNumber: integer("episode_number"),
  seriesId: text("series_id"),
  chapters: json("chapters").$type<Array<{
    title: string;
    timestamp: string;
    description: string;
  }>>().default([]),
  engagement: json("engagement").$type<{
    averageListenTime?: number;
    completionRate?: number;
    retentionRate?: number;
    engagementScore?: number;
  }>().default({}),
  monetization: json("monetization").$type<{
    revenue?: number;
    sponsoredBy?: string[];
    advertisers?: string[];
    affiliateLinks?: string[];
  }>().default({}),
  analytics: json("analytics").$type<{
    demographics?: {
      ageGroups?: Record<string, number>;
      genderSplit?: Record<string, number>;
      topCountries?: Record<string, number>;
    };
    listenHistory?: Array<{
      date: string;
      listens: number;
      listenTime: number;
    }>;
  }>().default({}),
  fashionItems: json("fashion_items").$type<Array<{
    brand: string;
    item: string;
    price?: number;
    link?: string;
    timestamp: string;
  }>>().default([]),
  relatedEpisodes: json("related_episodes").$type<string[]>().default([]),
  playlistIds: json("playlist_ids").$type<string[]>().default([]),
  aiGeneratedSummary: text("ai_generated_summary"),
  tags: json("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  uploadedBy: varchar("uploaded_by"), // User ID who uploaded
});

// Podcast playlists
export const podcastPlaylists = pgTable("podcast_playlists", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  creatorId: varchar("creator_id").notNull(),
  episodeIds: json("episode_ids").$type<number[]>().default([]),
  episodeCount: integer("episode_count").default(0),
  totalDuration: text("total_duration").default("00:00:00"),
  privacy: text("privacy").default("public"), // public, unlisted, private
  categoryId: integer("category_id"),
  tags: json("tags").$type<string[]>().default([]),
  coverImage: text("cover_image"),
  listens: integer("listens").default(0),
  likes: integer("likes").default(0),
  saves: integer("saves").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User interactions with episodes
export const podcastLikes = pgTable("podcast_likes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  episodeId: integer("episode_id").notNull(),
  likedAt: timestamp("liked_at").defaultNow(),
});

export const podcastSaves = pgTable("podcast_saves", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  episodeId: integer("episode_id").notNull(),
  savedAt: timestamp("saved_at").defaultNow(),
});

export const podcastComments = pgTable("podcast_comments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  episodeId: integer("episode_id").notNull(),
  content: text("content").notNull(),
  parentCommentId: integer("parent_comment_id"), // For replies
  likes: integer("likes").default(0),
  replies: integer("replies").default(0),
  isEdited: boolean("is_edited").default(false),
  isHidden: boolean("is_hidden").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const podcastListens = pgTable("podcast_listens", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  episodeId: integer("episode_id").notNull(),
  podcastId: integer("podcast_id").notNull(),
  listenDate: timestamp("listen_date").defaultNow(),
  duration: integer("duration_seconds"), // How long they listened in seconds
  completed: boolean("completed").default(false),
  progress: decimal("progress", { precision: 5, scale: 2 }).default("0"), // Percentage 0-100
  deviceType: text("device_type"), // mobile, desktop, tablet
  platform: text("platform"), // web, ios, android
  location: text("location"), // Country/region
});

// Live podcast shows
export const liveShows = pgTable("live_shows", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  hostId: varchar("host_id").notNull(),
  podcastId: integer("podcast_id"),
  coverImage: text("cover_image"),
  streamUrl: text("stream_url"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  scheduledEnd: timestamp("scheduled_end"),
  listeners: integer("listeners").default(0),
  maxListeners: integer("max_listeners").default(0),
  categoryId: integer("category_id"),
  tags: json("tags").$type<string[]>().default([]),
  isPremium: boolean("is_premium").default(false),
  hasChat: boolean("has_chat").default(true),
  language: text("language").default("en"),
  guestList: json("guest_list").$type<string[]>().default([]),
  status: text("status").default("scheduled"), // scheduled, live, ended, cancelled
  recording: text("recording_url"), // URL to recorded version
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Podcast subscriptions
export const podcastSubscriptions = pgTable("podcast_subscriptions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  podcastId: integer("podcast_id").notNull(),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  notificationsEnabled: boolean("notifications_enabled").default(true),
  autoDownload: boolean("auto_download").default(false),
});

// Podcast uploads tracking
export const podcastUploads = pgTable("podcast_uploads", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  podcastId: integer("podcast_id"),
  episodeId: integer("episode_id"),
  fileName: text("file_name").notNull(),
  originalFileName: text("original_file_name").notNull(),
  fileSize: integer("file_size"), // In bytes
  mimeType: text("mime_type"),
  uploadStatus: text("upload_status").default("uploading"), // uploading, processing, completed, failed
  uploadProgress: decimal("upload_progress", { precision: 5, scale: 2 }).default("0"), // 0-100
  storageUrl: text("storage_url"),
  duration: integer("duration_seconds"),
  processingLogs: json("processing_logs").$type<string[]>().default([]),
  metadata: json("metadata").$type<{
    bitrate?: string;
    sampleRate?: string;
    channels?: number;
    format?: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert schemas for podcast tables
export const insertPodcastCategorySchema = createInsertSchema(podcastCategories).omit({ id: true, createdAt: true });
export const insertPodcastSchema = createInsertSchema(podcasts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPodcastEpisodeSchema = createInsertSchema(podcastEpisodes).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPodcastPlaylistSchema = createInsertSchema(podcastPlaylists).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPodcastLikeSchema = createInsertSchema(podcastLikes).omit({ id: true, likedAt: true });
export const insertPodcastSaveSchema = createInsertSchema(podcastSaves).omit({ id: true, savedAt: true });
export const insertPodcastCommentSchema = createInsertSchema(podcastComments).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPodcastListenSchema = createInsertSchema(podcastListens).omit({ id: true, listenDate: true });
export const insertLiveShowSchema = createInsertSchema(liveShows).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPodcastSubscriptionSchema = createInsertSchema(podcastSubscriptions).omit({ id: true, subscribedAt: true });
export const insertPodcastUploadSchema = createInsertSchema(podcastUploads).omit({ id: true, createdAt: true, updatedAt: true });

// Types for podcast tables
export type PodcastCategory = typeof podcastCategories.$inferSelect;
export type InsertPodcastCategory = z.infer<typeof insertPodcastCategorySchema>;
export type Podcast = typeof podcasts.$inferSelect;
export type InsertPodcast = z.infer<typeof insertPodcastSchema>;
export type PodcastEpisode = typeof podcastEpisodes.$inferSelect;
export type InsertPodcastEpisode = z.infer<typeof insertPodcastEpisodeSchema>;
export type PodcastPlaylist = typeof podcastPlaylists.$inferSelect;
export type InsertPodcastPlaylist = z.infer<typeof insertPodcastPlaylistSchema>;
export type PodcastLike = typeof podcastLikes.$inferSelect;
export type InsertPodcastLike = z.infer<typeof insertPodcastLikeSchema>;
export type PodcastSave = typeof podcastSaves.$inferSelect;
export type InsertPodcastSave = z.infer<typeof insertPodcastSaveSchema>;
export type PodcastComment = typeof podcastComments.$inferSelect;
export type InsertPodcastComment = z.infer<typeof insertPodcastCommentSchema>;
export type PodcastListen = typeof podcastListens.$inferSelect;
export type InsertPodcastListen = z.infer<typeof insertPodcastListenSchema>;
export type LiveShow = typeof liveShows.$inferSelect;
export type InsertLiveShow = z.infer<typeof insertLiveShowSchema>;
export type PodcastSubscription = typeof podcastSubscriptions.$inferSelect;
export type InsertPodcastSubscription = z.infer<typeof insertPodcastSubscriptionSchema>;
export type PodcastUpload = typeof podcastUploads.$inferSelect;
export type InsertPodcastUpload = z.infer<typeof insertPodcastUploadSchema>;
