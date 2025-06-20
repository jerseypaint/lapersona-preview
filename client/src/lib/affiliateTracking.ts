// Affiliate tracking system based on Lyst's business model
// Implements commission tracking, click attribution, and revenue optimization

export interface AffiliateClickData {
  productId: number;
  retailerId: number;
  userId?: string;
  sessionId: string;
  fingerprint: string;
  referrerUrl?: string;
  deviceInfo: {
    userAgent: string;
    viewport: { width: number; height: number };
    timezone: string;
    language: string;
  };
}

export interface TrackingLink {
  originalUrl: string;
  trackingUrl: string;
  clickId: string;
  commissionRate: number;
  retailerName: string;
}

class AffiliateTracker {
  private sessionId: string;
  private fingerprint: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.fingerprint = this.generateFingerprint();
  }

  private generateSessionId(): string {
    return `persona_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateFingerprint(): string {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx.fillText('Persona fingerprint', 2, 2);
    }
    
    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      canvas.toDataURL()
    ].join('|');
    
    return btoa(fingerprint).substr(0, 16);
  }

  private getDeviceInfo() {
    return {
      userAgent: navigator.userAgent,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language
    };
  }

  // Generate tracking link with commission parameters
  async generateTrackingLink(productId: number, retailerId: number, originalUrl: string): Promise<TrackingLink> {
    const clickId = `click_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const response = await fetch('/api/affiliate/generate-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        retailerId,
        originalUrl,
        clickId,
        sessionId: this.sessionId,
        fingerprint: this.fingerprint
      })
    });
    
    const data = await response.json();
    return data;
  }

  // Track click events for commission attribution
  async trackClick(productId: number, retailerId: number, clickId: string): Promise<void> {
    const clickData: AffiliateClickData = {
      productId,
      retailerId,
      sessionId: this.sessionId,
      fingerprint: this.fingerprint,
      referrerUrl: document.referrer,
      deviceInfo: this.getDeviceInfo()
    };

    // Set tracking cookie for attribution window (30 days)
    const expires = new Date();
    expires.setDate(expires.getDate() + 30);
    document.cookie = `fs_affiliate=${clickId}; expires=${expires.toUTCString()}; path=/; secure; samesite=strict`;

    await fetch('/api/affiliate/track-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...clickData, clickId })
    });
  }

  // Handle redirect to retailer with tracking
  async redirectToRetailer(trackingLink: TrackingLink, productId: number, retailerId: number): Promise<void> {
    await this.trackClick(productId, retailerId, trackingLink.clickId);
    
    // Add small delay to ensure tracking request completes
    setTimeout(() => {
      window.open(trackingLink.trackingUrl, '_blank');
    }, 100);
  }

  // Get commission rates for dynamic pricing
  async getCommissionRates(categoryId?: number): Promise<Record<number, number>> {
    const response = await fetch(`/api/affiliate/commission-rates${categoryId ? `?categoryId=${categoryId}` : ''}`);
    return response.json();
  }

  // Track conversion for completed purchases
  async trackConversion(clickId: string, saleAmount: number, orderId: string): Promise<void> {
    await fetch('/api/affiliate/track-conversion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clickId,
        saleAmount,
        orderId,
        convertedAt: new Date().toISOString()
      })
    });
  }
}

export const affiliateTracker = new AffiliateTracker();

// Utility functions for affiliate link generation
export function createAffiliateUrl(baseUrl: string, params: Record<string, string>): string {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  return url.toString();
}

export function extractCommissionFromUrl(url: string): number | null {
  const match = url.match(/[?&]commission=([0-9.]+)/);
  return match ? parseFloat(match[1]) : null;
}

// Revenue optimization based on Lyst's dynamic commission model
export function calculateOptimalCommission(
  baseCommission: number,
  categoryDemand: number,
  competitorCommissions: number[],
  trendingScore: number
): number {
  const demandMultiplier = Math.max(1, categoryDemand / 100);
  const competitorAvg = competitorCommissions.reduce((a, b) => a + b, 0) / competitorCommissions.length;
  const trendingBonus = trendingScore > 0.8 ? 1.2 : 1;
  
  return Math.min(35, baseCommission * demandMultiplier * trendingBonus * 1.1);
}