import { 
  Brand, InsertBrand, 
  Retailer, InsertRetailer,
  Category, InsertCategory,
  Product, InsertProduct, ProductWithDetails,
  ProductRetailer, InsertProductRetailer,
  User, InsertUser, UpsertUser,
  Wishlist, InsertWishlist,
  PriceAlert, InsertPriceAlert,
  UserInteraction, InsertUserInteraction,
  OutfitSuggestion, InsertOutfitSuggestion, OutfitWithProducts,
  UserPurchaseHistory, UserProfile,
  SearchFilters, AIRecommendationRequest,
  // Creator imports
  CreatorProfile, InsertCreatorProfile,
  CreatorPost, InsertCreatorPost,
  CreatorFollower, InsertCreatorFollower,
  CreatorToken, InsertCreatorToken,
  TokenTransaction, InsertTokenTransaction,
  CreatorReward, InsertCreatorReward,
  CreatorShop, InsertCreatorShop,
  CreatorProduct, InsertCreatorProduct,
  CreatorFundraiser, InsertCreatorFundraiser,
  CreatorChatRoom, InsertCreatorChatRoom,
  CreatorChallenge, InsertCreatorChallenge,
  PostInteraction, InsertPostInteraction,
  CharityDonation, InsertCharityDonation
} from "@shared/schema";
import { db } from "./db";

// Database operation wrapper with retry logic
async function withRetry<T>(operation: () => Promise<T>, maxRetries = 3): Promise<T> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error: any) {
      if (attempt === maxRetries) throw error;
      
      if (error.message && error.message.includes('terminating connection')) {
        console.warn(`Database operation failed (attempt ${attempt}/${maxRetries}), retrying...`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        continue;
      }
      throw error;
    }
  }
  throw new Error('Max retries exceeded');
}
import { eq, and, desc, asc, sql, inArray, gt, lt, like, or } from "drizzle-orm";
import { 
  brands, retailers, categories, products, productRetailers, 
  users, wishlist, priceAlerts, userInteractions, outfitSuggestions,
  userPurchaseHistory, priceHistoryLog, aiRecommendations,
  // Creator tables
  creatorProfiles, creatorPosts, creatorFollowers, creatorTokens,
  tokenTransactions, creatorRewards, creatorShops, creatorProducts,
  creatorFundraisers, creatorChatRooms, creatorChallenges,
  postInteractions, charityDonations
} from "@shared/schema";

export interface IStorage {
  // Brands
  getBrands(): Promise<Brand[]>;
  getBrand(id: number): Promise<Brand | undefined>;
  createBrand(brand: InsertBrand): Promise<Brand>;

  // Retailers
  getRetailers(): Promise<Retailer[]>;
  getRetailer(id: number): Promise<Retailer | undefined>;
  createRetailer(retailer: InsertRetailer): Promise<Retailer>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategory(id: number): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(filters?: SearchFilters, userId?: string): Promise<ProductWithDetails[]>;
  getProduct(id: number, userId?: string): Promise<ProductWithDetails | undefined>;
  getProductBySlug(slug: string, userId?: string): Promise<ProductWithDetails | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  getTrendingProducts(userId?: string): Promise<ProductWithDetails[]>;
  getNewProducts(userId?: string): Promise<ProductWithDetails[]>;
  getProductsByCategory(categoryId: number, userId?: string): Promise<ProductWithDetails[]>;
  getProductsByBrand(brandId: number, userId?: string): Promise<ProductWithDetails[]>;
  getRecommendedProducts(userId: string, limit?: number): Promise<ProductWithDetails[]>;

  // Product Retailers
  getProductRetailers(productId: number): Promise<(ProductRetailer & { retailer: Retailer })[]>;
  createProductRetailer(productRetailer: InsertProductRetailer): Promise<ProductRetailer>;

  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  getUserProfile(id: string): Promise<UserProfile | undefined>;

  // Wishlist
  getWishlist(userId: string): Promise<ProductWithDetails[]>;
  addToWishlist(wishlist: InsertWishlist): Promise<Wishlist>;
  removeFromWishlist(userId: string, productId: number): Promise<boolean>;
  isProductWishlisted(userId: string, productId: number): Promise<boolean>;

  // Price Alerts
  getPriceAlerts(userId: string): Promise<(PriceAlert & { product: ProductWithDetails })[]>;
  createPriceAlert(priceAlert: InsertPriceAlert): Promise<PriceAlert>;
  removePriceAlert(id: number): Promise<boolean>;

