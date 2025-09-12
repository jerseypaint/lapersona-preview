import { z } from 'zod';
import { makeAPIRequest } from './utils/apiUtils';

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

// Zod schemas for validation
const NewsArticleSchema = z.object({
  source: z.object({
    id: z.string().nullable(),
    name: z.string()
  }),
  author: z.string().nullable(),
  title: z.string(),
  description: z.string().nullable(),
  url: z.string().url(),
  urlToImage: z.string().url().nullable(),
  publishedAt: z.string(),
  content: z.string().nullable()
});

const NewsResponseSchema = z.object({
  status: z.enum(['ok', 'error']),
  totalResults: z.number(),
  articles: z.array(NewsArticleSchema)
});

type NewsArticle = z.infer<typeof NewsArticleSchema>;
type NewsResponse = z.infer<typeof NewsResponseSchema>;

class NewsApiService {
  private apiKey: string;

  constructor() {
    this.apiKey = NEWS_API_KEY || '';
    if (!this.apiKey) {
      console.warn('⚠️ NEWS_API_KEY not configured - news features limited');
    }
  }

  // Fetch fashion news from multiple sources
  async getFashionNews(options: {
    query?: string;
    sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
    pageSize?: number;
    page?: number;
    from?: string;
    to?: string;
  } = {}) {
    if (!this.apiKey) {
      console.log('📰 No News API key, returning demo data');
      return this.getDemoFashionNews();
    }

    try {
      const params = new URLSearchParams({
        apiKey: this.apiKey,
        q: options.query || 'fashion OR luxury fashion OR runway OR designer OR "fashion week" OR haute couture',
        sortBy: options.sortBy || 'publishedAt',
        pageSize: (options.pageSize || 20).toString(),
        page: (options.page || 1).toString(),
        language: 'en'
      });

      if (options.from) params.append('from', options.from);
      if (options.to) params.append('to', options.to);

      const response = await makeAPIRequest<NewsResponse>(
        'NewsAPI',
        `${NEWS_API_BASE_URL}/everything?${params}`,
        {
          method: 'GET',
          timeout: 10000,
          retries: 2,
          cacheEnabled: true,
          cacheTTL: 300, // 5 minutes
          rateLimit: 100, // News API allows 100 requests per day
          validateResponse: NewsResponseSchema
        }
      );

      if (response.status === 'ok') {
        console.log(`📰 Fetched ${response.articles.length} fashion news articles`);
        return {
          articles: response.articles.map(article => ({
            ...article,
            category: this.categorizeArticle(article.title, article.description)
          })),
          totalResults: response.totalResults
        };
      }

      return this.getDemoFashionNews();
    } catch (error: any) {
      console.error('News API error:', error.message);
      // Return demo data as fallback
      return this.getDemoFashionNews();
    }
  }

  // Get trending fashion headlines
  async getTrendingFashionHeadlines(country: string = 'us') {
    if (!this.apiKey) {
      return this.getDemoHeadlines();
    }

    try {
      // Parallel requests for better performance
      const [categoryResponse, fashionResponse] = await Promise.allSettled([
        // Category-based headlines
        makeAPIRequest<NewsResponse>(
          'NewsAPI',
          `${NEWS_API_BASE_URL}/top-headlines?apiKey=${this.apiKey}&category=entertainment&country=${country}&pageSize=10`,
          {
            method: 'GET',
            timeout: 8000,
            retries: 2,
            cacheEnabled: true,
            cacheTTL: 180, // 3 minutes for headlines
            rateLimit: 100,
            validateResponse: NewsResponseSchema
          }
        ),
        // Fashion-specific headlines
        makeAPIRequest<NewsResponse>(
          'NewsAPI',
          `${NEWS_API_BASE_URL}/top-headlines?apiKey=${this.apiKey}&q=fashion&pageSize=10`,
          {
            method: 'GET',
            timeout: 8000,
            retries: 2,
            cacheEnabled: true,
            cacheTTL: 180,
            rateLimit: 100,
            validateResponse: NewsResponseSchema
          }
        )
      ]);

      const allArticles: NewsArticle[] = [];
      
      if (categoryResponse.status === 'fulfilled') {
        allArticles.push(...categoryResponse.value.articles);
      }
      
      if (fashionResponse.status === 'fulfilled') {
        allArticles.push(...fashionResponse.value.articles);
      }

      // Deduplicate articles
      const uniqueArticles = allArticles.filter(
        (article, index, self) =>
          index === self.findIndex(a => a.url === article.url)
      );

      console.log(`📰 Fetched ${uniqueArticles.length} trending fashion headlines`);
      
      return {
        articles: uniqueArticles.length > 0 ? uniqueArticles : this.getDemoHeadlines().articles,
        totalResults: uniqueArticles.length
      };
    } catch (error: any) {
      console.error('Headlines API error:', error.message);
      return this.getDemoHeadlines();
    }
  }

  // Get news from specific fashion publications
  async getNewsBySource(sources: string[]) {
    if (!this.apiKey) {
      return this.getDemoSourceNews();
    }

    const fashionSources = [
      'vogue',
      'elle',
      'harpers-bazaar',
      'gq',
      'w-magazine',
      'instyle',
      'cosmopolitan',
      'marie-claire'
    ];

    try {
      const params = new URLSearchParams({
        apiKey: this.apiKey,
        domains: sources.join(',') || fashionSources.map(s => `${s}.com`).join(','),
        sortBy: 'publishedAt',
        pageSize: '30',
        language: 'en'
      });

      const response = await makeAPIRequest<NewsResponse>(
        'NewsAPI',
        `${NEWS_API_BASE_URL}/everything?${params}`,
        {
          method: 'GET',
          timeout: 10000,
          retries: 2,
          cacheEnabled: true,
          cacheTTL: 300,
          rateLimit: 100,
          validateResponse: NewsResponseSchema
        }
      );

      if (response.status === 'ok') {
        console.log(`📰 Fetched ${response.articles.length} articles from fashion sources`);
        return response;
      }

      return this.getDemoSourceNews();
    } catch (error: any) {
      console.error('Source news error:', error.message);
      return this.getDemoSourceNews();
    }
  }

