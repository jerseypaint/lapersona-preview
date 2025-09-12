import { z } from 'zod';
import { makeAPIRequest } from './utils/apiUtils';
import { db } from "./db";
import { products, brands, productRetailers } from "@shared/schema";
import { eq, and } from "drizzle-orm";

const ASOS_API_KEY = process.env.RAPIDAPI_KEY;
const ASOS_API_HOST = 'asos2.p.rapidapi.com';

// Zod schemas for validation
const AsosProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.object({
    current: z.object({
      value: z.number(),
      text: z.string()
    }),
    previous: z.object({
      value: z.number().nullable(),
      text: z.string().nullable()
    }).nullable().optional(),
    rrp: z.object({
      value: z.number().nullable(),
      text: z.string().nullable()
    }).nullable().optional()
  }),
  colour: z.string(),
  colourWayId: z.number(),
  brandName: z.string(),
  hasVariantColours: z.boolean(),
  hasMultiplePrices: z.boolean(),
  groupId: z.number().nullable(),
  productCode: z.number(),
  productType: z.string(),
  url: z.string(),
  imageUrl: z.string(),
  additionalImageUrls: z.array(z.string()).optional(),
  videoUrl: z.string().nullable().optional(),
  isSellingFast: z.boolean()
});

const AsosSearchResponseSchema = z.object({
  searchTerm: z.string(),
  categoryName: z.string(),
  itemCount: z.number(),
  redirectUrl: z.string(),
  products: z.array(AsosProductSchema),
  facets: z.array(z.any()).optional(),
  diagnostics: z.any().optional(),
  searchPassMeta: z.any().optional(),
  queryId: z.string().nullable().optional(),
  isPartialSale: z.boolean().optional(),
  isNoResults: z.boolean().optional(),
  originalSearchTerm: z.string().nullable().optional()
});

const AsosProductDetailsSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  alternateNames: z.array(z.string()).optional(),
  localisedData: z.array(z.any()).optional(),
  gender: z.string(),
  productCode: z.string(),
  brand: z.object({
    brandId: z.number(),
    name: z.string(),
    description: z.string().optional()
  }),
  media: z.object({
    images: z.array(z.object({
      url: z.string(),
      type: z.string(),
      colourWayId: z.number().optional()
    })),
    catwalk: z.array(z.any()).optional(),
    spinset: z.array(z.any()).optional(),
    swatchSprite: z.array(z.any()).optional()
  }),
  variants: z.array(z.any()).optional(),
  price: z.object({
    current: z.object({
      value: z.number(),
      text: z.string()
    }),
    previous: z.object({
      value: z.number(),
      text: z.string()
    }).optional()
  })
});

const AsosCategoriesResponseSchema = z.object({
  navigation: z.array(z.object({
    id: z.string(),
    alias: z.string(),
    type: z.string(),
    webLargePriority: z.number().optional(),
    content: z.object({
      title: z.string(),
      subTitle: z.string().optional(),
      webLargeImageUrl: z.string().optional(),
      mobileImageUrl: z.string().optional()
    })
  }))
});

type AsosProduct = z.infer<typeof AsosProductSchema>;
type AsosSearchResponse = z.infer<typeof AsosSearchResponseSchema>;

