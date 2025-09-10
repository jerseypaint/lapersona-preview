import NodeCache from 'node-cache';

// Affiliate commission cache - 30 minute TTL like ModeSens
const affiliateCache = new NodeCache({ stdTTL: 1800 });

export interface AffiliateClick {
  id: string;
  affiliateId: string;
  productId: string;
  retailer: string;
  originalUrl: string;
  redirectUrl: string;
  clickedAt: Date;
  ipAddress: string;
  userAgent: string;
  referrer?: string;
}

export interface AffiliateCommission {
  id: string;
  affiliateId: string;
  clickId: string;
  orderId?: string;
  productId: string;
  retailer: string;
  saleAmount: number;
  commissionRate: number;
  commissionAmount: number;
  status: 'pending' | 'confirmed' | 'paid' | 'reversed';
  attributionWindow: number; // days
  createdAt: Date;
  confirmedAt?: Date;
  paidAt?: Date;
}

export interface AffiliateStats {
  affiliateId: string;
  totalClicks: number;
  totalConversions: number;
  conversionRate: number;
  totalCommissions: number;
  pendingCommissions: number;
  paidCommissions: number;
  topRetailers: Array<{
    retailer: string;
    clicks: number;
    commissions: number;
  }>;
  recentActivity: AffiliateClick[];
}

// Commission rates by retailer (similar to ModeSens/Lyst)
const COMMISSION_RATES: Record<string, number> = {
  'ShopStyle Collective': 0.08,   // 8%
  'CJ Affiliate': 0.12,           // 12% 
  'FARFETCH': 0.10,               // 10%
  'SSENSE': 0.15,                 // 15%
  'MR PORTER': 0.18,              // 18%
  'NET-A-PORTER': 0.18,           // 18%
  'Vestiaire Collective': 0.22,   // 22% (pre-owned premium)
  'The RealReal': 0.25,           // 25% (luxury consignment)
  'Rebag': 0.20,                  // 20% (handbag specialist)
  'default': 0.10                 // 10% fallback
};

class AffiliateCommissionService {
  private clicks: Map<string, AffiliateClick> = new Map();
  private commissions: Map<string, AffiliateCommission> = new Map();
  
  // Generate affiliate tracking link (like ModeSens LinkBuilder)
  generateAffiliateLink(
    affiliateId: string, 
    productUrl: string, 
    retailer: string,
    productId?: string
  ): string {
    const clickId = `click_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const baseUrl = process.env.BASE_URL || 'http://localhost:5000';
    
    // Create tracked redirect URL
    const affiliateUrl = new URL(`${baseUrl}/api/affiliate/redirect/${clickId}`);
    affiliateUrl.searchParams.set('aid', affiliateId);
    affiliateUrl.searchParams.set('retailer', retailer);
    affiliateUrl.searchParams.set('url', encodeURIComponent(productUrl));
    if (productId) affiliateUrl.searchParams.set('pid', productId);
    
    return affiliateUrl.toString();
  }

  // Track affiliate click
  async trackClick(
    clickId: string,
    affiliateId: string,
    productUrl: string,
    retailer: string,
    request: any,
    productId?: string
  ): Promise<AffiliateClick> {
    const click: AffiliateClick = {
      id: clickId,
      affiliateId,
      productId: productId || 'unknown',
      retailer,
      originalUrl: productUrl,
      redirectUrl: decodeURIComponent(productUrl),
      clickedAt: new Date(),
      ipAddress: request.ip || request.connection?.remoteAddress || 'unknown',
      userAgent: request.get('User-Agent') || 'unknown',
      referrer: request.get('Referer')
    };

    this.clicks.set(clickId, click);
    
    // Set attribution cookie (30 days like ModeSens)
    const attributionData = {
      clickId,
      affiliateId,
      retailer,
      timestamp: Date.now()
    };
    
    // Cache for attribution tracking
    affiliateCache.set(`attribution_${clickId}`, attributionData, 2592000); // 30 days in seconds
    
    console.log(`🔗 Affiliate click tracked: ${affiliateId} → ${retailer}`);
    return click;
  }

  // Record commission from sale
  async recordCommission(
    clickId: string,
    saleAmount: number,
    orderId?: string
  ): Promise<AffiliateCommission | null> {
    const click = this.clicks.get(clickId);
    if (!click) return null;

    // Check attribution window (30 days)
    const daysSinceClick = (Date.now() - click.clickedAt.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSinceClick > 30) {
      console.log(`❌ Attribution expired for click ${clickId}`);
      return null;
    }

    const commissionRate = COMMISSION_RATES[click.retailer] || COMMISSION_RATES.default;
    const commissionAmount = saleAmount * commissionRate;

    const commission: AffiliateCommission = {
      id: `comm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      affiliateId: click.affiliateId,
      clickId,
      orderId,
      productId: click.productId,
      retailer: click.retailer,
      saleAmount,
      commissionRate,
      commissionAmount,
      status: 'pending',
      attributionWindow: 30,
      createdAt: new Date()
    };