  // Categorize article based on content
  private categorizeArticle(title: string | null, description: string | null): string {
    const text = `${title || ''} ${description || ''}`.toLowerCase();
    
    if (text.includes('runway') || text.includes('fashion week') || text.includes('collection')) {
      return 'runway';
    }
    if (text.includes('trend') || text.includes('style') || text.includes('outfit')) {
      return 'trends';
    }
    if (text.includes('celebrity') || text.includes('red carpet') || text.includes('wore')) {
      return 'celebrity';
    }
    if (text.includes('brand') || text.includes('business') || text.includes('industry')) {
      return 'business';
    }
    if (text.includes('sustainable') || text.includes('eco') || text.includes('ethical')) {
      return 'sustainability';
    }
    
    return 'general';
  }

  // Search news by designer or brand
  async searchBrandNews(brand: string, pageSize: number = 10) {
    return this.getFashionNews({
      query: `"${brand}" fashion`,
      sortBy: 'relevancy',
      pageSize
    });
  }

  // Get fashion week specific news
  async getFashionWeekNews(city?: string) {
    const fashionWeekQuery = city 
      ? `"${city} Fashion Week" OR "${city}FW"`
      : '"Fashion Week" OR "Paris Fashion Week" OR "Milan Fashion Week" OR "New York Fashion Week" OR "London Fashion Week"';
    
    return this.getFashionNews({
      query: fashionWeekQuery,
      sortBy: 'publishedAt',
      pageSize: 20
    });
  }

  // Demo data methods for fallback
  private getDemoFashionNews() {
    return {
      articles: [
        {
          source: { id: null, name: 'Vogue' },
          author: 'Fashion Editor',
          title: 'Paris Fashion Week: The Best Street Style Looks',
          description: 'From minimalist chic to maximalist statements, see the best street style from Paris Fashion Week',
          url: 'https://vogue.com/article/paris-fashion-week-street-style',
          urlToImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800',
          publishedAt: new Date().toISOString(),
          content: 'Fashion week street style continues to inspire...',
          category: 'runway'
        },
        {
          source: { id: null, name: 'Harper\'s Bazaar' },
          author: 'Style Reporter',
          title: 'The Return of 90s Minimalism in 2025',
          description: 'How designers are reimagining 90s minimalism for the modern era',
          url: 'https://harpersbazaar.com/fashion/trends/90s-minimalism',
          urlToImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
          publishedAt: new Date().toISOString(),
          content: 'The 90s are back in a big way...',
          category: 'trends'
        },
        {
          source: { id: null, name: 'Elle' },
          author: 'Fashion Critic',
          title: 'Sustainable Fashion Takes Center Stage',
          description: 'Leading brands showcase eco-conscious collections',
          url: 'https://elle.com/sustainable-fashion-2025',
          urlToImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800',
          publishedAt: new Date().toISOString(),
          content: 'Sustainability is no longer optional in fashion...',
          category: 'sustainability'
        }
      ],
      totalResults: 3
    };
  }

  private getDemoHeadlines() {
    return {
      articles: [
        {
          source: { id: null, name: 'Fashion Daily' },
          author: 'Breaking News',
          title: 'Luxury Brands Report Record Sales in Q1 2025',
          description: 'Despite economic uncertainty, luxury fashion continues to thrive',
          url: 'https://fashiondaily.com/luxury-sales-q1-2025',
          urlToImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
          publishedAt: new Date().toISOString(),
          content: 'Luxury fashion brands are reporting...',
          category: 'business'
        },
        {
          source: { id: null, name: 'Style Weekly' },
          author: 'Trend Reporter',
          title: 'Celebrity Style: Best Dressed of the Week',
          description: 'From red carpets to street style, see this week\'s best celebrity looks',
          url: 'https://styleweekly.com/celebrity-best-dressed',
          urlToImage: 'https://images.unsplash.com/photo-1566479179817-48ac2b5e2bdf?w=800',
          publishedAt: new Date().toISOString(),
          content: 'This week\'s best dressed celebrities...',
          category: 'celebrity'
        }
      ],
      totalResults: 2
    };
  }

  private getDemoSourceNews() {
    return {
      articles: [
        {
          source: { id: 'vogue', name: 'Vogue' },
          author: 'Vogue Editors',
          title: 'The Future of Sustainable Fashion',
          description: 'How brands are embracing eco-conscious design',
          url: 'https://vogue.com/sustainable-fashion-future',
          urlToImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800',
          publishedAt: new Date().toISOString(),
          content: 'Sustainability is no longer optional...'
        },
        {
          source: { id: 'elle', name: 'Elle' },
          author: 'Elle Fashion Team',
          title: 'The Rise of Digital Fashion',
          description: 'Virtual clothing and NFTs are reshaping the industry',
          url: 'https://elle.com/digital-fashion-nfts',
          urlToImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800',
          publishedAt: new Date().toISOString(),
          content: 'Digital fashion is becoming mainstream...'
        }
      ],
      totalResults: 2
    };
  }
}

export const newsApiService = new NewsApiService();