  // User Interactions
  recordInteraction(interaction: InsertUserInteraction): Promise<UserInteraction>;

  // AI Features
  getOutfitSuggestions(userId: string): Promise<OutfitWithProducts[]>;
  createOutfitSuggestion(outfit: InsertOutfitSuggestion): Promise<OutfitSuggestion>;
  generateAIRecommendations(request: AIRecommendationRequest): Promise<ProductWithDetails[]>;

  // Price Tracking
  updateProductPrices(): Promise<void>;
  getPriceHistory(productRetailerId: number): Promise<Array<{ price: string; date: string }>>;

  // Creative Director Portfolio
  getCreativeDirectorProfile(userId: number): Promise<any | undefined>;
  createCreativeDirectorProfile(profile: any): Promise<any>;
  updateCreativeDirectorProfile(id: number, profile: any): Promise<any | undefined>;
  getCreativeSubmissions(filters?: any): Promise<any[]>;
  getCreativeSubmission(id: number): Promise<any | undefined>;
  createCreativeSubmission(submission: any): Promise<any>;
  updateCreativeSubmission(id: number, updates: any): Promise<any | undefined>;
  createBrandReview(review: any): Promise<any>;
  getSubmissionReviews(submissionId: number): Promise<any[]>;

  // Creator Profile Methods
  getCreatorProfile(userId: string): Promise<CreatorProfile | undefined>;
  getCreatorProfileByUsername(username: string): Promise<CreatorProfile | undefined>;
  createCreatorProfile(profile: InsertCreatorProfile): Promise<CreatorProfile>;
  updateCreatorProfile(id: string, updates: Partial<InsertCreatorProfile>): Promise<CreatorProfile | undefined>;
  
  // Creator Posts
  getCreatorPosts(creatorId: string, limit?: number, offset?: number): Promise<CreatorPost[]>;
  getCreatorPost(postId: string): Promise<CreatorPost | undefined>;
  createCreatorPost(post: InsertCreatorPost): Promise<CreatorPost>;
  updateCreatorPost(postId: string, updates: Partial<InsertCreatorPost>): Promise<CreatorPost | undefined>;
  deleteCreatorPost(postId: string): Promise<boolean>;
  
  // Creator Followers
  getCreatorFollowers(creatorId: string): Promise<CreatorFollower[]>;
  followCreator(follower: InsertCreatorFollower): Promise<CreatorFollower>;
  unfollowCreator(creatorId: string, followerId: string): Promise<boolean>;
  isFollowing(creatorId: string, followerId: string): Promise<boolean>;
  
  // Creator Tokens
  getCreatorToken(creatorId: string): Promise<CreatorToken | undefined>;
  createCreatorToken(token: InsertCreatorToken): Promise<CreatorToken>;
  updateCreatorToken(tokenId: string, updates: Partial<InsertCreatorToken>): Promise<CreatorToken | undefined>;
  
  // Token Transactions
  getTokenTransactions(tokenId: string, limit?: number): Promise<TokenTransaction[]>;
  createTokenTransaction(transaction: InsertTokenTransaction): Promise<TokenTransaction>;
  
  // Creator Rewards
  getCreatorRewards(creatorId: string): Promise<CreatorReward[]>;
  createCreatorReward(reward: InsertCreatorReward): Promise<CreatorReward>;
  updateCreatorReward(rewardId: string, updates: Partial<InsertCreatorReward>): Promise<CreatorReward | undefined>;
  
  // Creator Shop
  getCreatorShop(creatorId: string): Promise<CreatorShop | undefined>;
  createCreatorShop(shop: InsertCreatorShop): Promise<CreatorShop>;
  getCreatorProducts(shopId: string): Promise<CreatorProduct[]>;
  createCreatorProduct(product: InsertCreatorProduct): Promise<CreatorProduct>;
  updateCreatorProduct(productId: string, updates: Partial<InsertCreatorProduct>): Promise<CreatorProduct | undefined>;
  
  // Creator Fundraisers
  getCreatorFundraisers(creatorId: string): Promise<CreatorFundraiser[]>;
  createCreatorFundraiser(fundraiser: InsertCreatorFundraiser): Promise<CreatorFundraiser>;
  updateCreatorFundraiser(fundraiserId: string, updates: Partial<InsertCreatorFundraiser>): Promise<CreatorFundraiser | undefined>;
  