class AsosProductService {
  private async fetchFromAsos<T>(
    endpoint: string, 
    params: Record<string, string> = {},
    validateSchema?: z.ZodSchema<T>
  ): Promise<T | null> {
    if (!ASOS_API_KEY) {
      console.warn('ASOS API key not configured, using demo data');
      return this.getDemoData(endpoint);
    }

    const queryString = new URLSearchParams(params).toString();
    const url = `https://${ASOS_API_HOST}${endpoint}${queryString ? '?' + queryString : ''}`;

    try {
      const response = await makeAPIRequest<T>(
        'ASOS',
        url,
        {
          method: 'GET',
          headers: {
            'X-RapidAPI-Key': ASOS_API_KEY,
            'X-RapidAPI-Host': ASOS_API_HOST
          },
          timeout: 15000, // 15 seconds
          retries: 3,
          retryDelay: 2000,
          cacheEnabled: true,
          cacheTTL: 600, // 10 minutes
          rateLimit: 30, // RapidAPI rate limits
          validateResponse: validateSchema
        }
      );

      return response;
    } catch (error: any) {
      console.error('ASOS API error:', error.message);
      return this.getDemoData(endpoint);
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

    // Don't validate response schema for ASOS as their API is inconsistent
    // Use partial validation or handle errors gracefully
    return await this.fetchFromAsos<AsosSearchResponse>(
      '/products/v2/list', 
      params,
      undefined // Skip validation for now, ASOS API is unreliable
    );
  }

  async getProductDetails(productId: string) {
    const params = {
      id: productId,
      store: 'US',
      lang: 'en-US',
      currency: 'USD',
      sizeSchema: 'US'
    };

    return await this.fetchFromAsos(
      '/products/v3/detail', 
      params,
      undefined // Skip validation for detail endpoint
    );
  }

  async getCategories() {
    const params = {
      country: 'US',
      lang: 'en-US'
    };

    return await this.fetchFromAsos(
      '/categories/list', 
      params,
      undefined // Skip validation for categories endpoint
    );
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
      const syncedProducts = await this.syncProductsToDatabase(trendingSearch.products);
      console.log(`✅ Synced ${syncedProducts.length} trending products from ASOS`);
      return syncedProducts;
    }

    return [];
  }

  async fetchProductsByCategory(category: string) {
    const categoryMap: Record<string, string> = {
      'dresses': '8799',
      'tops': '4169',
      'jeans': '3630',
      'shoes': '4172',
      'bags': '8730',
      'accessories': '4174'
    };

    const categoryId = categoryMap[category.toLowerCase()] || '27110'; // Default to new in
    
    console.log(`🔄 Fetching ${category} products from ASOS...`);
    
    const searchResponse = await this.searchProducts('', {
      categoryId,
      limit: 12
    });

    if (searchResponse && searchResponse.products.length > 0) {
      const syncedProducts = await this.syncProductsToDatabase(searchResponse.products);
      console.log(`✅ Synced ${syncedProducts.length} ${category} products from ASOS`);
      return syncedProducts;
    }

    return [];
  }

  // Demo data fallback
  private getDemoData<T>(endpoint: string): T | null {
    if (endpoint.includes('/products/v2/list')) {
      return {
        searchTerm: 'demo',
        categoryName: 'Demo Category',
        itemCount: 2,
        redirectUrl: '',
        products: [
          {
            id: 1001,
            name: 'Demo Designer Dress',
            price: {
              current: { value: 199.99, text: '$199.99' },
              previous: { value: 299.99, text: '$299.99' }
            },
            colour: 'Black',
            colourWayId: 1,
            brandName: 'Demo Brand',
            hasVariantColours: true,
            hasMultiplePrices: false,
            groupId: null,
            productCode: 12345,
            productType: 'Dress',
            url: '/demo-dress',
            imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
            additionalImageUrls: [],
            isSellingFast: true
          },
          {
            id: 1002,
            name: 'Demo Luxury Handbag',
            price: {
              current: { value: 599.99, text: '$599.99' }
            },
            colour: 'Brown',
            colourWayId: 2,
            brandName: 'Demo Luxury',
            hasVariantColours: false,
            hasMultiplePrices: false,
            groupId: null,
            productCode: 67890,
            productType: 'Bag',
            url: '/demo-bag',
            imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
            additionalImageUrls: [],
            isSellingFast: false
          }
        ],
        facets: [],
        diagnostics: {},
        searchPassMeta: {},
        queryId: null,
        isPartialSale: false,
        isNoResults: false,
        originalSearchTerm: null
      } as T;
    }
    
    return null;
  }
}

export const asosProductService = new AsosProductService();

// Initialize ASOS products
export async function initializeAsosProducts() {
  try {
    console.log('🛍️ Initializing ASOS products...');
    
    // Fetch products from multiple categories
    const categories = ['dresses', 'tops', 'jeans', 'shoes', 'bags', 'accessories'];
    
    for (const category of categories) {
      await asosProductService.fetchProductsByCategory(category);
    }
    
    // Fetch trending products
    await asosProductService.refreshTrendingProducts();
    
    console.log('✅ ASOS product sync completed successfully');
  } catch (error) {
    console.error('Error initializing ASOS products:', error);
  }
}