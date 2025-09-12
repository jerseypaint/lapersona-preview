import { 
  Brand, InsertBrand, 
  Retailer, InsertRetailer,
  Category, InsertCategory,
  Product, InsertProduct, ProductWithDetails,
  ProductRetailer, InsertProductRetailer,
  User, InsertUser, UpsertUser,
  Wishlist, InsertWishlist,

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
import { db, checkDatabaseHealth, getPoolStats } from "./db";
import { CircuitBreaker, RetryManager, TimeoutManager } from "./resilience";
import { executePreparedStatement, clearCache, dbOptimizations } from "./databaseOptimizations";

// Circuit breaker for database operations
const dbCircuitBreaker = new CircuitBreaker('database', {
  failureThreshold: 5,
  resetTimeout: 60000,
  halfOpenRequests: 3
});

// Enhanced database operation wrapper with retry logic and circuit breaker
async function withRetry<T>(operation: () => Promise<T>, maxRetries = 5): Promise<T> {
  // First check circuit breaker
  return dbCircuitBreaker.execute(async () => {
    // Use RetryManager with exponential backoff
    return RetryManager.withRetry(
      async () => {
        // Add timeout protection (30 seconds max)
        return TimeoutManager.withTimeout(
          operation,
          30000,
          'Database operation timed out after 30 seconds'
        );
      },
      {
        maxAttempts: maxRetries,
        delay: 100,
        backoffMultiplier: 2,
        maxDelay: 10000,
        shouldRetry: (error: any) => {
          // Retry on specific Neon errors
          if (error.message) {
            const message = error.message.toLowerCase();
            return (
              message.includes('timeout') ||
              message.includes('terminating connection') ||
              message.includes('connection lost') ||
              message.includes('econnreset') ||
              message.includes('cannot read properties') ||
              message.includes('pool is closed') ||
              message.includes('too many clients')
            );
          }
          return false;
        }
      }
    );
  });
}

// Connection pool monitoring with enhanced metrics
setInterval(async () => {
  const stats = getPoolStats();
  if (stats.waitingCount > 10) {
    console.warn(`Database pool pressure detected: ${stats.waitingCount} connections waiting`);
  }
  if (stats.utilizationPercent > 80) {
    console.warn(`High pool utilization: ${stats.utilizationPercent}%`);
  }
  if (stats.idleCount === 0 && stats.totalCount >= 20) {
    console.error('Database pool exhausted! All connections in use.');
  }
}, 5000);
import { eq, and, desc, asc, sql, inArray, gt, lt, like, or } from "drizzle-orm";
import { 
  brands, retailers, categories, products, productRetailers, 
  users, wishlist, userInteractions, outfitSuggestions,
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
      retailerProductId: null,
      price: r.price,
      originalPrice: r.originalPrice,
      isOnSale: r.isOnSale,
      inStock: r.inStock,
      url: r.url,
      shippingInfo: null,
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
    
    if (userId) {
      const [wishlistItem] = await db
        .select()
        .from(wishlist)
        .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, product.id)));
      isWishlisted = !!wishlistItem;
    }

    return {
      ...product,
      brand,
      category,
      retailers: retailersData,
      minPrice,
      maxPrice,
      isWishlisted
    };
  }

  async getProducts(filters: SearchFilters = {}, userId?: string): Promise<ProductWithDetails[]> {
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

    // Build the query based on conditions and sorting
    let query = db.select().from(products);
    
    if (conditions.length > 0) {
      query = db.select().from(products).where(and(...conditions));
    }

    // Apply sorting and pagination based on filters
    const limit = filters.limit || 20;
    const offset = ((filters.page || 1) - 1) * limit;
    
    let productResults: any[];
    
    if (filters.sortBy === 'newest') {
      productResults = conditions.length > 0 
        ? await db.select().from(products).where(and(...conditions)).orderBy(desc(products.createdAt)).limit(limit).offset(offset)
        : await db.select().from(products).orderBy(desc(products.createdAt)).limit(limit).offset(offset);
    } else if (filters.sortBy === 'rating') {
      productResults = conditions.length > 0
        ? await db.select().from(products).where(and(...conditions)).orderBy(desc(products.rating)).limit(limit).offset(offset)
        : await db.select().from(products).orderBy(desc(products.rating)).limit(limit).offset(offset);
    } else {
      productResults = conditions.length > 0
        ? await db.select().from(products).where(and(...conditions)).limit(limit).offset(offset)
        : await db.select().from(products).limit(limit).offset(offset);
    }
    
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
      retailerProductId: null,
      price: r.price,
      originalPrice: r.originalPrice,
      isOnSale: r.isOnSale,
      inStock: r.inStock,
      url: r.url,
      shippingInfo: null,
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
      .values([userData])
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
    const [newWishlistItem] = await db.insert(wishlist).values([wishlistItem]).returning();
    return newWishlistItem;
  }

  async removeFromWishlist(userId: string, productId: number): Promise<boolean> {
    const result = await db
      .delete(wishlist)
      .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, productId)));
    return (result.rowCount ?? 0) > 0;
  }

  async isProductWishlisted(userId: string, productId: number): Promise<boolean> {
    const [item] = await db
      .select()
      .from(wishlist)
      .where(and(eq(wishlist.userId, userId), eq(wishlist.productId, productId)));
    return !!item;
  }



  async recordInteraction(interaction: InsertUserInteraction): Promise<UserInteraction> {
    const [newInteraction] = await db.insert(userInteractions).values([interaction]).returning();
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

    const brandIds = Array.from(new Set(viewedProducts.map(p => p.brandId)));
    const categoryIds = Array.from(new Set(viewedProducts.map(p => p.categoryId)));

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

  // Creative Director Portfolio Methods
  async getCreativeDirectorProfile(userId: number): Promise<any | undefined> {
    return undefined;
  }

  async createCreativeDirectorProfile(profile: any): Promise<any> {
    return profile;
  }

  async updateCreativeDirectorProfile(id: number, profile: any): Promise<any | undefined> {
    return profile;
  }

  async getCreativeSubmissions(filters?: any): Promise<any[]> {
    return [];
  }

  async getCreativeSubmission(id: number): Promise<any | undefined> {
    return undefined;
  }

  async createCreativeSubmission(submission: any): Promise<any> {
    return submission;
  }

  async updateCreativeSubmission(id: number, updates: any): Promise<any | undefined> {
    return updates;
  }

  async createBrandReview(review: any): Promise<any> {
    return review;
  }

  async getSubmissionReviews(submissionId: number): Promise<any[]> {
    return [];
  }

  // Creator Profile Methods
  async getCreatorProfile(userId: string): Promise<CreatorProfile | undefined> {
    const [profile] = await db
      .select()
      .from(creatorProfiles)
      .where(eq(creatorProfiles.userId, userId));
    return profile;
  }

  async getCreatorProfileByUsername(username: string): Promise<CreatorProfile | undefined> {
    const [profile] = await db
      .select()
      .from(creatorProfiles)
      .where(eq(creatorProfiles.username, username));
    return profile;
  }

  async createCreatorProfile(profile: InsertCreatorProfile): Promise<CreatorProfile> {
    const [newProfile] = await db.insert(creatorProfiles).values([profile]).returning();
    return newProfile;
  }

  async updateCreatorProfile(id: string, updates: Partial<InsertCreatorProfile>): Promise<CreatorProfile | undefined> {
    const [updatedProfile] = await db
      .update(creatorProfiles)
      .set(updates)
      .where(eq(creatorProfiles.id, id))
      .returning();
    return updatedProfile;
  }

  // Creator Posts
  async getCreatorPosts(creatorId: string, limit: number = 10, offset: number = 0): Promise<CreatorPost[]> {
    return await db
      .select()
      .from(creatorPosts)
      .where(eq(creatorPosts.creatorId, creatorId))
      .orderBy(desc(creatorPosts.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getCreatorPost(postId: string): Promise<CreatorPost | undefined> {
    const [post] = await db
      .select()
      .from(creatorPosts)
      .where(eq(creatorPosts.id, postId));
    return post;
  }

  async createCreatorPost(post: InsertCreatorPost): Promise<CreatorPost> {
    const [newPost] = await db.insert(creatorPosts).values([post]).returning();
    return newPost;
  }

  async updateCreatorPost(postId: string, updates: Partial<InsertCreatorPost>): Promise<CreatorPost | undefined> {
    const [updatedPost] = await db
      .update(creatorPosts)
      .set(updates)
      .where(eq(creatorPosts.id, postId))
      .returning();
    return updatedPost;
  }

  async deleteCreatorPost(postId: string): Promise<boolean> {
    const result = await db.delete(creatorPosts).where(eq(creatorPosts.id, postId));
    return (result.rowCount ?? 0) > 0;
  }

  // Creator Followers
  async getCreatorFollowers(creatorId: string): Promise<CreatorFollower[]> {
    return await db
      .select()
      .from(creatorFollowers)
      .where(eq(creatorFollowers.creatorId, creatorId));
  }

  async followCreator(follower: InsertCreatorFollower): Promise<CreatorFollower> {
    const [newFollower] = await db.insert(creatorFollowers).values([follower]).returning();
    return newFollower;
  }

  async unfollowCreator(creatorId: string, followerId: string): Promise<boolean> {
    const result = await db
      .delete(creatorFollowers)
      .where(and(
        eq(creatorFollowers.creatorId, creatorId),
        eq(creatorFollowers.followerId, followerId)
      ));
    return (result.rowCount ?? 0) > 0;
  }

  async isFollowing(creatorId: string, followerId: string): Promise<boolean> {
    const [follower] = await db
      .select()
      .from(creatorFollowers)
      .where(and(
        eq(creatorFollowers.creatorId, creatorId),
        eq(creatorFollowers.followerId, followerId)
      ));
    return !!follower;
  }

  // Creator Tokens
  async getCreatorToken(creatorId: string): Promise<CreatorToken | undefined> {
    const [token] = await db
      .select()
      .from(creatorTokens)
      .where(eq(creatorTokens.creatorId, creatorId));
    return token;
  }

  async createCreatorToken(token: InsertCreatorToken): Promise<CreatorToken> {
    const [newToken] = await db.insert(creatorTokens).values([token]).returning();
    return newToken;
  }

  async updateCreatorToken(tokenId: string, updates: Partial<InsertCreatorToken>): Promise<CreatorToken | undefined> {
    const [updatedToken] = await db
      .update(creatorTokens)
      .set(updates)
      .where(eq(creatorTokens.id, tokenId))
      .returning();
    return updatedToken;
  }

  // Token Transactions
  async getTokenTransactions(tokenId: string, limit: number = 50): Promise<TokenTransaction[]> {
    return await db
      .select()
      .from(tokenTransactions)
      .where(eq(tokenTransactions.tokenId, tokenId))
      .orderBy(desc(tokenTransactions.createdAt))
      .limit(limit);
  }

  async createTokenTransaction(transaction: InsertTokenTransaction): Promise<TokenTransaction> {
    const [newTransaction] = await db.insert(tokenTransactions).values([transaction]).returning();
    return newTransaction;
  }

  // Creator Rewards
  async getCreatorRewards(creatorId: string): Promise<CreatorReward[]> {
    return await db
      .select()
      .from(creatorRewards)
      .where(eq(creatorRewards.creatorId, creatorId));
  }

  async createCreatorReward(reward: InsertCreatorReward): Promise<CreatorReward> {
    const [newReward] = await db.insert(creatorRewards).values([reward]).returning();
    return newReward;
  }

  async updateCreatorReward(rewardId: string, updates: Partial<InsertCreatorReward>): Promise<CreatorReward | undefined> {
    const [updatedReward] = await db
      .update(creatorRewards)
      .set(updates)
      .where(eq(creatorRewards.id, rewardId))
      .returning();
    return updatedReward;
  }

  // Creator Shop
  async getCreatorShop(creatorId: string): Promise<CreatorShop | undefined> {
    const [shop] = await db
      .select()
      .from(creatorShops)
      .where(eq(creatorShops.creatorId, creatorId));
    return shop;
  }

  async createCreatorShop(shop: InsertCreatorShop): Promise<CreatorShop> {
    const [newShop] = await db.insert(creatorShops).values([shop]).returning();
    return newShop;
  }

  async getCreatorProducts(shopId: string): Promise<CreatorProduct[]> {
    return await db
      .select()
      .from(creatorProducts)
      .where(eq(creatorProducts.shopId, shopId));
  }

  async createCreatorProduct(product: InsertCreatorProduct): Promise<CreatorProduct> {
    const [newProduct] = await db.insert(creatorProducts).values([product]).returning();
    return newProduct;
  }

  async updateCreatorProduct(productId: string, updates: Partial<InsertCreatorProduct>): Promise<CreatorProduct | undefined> {
    const [updatedProduct] = await db
      .update(creatorProducts)
      .set(updates)
      .where(eq(creatorProducts.id, productId))
      .returning();
    return updatedProduct;
  }

  // Creator Fundraisers
  async getCreatorFundraisers(creatorId: string): Promise<CreatorFundraiser[]> {
    return await db
      .select()
      .from(creatorFundraisers)
      .where(eq(creatorFundraisers.creatorId, creatorId));
  }

  async createCreatorFundraiser(fundraiser: InsertCreatorFundraiser): Promise<CreatorFundraiser> {
    const [newFundraiser] = await db.insert(creatorFundraisers).values([fundraiser]).returning();
    return newFundraiser;
  }

  async updateCreatorFundraiser(fundraiserId: string, updates: Partial<InsertCreatorFundraiser>): Promise<CreatorFundraiser | undefined> {
    const [updatedFundraiser] = await db
      .update(creatorFundraisers)
      .set(updates)
      .where(eq(creatorFundraisers.id, fundraiserId))
      .returning();
    return updatedFundraiser;
  }

  // Creator Chat Rooms
  async getCreatorChatRooms(creatorId: string): Promise<CreatorChatRoom[]> {
    return await db
      .select()
      .from(creatorChatRooms)
      .where(eq(creatorChatRooms.creatorId, creatorId));
  }

  async createCreatorChatRoom(chatRoom: InsertCreatorChatRoom): Promise<CreatorChatRoom> {
    const [newChatRoom] = await db.insert(creatorChatRooms).values([chatRoom]).returning();
    return newChatRoom;
  }

  // Creator Challenges
  async getCreatorChallenges(creatorId: string): Promise<CreatorChallenge[]> {
    return await db
      .select()
      .from(creatorChallenges)
      .where(eq(creatorChallenges.creatorId, creatorId));
  }

  async createCreatorChallenge(challenge: InsertCreatorChallenge): Promise<CreatorChallenge> {
    const [newChallenge] = await db.insert(creatorChallenges).values([challenge]).returning();
    return newChallenge;
  }

  async updateCreatorChallenge(challengeId: string, updates: Partial<InsertCreatorChallenge>): Promise<CreatorChallenge | undefined> {
    const [updatedChallenge] = await db
      .update(creatorChallenges)
      .set(updates)
      .where(eq(creatorChallenges.id, challengeId))
      .returning();
    return updatedChallenge;
  }

  // Post Interactions
  async createPostInteraction(interaction: InsertPostInteraction): Promise<PostInteraction> {
    const [newInteraction] = await db.insert(postInteractions).values([interaction]).returning();
    return newInteraction;
  }

  async getPostInteractions(postId: string, type?: string): Promise<PostInteraction[]> {
    if (type) {
      return await db
        .select()
        .from(postInteractions)
        .where(and(
          eq(postInteractions.postId, postId),
          eq(postInteractions.type, type)
        ));
    }
    
    return await db
      .select()
      .from(postInteractions)
      .where(eq(postInteractions.postId, postId));
  }

  // Charity Donations
  async createCharityDonation(donation: InsertCharityDonation): Promise<CharityDonation> {
    const [newDonation] = await db.insert(charityDonations).values([donation]).returning();
    return newDonation;
  }

  async getCharityDonations(creatorId: string): Promise<CharityDonation[]> {
    return await db
      .select()
      .from(charityDonations)
      .where(eq(charityDonations.creatorId, creatorId));
  }
}

export const storage = new DatabaseStorage();