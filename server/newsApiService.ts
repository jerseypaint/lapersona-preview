import axios from 'axios';

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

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
      console.log('📰 No News API key, returning empty results');
      return { articles: [], totalResults: 0 };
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

      const response = await axios.get<NewsResponse>(
        `${NEWS_API_BASE_URL}/everything?${params}`
      );

      if (response.data.status === 'ok') {
        console.log(`📰 Fetched ${response.data.articles.length} fashion news articles`);
        return {
          articles: response.data.articles.map(article => ({
            ...article,
            category: this.categorizeArticle(article.title, article.description)
          })),
          totalResults: response.data.totalResults
        };
      }

      return { articles: [], totalResults: 0 };
    } catch (error: any) {
      console.error('News API error:', error.response?.data || error.message);
      return { articles: [], totalResults: 0 };
    }
  }

  // Get trending fashion headlines
  async getTrendingFashionHeadlines(country: string = 'us') {
    if (!this.apiKey) {
      return { articles: [], totalResults: 0 };
    }

    try {
      // First try category-based headlines
      const categoryResponse = await axios.get<NewsResponse>(
        `${NEWS_API_BASE_URL}/top-headlines`,
        {
          params: {
            apiKey: this.apiKey,
            category: 'entertainment',
            country: country,
            pageSize: 10
          }
        }
      );

      // Then get fashion-specific headlines
      const fashionResponse = await axios.get<NewsResponse>(
        `${NEWS_API_BASE_URL}/top-headlines`,
        {
          params: {
            apiKey: this.apiKey,
            q: 'fashion',
            pageSize: 10
          }
        }
      );

      // Combine and deduplicate
      const allArticles = [
        ...categoryResponse.data.articles,
        ...fashionResponse.data.articles
      ];

      const uniqueArticles = allArticles.filter(
        (article, index, self) =>
          index === self.findIndex(a => a.url === article.url)
      );

      console.log(`📰 Fetched ${uniqueArticles.length} trending fashion headlines`);
      
      return {
        articles: uniqueArticles,
        totalResults: uniqueArticles.length
      };
    } catch (error: any) {
      console.error('Headlines API error:', error.response?.data || error.message);
      return { articles: [], totalResults: 0 };
    }
  }

  // Get news from specific fashion publications
  async getNewsBySource(sources: string[]) {
    if (!this.apiKey) {
      return { articles: [], totalResults: 0 };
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
      const response = await axios.get<NewsResponse>(
        `${NEWS_API_BASE_URL}/everything`,
        {
          params: {
            apiKey: this.apiKey,
            domains: sources.join(',') || fashionSources.map(s => `${s}.com`).join(','),
            sortBy: 'publishedAt',
            pageSize: 30,
            language: 'en'
          }
        }
      );

      if (response.data.status === 'ok') {
        console.log(`📰 Fetched ${response.data.articles.length} articles from fashion sources`);
        return response.data;
      }

      return { articles: [], totalResults: 0 };
    } catch (error: any) {
      console.error('Source news error:', error.response?.data || error.message);
      return { articles: [], totalResults: 0 };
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
}

export const newsApiService = new NewsApiService();