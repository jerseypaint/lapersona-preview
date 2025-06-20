import { db } from "./db";
import { 
  wholesaleAgreements, 
  wholesaleOrders, 
  wholesaleOrderItems, 
  wholesalePricing,
  brands,
  products
} from "@shared/schema";

export async function seedWholesaleData() {
  try {
    console.log("🏢 Seeding wholesale bulk purchasing data...");

    // Create comprehensive wholesale agreements for major brands
    const wholesaleAgreementData = [
      {
        brandId: 1, // Assuming brand ID 1 exists (Gucci)
        agreementName: "Gucci Premium Wholesale Partnership",
        status: "active",
        minimumOrderQuantity: 50,
        minimumOrderValue: "25000.00",
        paymentTerms: "net_30",
        shippingTerms: "fob",
        discountPercentage: "15.00",
        volumeDiscounts: [
          { quantity: 100, discount: 20, description: "20% off orders 100+ units" },
          { quantity: 250, discount: 25, description: "25% off orders 250+ units" },
          { quantity: 500, discount: 30, description: "30% off orders 500+ units" }
        ],
        allowedCategories: ["handbags", "shoes", "accessories", "ready-to-wear"],
        excludedProducts: [],
        seasonalDiscounts: [
          { season: "spring", startDate: "2024-03-01", endDate: "2024-05-31", discount: 5 },
          { season: "fall", startDate: "2024-09-01", endDate: "2024-11-30", discount: 7 }
        ],
        contractStartDate: new Date("2024-01-01"),
        contractEndDate: new Date("2024-12-31")
      },
      {
        brandId: 2, // Chanel
        agreementName: "Chanel Luxury Wholesale Agreement",
        status: "active",
        minimumOrderQuantity: 25,
        minimumOrderValue: "50000.00",
        paymentTerms: "prepaid",
        shippingTerms: "delivered",
        discountPercentage: "12.00",
        volumeDiscounts: [
          { quantity: 50, discount: 15, description: "15% off orders 50+ units" },
          { quantity: 100, discount: 18, description: "18% off orders 100+ units" },
          { quantity: 200, discount: 22, description: "22% off orders 200+ units" }
        ],
        allowedCategories: ["handbags", "jewelry", "perfume", "ready-to-wear"],
        excludedProducts: [],
        seasonalDiscounts: [],
        contractStartDate: new Date("2024-01-01"),
        contractEndDate: new Date("2025-12-31")
      },
      {
        brandId: 3, // Louis Vuitton
        agreementName: "Louis Vuitton Wholesale Partnership",
        status: "active",
        minimumOrderQuantity: 30,
        minimumOrderValue: "40000.00",
        paymentTerms: "net_60",
        shippingTerms: "fob",
        discountPercentage: "18.00",
        volumeDiscounts: [
          { quantity: 75, discount: 22, description: "22% off orders 75+ units" },
          { quantity: 150, discount: 27, description: "27% off orders 150+ units" },
          { quantity: 300, discount: 32, description: "32% off orders 300+ units" }
        ],
        allowedCategories: ["handbags", "luggage", "shoes", "accessories"],
        excludedProducts: [],
        seasonalDiscounts: [
          { season: "summer", startDate: "2024-06-01", endDate: "2024-08-31", discount: 3 }
        ],
        contractStartDate: new Date("2024-01-01"),
        contractEndDate: new Date("2024-12-31")
      },
      {
        brandId: 4, // Prada
        agreementName: "Prada Elite Wholesale Terms",
        status: "active",
        minimumOrderQuantity: 40,
        minimumOrderValue: "30000.00",
        paymentTerms: "credit_card",
        shippingTerms: "pickup",
        discountPercentage: "20.00",
        volumeDiscounts: [
          { quantity: 80, discount: 25, description: "25% off orders 80+ units" },
          { quantity: 160, discount: 30, description: "30% off orders 160+ units" },
          { quantity: 320, discount: 35, description: "35% off orders 320+ units" }
        ],
        allowedCategories: ["handbags", "shoes", "ready-to-wear", "eyewear"],
        excludedProducts: [],
        seasonalDiscounts: [],
        contractStartDate: new Date("2024-01-01"),
        contractEndDate: new Date("2024-12-31")
      },
      {
        brandId: 5, // Hermès
        agreementName: "Hermès Exclusive Wholesale Access",
        status: "active",
        minimumOrderQuantity: 15,
        minimumOrderValue: "75000.00",
        paymentTerms: "prepaid",
        shippingTerms: "delivered",
        discountPercentage: "10.00",
        volumeDiscounts: [
          { quantity: 30, discount: 12, description: "12% off orders 30+ units" },
          { quantity: 60, discount: 15, description: "15% off orders 60+ units" },
          { quantity: 120, discount: 18, description: "18% off orders 120+ units" }
        ],
        allowedCategories: ["handbags", "accessories", "scarves", "jewelry"],
        excludedProducts: [],
        seasonalDiscounts: [],
        contractStartDate: new Date("2024-01-01"),
        contractEndDate: new Date("2025-12-31")
      }
    ];

    // Insert wholesale agreements
    const insertedAgreements = await db.insert(wholesaleAgreements)
      .values(wholesaleAgreementData)
      .onConflictDoNothing()
      .returning();

    console.log(`✅ Created ${insertedAgreements.length} wholesale agreements`);

    // Create comprehensive wholesale pricing tiers for products
    const wholesalePricingData = [
      // Gucci products (Agreement ID 1)
      {
        productId: 1,
        agreementId: 1,
        tierName: "standard",
        minimumQuantity: 50,
        maximumQuantity: 99,
        wholesalePrice: "850.00",
        retailPrice: "1200.00",
        discountPercentage: "29.17",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 1,
        agreementId: 1,
        tierName: "silver",
        minimumQuantity: 100,
        maximumQuantity: 249,
        wholesalePrice: "800.00",
        retailPrice: "1200.00",
        discountPercentage: "33.33",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 1,
        agreementId: 1,
        tierName: "gold",
        minimumQuantity: 250,
        maximumQuantity: 499,
        wholesalePrice: "750.00",
        retailPrice: "1200.00",
        discountPercentage: "37.50",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 1,
        agreementId: 1,
        tierName: "platinum",
        minimumQuantity: 500,
        maximumQuantity: null,
        wholesalePrice: "700.00",
        retailPrice: "1200.00",
        discountPercentage: "41.67",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      // Chanel products (Agreement ID 2)
      {
        productId: 2,
        agreementId: 2,
        tierName: "standard",
        minimumQuantity: 25,
        maximumQuantity: 49,
        wholesalePrice: "4400.00",
        retailPrice: "5500.00",
        discountPercentage: "20.00",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 2,
        agreementId: 2,
        tierName: "silver",
        minimumQuantity: 50,
        maximumQuantity: 99,
        wholesalePrice: "4200.00",
        retailPrice: "5500.00",
        discountPercentage: "23.64",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 2,
        agreementId: 2,
        tierName: "gold",
        minimumQuantity: 100,
        maximumQuantity: 199,
        wholesalePrice: "4000.00",
        retailPrice: "5500.00",
        discountPercentage: "27.27",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 2,
        agreementId: 2,
        tierName: "platinum",
        minimumQuantity: 200,
        maximumQuantity: null,
        wholesalePrice: "3800.00",
        retailPrice: "5500.00",
        discountPercentage: "30.91",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      // Louis Vuitton products (Agreement ID 3)
      {
        productId: 3,
        agreementId: 3,
        tierName: "standard",
        minimumQuantity: 30,
        maximumQuantity: 74,
        wholesalePrice: "1640.00",
        retailPrice: "2300.00",
        discountPercentage: "28.70",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 3,
        agreementId: 3,
        tierName: "silver",
        minimumQuantity: 75,
        maximumQuantity: 149,
        wholesalePrice: "1550.00",
        retailPrice: "2300.00",
        discountPercentage: "32.61",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 3,
        agreementId: 3,
        tierName: "gold",
        minimumQuantity: 150,
        maximumQuantity: 299,
        wholesalePrice: "1450.00",
        retailPrice: "2300.00",
        discountPercentage: "36.96",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 3,
        agreementId: 3,
        tierName: "platinum",
        minimumQuantity: 300,
        maximumQuantity: null,
        wholesalePrice: "1350.00",
        retailPrice: "2300.00",
        discountPercentage: "41.30",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      // Prada products (Agreement ID 4)
      {
        productId: 4,
        agreementId: 4,
        tierName: "standard",
        minimumQuantity: 40,
        maximumQuantity: 79,
        wholesalePrice: "960.00",
        retailPrice: "1400.00",
        discountPercentage: "31.43",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 4,
        agreementId: 4,
        tierName: "silver",
        minimumQuantity: 80,
        maximumQuantity: 159,
        wholesalePrice: "900.00",
        retailPrice: "1400.00",
        discountPercentage: "35.71",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 4,
        agreementId: 4,
        tierName: "gold",
        minimumQuantity: 160,
        maximumQuantity: 319,
        wholesalePrice: "840.00",
        retailPrice: "1400.00",
        discountPercentage: "40.00",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      {
        productId: 4,
        agreementId: 4,
        tierName: "platinum",
        minimumQuantity: 320,
        maximumQuantity: null,
        wholesalePrice: "780.00",
        retailPrice: "1400.00",
        discountPercentage: "44.29",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2024-12-31")
      },
      // Hermès products (Agreement ID 5)
      {
        productId: 5,
        agreementId: 5,
        tierName: "standard",
        minimumQuantity: 15,
        maximumQuantity: 29,
        wholesalePrice: "9000.00",
        retailPrice: "12000.00",
        discountPercentage: "25.00",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 5,
        agreementId: 5,
        tierName: "silver",
        minimumQuantity: 30,
        maximumQuantity: 59,
        wholesalePrice: "8700.00",
        retailPrice: "12000.00",
        discountPercentage: "27.50",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 5,
        agreementId: 5,
        tierName: "gold",
        minimumQuantity: 60,
        maximumQuantity: 119,
        wholesalePrice: "8400.00",
        retailPrice: "12000.00",
        discountPercentage: "30.00",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      },
      {
        productId: 5,
        agreementId: 5,
        tierName: "platinum",
        minimumQuantity: 120,
        maximumQuantity: null,
        wholesalePrice: "8100.00",
        retailPrice: "12000.00",
        discountPercentage: "32.50",
        effectiveDate: new Date("2024-01-01"),
        expirationDate: new Date("2025-12-31")
      }
    ];

    // Insert wholesale pricing
    const insertedPricing = await db.insert(wholesalePricing)
      .values(wholesalePricingData)
      .onConflictDoNothing()
      .returning();

    console.log(`✅ Created ${insertedPricing.length} wholesale pricing tiers`);

    // Create sample wholesale orders to demonstrate functionality
    const sampleOrderData = [
      {
        orderNumber: "WO-1704067200000-ABC123DEF",
        buyerId: "demo-buyer-1",
        agreementId: 1,
        brandId: 1,
        status: "delivered",
        totalQuantity: 125,
        subtotal: "106250.00",
        discountAmount: "21250.00",
        shippingCost: "500.00",
        taxAmount: "0.00",
        totalAmount: "85500.00",
        paymentStatus: "paid",
        paymentMethod: "net_terms",
        shippingAddress: {
          company: "Fashion Boutique Corp",
          address1: "123 Fashion Avenue",
          address2: "Suite 100",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "US",
          phone: "+1-555-0123"
        },
        billingAddress: {
          company: "Fashion Boutique Corp",
          address1: "123 Fashion Avenue",
          address2: "Suite 100",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "US",
          phone: "+1-555-0123"
        },
        requestedDeliveryDate: new Date("2024-02-15"),
        estimatedShipDate: new Date("2024-01-25"),
        actualShipDate: new Date("2024-01-26"),
        trackingNumber: "1Z999AA1234567890",
        notes: "First order - premium delivery requested"
      },
      {
        orderNumber: "WO-1706745600000-XYZ789GHI",
        buyerId: "demo-buyer-2",
        agreementId: 2,
        brandId: 2,
        status: "processing",
        totalQuantity: 75,
        subtotal: "330000.00",
        discountAmount: "49500.00",
        shippingCost: "0.00",
        taxAmount: "0.00",
        totalAmount: "280500.00",
        paymentStatus: "paid",
        paymentMethod: "credit_card",
        shippingAddress: {
          company: "Luxury Retail Group",
          address1: "456 Madison Avenue",
          address2: "Floor 12",
          city: "New York",
          state: "NY",
          zipCode: "10022",
          country: "US",
          phone: "+1-555-0456"
        },
        billingAddress: {
          company: "Luxury Retail Group",
          address1: "456 Madison Avenue",
          address2: "Floor 12",
          city: "New York",
          state: "NY",
          zipCode: "10022",
          country: "US",
          phone: "+1-555-0456"
        },
        requestedDeliveryDate: new Date("2024-03-01"),
        estimatedShipDate: new Date("2024-02-20"),
        actualShipDate: null,
        trackingNumber: null,
        notes: "Chanel collection for spring season"
      }
    ];

    // Insert sample orders
    const insertedOrders = await db.insert(wholesaleOrders)
      .values(sampleOrderData)
      .onConflictDoNothing()
      .returning();

    console.log(`✅ Created ${insertedOrders.length} sample wholesale orders`);

    // Create order items for the sample orders
    if (insertedOrders.length > 0) {
      const orderItemsData = [
        // Items for first order (Gucci)
        {
          orderId: insertedOrders[0]?.id || 1,
          productId: 1,
          quantity: 125,
          unitPrice: "850.00",
          discountPercentage: "20.00",
          lineTotal: "85000.00",
          size: "M",
          color: "Black",
          sku: "GUC-BAG-001-M-BLK",
          notes: "Silver tier pricing applied"
        },
        // Items for second order (Chanel)
        {
          orderId: insertedOrders[1]?.id || 2,
          productId: 2,
          quantity: 75,
          unitPrice: "4200.00",
          discountPercentage: "15.00",
          lineTotal: "267750.00",
          size: "One Size",
          color: "Quilted Black",
          sku: "CHA-BAG-002-OS-QBLK",
          notes: "Silver tier pricing for luxury collection"
        }
      ];

      const insertedItems = await db.insert(wholesaleOrderItems)
        .values(orderItemsData)
        .onConflictDoNothing()
        .returning();

      console.log(`✅ Created ${insertedItems.length} wholesale order items`);
    }

    console.log("✅ Wholesale bulk purchasing data seeded successfully");
    return true;

  } catch (error) {
    console.error("❌ Error seeding wholesale data:", error);
    return false;
  }
}