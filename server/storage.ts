import { 
  Brand, InsertBrand, 
  Retailer, InsertRetailer,
  Category, InsertCategory,
  Product, InsertProduct, ProductWithDetails,
  ProductRetailer, InsertProductRetailer,
  User, InsertUser,
  Wishlist, InsertWishlist,
  PriceAlert, InsertPriceAlert,
  SearchFilters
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
  getProducts(filters?: SearchFilters): Promise<ProductWithDetails[]>;
  getProduct(id: number): Promise<ProductWithDetails | undefined>;
  getProductBySlug(slug: string): Promise<ProductWithDetails | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  getTrendingProducts(): Promise<ProductWithDetails[]>;
  getNewProducts(): Promise<ProductWithDetails[]>;
  getProductsByCategory(categoryId: number): Promise<ProductWithDetails[]>;
  getProductsByBrand(brandId: number): Promise<ProductWithDetails[]>;

  // Product Retailers
  getProductRetailers(productId: number): Promise<(ProductRetailer & { retailer: Retailer })[]>;
  createProductRetailer(productRetailer: InsertProductRetailer): Promise<ProductRetailer>;

  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Wishlist
  getWishlist(userId: number): Promise<ProductWithDetails[]>;
  addToWishlist(wishlist: InsertWishlist): Promise<Wishlist>;
  removeFromWishlist(userId: number, productId: number): Promise<boolean>;

  // Price Alerts
  getPriceAlerts(userId: number): Promise<(PriceAlert & { product: ProductWithDetails })[]>;
  createPriceAlert(priceAlert: InsertPriceAlert): Promise<PriceAlert>;
  removePriceAlert(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private brands: Map<number, Brand> = new Map();
  private retailers: Map<number, Retailer> = new Map();
  private categories: Map<number, Category> = new Map();
  private products: Map<number, Product> = new Map();
  private productRetailers: Map<number, ProductRetailer> = new Map();
  private users: Map<number, User> = new Map();
  private wishlist: Map<number, Wishlist> = new Map();
  private priceAlerts: Map<number, PriceAlert> = new Map();
  private nextIds = {
    brand: 1,
    retailer: 1,
    category: 1,
    product: 1,
    productRetailer: 1,
    user: 1,
    wishlist: 1,
    priceAlert: 1,
  };

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with luxury fashion brands
    const luxuryBrands = [
      { name: "Gucci", slug: "gucci", isLuxury: true, description: "Italian luxury fashion house" },
      { name: "Prada", slug: "prada", isLuxury: true, description: "Italian luxury fashion house" },
      { name: "Balenciaga", slug: "balenciaga", isLuxury: true, description: "Spanish luxury fashion house" },
      { name: "Valentino", slug: "valentino", isLuxury: true, description: "Italian luxury fashion house" },
      { name: "Cartier", slug: "cartier", isLuxury: true, description: "French luxury jewelry and watches" },
      { name: "Chanel", slug: "chanel", isLuxury: true, description: "French luxury fashion house" },
      { name: "Dior", slug: "dior", isLuxury: true, description: "French luxury fashion house" },
      { name: "Versace", slug: "versace", isLuxury: true, description: "Italian luxury fashion house" },
      { name: "Nike", slug: "nike", isLuxury: false, description: "American athletic apparel" },
      { name: "Adidas", slug: "adidas", isLuxury: false, description: "German athletic apparel" },
    ];

    luxuryBrands.forEach(brand => {
      const id = this.nextIds.brand++;
      this.brands.set(id, { id, ...brand, logo: null, website: null });
    });

    // Initialize retailers
    const retailerData = [
      { name: "Net-A-Porter", website: "https://net-a-porter.com", isPartner: true },
      { name: "Farfetch", website: "https://farfetch.com", isPartner: true },
      { name: "SSENSE", website: "https://ssense.com", isPartner: true },
      { name: "Mr Porter", website: "https://mrporter.com", isPartner: true },
      { name: "Matches Fashion", website: "https://matchesfashion.com", isPartner: true },
    ];

    retailerData.forEach(retailer => {
      const id = this.nextIds.retailer++;
      this.retailers.set(id, { id, ...retailer, logo: null });
    });

    // Initialize categories
    const categoryData = [
      { name: "Women", slug: "women", parentId: null, image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?ixlib=rb-4.0.3" },
      { name: "Men", slug: "men", parentId: null, image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3" },
      { name: "Accessories", slug: "accessories", parentId: null, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3" },
      { name: "Handbags", slug: "handbags", parentId: 1, image: null },
      { name: "Shoes", slug: "shoes", parentId: null, image: null },
      { name: "Watches", slug: "watches", parentId: 3, image: null },
      { name: "Dresses", slug: "dresses", parentId: 1, image: null },
      { name: "Sneakers", slug: "sneakers", parentId: 5, image: null },
    ];

    categoryData.forEach(category => {
      const id = this.nextIds.category++;
      this.categories.set(id, { id, ...category });
    });

    // Initialize products with luxury items
    const productData = [
      {
        name: "GG Marmont Matelassé Shoulder Bag",
        slug: "gg-marmont-matelasse-shoulder-bag",
        description: "Crafted from soft matelassé chevron leather",
        brandId: 1, // Gucci
        categoryId: 4, // Handbags
        images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3"],
        colors: ["Black", "Red", "Pink"],
        sizes: ["One Size"],
        gender: "Women",
        isNew: false,
        isTrending: true,
        rating: "4.8",
        reviewCount: 128,
      },
      {
        name: "Triple S Clear Sole Sneakers",
        slug: "triple-s-clear-sole-sneakers",
        description: "Chunky sneakers with clear sole",
        brandId: 3, // Balenciaga
        categoryId: 8, // Sneakers
        images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3"],
        colors: ["White", "Black", "Grey"],
        sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
        gender: "Unisex",
        isNew: false,
        isTrending: true,
        rating: "4.6",
        reviewCount: 89,
      },
      {
        name: "Rockstud Spike Leather Mini Dress",
        slug: "rockstud-spike-leather-mini-dress",
        description: "Mini dress in soft nappa leather",
        brandId: 4, // Valentino
        categoryId: 7, // Dresses
        images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3"],
        colors: ["Black", "Red"],
        sizes: ["XS", "S", "M", "L"],
        gender: "Women",
        isNew: true,
        isTrending: false,
        rating: "4.9",
        reviewCount: 67,
      },
      {
        name: "Tank Must de Cartier Watch",
        slug: "tank-must-de-cartier-watch",
        description: "Iconic rectangular watch case",
        brandId: 5, // Cartier
        categoryId: 6, // Watches
        images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3"],
        colors: ["Gold", "Silver"],
        sizes: ["One Size"],
        gender: "Unisex",
        isNew: false,
        isTrending: true,
        rating: "4.7",
        reviewCount: 203,
      },
    ];

    productData.forEach(product => {
      const id = this.nextIds.product++;
      this.products.set(id, { 
        id, 
        ...product, 
        createdAt: new Date(),
      });
    });

    // Initialize product retailers with prices
    const productRetailerData = [
      // GG Marmont Bag
      { productId: 1, retailerId: 1, price: "1890.00", originalPrice: "2360.00", isOnSale: true, url: "https://net-a-porter.com/product/1" },
      { productId: 1, retailerId: 2, price: "1950.00", originalPrice: "2360.00", isOnSale: true, url: "https://farfetch.com/product/1" },
      { productId: 1, retailerId: 3, price: "2100.00", originalPrice: null, isOnSale: false, url: "https://ssense.com/product/1" },
      
      // Balenciaga Sneakers
      { productId: 2, retailerId: 1, price: "895.00", originalPrice: null, isOnSale: false, url: "https://net-a-porter.com/product/2" },
      { productId: 2, retailerId: 2, price: "895.00", originalPrice: null, isOnSale: false, url: "https://farfetch.com/product/2" },
      { productId: 2, retailerId: 3, price: "920.00", originalPrice: null, isOnSale: false, url: "https://ssense.com/product/2" },
      { productId: 2, retailerId: 4, price: "895.00", originalPrice: null, isOnSale: false, url: "https://mrporter.com/product/2" },
      { productId: 2, retailerId: 5, price: "910.00", originalPrice: null, isOnSale: false, url: "https://matchesfashion.com/product/2" },
      
      // Valentino Dress
      { productId: 3, retailerId: 1, price: "3490.00", originalPrice: null, isOnSale: false, url: "https://net-a-porter.com/product/3" },
      { productId: 3, retailerId: 2, price: "3490.00", originalPrice: null, isOnSale: false, url: "https://farfetch.com/product/3" },
      
      // Cartier Watch
      { productId: 4, retailerId: 1, price: "2750.00", originalPrice: "3100.00", isOnSale: true, url: "https://net-a-porter.com/product/4" },
      { productId: 4, retailerId: 2, price: "2890.00", originalPrice: "3100.00", isOnSale: true, url: "https://farfetch.com/product/4" },
      { productId: 4, retailerId: 3, price: "2800.00", originalPrice: "3100.00", isOnSale: true, url: "https://ssense.com/product/4" },
      { productId: 4, retailerId: 4, price: "2750.00", originalPrice: "3100.00", isOnSale: true, url: "https://mrporter.com/product/4" },
    ];

    productRetailerData.forEach(pr => {
      const id = this.nextIds.productRetailer++;
      this.productRetailers.set(id, { 
        id, 
        ...pr, 
        inStock: true,
        lastUpdated: new Date(),
      });
    });
  }

  async getBrands(): Promise<Brand[]> {
    return Array.from(this.brands.values());
  }

  async getBrand(id: number): Promise<Brand | undefined> {
    return this.brands.get(id);
  }

  async createBrand(brand: InsertBrand): Promise<Brand> {
    const id = this.nextIds.brand++;
    const newBrand: Brand = { id, ...brand };
    this.brands.set(id, newBrand);
    return newBrand;
  }

  async getRetailers(): Promise<Retailer[]> {
    return Array.from(this.retailers.values());
  }

  async getRetailer(id: number): Promise<Retailer | undefined> {
    return this.retailers.get(id);
  }

  async createRetailer(retailer: InsertRetailer): Promise<Retailer> {
    const id = this.nextIds.retailer++;
    const newRetailer: Retailer = { id, ...retailer };
    this.retailers.set(id, newRetailer);
    return newRetailer;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: number): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = this.nextIds.category++;
    const newCategory: Category = { id, ...category };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  private async enrichProductWithDetails(product: Product): Promise<ProductWithDetails> {
    const brand = this.brands.get(product.brandId)!;
    const category = this.categories.get(product.categoryId)!;
    const retailers = await this.getProductRetailers(product.id);
    
    const prices = retailers.map(r => parseFloat(r.price));
    const minPrice = Math.min(...prices).toFixed(2);
    const maxPrice = Math.max(...prices).toFixed(2);

    return {
      ...product,
      brand,
      category,
      retailers,
      minPrice,
      maxPrice,
    };
  }

  async getProducts(filters: SearchFilters = {}): Promise<ProductWithDetails[]> {
    let products = Array.from(this.products.values());

    // Apply filters
    if (filters.query) {
      const query = filters.query.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
      );
    }

    if (filters.brandIds?.length) {
      products = products.filter(p => filters.brandIds!.includes(p.brandId));
    }

    if (filters.categoryIds?.length) {
      products = products.filter(p => filters.categoryIds!.includes(p.categoryId));
    }

    if (filters.gender) {
      products = products.filter(p => p.gender === filters.gender);
    }

    if (filters.isNew) {
      products = products.filter(p => p.isNew);
    }

    if (filters.isTrending) {
      products = products.filter(p => p.isTrending);
    }

    if (filters.colors?.length) {
      products = products.filter(p => 
        p.colors.some(color => filters.colors!.includes(color))
      );
    }

    if (filters.sizes?.length) {
      products = products.filter(p => 
        p.sizes.some(size => filters.sizes!.includes(size))
      );
    }

    // Enrich with details
    const enrichedProducts = await Promise.all(
      products.map(p => this.enrichProductWithDetails(p))
    );

    // Apply price filters after enrichment
    let filteredProducts = enrichedProducts;
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      filteredProducts = enrichedProducts.filter(p => {
        const minPrice = parseFloat(p.minPrice);
        if (filters.minPrice !== undefined && minPrice < filters.minPrice) return false;
        if (filters.maxPrice !== undefined && minPrice > filters.maxPrice) return false;
        return true;
      });
    }

    if (filters.onSale) {
      filteredProducts = filteredProducts.filter(p => 
        p.retailers.some(r => r.isOnSale)
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price_asc':
          filteredProducts.sort((a, b) => parseFloat(a.minPrice) - parseFloat(b.minPrice));
          break;
        case 'price_desc':
          filteredProducts.sort((a, b) => parseFloat(b.minPrice) - parseFloat(a.minPrice));
          break;
        case 'newest':
          filteredProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
          break;
        case 'rating':
          filteredProducts.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
          break;
      }
    }

    // Apply pagination
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const start = (page - 1) * limit;
    const end = start + limit;

    return filteredProducts.slice(start, end);
  }

  async getProduct(id: number): Promise<ProductWithDetails | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    return this.enrichProductWithDetails(product);
  }

  async getProductBySlug(slug: string): Promise<ProductWithDetails | undefined> {
    const product = Array.from(this.products.values()).find(p => p.slug === slug);
    if (!product) return undefined;
    return this.enrichProductWithDetails(product);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = this.nextIds.product++;
    const newProduct: Product = { 
      id, 
      ...product, 
      createdAt: new Date(),
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async getTrendingProducts(): Promise<ProductWithDetails[]> {
    const trending = Array.from(this.products.values()).filter(p => p.isTrending);
    return Promise.all(trending.map(p => this.enrichProductWithDetails(p)));
  }

  async getNewProducts(): Promise<ProductWithDetails[]> {
    const newProducts = Array.from(this.products.values()).filter(p => p.isNew);
    return Promise.all(newProducts.map(p => this.enrichProductWithDetails(p)));
  }

  async getProductsByCategory(categoryId: number): Promise<ProductWithDetails[]> {
    const products = Array.from(this.products.values()).filter(p => p.categoryId === categoryId);
    return Promise.all(products.map(p => this.enrichProductWithDetails(p)));
  }

  async getProductsByBrand(brandId: number): Promise<ProductWithDetails[]> {
    const products = Array.from(this.products.values()).filter(p => p.brandId === brandId);
    return Promise.all(products.map(p => this.enrichProductWithDetails(p)));
  }

  async getProductRetailers(productId: number): Promise<(ProductRetailer & { retailer: Retailer })[]> {
    const productRetailers = Array.from(this.productRetailers.values())
      .filter(pr => pr.productId === productId);
    
    return productRetailers.map(pr => ({
      ...pr,
      retailer: this.retailers.get(pr.retailerId)!,
    }));
  }

  async createProductRetailer(productRetailer: InsertProductRetailer): Promise<ProductRetailer> {
    const id = this.nextIds.productRetailer++;
    const newProductRetailer: ProductRetailer = { 
      id, 
      ...productRetailer,
      lastUpdated: new Date(),
    };
    this.productRetailers.set(id, newProductRetailer);
    return newProductRetailer;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = this.nextIds.user++;
    const newUser: User = { 
      id, 
      ...user, 
      createdAt: new Date(),
    };
    this.users.set(id, newUser);
    return newUser;
  }

  async getWishlist(userId: number): Promise<ProductWithDetails[]> {
    const wishlistItems = Array.from(this.wishlist.values())
      .filter(w => w.userId === userId);
    
    const products = await Promise.all(
      wishlistItems.map(w => this.getProduct(w.productId))
    );
    
    return products.filter(p => p !== undefined) as ProductWithDetails[];
  }

  async addToWishlist(wishlist: InsertWishlist): Promise<Wishlist> {
    const id = this.nextIds.wishlist++;
    const newWishlist: Wishlist = { 
      id, 
      ...wishlist, 
      createdAt: new Date(),
    };
    this.wishlist.set(id, newWishlist);
    return newWishlist;
  }

  async removeFromWishlist(userId: number, productId: number): Promise<boolean> {
    const item = Array.from(this.wishlist.values())
      .find(w => w.userId === userId && w.productId === productId);
    
    if (item) {
      this.wishlist.delete(item.id);
      return true;
    }
    return false;
  }

  async getPriceAlerts(userId: number): Promise<(PriceAlert & { product: ProductWithDetails })[]> {
    const alerts = Array.from(this.priceAlerts.values())
      .filter(a => a.userId === userId && a.isActive);
    
    const enrichedAlerts = await Promise.all(
      alerts.map(async alert => ({
        ...alert,
        product: (await this.getProduct(alert.productId))!,
      }))
    );
    
    return enrichedAlerts.filter(a => a.product !== undefined);
  }

  async createPriceAlert(priceAlert: InsertPriceAlert): Promise<PriceAlert> {
    const id = this.nextIds.priceAlert++;
    const newPriceAlert: PriceAlert = { 
      id, 
      ...priceAlert, 
      createdAt: new Date(),
    };
    this.priceAlerts.set(id, newPriceAlert);
    return newPriceAlert;
  }

  async removePriceAlert(id: number): Promise<boolean> {
    return this.priceAlerts.delete(id);
  }
}

export const storage = new MemStorage();
