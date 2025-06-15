import { db } from "./db";
import { userInteractions } from "@shared/schema";

export async function seedAffiliateData() {
  try {
    console.log("🔗 Seeding affiliate click data...");

    const now = new Date();
    const affiliateClicks = [];

    // Generate realistic affiliate click data for the past 30 days
    for (let i = 0; i < 150; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const clickDate = new Date(now);
      clickDate.setDate(clickDate.getDate() - daysAgo);

      const productId = Math.floor(Math.random() * 20) + 1; // Random product 1-20
      const retailerId = Math.floor(Math.random() * 4) + 1; // Random retailer 1-4
      
      const retailers = ['Net-A-Porter', 'Farfetch', 'SSENSE', 'MatchesFashion'];
      const retailerName = retailers[retailerId - 1];
      
      const prices = [299, 499, 799, 1299, 1899, 2499, 3299, 4599];
      const price = prices[Math.floor(Math.random() * prices.length)];

      affiliateClicks.push({
        userId: `user_${Math.floor(Math.random() * 50) + 1}`,
        productId,
        interactionType: 'affiliate_click',
        metadata: {
          retailerId,
          retailerName,
          price: price.toString(),
          productName: `Luxury Product ${productId}`,
          brandName: ['Gucci', 'Prada', 'Louis Vuitton', 'Chanel', 'Hermès'][Math.floor(Math.random() * 5)],
          affiliateUrl: `https://${retailerName.toLowerCase().replace('-', '')}.com/product/${productId}`,
          timestamp: clickDate.toISOString(),
          userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
          referer: 'https://fashionsense.com'
        },
        createdAt: clickDate
      });
    }

    // Insert affiliate clicks in batches
    const batchSize = 25;
    for (let i = 0; i < affiliateClicks.length; i += batchSize) {
      const batch = affiliateClicks.slice(i, i + batchSize);
      await db.insert(userInteractions).values(batch);
    }

    console.log(`✅ Successfully seeded ${affiliateClicks.length} affiliate clicks`);
  } catch (error) {
    console.error("❌ Error seeding affiliate data:", error);
  }
}