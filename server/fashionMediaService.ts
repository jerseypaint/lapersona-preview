import { z } from 'zod';
import { makeAPIRequest } from './utils/apiUtils';
import { db } from "./db";

// Fashion Media APIs Configuration
const MEDIA_APIS = {
  // YouTube Data API - Fashion Videos & Documentaries
  YOUTUBE: {
    name: 'YouTube',
    apiKey: process.env.YOUTUBE_API_KEY, // Free 10,000 units/day
    baseUrl: 'https://www.googleapis.com/youtube/v3',
    channels: {
      'Vogue': 'UCRXiA3h1no_PFkb1JCP0yMA',
      'Fashion Channel': 'UC3ZKnVBn5aV-rFCUZXkqvvQ',
      'GQ': 'UCsEukrAd64fqA7FjwkmZ_Dw',
      'Harper\'s Bazaar': 'UCFKNQTUx5Lh1aR4V5KbWAkw',
      'British Vogue': 'UCF2lCr5MupDf3MIKdmZC3HA',
      'Dior': 'UC8hOuObmhBpe1LoOLO5v5EA',
      'Chanel': 'UCq6VFHwMzcMXbuKyG7SQYIg',
      'Gucci': 'UCVAKqXmvEgrIMLNmb-rjmXQ'
    }
  },
  
  // Vimeo API - High-quality Fashion Films
  VIMEO: {
    name: 'Vimeo',
    apiKey: process.env.VIMEO_API_KEY,
    baseUrl: 'https://api.vimeo.com',
    categories: {
      fashion: '15',
      documentary: '8'
    }
  },
  
  // Unsplash API - Fashion Photography
  UNSPLASH: {
    name: 'Unsplash',
    apiKey: process.env.UNSPLASH_API_KEY || 'demo',
    baseUrl: 'https://api.unsplash.com'
  },
  
  // Pexels API - Free Fashion Images
  PEXELS: {
    name: 'Pexels',
    apiKey: process.env.PEXELS_API_KEY || 'demo',
    baseUrl: 'https://api.pexels.com/v1'
  },
  
  // Fashion Week Official Feeds
  FASHION_WEEKS: {
    shows: [
      { name: 'Paris Fashion Week', season: 'SS24', url: 'https://pfw.com/api' },
      { name: 'Milan Fashion Week', season: 'SS24', url: 'https://mfw.com/api' },
      { name: 'New York Fashion Week', season: 'SS24', url: 'https://nyfw.com/api' },
      { name: 'London Fashion Week', season: 'SS24', url: 'https://lfw.com/api' }
    ]
  }
};

// Zod Schemas for validation
const YouTubeVideoItemSchema = z.object({
  id: z.object({
    videoId: z.string()
  }),
  snippet: z.object({
    title: z.string(),
    description: z.string(),
    thumbnails: z.object({
      default: z.object({ url: z.string() }).optional(),
      medium: z.object({ url: z.string() }).optional(),
      high: z.object({ url: z.string() }).optional()
    }),
    channelId: z.string(),
    channelTitle: z.string(),
    publishedAt: z.string(),
    tags: z.array(z.string()).optional()
  })
});

const YouTubeSearchResponseSchema = z.object({
  items: z.array(YouTubeVideoItemSchema).optional()
});

const YouTubeVideoDetailsSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    contentDetails: z.object({
      duration: z.string()
    }).optional(),
    statistics: z.object({
      viewCount: z.string().optional(),
      likeCount: z.string().optional()
    }).optional(),
    snippet: z.object({
      tags: z.array(z.string()).optional()
    }).optional()
  })).optional()
});

const YouTubeChannelSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    snippet: z.object({
      thumbnails: z.object({
        default: z.object({ url: z.string() }).optional(),
        medium: z.object({ url: z.string() }).optional(),
        high: z.object({ url: z.string() }).optional()
      })
    })
  })).optional()
});

const UnsplashPhotoSchema = z.object({
  id: z.string(),
  urls: z.object({
    regular: z.string(),
    thumb: z.string()
  }),
  user: z.object({
    name: z.string()
  }),
  description: z.string().nullable(),
  alt_description: z.string().nullable(),
  tags: z.array(z.object({
    title: z.string()
  })).optional(),
  links: z.object({
    download: z.string()
  }),
  width: z.number(),
  height: z.number()
});

