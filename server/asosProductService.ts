import { db } from "./db";
import { products, brands, productRetailers } from "@shared/schema";
import { eq, and } from "drizzle-orm";

const ASOS_API_KEY = process.env.RAPIDAPI_KEY;
const ASOS_API_HOST = 'asos2.p.rapidapi.com';

interface AsosProduct {
  id: number;
  name: string;
  price: {
    current: {
      value: number;
      text: string;
    };
    previous?: {
      value: number;
      text: string;
    };
    rrp?: {
      value: number;
      text: string;
    };
  };
  colour: string;
  colourWayId: number;
  brandName: string;
  hasVariantColours: boolean;
  hasMultiplePrices: boolean;
  groupId: number | null;
  productCode: number;
  productType: string;
  url: string;
  imageUrl: string;
  additionalImageUrls?: string[];
  videoUrl?: string | null;
  isSellingFast: boolean;
}

interface AsosSearchResponse {
  searchTerm: string;
  categoryName: string;
  itemCount: number;
  redirectUrl: string;
  products: AsosProduct[];
  facets: any[];
  diagnostics: any;
  searchPassMeta: any;
  queryId: string | null;
  isPartialSale: boolean;
  isNoResults: boolean;
  originalSearchTerm: string | null;
}

class AsosProductService {
  private async fetchFromAsos(endpoint: string, params: Record<string, string> = {}) {
    if (!ASOS_API_KEY) {
      console.warn('ASOS API key not configured, using cached demo data');
      return null;
    }

    const queryString = new URLSearchParams(params).toString();
    const url = `https://${ASOS_API_HOST}${endpoint}${queryString ? '?' + queryString : ''}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': ASOS_API_KEY,
          'X-RapidAPI-Host': ASOS_API_HOST
        }
      });

      if (!response.ok) {
        console.error(`ASOS API error: ${response.status} ${response.statusText}`);
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch from ASOS:', error);
      return null;
    }
  }

  async searchProducts(query: string, options: {
    categoryId?: string;
    sort?: string;
    offset?: number;
    limit?: number;
    priceMin?: number;
    priceMax?: number;
  } = {}): Promise<AsosSearchResponse | null> {
    const params: Record<string, string> = {
      q: query,
      store: 'US',
      lang: 'en-US',
      currency: 'USD',
      sizeSchema: 'US',
      offset: (options.offset || 0).toString(),
      limit: (options.limit || 48).toString()
    };

    if (options.categoryId) params.categoryId = options.categoryId;
    if (options.sort) params.sort = options.sort;
    if (options.priceMin) params.priceMin = options.priceMin.toString();
    if (options.priceMax) params.priceMax = options.priceMax.toString();

    return await this.fetchFromAsos('/products/v2/list', params);
  }

  async getProductDetails(productId: string) {
    const params = {
      id: productId,
      store: 'US',
      lang: 'en-US',
      currency: 'USD',
      sizeSchema: 'US'
    };

    return await this.fetchFromAsos('/products/v3/detail', params);
  }

  async getCategories() {
    const params = {
      country: 'US',
      lang: 'en-US'
    };

    return await this.fetchFromAsos('/categories/list', params);
  }

  async syncProductsToDatabase(asosProducts: AsosProduct[]) {
    const results = [];
    
    for (const asosProduct of asosProducts) {
      try {
        // Check if brand exists, create if not
        let brand = await db.query.brands.findFirst({
          where: eq(brands.slug, asosProduct.brandName.toLowerCase().replace(/\s+/g, '-'))
        });

        if (!brand) {
          [brand] = await db.insert(brands).values({
            name: asosProduct.brandName,
            slug: asosProduct.brandName.toLowerCase().replace(/\s+/g, '-'),
            description: `Shop ${asosProduct.brandName} collection`,
            website: `https://www.asos.com/search/?q=${encodeURIComponent(asosProduct.brandName)}`
          }).returning();
        }

        // Check if product exists
        // Check if product exists by name and brand
        const existingProduct = await db.query.products.findFirst({
          where: and(
            eq(products.name, asosProduct.name),
            eq(products.brandId, brand.id)
          )
        });

        if (existingProduct) {
          // Update existing product
          await db.update(products)
            .set({
              name: asosProduct.name,
              images: [
                asosProduct.imageUrl,
                ...(asosProduct.additionalImageUrls || [])
              ],
              isOnSale: !!asosProduct.price.previous,
              inStock: true,
              isTrending: asosProduct.isSellingFast
            })
            .where(eq(products.id, existingProduct.id));
          
          results.push({ ...existingProduct, updated: true });
        } else {
          // Create new product
          const [newProduct] = await db.insert(products).values({
            name: asosProduct.name,
            slug: `${asosProduct.brandName.toLowerCase().replace(/\s+/g, '-')}-${asosProduct.id}`,
            description: `${asosProduct.name} by ${asosProduct.brandName}. Color: ${asosProduct.colour}. ${asosProduct.isSellingFast ? 'Selling fast!' : ''}`,
            brandId: brand.id,
            categoryId: 1, // Will be updated when we sync categories
            images: [
              asosProduct.imageUrl,
              ...(asosProduct.additionalImageUrls || [])
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL'], // Default sizes, can be updated with actual data
            colors: [asosProduct.colour],
            tags: [asosProduct.productType, asosProduct.colour, asosProduct.brandName],
            isOnSale: !!asosProduct.price.previous,
            inStock: true,
            isTrending: asosProduct.isSellingFast
          }).returning();

          // Add to product retailers
          await db.insert(productRetailers).values({
            productId: newProduct.id,
            retailerId: 1, // ASOS retailer ID
            price: asosProduct.price.current.value.toString(),
            originalPrice: (asosProduct.price.previous?.value || asosProduct.price.current.value).toString(),
            url: `https://www.asos.com${asosProduct.url}`,
            inStock: true
          });

          results.push(newProduct);
        }
      } catch (error) {
        console.error(`Failed to sync ASOS product ${asosProduct.id}:`, error);
      }
    }

    return results;
  }

  async refreshTrendingProducts() {
    console.log('🔄 Fetching trending products from ASOS...');
    
    // Fetch trending/new in products
    const trendingSearch = await this.searchProducts('', {
      categoryId: '27110', // Women's new in
      sort: 'freshness',
      limit: 24
    });

    if (trendingSearch && trendingSearch.products.length > 0) {
      const synced = await this.syncProductsToDatabase(trendingSearch.products);
      console.log(`✅ Synced ${synced.length} trending products from ASOS`);
      return synced;
    }

    return [];
  }

  async refreshCategoryProducts(categoryQuery: string, limit: number = 12) {
    console.log(`🔄 Fetching ${categoryQuery} products from ASOS...`);
    
    const searchResult = await this.searchProducts(categoryQuery, {
      sort: 'priceasc',
      limit
    });

    if (searchResult && searchResult.products.length > 0) {
      const synced = await this.syncProductsToDatabase(searchResult.products);
      console.log(`✅ Synced ${synced.length} ${categoryQuery} products from ASOS`);
      return synced;
    }

    return [];
  }
}

export const asosProductService = new AsosProductService();

// Auto-refresh products on startup
export async function initializeAsosProducts() {
  if (!ASOS_API_KEY) {
    console.log('⚠️ ASOS API key not configured, skipping product sync');
    return;
  }

  try {
    console.log('🚀 Initializing ASOS product sync...');
    
    // Fetch different categories
    const categories = [
      { query: 'dress', limit: 12 },
      { query: 'jacket', limit: 12 },
      { query: 'shoes', limit: 12 },
      { query: 'bags', limit: 12 },
      { query: 'accessories', limit: 12 }
    ];

    for (const category of categories) {
      await asosProductService.refreshCategoryProducts(category.query, category.limit);
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Fetch trending products
    await asosProductService.refreshTrendingProducts();
    
    console.log('✅ ASOS product sync completed successfully');
  } catch (error) {
    console.error('Failed to initialize ASOS products:', error);
  }
}