    this.commissions.set(commission.id, commission);
    
    console.log(`💰 Commission recorded: $${commissionAmount.toFixed(2)} for ${click.affiliateId}`);
    return commission;
  }

  // Get affiliate statistics (like ModeSens dashboard)
  getAffiliateStats(affiliateId: string): AffiliateStats {
    const affiliateClicks = Array.from(this.clicks.values())
      .filter(click => click.affiliateId === affiliateId);
    
    const affiliateCommissions = Array.from(this.commissions.values())
      .filter(comm => comm.affiliateId === affiliateId);

    const totalClicks = affiliateClicks.length;
    const totalConversions = affiliateCommissions.length;
    const conversionRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;

    const totalCommissions = affiliateCommissions
      .reduce((sum, comm) => sum + comm.commissionAmount, 0);
    
    const pendingCommissions = affiliateCommissions
      .filter(comm => comm.status === 'pending')
      .reduce((sum, comm) => sum + comm.commissionAmount, 0);
    
    const paidCommissions = affiliateCommissions
      .filter(comm => comm.status === 'paid')
      .reduce((sum, comm) => sum + comm.commissionAmount, 0);

    // Top retailers by performance
    const retailerStats = affiliateClicks.reduce((acc, click) => {
      if (!acc[click.retailer]) {
        acc[click.retailer] = { clicks: 0, commissions: 0 };
      }
      acc[click.retailer].clicks++;
      return acc;
    }, {} as Record<string, { clicks: number; commissions: number }>);

    affiliateCommissions.forEach(comm => {
      if (retailerStats[comm.retailer]) {
        retailerStats[comm.retailer].commissions += comm.commissionAmount;
      }
    });

    const topRetailers = Object.entries(retailerStats)
      .map(([retailer, stats]) => ({ retailer, ...stats }))
      .sort((a, b) => b.commissions - a.commissions)
      .slice(0, 5);

    // Recent activity (last 10 clicks)
    const recentActivity = affiliateClicks
      .sort((a, b) => b.clickedAt.getTime() - a.clickedAt.getTime())
      .slice(0, 10);

    return {
      affiliateId,
      totalClicks,
      totalConversions,
      conversionRate,
      totalCommissions,
      pendingCommissions,
      paidCommissions,
      topRetailers,
      recentActivity
    };
  }

  // Get all clicks for admin
  getAllClicks(): AffiliateClick[] {
    return Array.from(this.clicks.values())
      .sort((a, b) => b.clickedAt.getTime() - a.clickedAt.getTime());
  }

  // Get all commissions for admin
  getAllCommissions(): AffiliateCommission[] {
    return Array.from(this.commissions.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Update commission status
  updateCommissionStatus(
    commissionId: string, 
    status: 'pending' | 'confirmed' | 'paid' | 'reversed'
  ): boolean {
    const commission = this.commissions.get(commissionId);
    if (!commission) return false;

    commission.status = status;
    
    if (status === 'confirmed') {
      commission.confirmedAt = new Date();
    } else if (status === 'paid') {
      commission.paidAt = new Date();
    }

    this.commissions.set(commissionId, commission);
    return true;
  }

  // Get commission rates for display
  getCommissionRates(): Record<string, number> {
    return { ...COMMISSION_RATES };
  }

  // Generate affiliate dashboard data
  getGlobalStats() {
    const totalClicks = this.clicks.size;
    const totalCommissions = this.commissions.size;
    const totalRevenue = Array.from(this.commissions.values())
      .reduce((sum, comm) => sum + comm.commissionAmount, 0);
    
    const conversionRate = totalClicks > 0 ? (totalCommissions / totalClicks) * 100 : 0;

    // Top performers
    const affiliatePerformance = Array.from(this.clicks.values())
      .reduce((acc, click) => {
        if (!acc[click.affiliateId]) {
          acc[click.affiliateId] = { clicks: 0, commissions: 0 };
        }
        acc[click.affiliateId].clicks++;
        return acc;
      }, {} as Record<string, { clicks: number; commissions: number }>);

    Array.from(this.commissions.values()).forEach(comm => {
      if (affiliatePerformance[comm.affiliateId]) {
        affiliatePerformance[comm.affiliateId].commissions += comm.commissionAmount;
      }
    });

    const topAffiliates = Object.entries(affiliatePerformance)
      .map(([affiliateId, stats]) => ({ affiliateId, ...stats }))
      .sort((a, b) => b.commissions - a.commissions)
      .slice(0, 10);

    return {
      totalClicks,
      totalCommissions,
      totalRevenue,
      conversionRate,
      topAffiliates,
      activeRetailers: Object.keys(COMMISSION_RATES).length - 1 // exclude 'default'
    };
  }
}

export const affiliateCommissionService = new AffiliateCommissionService();