const UnsplashSearchResponseSchema = z.object({
  results: z.array(UnsplashPhotoSchema).optional()
});

interface FashionVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  embedUrl?: string;
  duration: string;
  views: number;
  likes?: number;
  channel: string;
  channelThumbnail?: string;
  publishedAt: Date;
  category: 'runway' | 'documentary' | 'tutorial' | 'editorial' | 'behind-scenes';
  tags: string[];
}

interface FashionImage {
  id: string;
  url: string;
  thumbnailUrl: string;
  photographer: string;
  description?: string;
  tags: string[];
  source: string;
  downloadUrl?: string;
  width: number;
  height: number;
}

interface FashionShow {
  id: string;
  name: string;
  designer: string;
  season: string;
  year: number;
  location: string;
  videoUrl?: string;
  images: string[];
  looks: number;
  date: Date;
}

class FashionMediaService {
  
  // Fetch Fashion Videos from YouTube
  async fetchYouTubeVideos(query: string = 'fashion show 2024', options: {
    maxResults?: number;
    category?: 'runway' | 'documentary' | 'tutorial';
    channelId?: string;
  } = {}) {
    const apiKey = MEDIA_APIS.YOUTUBE.apiKey;
    
    if (!apiKey) {
      console.log('📺 No YouTube API key, returning demo videos');
      return this.getDemoVideos();
    }
    
    try {
      const searchQuery = options.category ? `${query} ${options.category}` : query;
      const searchParams: Record<string, string> = {
        part: 'snippet',
        q: searchQuery,
        type: 'video',
        maxResults: (options.maxResults || 20).toString(),
        order: 'relevance',
        videoDuration: options.category === 'documentary' ? 'long' : 'medium',
        key: apiKey
      };

      if (options.channelId) searchParams.channelId = options.channelId;

      const params = new URLSearchParams(searchParams);

      // YouTube API doesn't use Authorization headers, only query params
      const searchResponse = await fetch(`${MEDIA_APIS.YOUTUBE.baseUrl}/search?${params}`, {
        method: 'GET',
        headers: {
          'User-Agent': 'FashionSense/1.0',
          'Accept': 'application/json'
        }
      });

      if (!searchResponse.ok) {
        const errorText = await searchResponse.text();
        console.error(`YouTube API search error (${searchResponse.status}):`, errorText);
        throw new Error(`YouTube API error: ${errorText}`);
      }

      const searchData = await searchResponse.json();
      const validatedSearchData = YouTubeSearchResponseSchema.safeParse(searchData);
      
      if (!validatedSearchData.success) {
        console.error('YouTube search response validation failed:', validatedSearchData.error);
        throw new Error('Invalid YouTube search response format');
      }
      
      if (!validatedSearchData.data.items || validatedSearchData.data.items.length === 0) {
        console.log('📺 No videos found, returning demo videos');
        return this.getDemoVideos();
      }
      
      // Get video details for duration and statistics
      const videoIds = validatedSearchData.data.items.map((item: any) => item.id.videoId).join(',');
      const detailsParams = new URLSearchParams({
        part: 'contentDetails,statistics,snippet',
        id: videoIds,
        key: apiKey
      });
      
      const detailsResponse = await fetch(`${MEDIA_APIS.YOUTUBE.baseUrl}/videos?${detailsParams}`, {
        method: 'GET',
        headers: {
          'User-Agent': 'FashionSense/1.0',
          'Accept': 'application/json'
        }
      });

      if (!detailsResponse.ok) {
        console.error(`YouTube video details error (${detailsResponse.status})`);
        return this.getDemoVideos(); // Fallback on error
      }

      const detailsData = await detailsResponse.json();
      const validatedDetailsData = YouTubeVideoDetailsSchema.safeParse(detailsData);
      
      if (!validatedDetailsData.success) {
        console.error('YouTube video details validation failed');
        return this.getDemoVideos();
      }
      
      const videoDetails = new Map(validatedDetailsData.data.items?.map((item: any) => [item.id, item]) || []);
      
      // Get unique channel IDs to fetch channel thumbnails
      const channelIds = Array.from(new Set(validatedSearchData.data.items.map((item: any) => item.snippet.channelId))).join(',');
      const channelParams = new URLSearchParams({
        part: 'snippet',
        id: channelIds,
        key: apiKey
      });
      
      const channelResponse = await fetch(`${MEDIA_APIS.YOUTUBE.baseUrl}/channels?${channelParams}`, {
        method: 'GET',
        headers: {
          'User-Agent': 'FashionSense/1.0',
          'Accept': 'application/json'
        }
      });

      if (!channelResponse.ok) {
        console.error(`YouTube channel details error (${channelResponse.status})`);
        // Continue without channel thumbnails
      }

      let channelInfo = new Map();
      if (channelResponse.ok) {
        const channelData = await channelResponse.json();
        const validatedChannelData = YouTubeChannelSchema.safeParse(channelData);
        
        if (validatedChannelData.success) {
          channelInfo = new Map(validatedChannelData.data.items?.map((item: any) => [item.id, item.snippet]) || []);
        }
      }
      
      console.log(`📺 Fetched ${validatedSearchData.data.items.length} real YouTube fashion videos`);
      
      return validatedSearchData.data.items?.map((item: any) => {
        const details = videoDetails.get(item.id.videoId);
        const duration = this.formatDuration(details?.contentDetails?.duration || 'PT0M');
        const channelSnippet = channelInfo.get(item.snippet.channelId);
        
        return {
          id: item.id.videoId,
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
          videoUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
          embedUrl: `https://www.youtube.com/embed/${item.id.videoId}`,
          duration: duration,
          views: parseInt(details?.statistics?.viewCount || '0'),
          likes: parseInt(details?.statistics?.likeCount || '0'),
          channel: item.snippet.channelTitle,
          channelThumbnail: channelSnippet?.thumbnails?.default?.url || channelSnippet?.thumbnails?.medium?.url || channelSnippet?.thumbnails?.high?.url || '',
          publishedAt: new Date(item.snippet.publishedAt),
          category: this.categorizeVideo(item.snippet.title),
          tags: details?.snippet?.tags || item.snippet.tags || []
        };
      }) || this.getDemoVideos();
    } catch (error: any) {
      console.error('YouTube fetch error:', error.message);
      return this.getDemoVideos();
    }
  }
  