  // Creator Chat Rooms
  getCreatorChatRooms(creatorId: string): Promise<CreatorChatRoom[]>;
  createCreatorChatRoom(chatRoom: InsertCreatorChatRoom): Promise<CreatorChatRoom>;
  
  // Creator Challenges
  getCreatorChallenges(creatorId: string): Promise<CreatorChallenge[]>;
  createCreatorChallenge(challenge: InsertCreatorChallenge): Promise<CreatorChallenge>;
  updateCreatorChallenge(challengeId: string, updates: Partial<InsertCreatorChallenge>): Promise<CreatorChallenge | undefined>;
  
  // Post Interactions
  createPostInteraction(interaction: InsertPostInteraction): Promise<PostInteraction>;
  getPostInteractions(postId: string, type?: string): Promise<PostInteraction[]>;
  
  // Charity Donations
  createCharityDonation(donation: InsertCharityDonation): Promise<CharityDonation>;
  getCharityDonations(creatorId: string): Promise<CharityDonation[]>;
}

export class DatabaseStorage implements IStorage {
  async getBrands(): Promise<Brand[]> {
    return await db.select().from(brands);
  }

  async getBrand(id: number): Promise<Brand | undefined> {
    const [brand] = await db.select().from(brands).where(eq(brands.id, id));
    return brand;
  }

  async createBrand(brand: InsertBrand): Promise<Brand> {
    const [newBrand] = await db.insert(brands).values([brand]).returning();
    return newBrand;
  }

  async getRetailers(): Promise<Retailer[]> {
    return await db.select().from(retailers);
  }

  async getRetailer(id: number): Promise<Retailer | undefined> {
    const [retailer] = await db.select().from(retailers).where(eq(retailers.id, id));
    return retailer;
  }

  async createRetailer(retailer: InsertRetailer): Promise<Retailer> {
    const [newRetailer] = await db.insert(retailers).values([retailer]).returning();
    return newRetailer;
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCategory(id: number): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category;
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values([category]).returning();
    return newCategory;
  }

