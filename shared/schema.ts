import { pgTable, text, serial, integer, boolean, decimal, timestamp, json, varchar, index, real } from "drizzle-orm/pg-core";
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
  images: json("images").$type<string[]>().default([]),
  colors: json("colors").$type<string[]>().default([]),
  sizes: json("sizes").$type<string[]>().default([]),
  gender: text("gender"),
  isNew: boolean("is_new").default(false),
  isTrending: boolean("is_trending").default(false),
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
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  originalPrice: decimal("original_price", { precision: 10, scale: 2 }),
  isOnSale: boolean("is_on_sale").default(false),
  inStock: boolean("in_stock").default(true),
  url: text("url").notNull(),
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
