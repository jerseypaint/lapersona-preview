import { pgTable, text, serial, integer, boolean, decimal, timestamp, json, varchar, index } from "drizzle-orm/pg-core";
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