  // Format YouTube duration from ISO 8601 to readable format
  private formatDuration(isoDuration: string): string {
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return '0:00';
    
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
    const seconds = match[3] ? parseInt(match[3]) : 0;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  // Fetch Fashion Images from Unsplash
  async fetchUnsplashImages(query: string = 'fashion editorial', options: {
    perPage?: number;
    orientation?: 'landscape' | 'portrait' | 'squarish';
  } = {}) {
    const apiKey = MEDIA_APIS.UNSPLASH.apiKey;
    
    if (apiKey === 'demo') {
      return this.getDemoImages();
    }
    
    try {
      const params = new URLSearchParams({
        query,
        per_page: (options.perPage || 30).toString(),
        ...(options.orientation && { orientation: options.orientation }),
        client_id: apiKey
      });

      const response = await makeAPIRequest<any>(
        'Unsplash',
        `${MEDIA_APIS.UNSPLASH.baseUrl}/search/photos?${params}`,
        {
          method: 'GET',
          timeout: 10000,
          retries: 2,
          cacheEnabled: true,
          cacheTTL: 900, // 15 minutes
          rateLimit: 50, // Unsplash has rate limits
          validateResponse: UnsplashSearchResponseSchema
        }
      );
      
      return response.results?.map((photo: any) => ({
        id: photo.id,
        url: photo.urls.regular,
        thumbnailUrl: photo.urls.thumb,
        photographer: photo.user.name,
        description: photo.description || photo.alt_description,
        tags: photo.tags?.map((tag: any) => tag.title) || [],
        source: 'Unsplash',
        downloadUrl: photo.links.download,
        width: photo.width,
        height: photo.height
      })) || this.getDemoImages();
    } catch (error: any) {
      console.error('Unsplash fetch error:', error.message);
      return this.getDemoImages();
    }
  }

  // Get Fashion Shows Data
  async fetchFashionShows(season: string = 'SS24') {
    // This would connect to real fashion show APIs
    // For now, returning curated fashion show data
    return this.getDemoFashionShows();
  }

  // Categorize video based on title
  private categorizeVideo(title: string): FashionVideo['category'] {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('runway') || titleLower.includes('fashion show')) return 'runway';
    if (titleLower.includes('documentary') || titleLower.includes('history')) return 'documentary';
    if (titleLower.includes('tutorial') || titleLower.includes('how to')) return 'tutorial';
    if (titleLower.includes('behind') || titleLower.includes('backstage')) return 'behind-scenes';
    return 'editorial';
  }

