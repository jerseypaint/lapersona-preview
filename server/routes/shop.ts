import { Router } from "express";
import { db } from "../db";
import { products, productRetailers, wishlist, brands, retailers, categories } from "@shared/schema";
import { and, eq, gte, lte, like, desc, asc, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { isAuthenticated } from "../replitAuth";
import { cacheService } from "../services/cache";

const router = Router();

// Get all products with filtering and sorting
router.get("/products", async (req, res) => {
  try {
    const { 
      searchQuery = "", 
      brandNames = [], 
      categoryNames = [], 
      minPrice = 0, 
      maxPrice = 10000,
      sortBy = "trending" 
    } = req.query;
    
    // Generate cache key for this specific query
    const cacheKey = {
      searchQuery,
      brandNames,
      categoryNames,
      minPrice,
      maxPrice,
      sortBy
    };
    
    // Try cache-aside pattern with TTL based on search criteria
    const cacheTTL = searchQuery ? 120 : 300; // Lower TTL for search queries
    const cachedProducts = await cacheService.cacheAside(
      'products',
      cacheKey,
      async () => {

    // Get products with brand and category joins
    const productList = await db.select({
      product: products,
      brand: brands,
      category: categories
    })
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .limit(100);

    // Filter products based on query params
    let filteredProducts = productList.filter(({ product, brand, category }) => {
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(String(searchQuery).toLowerCase()) ||
        brand?.name.toLowerCase().includes(String(searchQuery).toLowerCase());
      
      const matchesBrand = !brandNames || (Array.isArray(brandNames) && brandNames.length === 0) || 
        (brand && Array.isArray(brandNames) && brandNames.includes(brand.name));
      
      const matchesCategory = !categoryNames || (Array.isArray(categoryNames) && categoryNames.length === 0) || 
        (category && Array.isArray(categoryNames) && categoryNames.includes(category.name));
      
      return matchesSearch && matchesBrand && matchesCategory;
    });

    // Get retailer information for each product
    const productsWithRetailers = await Promise.all(
      filteredProducts.map(async ({ product, brand, category }) => {
        // Get product retailers with retailer info joined
        const productRetailerData = await db.select({
          productRetailer: productRetailers,
          retailer: retailers
        })
          .from(productRetailers)
          .leftJoin(retailers, eq(productRetailers.retailerId, retailers.id))
          .where(eq(productRetailers.productId, product.id));

        const retailerList = productRetailerData.map(({ productRetailer, retailer }) => ({
          id: productRetailer.retailerId,
          name: retailer?.name || "Unknown Retailer",
          logo: retailer?.logo || "",
          price: parseFloat(productRetailer.price),
          originalPrice: productRetailer.originalPrice ? parseFloat(productRetailer.originalPrice) : undefined,
          currency: "USD",
          availability: productRetailer.inStock ? 'in-stock' : 'out-of-stock',
          shippingInfo: "Free shipping over $100",
          returnPolicy: "30 day returns",
          link: productRetailer.url
        }));

        const prices = retailerList.map(r => r.price);
        const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;
        const highestPrice = prices.length > 0 ? Math.max(...prices) : 0;

        return {
          id: product.id,
          name: product.name,
          slug: product.slug,
          brand: brand?.name || "Unknown Brand",
          category: category?.name || "Unknown Category",
          subcategory: category?.name || "Unknown Category",
          images: product.images || [],
          description: product.description || "",
          retailers: retailerList,
          lowestPrice,
          highestPrice,
          priceHistory: [],
          rating: parseFloat(product.rating || "4.5"),
          reviewCount: product.reviewCount || 0,
          sizes: product.sizes || [],
          colors: product.colors || [],
          tags: product.tags || [],
          trending: product.isTrending || false,
          priceDropPercentage: retailerList[0]?.originalPrice && retailerList[0]?.price 
            ? Math.floor(((retailerList[0].originalPrice - retailerList[0].price) / retailerList[0].originalPrice) * 100)
            : undefined,
          lastPriceUpdate: new Date(),
          similarProducts: []
        };
      })
    );

    // Sort products
    let sortedProducts = [...productsWithRetailers];
    switch (sortBy) {
      case "price-low":
        sortedProducts.sort((a, b) => a.lowestPrice - b.lowestPrice);
        break;
      case "price-high":
        sortedProducts.sort((a, b) => b.lowestPrice - a.lowestPrice);
        break;
      case "newest":
        sortedProducts.sort((a, b) => (b.id - a.id)); // Using ID as proxy for newest
        break;
      case "trending":
        sortedProducts.sort((a, b) => {
          // First sort by trending status
          const trendingDiff = (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
          if (trendingDiff !== 0) return trendingDiff;
          // Then sort by ID (newer products first)
          return b.id - a.id;
        });
        break;
      case "discount":
        sortedProducts.sort((a, b) => (b.priceDropPercentage || 0) - (a.priceDropPercentage || 0));
        break;
    }

    // Filter by price range
    sortedProducts = sortedProducts.filter(
      p => p.lowestPrice >= Number(minPrice) && p.lowestPrice <= Number(maxPrice)
    );

        return sortedProducts;
      },
      cacheTTL
    );
    
    res.setHeader('X-Cache-TTL', cacheTTL.toString());
    res.json(cachedProducts);
  } catch (error) {
    console.error("Error fetching shop products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Add to wishlist
router.post("/wishlist", isAuthenticated, async (req: any, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.claims.sub;

    await db.insert(wishlist).values({
      userId,
      productId,
      createdAt: new Date()
    });
    
    // Invalidate wishlist cache for this user
    await cacheService.delete('wishlist', userId);

    res.json({ success: true });
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    res.status(500).json({ error: "Failed to add to wishlist" });
  }
});



// Get product details by slug
router.get("/products/slug/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    
    // Use cache-aside pattern for product details
    const cachedProduct = await cacheService.cacheAside(
      'product-detail',
      slug,
      async () => {
        // Get product with brand and category by slug
    const productData = await db.select({
      product: products,
      brand: brands,
      category: categories
    })
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.slug, slug));

    if (!productData.length) {
      return res.status(404).json({ error: "Product not found" });
    }

    const { product, brand, category } = productData[0];

    // Get product retailers with retailer info joined
    const productRetailerData = await db.select({
      productRetailer: productRetailers,
      retailer: retailers
    })
      .from(productRetailers)
      .leftJoin(retailers, eq(productRetailers.retailerId, retailers.id))
      .where(eq(productRetailers.productId, product.id));

    const retailerList = productRetailerData.map(({ productRetailer, retailer }) => ({
      retailerId: productRetailer.retailerId,
      retailer: {
        id: retailer?.id || 0,
        name: retailer?.name || "Unknown Retailer",
        website: retailer?.website || "",
        logo: retailer?.logo || "",
        isPartner: retailer?.isPartner || false,
        apiIntegration: retailer?.apiIntegration || null
      },
      price: productRetailer.price,
      originalPrice: productRetailer.originalPrice,
      isOnSale: productRetailer.isOnSale,
      inStock: productRetailer.inStock,
      url: productRetailer.url,
      shippingInfo: productRetailer.shippingInfo || "Free shipping over $100",
      lastUpdated: productRetailer.lastUpdated,
      priceHistory: productRetailer.priceHistory || []
    }));

    const productWithDetails = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      brandId: product.brandId,
      categoryId: product.categoryId,
      price: product.price,
      originalPrice: product.originalPrice,
      images: product.images || [],
      colors: product.colors || [],
      sizes: product.sizes || [],
      gender: product.gender,
      material: product.material,
      careInstructions: product.careInstructions,
      sustainabilityRating: product.sustainabilityRating,
      affiliateUrl: product.affiliateUrl,
      externalId: product.externalId,
      isNew: product.isNew,
      isTrending: product.isTrending,
      isOnSale: product.isOnSale,
      inStock: product.inStock,
      rating: product.rating,
      reviewCount: product.reviewCount,
      createdAt: product.createdAt,
      styleVector: product.styleVector,
      tags: product.tags || [],
      materials: product.materials || [],
      brand: brand || { id: 0, name: "Unknown Brand", slug: "", logo: null, description: null, isLuxury: false, website: null, apiIntegration: null },
      category: category || { id: 0, name: "Unknown Category", slug: "", parentId: null, image: null },
      retailers: retailerList
    };

        return productWithDetails;
      },
      600 // 10 minutes TTL for product details
    );
    
    res.setHeader('X-Cache-TTL', '600');
    res.json(cachedProduct);
  } catch (error) {
    console.error("Error fetching product details by slug:", error);
    res.status(500).json({ error: "Failed to fetch product details" });
  }
});

