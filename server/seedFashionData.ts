import { db } from "./db";
import { brands, categories, retailers, products, productRetailers } from "@shared/schema";

export async function seedFashionData() {
  console.log("🌱 Seeding fashion data...");

  // Seed luxury brands
  const brandData = await db.insert(brands).values([
    {
      name: "CHANEL",
      slug: "chanel",
      description: "French luxury fashion house known for timeless elegance",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Chanel-Logo.png",
      isLuxury: true,
      website: "https://www.chanel.com",
      apiIntegration: {
        provider: "chanel_api",
        enabled: true,
        commission: 8.5
      }
    },
    {
      name: "Louis Vuitton",
      slug: "louis-vuitton",
      description: "French luxury fashion house and leather goods company",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Louis-Vuitton-Logo.png",
      isLuxury: true,
      website: "https://us.louisvuitton.com",
      apiIntegration: {
        provider: "lv_api",
        enabled: true,
        commission: 9.2
      }
    },
    {
      name: "Gucci",
      slug: "gucci",
      description: "Italian luxury fashion and leather goods brand",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Gucci-Logo.png",
      isLuxury: true,
      website: "https://www.gucci.com",
      apiIntegration: {
        provider: "gucci_api",
        enabled: true,
        commission: 8.8
      }
    },
    {
      name: "Prada",
      slug: "prada",
      description: "Italian luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Prada-Logo.png",
      isLuxury: true,
      website: "https://www.prada.com",
      apiIntegration: {
        provider: "prada_api",
        enabled: true,
        commission: 8.0
      }
    },
    {
      name: "Hermès",
      slug: "hermes",
      description: "French luxury goods manufacturer",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Hermes-Logo.png",
      isLuxury: true,
      website: "https://www.hermes.com",
      apiIntegration: {
        provider: "hermes_api",
        enabled: true,
        commission: 10.5
      }
    },
    {
      name: "Dior",
      slug: "dior",
      description: "French luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Dior-Logo.png",
      isLuxury: true,
      website: "https://www.dior.com",
      apiIntegration: {
        provider: "dior_api",
        enabled: true,
        commission: 8.7
      }
    },
    {
      name: "Versace",
      slug: "versace",
      description: "Italian luxury fashion company",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Versace-Logo.png",
      isLuxury: true,
      website: "https://www.versace.com",
      apiIntegration: {
        provider: "versace_api",
        enabled: true,
        commission: 7.5
      }
    },
    {
      name: "Balenciaga",
      slug: "balenciaga",
      description: "Spanish luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Balenciaga-Logo.png",
      isLuxury: true,
      website: "https://www.balenciaga.com",
      apiIntegration: {
        provider: "balenciaga_api",
        enabled: true,
        commission: 8.3
      }
    },
    {
      name: "Saint Laurent",
      slug: "saint-laurent",
      description: "French luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Saint-Laurent-Logo.png",
      isLuxury: true,
      website: "https://www.ysl.com",
      apiIntegration: {
        provider: "ysl_api",
        enabled: true,
        commission: 8.1
      }
    },
    {
      name: "Bottega Veneta",
      slug: "bottega-veneta",
      description: "Italian luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Bottega-Veneta-Logo.png",
      isLuxury: true,
      website: "https://www.bottegaveneta.com",
      apiIntegration: {
        provider: "bv_api",
        enabled: true,
        commission: 8.4
      }
    },
    {
      name: "Valentino",
      slug: "valentino",
      description: "Italian luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Valentino-Logo.png",
      isLuxury: true,
      website: "https://www.valentino.com",
      apiIntegration: {
        provider: "valentino_api",
        enabled: true,
        commission: 7.8
      }
    },
    {
      name: "Givenchy",
      slug: "givenchy",
      description: "French luxury fashion and perfumes house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Givenchy-Logo.png",
      isLuxury: true,
      website: "https://www.givenchy.com",
      apiIntegration: {
        provider: "givenchy_api",
        enabled: true,
        commission: 7.9
      }
    },
    {
      name: "Dolce & Gabbana",
      slug: "dolce-gabbana",
      description: "Italian luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Dolce-Gabbana-Logo.png",
      isLuxury: true,
      website: "https://www.dolcegabbana.com",
      apiIntegration: {
        provider: "dg_api",
        enabled: true,
        commission: 7.6
      }
    },
    {
      name: "Tom Ford",
      slug: "tom-ford",
      description: "American luxury fashion brand",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Tom-Ford-Logo.png",
      isLuxury: true,
      website: "https://www.tomford.com",
      apiIntegration: {
        provider: "tomford_api",
        enabled: true,
        commission: 8.9
      }
    },
    {
      name: "Celine",
      slug: "celine",
      description: "French luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Celine-Logo.png",
      isLuxury: true,
      website: "https://www.celine.com",
      apiIntegration: {
        provider: "celine_api",
        enabled: true,
        commission: 8.2
      }
    },
    {
      name: "Off-White",
      slug: "off-white",
      description: "Italian luxury streetwear brand",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Off-White-Logo.png",
      isLuxury: true,
      website: "https://www.off---white.com",
      apiIntegration: {
        provider: "offwhite_api",
        enabled: true,
        commission: 7.3
      }
    },
    {
      name: "Burberry",
      slug: "burberry",
      description: "British luxury fashion house with iconic trench coats",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Burberry-Logo.png",
      isLuxury: true,
      website: "https://us.burberry.com",
      apiIntegration: {
        provider: "burberry_api",
        enabled: true,
        commission: 7.2
      }
    },
    {
      name: "Michael Kors",
      slug: "michael-kors",
      description: "American fashion designer brand",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Michael-Kors-Logo.png",
      isLuxury: false,
      website: "https://www.michaelkors.com",
      apiIntegration: {
        provider: "michael_kors_api",
        enabled: true,
        commission: 6.8
      }
    },
    {
      name: "Fossil",
      slug: "fossil",
      description: "American fashion brand specializing in watches and accessories",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Fossil-Logo.png",
      isLuxury: false,
      website: "https://www.fossil.com",
      apiIntegration: {
        provider: "fossil_api",
        enabled: true,
        commission: 5.5
      }
    },
    {
      name: "Quay Australia",
      slug: "quay",
      description: "Australian sunglasses brand",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Quay-Logo.png",
      isLuxury: false,
      website: "https://www.quayaustralia.com",
      apiIntegration: {
        provider: "quay_api",
        enabled: true,
        commission: 9.2
      }
    },
    {
      name: "Kate Spade",
      slug: "kate-spade",
      description: "American luxury fashion design house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Kate-Spade-Logo.png",
      isLuxury: true,
      website: "https://www.katespade.com",
      apiIntegration: {
        provider: "kate_spade_api",
        enabled: true,
        commission: 7.8
      }
    },
    {
      name: "Fendi",
      slug: "fendi",
      description: "Italian luxury fashion house",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Fendi-Logo.png",
      isLuxury: true,
      website: "https://www.fendi.com",
      apiIntegration: {
        provider: "fendi_api",
        enabled: true,
        commission: 8.0
      }
    },
    {
      name: "Swatch",
      slug: "swatch",
      description: "Swiss watchmaker known for colorful designs",
      logo: "https://logos-world.net/wp-content/uploads/2020/04/Swatch-Logo.png",
      isLuxury: false,
      website: "https://www.swatch.com",
      apiIntegration: {
        provider: "swatch_api",
        enabled: true,
        commission: 6.2
      }
    }
  ]).returning();

  // Seed categories
  const categoryData = await db.insert(categories).values([
    {
      name: "Handbags",
      slug: "handbags",
      description: "Luxury handbags, purses, and designer bags"
    },
    {
      name: "Shoes",
      slug: "shoes",
      description: "Designer shoes, heels, sneakers, and boots"
    },
    {
      name: "Clothing",
      slug: "clothing",
      description: "Designer clothing, dresses, suits, and apparel"
    },
    {
      name: "Jewelry",
      slug: "jewelry",
      description: "Fine jewelry, watches, and luxury accessories"
    },
    {
      name: "Sunglasses",
      slug: "sunglasses",
      description: "Designer sunglasses and luxury eyewear"
    },
    {
      name: "Watches",
      slug: "watches", 
      description: "Luxury watches and timepieces"
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Belts, scarves, wallets, and luxury accessories"
    },
    {
      name: "Beauty",
      slug: "beauty",
      description: "Luxury cosmetics, skincare, and fragrances"
    },
    {
      name: "Men's",
      slug: "mens",
      description: "Men's luxury fashion and accessories"
    },
    {
      name: "Women's",
      slug: "womens",
      description: "Women's luxury fashion and accessories"
    }
  ]).returning();

  // Seed retailers
  const retailerData = await db.insert(retailers).values([
    {
      name: "NET-A-PORTER",
      website: "https://www.net-a-porter.com",
      apiIntegration: {
        provider: "net_a_porter",
        enabled: true,
        commission: 8.5
      }
    },
    {
      name: "Nordstrom",
      website: "https://www.nordstrom.com",
      apiIntegration: {
        provider: "nordstrom",
        enabled: true,
        commission: 7.2
      }
    },
    {
      name: "Saks Fifth Avenue",
      website: "https://www.saksfifthavenue.com",
      apiIntegration: {
        provider: "saks",
        enabled: true,
        commission: 9.0
      }
    },
    {
      name: "Bloomingdale's",
      website: "https://www.bloomingdales.com",
      apiIntegration: {
        provider: "bloomingdales",
        enabled: true,
        commission: 6.8
      }
    }
  ]).returning();

  // Helper function to get brand by slug
  const getBrand = (slug: string) => brandData.find(b => b.slug === slug)!;
  const getCategory = (slug: string) => categoryData.find(c => c.slug === slug)!;

  // Seed luxury fashion products
  const productData = await db.insert(products).values([
    // CHANEL Sunglasses
    {
      name: "CHANEL Round Sunglasses",
      slug: "chanel-round-sunglasses",
      description: "Iconic round sunglasses with interlocking CC logo",
      brandId: getBrand("chanel").id,
      categoryId: getCategory("sunglasses").id,
      gender: "women",
      images: [
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
      ],
      colors: ["Black", "Tortoiseshell", "Gold"],
      sizes: ["One Size"],
      materials: ["Acetate", "Metal"],
      sku: "CH5450-C501S6",
      isNew: false,
      isTrending: true,
      onSale: false
    },
    {
      name: "CHANEL Cat Eye Sunglasses",
      slug: "chanel-cat-eye-sunglasses",
      description: "Elegant cat eye sunglasses with quilted temples",
      brandId: getBrand("chanel").id,
      categoryId: getCategory("sunglasses").id,
      gender: "women",
      images: [
        "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500",
        "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500"
      ],
      colors: ["Black", "Brown", "Navy"],
      sizes: ["One Size"],
      materials: ["Acetate"],
      sku: "CH5416-C888S5",
      isNew: true,
      isTrending: true,
      onSale: false
    },
    // Burberry Sunglasses
    {
      name: "Burberry Check Detail Sunglasses",
      slug: "burberry-check-sunglasses",
      description: "Classic sunglasses featuring iconic Burberry check pattern",
      brandId: getBrand("burberry").id,
      categoryId: getCategory("sunglasses").id,
      gender: "unisex",
      images: [
        "https://images.unsplash.com/photo-1556015048-4d3aa7395629?w=500",
        "https://images.unsplash.com/photo-1580836022683-6b7c6c20e1fd?w=500"
      ],
      colors: ["Check", "Black", "Brown"],
      sizes: ["One Size"],
      materials: ["Acetate", "Metal"],
      sku: "BE4291-3001/87",
      isNew: false,
      isTrending: true,
      onSale: false
    },
    // Michael Kors Watches
    {
      name: "Michael Kors Lexington Watch",
      slug: "michael-kors-lexington-watch",
      description: "Gold-tone chronograph watch with crystal accents",
      brandId: getBrand("michael-kors").id,
      categoryId: getCategory("watches").id,
      gender: "women",
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500"
      ],
      colors: ["Gold", "Rose Gold", "Silver"],
      sizes: ["38mm", "42mm"],
      materials: ["Stainless Steel", "Crystal"],
      sku: "MK5605",
      isNew: false,
      isTrending: true,
      onSale: true
    },
    // Fossil Watches
    {
      name: "Fossil Gen 5 Smartwatch",
      slug: "fossil-gen-5-smartwatch",
      description: "Touchscreen smartwatch with heart rate tracking",
      brandId: getBrand("fossil").id,
      categoryId: getCategory("watches").id,
      gender: "unisex",
      images: [
        "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500",
        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500"
      ],
      colors: ["Black", "Rose Gold", "Silver"],
      sizes: ["44mm"],
      materials: ["Stainless Steel", "Silicone"],
      sku: "FTW4025",
      isNew: true,
      isTrending: true,
      onSale: false
    },
    // Quay Sunglasses
    {
      name: "Quay Australia Hardwire Sunglasses",
      slug: "quay-hardwire-sunglasses",
      description: "Bold rectangular frames with flat top design",
      brandId: getBrand("quay").id,
      categoryId: getCategory("sunglasses").id,
      gender: "unisex",
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500"
      ],
      colors: ["Black", "Clear", "Tortoiseshell"],
      sizes: ["One Size"],
      materials: ["Polycarbonate"],
      sku: "QU-000244",
      isNew: false,
      isTrending: true,
      onSale: true
    },
    // Kate Spade Accessories
    {
      name: "Kate Spade Margaux Medium Satchel",
      slug: "kate-spade-margaux-satchel",
      description: "Structured saffiano leather satchel with signature spade",
      brandId: getBrand("kate-spade").id,
      categoryId: getCategory("bags-accessories").id,
      gender: "women",
      images: [
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
      ],
      colors: ["Black", "Pink", "Beige", "Red"],
      sizes: ["Medium"],
      materials: ["Saffiano Leather"],
      sku: "PXRUA166",
      isNew: true,
      isTrending: true,
      onSale: false
    },
    // Fendi Sunglasses
    {
      name: "Fendi FF Logo Sunglasses",
      slug: "fendi-ff-logo-sunglasses",
      description: "Oversized sunglasses with FF logo on temples",
      brandId: getBrand("fendi").id,
      categoryId: getCategory("sunglasses").id,
      gender: "women",
      images: [
        "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500",
        "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500"
      ],
      colors: ["Black", "Brown", "Havana"],
      sizes: ["One Size"],
      materials: ["Acetate", "Metal"],
      sku: "FF0359/G/S",
      isNew: false,
      isTrending: true,
      onSale: false
    }
  ]).returning();

  // Seed product retailer relationships with pricing
  const productRetailerData = [
    // CHANEL Round Sunglasses
    { productId: productData[0].id, retailerId: retailerData[0].id, price: "425.00", url: "https://www.net-a-porter.com/chanel-round" },
    { productId: productData[0].id, retailerId: retailerData[2].id, price: "425.00", url: "https://www.saksfifthavenue.com/chanel-round" },
    
    // CHANEL Cat Eye
    { productId: productData[1].id, retailerId: retailerData[0].id, price: "390.00", url: "https://www.net-a-porter.com/chanel-cat-eye" },
    { productId: productData[1].id, retailerId: retailerData[1].id, price: "390.00", url: "https://www.nordstrom.com/chanel-cat-eye" },
    
    // Burberry Check
    { productId: productData[2].id, retailerId: retailerData[1].id, price: "285.00", url: "https://www.nordstrom.com/burberry-check" },
    { productId: productData[2].id, retailerId: retailerData[3].id, price: "285.00", url: "https://www.bloomingdales.com/burberry-check" },
    
    // Michael Kors Watch
    { productId: productData[3].id, retailerId: retailerData[1].id, price: "195.00", url: "https://www.nordstrom.com/michael-kors-lexington" },
    { productId: productData[3].id, retailerId: retailerData[3].id, price: "195.00", url: "https://www.bloomingdales.com/michael-kors-lexington" },
    
    // Fossil Smartwatch
    { productId: productData[4].id, retailerId: retailerData[1].id, price: "255.00", url: "https://www.nordstrom.com/fossil-gen5" },
    { productId: productData[4].id, retailerId: retailerData[3].id, price: "255.00", url: "https://www.bloomingdales.com/fossil-gen5" },
    
    // Quay Sunglasses
    { productId: productData[5].id, retailerId: retailerData[1].id, price: "65.00", url: "https://www.nordstrom.com/quay-hardwire" },
    { productId: productData[5].id, retailerId: retailerData[3].id, price: "65.00", url: "https://www.bloomingdales.com/quay-hardwire" },
    
    // Kate Spade Bag
    { productId: productData[6].id, retailerId: retailerData[0].id, price: "329.00", url: "https://www.net-a-porter.com/kate-spade-margaux" },
    { productId: productData[6].id, retailerId: retailerData[2].id, price: "329.00", url: "https://www.saksfifthavenue.com/kate-spade-margaux" },
    
    // Fendi Sunglasses
    { productId: productData[7].id, retailerId: retailerData[0].id, price: "350.00", url: "https://www.net-a-porter.com/fendi-ff-logo" },
    { productId: productData[7].id, retailerId: retailerData[2].id, price: "350.00", url: "https://www.saksfifthavenue.com/fendi-ff-logo" }
  ];

  await db.insert(productRetailers).values(productRetailerData.map(item => ({
    ...item,
    priceHistory: [
      { price: item.price, date: new Date().toISOString() }
    ]
  })));

  console.log("✅ Fashion data seeded successfully!");
  console.log(`- ${brandData.length} luxury brands added`);
  console.log(`- ${categoryData.length} product categories added`);
  console.log(`- ${retailerData.length} premium retailers added`);
  console.log(`- ${productData.length} designer products added`);
}