  // Demo Fashion Videos
  private getDemoVideos(): FashionVideo[] {
    return [
      {
        id: 'demo-1',
        title: 'Dior Haute Couture Spring-Summer 2024 Show',
        description: 'Maria Grazia Chiuri presents the new Haute Couture collection in Paris',
        thumbnail: 'https://i.ytimg.com/vi/dior2024/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=dior2024',
        embedUrl: 'https://www.youtube.com/embed/dior2024',
        duration: '15:23',
        views: 2500000,
        likes: 145000,
        channel: 'Dior',
        publishedAt: new Date('2024-01-22'),
        category: 'runway',
        tags: ['Dior', 'Haute Couture', 'Paris Fashion Week', 'SS24']
      },
      {
        id: 'demo-2',
        title: 'The History of Chanel - Full Documentary',
        description: 'From Gabrielle to Karl: The complete story of the House of Chanel',
        thumbnail: 'https://i.ytimg.com/vi/chanel-doc/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=chanel-doc',
        embedUrl: 'https://www.youtube.com/embed/chanel-doc',
        duration: '52:18',
        views: 5800000,
        likes: 289000,
        channel: 'Fashion Channel',
        publishedAt: new Date('2023-11-15'),
        category: 'documentary',
        tags: ['Chanel', 'Coco Chanel', 'Karl Lagerfeld', 'Fashion History']
      },
      {
        id: 'demo-3',
        title: 'Gucci Fall Winter 2024 Menswear Show',
        description: 'Sabato De Sarno debuts his vision for Gucci Menswear in Milan',
        thumbnail: 'https://i.ytimg.com/vi/gucci2024/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=gucci2024',
        embedUrl: 'https://www.youtube.com/embed/gucci2024',
        duration: '18:45',
        views: 1800000,
        likes: 98000,
        channel: 'Gucci',
        publishedAt: new Date('2024-01-15'),
        category: 'runway',
        tags: ['Gucci', 'Milan Fashion Week', 'Menswear', 'FW24']
      },
      {
        id: 'demo-4',
        title: 'Inside Vogue: September Issue Behind The Scenes',
        description: 'Exclusive behind-the-scenes of creating fashion\'s most important magazine issue',
        thumbnail: 'https://i.ytimg.com/vi/vogue-bts/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=vogue-bts',
        embedUrl: 'https://www.youtube.com/embed/vogue-bts',
        duration: '28:30',
        views: 3200000,
        likes: 178000,
        channel: 'Vogue',
        publishedAt: new Date('2023-09-01'),
        category: 'behind-scenes',
        tags: ['Vogue', 'September Issue', 'Anna Wintour', 'Fashion Editorial']
      },
      {
        id: 'demo-5',
        title: 'How to Style Designer Pieces - Expert Tutorial',
        description: 'Professional stylist breaks down luxury fashion styling techniques',
        thumbnail: 'https://i.ytimg.com/vi/style-tutorial/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=style-tutorial',
        embedUrl: 'https://www.youtube.com/embed/style-tutorial',
        duration: '12:15',
        views: 890000,
        likes: 67000,
        channel: 'Harper\'s Bazaar',
        publishedAt: new Date('2024-02-10'),
        category: 'tutorial',
        tags: ['Styling', 'Fashion Tips', 'Luxury Fashion', 'How To']
      },
      {
        id: 'demo-6',
        title: 'Louis Vuitton Cruise 2024 Show at Isola Bella',
        description: 'Nicolas Ghesquière presents the Cruise collection in Italy',
        thumbnail: 'https://i.ytimg.com/vi/lv-cruise/maxresdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=lv-cruise',
        embedUrl: 'https://www.youtube.com/embed/lv-cruise',
        duration: '22:00',
        views: 4100000,
        likes: 234000,
        channel: 'Louis Vuitton',
        publishedAt: new Date('2023-05-15'),
        category: 'runway',
        tags: ['Louis Vuitton', 'Cruise Collection', 'Nicolas Ghesquière']
      }
    ];
  }