  private async enrichProductWithDetails(product: Product, userId?: string): Promise<ProductWithDetails> {
    // Get brand
    const [brand] = await db.select().from(brands).where(eq(brands.id, product.brandId));
    
    // Get category
    const [category] = await db.select().from(categories).where(eq(categories.id, product.categoryId));
    
    // Get retailers with pricing
    const productRetailerResults = await db
      .select({
        id: productRetailers.id,
        productId: productRetailers.productId,
        retailerId: productRetailers.retailerId,
        price: productRetailers.price,
        originalPrice: productRetailers.originalPrice,
        isOnSale: productRetailers.isOnSale,
        inStock: productRetailers.inStock,
        url: productRetailers.url,
        lastUpdated: productRetailers.lastUpdated,
        priceHistory: productRetailers.priceHistory,
        retailer: retailers
      })
      .from(productRetailers)
      .innerJoin(retailers, eq(productRetailers.retailerId, retailers.id))
      .where(eq(productRetailers.productId, product.id));

    const retailersData = productRetailerResults.map(r => ({
      id: r.id,
      productId: r.productId,
      retailerId: r.retailerId,
      price: r.price,
      originalPrice: r.originalPrice,
      isOnSale: r.isOnSale,
      inStock: r.inStock,
      url: r.url,
      lastUpdated: r.lastUpdated,
      priceHistory: r.priceHistory,
      retailer: r.retailer
    }));

    // Calculate price range
    const prices = retailersData.map(r => parseFloat(r.price));
    const minPrice = Math.min(...prices).toFixed(2);
    const maxPrice = Math.max(...prices).toFixed(2);

    // Check if wishlisted
    let isWishlisted = false;
    let hasPriceAlert = false;
    
    if (userId) {
      const [wishlistItem] = await db
        .select()
        .from(wishlist)
        .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, product.id)));
      isWishlisted = !!wishlistItem;

      const [priceAlertItem] = await db
        .select()
        .from(priceAlerts)
        .where(and(eq(priceAlerts.userId, userId), eq(priceAlerts.productId, product.id), eq(priceAlerts.isActive, true)));
      hasPriceAlert = !!priceAlertItem;
    }

    return {
      ...product,
      brand,
      category,
      retailers: retailersData,
      minPrice,
      maxPrice,
      isWishlisted,
      hasPriceAlert
    };
  }

  async getProducts(filters: SearchFilters = {}, userId?: string): Promise<ProductWithDetails[]> {
    let query = db.select().from(products);
    const conditions = [];

    // Apply filters
    if (filters.query) {
      conditions.push(
        or(
          like(products.name, `%${filters.query}%`),
          like(products.description, `%${filters.query}%`)
        )
      );
    }

    if (filters.brandIds?.length) {
      conditions.push(inArray(products.brandId, filters.brandIds));
    }

    if (filters.categoryIds?.length) {
      conditions.push(inArray(products.categoryId, filters.categoryIds));
    }

    if (filters.gender) {
      conditions.push(eq(products.gender, filters.gender));
    }

    if (filters.isNew) {
      conditions.push(eq(products.isNew, true));
    }

    if (filters.isTrending) {
      conditions.push(eq(products.isTrending, true));
    }

    if (filters.colors?.length) {
      // This would need a more complex JSON query in production
      conditions.push(sql`${products.colors} && ${JSON.stringify(filters.colors)}`);
    }

    if (filters.sizes?.length) {
      conditions.push(sql`${products.sizes} && ${JSON.stringify(filters.sizes)}`);
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'newest':
          query = query.orderBy(desc(products.createdAt));
          break;
        case 'rating':
          query = query.orderBy(desc(products.rating));
          break;
        // Price sorting will be handled after enrichment
      }
    }

    // Apply pagination
    const limit = filters.limit || 20;
    const offset = ((filters.page || 1) - 1) * limit;
    query = query.limit(limit).offset(offset);

    const productResults = await query;
    
    // Enrich with details
    const enrichedProducts = await Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );

    // Apply price-based sorting and filtering
    let finalProducts = enrichedProducts;

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      finalProducts = enrichedProducts.filter(p => {
        const minPrice = parseFloat(p.minPrice);
        if (filters.minPrice !== undefined && minPrice < filters.minPrice) return false;
        if (filters.maxPrice !== undefined && minPrice > filters.maxPrice) return false;
        return true;
      });
    }

    if (filters.onSale) {
      finalProducts = finalProducts.filter(p => 
        p.retailers.some(r => r.isOnSale)
      );
    }

    // Price-based sorting
    if (filters.sortBy === 'price_asc') {
      finalProducts.sort((a, b) => parseFloat(a.minPrice) - parseFloat(b.minPrice));
    } else if (filters.sortBy === 'price_desc') {
      finalProducts.sort((a, b) => parseFloat(b.minPrice) - parseFloat(a.minPrice));
    }

    return finalProducts;
  }

  async getProduct(id: number, userId?: string): Promise<ProductWithDetails | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    if (!product) return undefined;

    // Record user interaction if userId provided
    if (userId) {
      await this.recordInteraction({
        userId,
        productId: id,
        interactionType: 'view',
        duration: 0
      });
    }

    return this.enrichProductWithDetails(product, userId);
  }

  async getProductBySlug(slug: string, userId?: string): Promise<ProductWithDetails | undefined> {
    const [product] = await db.select().from(products).where(eq(products.slug, slug));
    if (!product) return undefined;

    if (userId) {
      await this.recordInteraction({
        userId,
        productId: product.id,
        interactionType: 'view',
        duration: 0
      });
    }

    return this.enrichProductWithDetails(product, userId);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values([product]).returning();
    return newProduct;
  }

  async getTrendingProducts(userId?: string): Promise<ProductWithDetails[]> {
    const productResults = await db
      .select()
      .from(products)
      .where(eq(products.isTrending, true))
      .limit(8);

    return Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );
  }

  async getNewProducts(userId?: string): Promise<ProductWithDetails[]> {
    const productResults = await db
      .select()
      .from(products)
      .where(eq(products.isNew, true))
      .orderBy(desc(products.createdAt))
      .limit(8);

    return Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );
  }

  async getProductsByCategory(categoryId: number, userId?: string): Promise<ProductWithDetails[]> {
    const productResults = await db
      .select()
      .from(products)
      .where(eq(products.categoryId, categoryId))
      .limit(20);

    return Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );
  }

  async getProductsByBrand(brandId: number, userId?: string): Promise<ProductWithDetails[]> {
    const productResults = await db
      .select()
      .from(products)
      .where(eq(products.brandId, brandId))
      .limit(20);

    return Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );
  }

  async getRecommendedProducts(userId: string, limit = 10): Promise<ProductWithDetails[]> {
    // Get user's AI recommendations
    const recommendations = await db
      .select({
        productId: aiRecommendations.productId,
        score: aiRecommendations.score
      })
      .from(aiRecommendations)
      .where(eq(aiRecommendations.userId, userId))
      .orderBy(desc(aiRecommendations.score))
      .limit(limit);

    if (recommendations.length === 0) {
      // Fallback to trending products
      return this.getTrendingProducts(userId);
    }

    const productIds = recommendations.map(r => r.productId);
    const productResults = await db
      .select()
      .from(products)
      .where(inArray(products.id, productIds));

    const enrichedProducts = await Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );

    // Add recommendation scores
    return enrichedProducts.map(p => ({
      ...p,
      recommendationScore: recommendations.find(r => r.productId === p.id)?.score
    }));
  }

  async getProductRetailers(productId: number): Promise<(ProductRetailer & { retailer: Retailer })[]> {
    const results = await db
      .select({
        id: productRetailers.id,
        productId: productRetailers.productId,
        retailerId: productRetailers.retailerId,
        price: productRetailers.price,
        originalPrice: productRetailers.originalPrice,
        isOnSale: productRetailers.isOnSale,
        inStock: productRetailers.inStock,
        url: productRetailers.url,
        lastUpdated: productRetailers.lastUpdated,
        priceHistory: productRetailers.priceHistory,
        retailer: retailers
      })
      .from(productRetailers)
      .innerJoin(retailers, eq(productRetailers.retailerId, retailers.id))
      .where(eq(productRetailers.productId, productId));

    return results.map(r => ({
      id: r.id,
      productId: r.productId,
      retailerId: r.retailerId,
      price: r.price,
      originalPrice: r.originalPrice,
      isOnSale: r.isOnSale,
      inStock: r.inStock,
      url: r.url,
      lastUpdated: r.lastUpdated,
      priceHistory: r.priceHistory,
      retailer: r.retailer
    }));
  }

  async createProductRetailer(productRetailer: InsertProductRetailer): Promise<ProductRetailer> {
    const [newProductRetailer] = await db.insert(productRetailers).values([productRetailer]).returning();
    return newProductRetailer;
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values([user]).returning();
    return newUser;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserProfile(id: string): Promise<UserProfile | undefined> {
    const user = await this.getUser(id);
    if (!user) return undefined;

    // Get counts
    const [wishlistCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(wishlist)
      .where(eq(wishlist.userId, id));

    const [priceAlertsCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(priceAlerts)
      .where(and(eq(priceAlerts.userId, id), eq(priceAlerts.isActive, true)));

    const [outfitsCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(outfitSuggestions)
      .where(eq(outfitSuggestions.userId, id));

    // Get purchase history
    const purchaseHistory = await db
      .select()
      .from(userPurchaseHistory)
      .where(eq(userPurchaseHistory.userId, id))
      .orderBy(desc(userPurchaseHistory.purchaseDate))
      .limit(10);

    return {
      ...user,
      wishlistCount: wishlistCount.count,
      priceAlertsCount: priceAlertsCount.count,
      outfitsCount: outfitsCount.count,
      purchaseHistory
    };
  }

  async getWishlist(userId: string): Promise<ProductWithDetails[]> {
    const wishlistItems = await db
      .select({ productId: wishlist.productId })
      .from(wishlist)
      .where(eq(wishlist.userId, userId));

    if (wishlistItems.length === 0) return [];

    const productIds = wishlistItems.map(w => w.productId);
    const productResults = await db
      .select()
      .from(products)
      .where(inArray(products.id, productIds));

    return Promise.all(
      productResults.map(p => this.enrichProductWithDetails(p, userId))
    );
  }

  async addToWishlist(wishlistItem: InsertWishlist): Promise<Wishlist> {
    const [newWishlistItem] = await db.insert(wishlist).values(wishlistItem).returning();
    return newWishlistItem;
  }

  async removeFromWishlist(userId: string, productId: number): Promise<boolean> {
    const result = await db
      .delete(wishlist)
      .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, productId)));
    return result.rowCount > 0;
  }

  async isProductWishlisted(userId: string, productId: number): Promise<boolean> {
    const [item] = await db
      .select()
      .from(wishlist)
      .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, productId)));
    return !!item;
  }

  async getPriceAlerts(userId: string): Promise<(PriceAlert & { product: ProductWithDetails })[]> {
    const alerts = await db
      .select()
      .from(priceAlerts)
      .where(and(eq(priceAlerts.userId, userId), eq(priceAlerts.isActive, true)));

    const alertsWithProducts = await Promise.all(
      alerts.map(async (alert) => {
        const product = await this.getProduct(alert.productId, userId);
        return {
          ...alert,
          product: product!
        };
      })
    );

    return alertsWithProducts.filter(a => a.product);
  }

  async createPriceAlert(priceAlert: InsertPriceAlert): Promise<PriceAlert> {
    const [newPriceAlert] = await db.insert(priceAlerts).values(priceAlert).returning();
    return newPriceAlert;
  }

  async removePriceAlert(id: number): Promise<boolean> {
    const result = await db.delete(priceAlerts).where(eq(priceAlerts.id, id));
    return result.rowCount > 0;
  }

  async recordInteraction(interaction: InsertUserInteraction): Promise<UserInteraction> {
    const [newInteraction] = await db.insert(userInteractions).values(interaction).returning();
    return newInteraction;
  }

  async getOutfitSuggestions(userId: string): Promise<OutfitWithProducts[]> {
    const outfits = await db
      .select()
      .from(outfitSuggestions)
      .where(eq(outfitSuggestions.userId, userId))
      .orderBy(desc(outfitSuggestions.createdAt));

    const outfitsWithProducts = await Promise.all(
      outfits.map(async (outfit) => {
        const productResults = await db
          .select()
          .from(products)
          .where(inArray(products.id, outfit.productIds));

        const enrichedProducts = await Promise.all(
          productResults.map(p => this.enrichProductWithDetails(p, userId))
        );

        return {
          ...outfit,
          products: enrichedProducts
        };
      })
    );

    return outfitsWithProducts;
  }

  async createOutfitSuggestion(outfit: InsertOutfitSuggestion): Promise<OutfitSuggestion> {
    const [newOutfit] = await db.insert(outfitSuggestions).values([outfit]).returning();
    return newOutfit;
  }

  async generateAIRecommendations(request: AIRecommendationRequest): Promise<ProductWithDetails[]> {
    // This is a simplified implementation
    // In production, this would use ML models for better recommendations
    
    if (!request.userId) {
      // Return trending products for anonymous users
      return this.getTrendingProducts();
    }

    // Get user's interaction history
    const interactions = await db
      .select({ productId: userInteractions.productId })
      .from(userInteractions)
      .where(eq(userInteractions.userId, request.userId))
      .groupBy(userInteractions.productId)
      .orderBy(desc(sql`count(*)`))
      .limit(5);

    if (interactions.length === 0) {
      return this.getTrendingProducts(request.userId);
    }

    // Get products from the same brands/categories as user's viewed products
    const viewedProductIds = interactions.map(i => i.productId);
    const viewedProducts = await db
      .select({ brandId: products.brandId, categoryId: products.categoryId })
      .from(products)
      .where(inArray(products.id, viewedProductIds));

    const brandIds = [...new Set(viewedProducts.map(p => p.brandId))];
    const categoryIds = [...new Set(viewedProducts.map(p => p.categoryId))];

    // Find similar products
    const recommendedProducts = await db
      .select()
      .from(products)
      .where(
        and(
          or(
            inArray(products.brandId, brandIds),
            inArray(products.categoryId, categoryIds)
          ),
          sql`${products.id} NOT IN (${viewedProductIds.join(',')})`
        )
      )
      .limit(request.includeOutfits ? 6 : 10);

    return Promise.all(
      recommendedProducts.map(p => this.enrichProductWithDetails(p, request.userId))
    );
  }

  async updateProductPrices(): Promise<void> {
    // This would implement real-time price updates from retailer APIs
    // For now, it's a placeholder that would be called by a scheduled job
    console.log('Price update job would run here');
  }

  async getPriceHistory(productRetailerId: number): Promise<Array<{ price: string; date: string }>> {
    const history = await db
      .select({
        price: priceHistoryLog.price,
        date: priceHistoryLog.createdAt
      })
      .from(priceHistoryLog)
      .where(eq(priceHistoryLog.productRetailerId, productRetailerId))
      .orderBy(desc(priceHistoryLog.createdAt))
      .limit(30);

    return history.map(h => ({
      price: h.price,
      date: h.date?.toISOString() || new Date().toISOString()
    }));
  }
}

export const storage = new DatabaseStorage();