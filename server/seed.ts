import { db } from "./db";
import { 
  brands, retailers, categories, products, productRetailers,
  users, priceHistoryLog 
} from "@shared/schema";

export async function seedDatabase() {
  console.log("🌱 Seeding database...");

  try {
    // Clear existing data (in reverse dependency order)
    await db.delete(priceHistoryLog);
    await db.delete(productRetailers);
    await db.delete(products);
    await db.delete(categories);
    await db.delete(retailers);
    await db.delete(brands);

    // Seed brands
    const brandData = [
      { 
        name: "Gucci", 
        slug: "gucci", 
        isLuxury: true, 
        description: "Italian luxury fashion house founded in 1921",
        website: "https://www.gucci.com",
        apiIntegration: null
      },
      { 
        name: "Prada", 
        slug: "prada", 
        isLuxury: true, 
        description: "Italian luxury fashion house specializing in leather handbags",
        website: "https://www.prada.com",
        apiIntegration: null
      },
      { 
        name: "Balenciaga", 
        slug: "balenciaga", 
        isLuxury: true, 
        description: "Spanish luxury fashion house known for innovative designs",
        website: "https://www.balenciaga.com",
        apiIntegration: null
      },
      { 
        name: "Valentino", 
        slug: "valentino", 
        isLuxury: true, 
        description: "Italian luxury fashion house founded by Valentino Garavani",
        website: "https://www.valentino.com",
        apiIntegration: null
      },
      { 
        name: "Cartier", 
        slug: "cartier", 
        isLuxury: true, 
        description: "French luxury jewelry and watch manufacturer",
        website: "https://www.cartier.com",
        apiIntegration: null
      },
      { 
        name: "Chanel", 
        slug: "chanel", 
        isLuxury: true, 
        description: "French luxury fashion house founded by Coco Chanel",
        website: "https://www.chanel.com",
        apiIntegration: null
      },
      { 
        name: "Dior", 
        slug: "dior", 
        isLuxury: true, 
        description: "French luxury fashion house founded by Christian Dior",
        website: "https://www.dior.com",
        apiIntegration: null
      },
      { 
        name: "Versace", 
        slug: "versace", 
        isLuxury: true, 
        description: "Italian luxury fashion company founded by Gianni Versace",
        website: "https://www.versace.com",
        apiIntegration: null
      },
      { 
        name: "Nike", 
        slug: "nike", 
        isLuxury: false, 
        description: "American multinational corporation engaged in athletic footwear",
        website: "https://www.nike.com",
        apiIntegration: null
      },
      { 
        name: "Adidas", 
        slug: "adidas", 
        isLuxury: false, 
        description: "German multinational corporation that designs athletic shoes",
        website: "https://www.adidas.com",
        apiIntegration: null
      },
      { 
        name: "Saint Laurent", 
        slug: "saint-laurent", 
        isLuxury: true, 
        description: "French luxury fashion house founded by Yves Saint Laurent",
        website: "https://www.ysl.com",
        apiIntegration: null
      },
      { 
        name: "Hermès", 
        slug: "hermes", 
        isLuxury: true, 
        description: "French luxury goods manufacturer specializing in leather",
        website: "https://www.hermes.com",
        apiIntegration: null
      }
    ];

    await db.insert(brands).values(brandData);

    // Seed retailers
    const retailerData = [
      { 
        name: "Net-A-Porter", 
        website: "https://net-a-porter.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "net-a-porter",
          enabled: false,
          commission: 8.5
        }
      },
      { 
        name: "Farfetch", 
        website: "https://farfetch.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "farfetch",
          enabled: false,
          commission: 10.0
        }
      },
      { 
        name: "SSENSE", 
        website: "https://ssense.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "ssense",
          enabled: false,
          commission: 7.5
        }
      },
      { 
        name: "Mr Porter", 
        website: "https://mrporter.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "mrporter",
          enabled: false,
          commission: 9.0
        }
      },
      { 
        name: "Matches Fashion", 
        website: "https://matchesfashion.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "matches",
          enabled: false,
          commission: 8.0
        }
      },
      { 
        name: "24S", 
        website: "https://24s.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "24s",
          enabled: false,
          commission: 7.0
        }
      },
      { 
        name: "Mytheresa", 
        website: "https://mytheresa.com", 
        isPartner: true,
        logo: null,
        apiIntegration: {
          provider: "mytheresa",
          enabled: false,
          commission: 9.5
        }
      }
    ];

    await db.insert(retailers).values(retailerData);

    // Seed categories
    const categoryData = [
      { name: "Women", slug: "women", parentId: null, image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?ixlib=rb-4.0.3" },
      { name: "Men", slug: "men", parentId: null, image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3" },
      { name: "Accessories", slug: "accessories", parentId: null, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3" },
      { name: "Handbags", slug: "handbags", parentId: 1, image: null },
      { name: "Shoes", slug: "shoes", parentId: null, image: null },
      { name: "Watches", slug: "watches", parentId: 3, image: null },
      { name: "Dresses", slug: "dresses", parentId: 1, image: null },
      { name: "Sneakers", slug: "sneakers", parentId: 5, image: null },
      { name: "Jewelry", slug: "jewelry", parentId: 3, image: null },
      { name: "Suits", slug: "suits", parentId: 2, image: null }
    ];

    await db.insert(categories).values(categoryData);

    // Seed products with rich data
    const productData = [
      {
        name: "GG Marmont Matelassé Shoulder Bag",
        slug: "gg-marmont-matelasse-shoulder-bag",
        description: "Crafted from soft matelassé chevron leather with antique gold-toned hardware. The GG logo is displayed as a Double G, a design inspired by an archival piece from the 1970s.",
        brandId: 1, // Gucci
        categoryId: 4, // Handbags
        images: [
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3"
        ],
        colors: ["Black", "Red", "Pink", "White"],
        sizes: ["Small", "Medium", "Large"],
        gender: "Women",
        isNew: false,
        isTrending: true,
        rating: "4.8",
        reviewCount: 128,
        styleVector: [0.8, 0.9, 0.7, 0.85, 0.75],
        tags: ["luxury", "designer", "leather", "iconic", "versatile"],
        materials: ["Matelassé Leather", "Antique Gold Hardware"]
      },
      {
        name: "Triple S Clear Sole Sneakers",
        slug: "triple-s-clear-sole-sneakers",
        description: "Chunky sneakers with clear sole construction featuring layered upper design in mesh, leather and nubuck. Signature Triple S proportions with exaggerated silhouette.",
        brandId: 3, // Balenciaga
        categoryId: 8, // Sneakers
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3"
        ],
        colors: ["White", "Black", "Grey", "Beige"],
        sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
        gender: "Unisex",
        isNew: false,
        isTrending: true,
        rating: "4.6",
        reviewCount: 89,
        styleVector: [0.7, 0.6, 0.8, 0.9, 0.85],
        tags: ["chunky", "designer", "streetwear", "statement", "comfortable"],
        materials: ["Mesh", "Leather", "Nubuck", "Clear Rubber Sole"]
      },
      {
        name: "Rockstud Spike Leather Mini Dress",
        slug: "rockstud-spike-leather-mini-dress",
        description: "Mini dress in soft nappa leather featuring the iconic Rockstud Spike detailing. Cut to a fitted silhouette with a slightly flared hemline for a modern feminine appeal.",
        brandId: 4, // Valentino
        categoryId: 7, // Dresses
        images: [
          "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3"
        ],
        colors: ["Black", "Red", "Ivory"],
        sizes: ["XS", "S", "M", "L", "XL"],
        gender: "Women",
        isNew: true,
        isTrending: false,
        rating: "4.9",
        reviewCount: 67,
        styleVector: [0.9, 0.85, 0.8, 0.7, 0.9],
        tags: ["luxury", "leather", "edgy", "cocktail", "statement"],
        materials: ["Nappa Leather", "Metal Studs"]
      },
      {
        name: "Tank Must de Cartier Watch",
        slug: "tank-must-de-cartier-watch",
        description: "Iconic rectangular watch case in steel with lacquered dial. Swiss quartz movement with date display. Water-resistant and featuring the signature Cartier crown.",
        brandId: 5, // Cartier
        categoryId: 6, // Watches
        images: [
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3"
        ],
        colors: ["Gold", "Silver", "Rose Gold"],
        sizes: ["Small", "Large"],
        gender: "Unisex",
        isNew: false,
        isTrending: true,
        rating: "4.7",
        reviewCount: 203,
        styleVector: [0.95, 0.9, 0.85, 0.8, 0.9],
        tags: ["luxury", "iconic", "timeless", "elegant", "investment"],
        materials: ["Steel", "Sapphire Crystal", "Leather Strap"]
      },
      {
        name: "Lady Dior Medium Handbag",
        slug: "lady-dior-medium-handbag",
        description: "Crafted in black lambskin with Cannage stitching, a technique inspired by Napoleon III chairs. Adorned with a silver-finish metal D.I.O.R. charm.",
        brandId: 7, // Dior
        categoryId: 4, // Handbags
        images: [
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3"
        ],
        colors: ["Black", "Navy", "Red", "Pink"],
        sizes: ["Mini", "Medium", "Large"],
        gender: "Women",
        isNew: false,
        isTrending: true,
        rating: "4.9",
        reviewCount: 156,
        styleVector: [0.95, 0.9, 0.8, 0.85, 0.9],
        tags: ["luxury", "iconic", "elegant", "cannage", "timeless"],
        materials: ["Lambskin", "Silver Hardware", "Cannage Stitching"]
      },
      {
        name: "Air Jordan 1 Retro High OG",
        slug: "air-jordan-1-retro-high-og",
        description: "The original that started it all. This AJ1 brings back the classic colorway with premium leather upper and iconic basketball silhouette.",
        brandId: 9, // Nike
        categoryId: 8, // Sneakers
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3",
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3"
        ],
        colors: ["Chicago", "Bred", "Royal", "Shadow"],
        sizes: ["6", "7", "8", "9", "10", "11", "12", "13"],
        gender: "Unisex",
        isNew: false,
        isTrending: true,
        rating: "4.8",
        reviewCount: 342,
        styleVector: [0.6, 0.7, 0.9, 0.8, 0.7],
        tags: ["iconic", "basketball", "retro", "classic", "collectible"],
        materials: ["Leather", "Rubber Sole", "Nylon Lining"]
      }
    ];

    await db.insert(products).values(productData);

    // Seed product retailers with pricing
    const productRetailerData = [
      // GG Marmont Bag (Product ID: 1)
      { 
        productId: 1, 
        retailerId: 1, 
        price: "1890.00", 
        originalPrice: "2360.00", 
        isOnSale: true, 
        inStock: true,
        url: "https://net-a-porter.com/product/1",
        priceHistory: [
          { price: "2360.00", date: "2024-01-01T00:00:00Z" },
          { price: "1890.00", date: "2024-01-15T00:00:00Z" }
        ]
      },
      { 
        productId: 1, 
        retailerId: 2, 
        price: "1950.00", 
        originalPrice: "2360.00", 
        isOnSale: true, 
        inStock: true,
        url: "https://farfetch.com/product/1",
        priceHistory: [
          { price: "2360.00", date: "2024-01-01T00:00:00Z" },
          { price: "1950.00", date: "2024-01-10T00:00:00Z" }
        ]
      },
      { 
        productId: 1, 
        retailerId: 3, 
        price: "2100.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://ssense.com/product/1",
        priceHistory: [
          { price: "2100.00", date: "2024-01-01T00:00:00Z" }
        ]
      },

      // Balenciaga Sneakers (Product ID: 2)
      { 
        productId: 2, 
        retailerId: 1, 
        price: "895.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://net-a-porter.com/product/2",
        priceHistory: [
          { price: "895.00", date: "2024-01-01T00:00:00Z" }
        ]
      },
      { 
        productId: 2, 
        retailerId: 2, 
        price: "895.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://farfetch.com/product/2",
        priceHistory: [
          { price: "895.00", date: "2024-01-01T00:00:00Z" }
        ]
      },
      { 
        productId: 2, 
        retailerId: 3, 
        price: "920.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: false,
        url: "https://ssense.com/product/2",
        priceHistory: [
          { price: "920.00", date: "2024-01-01T00:00:00Z" }
        ]
      },

      // Valentino Dress (Product ID: 3)
      { 
        productId: 3, 
        retailerId: 1, 
        price: "3490.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://net-a-porter.com/product/3",
        priceHistory: [
          { price: "3490.00", date: "2024-01-01T00:00:00Z" }
        ]
      },
      { 
        productId: 3, 
        retailerId: 7, 
        price: "3450.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://mytheresa.com/product/3",
        priceHistory: [
          { price: "3450.00", date: "2024-01-01T00:00:00Z" }
        ]
      },

      // Cartier Watch (Product ID: 4)
      { 
        productId: 4, 
        retailerId: 1, 
        price: "2750.00", 
        originalPrice: "3100.00", 
        isOnSale: true, 
        inStock: true,
        url: "https://net-a-porter.com/product/4",
        priceHistory: [
          { price: "3100.00", date: "2024-01-01T00:00:00Z" },
          { price: "2750.00", date: "2024-01-20T00:00:00Z" }
        ]
      },
      { 
        productId: 4, 
        retailerId: 2, 
        price: "2890.00", 
        originalPrice: "3100.00", 
        isOnSale: true, 
        inStock: true,
        url: "https://farfetch.com/product/4",
        priceHistory: [
          { price: "3100.00", date: "2024-01-01T00:00:00Z" },
          { price: "2890.00", date: "2024-01-18T00:00:00Z" }
        ]
      },

      // Lady Dior Bag (Product ID: 5)
      { 
        productId: 5, 
        retailerId: 1, 
        price: "4200.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://net-a-porter.com/product/5",
        priceHistory: [
          { price: "4200.00", date: "2024-01-01T00:00:00Z" }
        ]
      },
      { 
        productId: 5, 
        retailerId: 6, 
        price: "4150.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://24s.com/product/5",
        priceHistory: [
          { price: "4150.00", date: "2024-01-01T00:00:00Z" }
        ]
      },

      // Air Jordan 1 (Product ID: 6)
      { 
        productId: 6, 
        retailerId: 3, 
        price: "170.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: true,
        url: "https://ssense.com/product/6",
        priceHistory: [
          { price: "170.00", date: "2024-01-01T00:00:00Z" }
        ]
      },
      { 
        productId: 6, 
        retailerId: 2, 
        price: "180.00", 
        originalPrice: null, 
        isOnSale: false, 
        inStock: false,
        url: "https://farfetch.com/product/6",
        priceHistory: [
          { price: "180.00", date: "2024-01-01T00:00:00Z" }
        ]
      }
    ];

    await db.insert(productRetailers).values(productRetailerData);

    console.log("✅ Database seeded successfully!");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("Seeding complete!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      process.exit(1);
    });
}