  // Demo Fashion Images
  private getDemoImages(): FashionImage[] {
    return [
      {
        id: 'img-1',
        url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800',
        thumbnailUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=200',
        photographer: 'Mario Testino',
        description: 'High fashion editorial shot in Paris',
        tags: ['editorial', 'haute couture', 'Paris'],
        source: 'Unsplash',
        width: 2400,
        height: 3600
      },
      {
        id: 'img-2',
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
        thumbnailUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200',
        photographer: 'Patrick Demarchelier',
        description: 'Runway model at Paris Fashion Week',
        tags: ['runway', 'model', 'fashion week'],
        source: 'Unsplash',
        width: 2000,
        height: 3000
      },
      {
        id: 'img-3',
        url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
        thumbnailUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200',
        photographer: 'Tommy Ton',
        description: 'Street style during Milan Fashion Week',
        tags: ['street style', 'Milan', 'fashion week'],
        source: 'Unsplash',
        width: 2200,
        height: 3300
      }
    ];
  }

  // Demo Fashion Shows
  private getDemoFashionShows(): FashionShow[] {
    return [
      {
        id: 'show-1',
        name: 'Chanel Haute Couture SS24',
        designer: 'Virginie Viard',
        season: 'Spring/Summer',
        year: 2024,
        location: 'Grand Palais, Paris',
        videoUrl: 'https://www.chanel.com/show-ss24',
        images: [
          'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400',
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'
        ],
        looks: 65,
        date: new Date('2024-01-23')
      },
      {
        id: 'show-2',
        name: 'Dior Ready-to-Wear FW24',
        designer: 'Maria Grazia Chiuri',
        season: 'Fall/Winter',
        year: 2024,
        location: 'Tuileries Garden, Paris',
        videoUrl: 'https://www.dior.com/show-fw24',
        images: [
          'https://images.unsplash.com/photo-1566479179817-48ac2b5e2bdf?w=400',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400'
        ],
        looks: 72,
        date: new Date('2024-02-27')
      },
      {
        id: 'show-3',
        name: 'Gucci SS24',
        designer: 'Sabato De Sarno',
        season: 'Spring/Summer',
        year: 2024,
        location: 'Milan',
        videoUrl: 'https://www.gucci.com/show-ss24',
        images: [
          'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400',
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'
        ],
        looks: 58,
        date: new Date('2023-09-22')
      },
      {
        id: 'show-4',
        name: 'Saint Laurent FW24',
        designer: 'Anthony Vaccarello',
        season: 'Fall/Winter',
        year: 2024,
        location: 'Trocadéro, Paris',
        videoUrl: 'https://www.ysl.com/show-fw24',
        images: [
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
          'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400'
        ],
        looks: 49,
        date: new Date('2024-02-27')
      },
      {
        id: 'show-5',
        name: 'Versace SS24',
        designer: 'Donatella Versace',
        season: 'Spring/Summer',
        year: 2024,
        location: 'Milan',
        videoUrl: 'https://www.versace.com/show-ss24',
        images: [
          'https://images.unsplash.com/photo-1494790108755-2616b24ad7e1?w=400'
        ],
        looks: 62,
        date: new Date('2023-09-21')
      }
    ];
  }

  // Aggregate all media content
  async getAllFashionMedia() {
    console.log('🎬 Fetching fashion media content...');
    
    const [videos, images, shows] = await Promise.all([
      this.fetchYouTubeVideos('fashion week 2024', { maxResults: 10 }),
      this.fetchUnsplashImages('luxury fashion', { perPage: 20 }),
      this.fetchFashionShows('SS24')
    ]);

    return {
      videos,
      images,
      shows,
      stats: {
        totalVideos: videos.length,
        totalImages: images.length,
        totalShows: shows.length,
        channels: Object.keys(MEDIA_APIS.YOUTUBE.channels).length
      }
    };
  }
}

export const fashionMediaService = new FashionMediaService();

// Initialize fashion media content
export async function initializeFashionMedia() {
  try {
    console.log('🎥 Initializing fashion media content...');
    
    const media = await fashionMediaService.getAllFashionMedia();
    
    console.log(`📺 Loaded ${media.stats.totalVideos} fashion videos`);
    console.log(`📸 Loaded ${media.stats.totalImages} fashion images`);
    console.log(`👗 Loaded ${media.stats.totalShows} fashion shows`);
    
    return media;
  } catch (error) {
    console.error('Error initializing fashion media:', error);
    return null;
  }
}