import NodeCache from 'node-cache';

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  photographer_id: number;
  avg_color: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
  liked: boolean;
  alt: string;
}

interface PexelsSearchResponse {
  page: number;
  per_page: number;
  photos: PexelsPhoto[];
  total_results: number;
  next_page?: string;
}

class PexelsService {
  private cache: NodeCache;
  private apiKey: string;
  private baseUrl = 'https://api.pexels.com/v1';
  
  // Fashion-focused search terms for high-quality results
  private fashionSearchTerms = [
    'luxury fashion',
    'designer clothing',
    'haute couture',
    'fashion model',
    'runway fashion',
    'fashion editorial',
    'fashion portrait',
    'minimalist fashion',
    'high fashion',
    'fashion photography',
    'designer handbags',
    'luxury accessories',
    'fashion studio',
    'fashion lifestyle',
    'modern fashion',
    'elegant fashion',
    'fashion collection',
    'fashion campaign',
    'street style fashion',
    'fashion week'
  ];

  constructor() {
    // Cache for 1 hour to respect rate limits (200 requests/hour)
    this.cache = new NodeCache({ 
      stdTTL: 3600, // 1 hour cache
      checkperiod: 600 // Check for expired keys every 10 minutes
    });
    this.apiKey = process.env.PEXELS_API_KEY || '';
    
    if (!this.apiKey) {
      console.warn('[Pexels] No API key found in environment. Using fallback images.');
    }
  }

  /**
   * Search for fashion images with caching
   */
  async searchImages(query?: string, page: number = 1, perPage: number = 20): Promise<PexelsSearchResponse> {
    // Use fashion-specific query or random fashion term
    const searchQuery = query || this.getRandomFashionTerm();
    const cacheKey = `pexels:search:${searchQuery}:${page}:${perPage}`;
    
    // Check cache first
    const cached = this.cache.get<PexelsSearchResponse>(cacheKey);
    if (cached) {
      console.log(`[Pexels] Cache hit for: ${searchQuery}`);
      return cached;
    }

    try {
      console.log(`[Pexels] Fetching images for: ${searchQuery}`);
      
      const params = new URLSearchParams({
        query: searchQuery,
        page: page.toString(),
        per_page: perPage.toString(),
        orientation: 'portrait' // Better for fashion images
      });

      const response = await fetch(`${this.baseUrl}/search?${params}`, {
        method: 'GET',
        headers: {
          'Authorization': this.apiKey // Pexels requires just the API key, not Bearer prefix
        },
        signal: AbortSignal.timeout(10000) // 10 second timeout
      });

      if (!response.ok) {
        throw new Error(`Pexels API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json() as PexelsSearchResponse;

      // Cache successful response
      this.cache.set(cacheKey, data);
      
      return data;
    } catch (error) {
      console.error('[Pexels] API error:', error);
      
      // Return fallback response
      return {
        page: 1,
        per_page: perPage,
        photos: [],
        total_results: 0
      };
    }
  }

  /**
   * Get curated fashion photos
   */
  async getCuratedPhotos(page: number = 1, perPage: number = 20): Promise<PexelsSearchResponse> {
    const cacheKey = `pexels:curated:${page}:${perPage}`;
    
    // Check cache first
    const cached = this.cache.get<PexelsSearchResponse>(cacheKey);
    if (cached) {
      console.log('[Pexels] Cache hit for curated photos');
      return cached;
    }

    try {
      console.log('[Pexels] Fetching curated photos');
      
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString()
      });

      const response = await fetch(`${this.baseUrl}/curated?${params}`, {
        method: 'GET',
        headers: {
          'Authorization': this.apiKey // Pexels requires just the API key, not Bearer prefix
        },
        signal: AbortSignal.timeout(10000) // 10 second timeout
      });

      if (!response.ok) {
        throw new Error(`Pexels API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json() as PexelsSearchResponse;

      // Cache successful response
      this.cache.set(cacheKey, data);
      
      return data;
    } catch (error) {
      console.error('[Pexels] Curated API error:', error);
      
      return {
        page: 1,
        per_page: perPage,
        photos: [],
        total_results: 0
      };
    }
  }

  /**
   * Get photos for a specific category
   */
  async getCategoryPhotos(category: string, page: number = 1): Promise<PexelsSearchResponse> {
    // Map categories to fashion-specific search terms
    const categoryMap: Record<string, string> = {
      'trending': 'fashion week runway',
      'luxury': 'luxury fashion brands',
      'designer': 'designer clothing collection',
      'streetwear': 'street style fashion',
      'accessories': 'luxury fashion accessories',
      'shoes': 'designer shoes fashion',
      'bags': 'designer handbags luxury',
      'jewelry': 'luxury jewelry fashion',
      'watches': 'luxury watches fashion',
      'outerwear': 'fashion outerwear designer',
      'dresses': 'elegant designer dresses',
      'suits': 'luxury suits fashion'
    };

    const searchTerm = categoryMap[category.toLowerCase()] || `${category} fashion`;
    return this.searchImages(searchTerm, page);
  }

  /**
   * Get a random fashion search term
   */
  private getRandomFashionTerm(): string {
    const index = Math.floor(Math.random() * this.fashionSearchTerms.length);
    return this.fashionSearchTerms[index];
  }

  /**
   * Clear cache (useful for testing or forced refresh)
   */
  clearCache(): void {
    this.cache.flushAll();
    console.log('[Pexels] Cache cleared');
  }

  /**
   * Get cache statistics
   */
  getCacheStats() {
    return {
      keys: this.cache.keys().length,
      hits: this.cache.getStats().hits,
      misses: this.cache.getStats().misses,
      ksize: this.cache.getStats().ksize,
      vsize: this.cache.getStats().vsize
    };
  }
}

// Export singleton instance
export const pexelsService = new PexelsService();