// Get product details with all retailer options
router.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Use cache-aside pattern for product by ID
    const cachedProduct = await cacheService.cacheAside(
      'product-id',
      id,
      async () => {
        // Get product with brand and category
    const productData = await db.select({
      product: products,
      brand: brands,
      category: categories
    })
      .from(products)
      .leftJoin(brands, eq(products.brandId, brands.id))
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.id, parseInt(id)));

    if (!productData.length) {
      return res.status(404).json({ error: "Product not found" });
    }

    const { product, brand, category } = productData[0];

    // Get product retailers with retailer info joined
    const productRetailerData = await db.select({
      productRetailer: productRetailers,
      retailer: retailers
    })
      .from(productRetailers)
      .leftJoin(retailers, eq(productRetailers.retailerId, retailers.id))
      .where(eq(productRetailers.productId, product.id));

    const retailerList = productRetailerData.map(({ productRetailer, retailer }) => ({
      id: productRetailer.retailerId,
      name: retailer?.name || "Unknown Retailer",
      logo: retailer?.logo || "",
      price: parseFloat(productRetailer.price),
      originalPrice: productRetailer.originalPrice ? parseFloat(productRetailer.originalPrice) : undefined,
      currency: "USD",
      availability: productRetailer.inStock ? 'in-stock' : 'out-of-stock',
      shippingInfo: "Free shipping over $100",
      returnPolicy: "30 day returns",
      link: productRetailer.url
    }));

    const prices = retailerList.map(r => r.price);
    const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;
    const highestPrice = prices.length > 0 ? Math.max(...prices) : 0;

    const productWithDetails = {
      id: product.id,
      name: product.name,
      brand: brand?.name || "Unknown Brand",
      category: category?.name || "Unknown Category",
      subcategory: category?.name || "Unknown Category",
      images: product.images || [],
      description: product.description || "",
      retailers: retailerList,
      lowestPrice,
      highestPrice,
      priceHistory: [],
      rating: parseFloat(product.rating || "4.5"),
      reviewCount: product.reviewCount || 0,
      sizes: product.sizes || [],
      colors: product.colors || [],
      tags: product.tags || [],
      trending: product.isTrending || false,
      lastPriceUpdate: new Date(),
      similarProducts: []
    };

        return productWithDetails;
      },
      600 // 10 minutes TTL
    );
    
    res.setHeader('X-Cache-TTL', '600');
    res.json(cachedProduct);
  } catch (error) {
    console.error("Error fetching product details:", error);
    res.status(500).json({ error: "Failed to fetch product details" });
  }
});

export default router;