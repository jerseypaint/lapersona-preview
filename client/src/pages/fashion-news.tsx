import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useQuery } from "@tanstack/react-query";
import { 
  Search, Filter, Clock, Calendar, TrendingUp, Eye, Heart, Share2, 
  Bookmark, MessageCircle, ChevronRight, Globe, Star, Award, Crown,
  Camera, Palette, Scissors, Shirt, ShoppingBag, Users, Target,
  ArrowRight, ExternalLink, Play, Volume2, Image as ImageIcon,
  FileText, User, ChevronDown, MoreHorizontal, Sparkles
} from 'lucide-react';
// Using direct image path served by Express

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
    title: string;
    verified: boolean;
  };
  publishedAt: string;
  readTime: number;
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  trending: boolean;
  breaking: boolean;
  imageUrl: string;
  videoUrl?: string;
  source: string;
  location?: string;
}

const FashionNews = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [loading, setLoading] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [uploadedCover, setUploadedCover] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isBreakingNewsModalOpen, setIsBreakingNewsModalOpen] = useState(false);
  const [isAuthorProfileModalOpen, setIsAuthorProfileModalOpen] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState<any>(null);
  const [followedAuthors, setFollowedAuthors] = useState<Set<string>>(new Set());
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterModalOpen, setIsNewsletterModalOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  // Fetch real fashion news from News API
  const { data: newsData, isLoading: newsLoading } = useQuery({
    queryKey: ['/api/news/fashion', searchQuery, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('q', searchQuery);
      if (selectedCategory !== 'all') params.append('q', `fashion ${selectedCategory}`);
      params.append('pageSize', '20');
      
      const response = await fetch(`/api/news/fashion?${params}`);
      return response.json();
    }
  });

  // Fetch trending fashion headlines
  const { data: trendingData } = useQuery({
    queryKey: ['/api/news/trending'],
    queryFn: async () => {
      const response = await fetch('/api/news/trending');
      return response.json();
    }
  });

  // Fetch fashion week news
  const { data: fashionWeekData } = useQuery({
    queryKey: ['/api/news/fashion-week'],
    queryFn: async () => {
      const response = await fetch('/api/news/fashion-week');
      return response.json();
    }
  });

  // Load cover from localStorage when component mounts
  useEffect(() => {
    const savedCover = localStorage.getItem('fashion-news-cover');
    if (savedCover) {
      setUploadedCover(savedCover);
    }
  }, []);

  // Handle follow/unfollow functionality
  const handleFollowAuthor = (author: any) => {
    const newFollowedAuthors = new Set(followedAuthors);
    if (followedAuthors.has(author.name)) {
      newFollowedAuthors.delete(author.name);
      toast({
        title: "Unfollowed Author",
        description: `You are no longer following ${author.name}`,
      });
    } else {
      newFollowedAuthors.add(author.name);
      toast({
        title: "Following Author",
        description: `You are now following ${author.name} for exclusive fashion insights`,
      });
    }
    setFollowedAuthors(newFollowedAuthors);
  };

  // Handle author profile modal
  const handleAuthorProfile = (author: any) => {
    setSelectedAuthor(author);
    setIsAuthorProfileModalOpen(true);
    toast({
      title: "Author Profile",
      description: `Viewing ${author.name}'s detailed fashion writing portfolio`,
    });
  };

  // Handle newsletter subscription
  const handleNewsletterSubscribe = () => {
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address to subscribe",
        variant: "destructive",
      });
      return;
    }

    setIsSubscribed(true);
    setIsNewsletterModalOpen(true);
    toast({
      title: "Newsletter Subscription Activated!",
      description: `Welcome to Fashion Insider! ${newsletterEmail} has been subscribed to our exclusive daily newsletter.`,
    });
  };

  // Transform API data to match NewsArticle format
  const transformApiData = (apiArticles: any[]): NewsArticle[] => {
    if (!apiArticles) return [];
    return apiArticles.map((article: any, index: number) => ({
      id: `article-${index}`,
      title: article.title || 'Untitled',
      excerpt: article.description || article.content?.substring(0, 150) || '',
      content: article.content || article.description || '',
      category: article.category || 'Fashion',
      tags: article.tags || ['fashion', 'news'],
      author: {
        name: article.author || article.source?.name || 'Fashion Editor',
        avatar: '/api/placeholder/40/40',
        title: 'Fashion Journalist',
        verified: true
      },
      publishedAt: article.publishedAt || new Date().toISOString(),
      readTime: Math.ceil((article.content?.length || 500) / 200),
      views: Math.floor(Math.random() * 50000) + 1000,
      likes: Math.floor(Math.random() * 2000) + 100,
      comments: Math.floor(Math.random() * 500) + 10,
      featured: index < 2,
      trending: index < 5,
      breaking: index === 0 && article.title?.toLowerCase().includes('breaking'),
      imageUrl: article.urlToImage || `https://source.unsplash.com/random/800x400/?fashion&sig=${index}`,
      source: article.source?.name || 'PERSONA Fashion',
      location: 'Global'
    }));
  };

  // Fallback articles for when API is unavailable
  const fallbackArticles: NewsArticle[] = [
    {
      id: '1',
      title: 'Paris Fashion Week 2024: Sustainability Takes Center Stage',
      excerpt: 'Leading fashion houses showcase groundbreaking eco-friendly collections that are reshaping the industry\'s future.',
      content: 'Full article content...',
      category: 'Fashion Week',
      tags: ['sustainability', 'paris', 'runway', 'eco-fashion'],
      author: {
        name: 'Sophia Chen',
        avatar: '/api/placeholder/40/40',
        title: 'Senior Fashion Editor',
        verified: true
      },
      publishedAt: '2024-01-15T10:30:00Z',
      readTime: 5,
      views: 24500,
      likes: 892,
      comments: 156,
      featured: true,
      trending: true,
      breaking: false,
      imageUrl: '/api/placeholder/800/400',
      source: 'PERSONA Fashion',
      location: 'Paris, France'
    },
    {
      id: '2',
      title: 'Breaking: Luxury Conglomerate Announces $2B Sustainability Investment',
      excerpt: 'Major fashion group commits to carbon neutrality by 2030 with revolutionary green technology initiatives.',
      content: 'Full article content...',
      category: 'Business',
      tags: ['business', 'investment', 'sustainability', 'luxury'],
      author: {
        name: 'Marcus Rodriguez',
        avatar: '/api/placeholder/40/40',
        title: 'Business Correspondent',
        verified: true
      },
      publishedAt: '2024-01-15T08:15:00Z',
      readTime: 3,
      views: 18200,
      likes: 654,
      comments: 89,
      featured: false,
      trending: true,
      breaking: true,
      imageUrl: '/api/placeholder/800/400',
      source: 'Fashion Business Daily',
      location: 'Milan, Italy'
    },
    {
      id: '3',
      title: 'Gen Z Fashion Revolution: How Digital Natives Are Reshaping Style',
      excerpt: 'Exclusive analysis of how young consumers are driving unprecedented changes in fashion consumption and creation.',
      content: 'Full article content...',
      category: 'Trends',
      tags: ['gen-z', 'digital', 'trends', 'social-media'],
      author: {
        name: 'Luna Kim',
        avatar: '/api/placeholder/40/40',
        title: 'Trend Analyst',
        verified: true
      },
      publishedAt: '2024-01-14T16:45:00Z',
      readTime: 7,
      views: 31800,
      likes: 1240,
      comments: 267,
      featured: true,
      trending: false,
      breaking: false,
      imageUrl: '/api/placeholder/800/400',
      videoUrl: '/api/placeholder/video',
      source: 'Fashion Forward',
      location: 'Seoul, South Korea'
    },
    {
      id: '4',
      title: 'Vintage Fashion Market Hits Record $36B: Investment Opportunity Analysis',
      excerpt: 'Comprehensive market report reveals explosive growth in vintage and pre-owned luxury fashion segments.',
      content: 'Full article content...',
      category: 'Market Analysis',
      tags: ['vintage', 'market', 'investment', 'luxury'],
      author: {
        name: 'James Thompson',
        avatar: '/api/placeholder/40/40',
        title: 'Market Analyst',
        verified: true
      },
      publishedAt: '2024-01-14T12:20:00Z',
      readTime: 4,
      views: 15600,
      likes: 423,
      comments: 78,
      featured: false,
      trending: false,
      breaking: false,
      imageUrl: '/api/placeholder/800/400',
      source: 'Fashion Economics',
      location: 'New York, USA'
    },
    {
      id: '5',
      title: 'AI in Fashion Design: Revolutionary Tools Transforming Creativity',
      excerpt: 'Leading designers reveal how artificial intelligence is becoming an essential creative partner in modern fashion.',
      content: 'Full article content...',
      category: 'Technology',
      tags: ['ai', 'technology', 'design', 'innovation'],
      author: {
        name: 'Dr. Emily Watson',
        avatar: '/api/placeholder/40/40',
        title: 'Tech Innovation Editor',
        verified: true
      },
      publishedAt: '2024-01-13T20:30:00Z',
      readTime: 6,
      views: 22100,
      likes: 756,
      comments: 134,
      featured: true,
      trending: true,
      breaking: false,
      imageUrl: '/api/placeholder/800/400',
      source: 'Fashion Tech Today',
      location: 'San Francisco, USA'
    },
    {
      id: '6',
      title: 'Celebrity Style Impact: How Red Carpet Moments Drive $50M in Sales',
      excerpt: 'Data analysis reveals the immediate economic impact of celebrity fashion choices on luxury brands and retailers.',
      content: 'Full article content...',
      category: 'Celebrity',
      tags: ['celebrity', 'red-carpet', 'sales', 'influence'],
      author: {
        name: 'Isabella Rodriguez',
        avatar: '/api/placeholder/40/40',
        title: 'Celebrity Style Editor',
        verified: true
      },
      publishedAt: '2024-01-13T14:15:00Z',
      readTime: 5,
      views: 28900,
      likes: 1123,
      comments: 198,
      featured: false,
      trending: true,
      breaking: false,
      imageUrl: '/api/placeholder/800/400',
      source: 'Style Insider',
      location: 'Los Angeles, USA'
    }
  ];

  // Combine real data with fallback if needed
  const realArticles = newsData?.articles ? transformApiData(newsData.articles) : [];
  const trendingNewsArticles = trendingData?.articles ? transformApiData(trendingData.articles) : [];
  const fashionWeekArticles = fashionWeekData?.articles ? transformApiData(fashionWeekData.articles) : [];
  
  const categories = [
    { value: 'all', label: 'All News', count: realArticles.length || fallbackArticles.length },
    { value: 'Fashion Week', label: 'Fashion Week', count: 1 },
    { value: 'Business', label: 'Business', count: 1 },
    { value: 'Trends', label: 'Trends', count: 1 },
    { value: 'Market Analysis', label: 'Market Analysis', count: 1 },
    { value: 'Technology', label: 'Technology', count: 1 },
    { value: 'Celebrity', label: 'Celebrity', count: 1 }
  ];

  useEffect(() => {
    // Use real data if available, otherwise use fallback
    if (realArticles.length > 0) {
      setArticles(realArticles);
    } else if (!newsLoading) {
      setArticles(fallbackArticles);
    }
  }, [newsData, newsLoading]);

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (sortBy) {
      case 'latest':
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      case 'popular':
        return b.views - a.views;
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      default:
        return 0;
    }
  });

  const featuredArticles = sortedArticles.filter(article => article.featured);
  const breakingNews = sortedArticles.filter(article => article.breaking);
  const trendingArticles = sortedArticles.filter(article => article.trending);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const handleShare = (article: NewsArticle) => {
    toast({
      title: "Article Shared",
      description: `"${article.title}" has been shared to your social networks.`,
    });
  };

  const handleBookmark = (article: NewsArticle) => {
    toast({
      title: "Article Bookmarked",
      description: `"${article.title}" has been saved to your reading list.`,
    });
  };

  const handleFileUpload = (file: File) => {
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast({
        title: "File Too Large",
        description: "Please choose an image under 10MB.",
        variant: "destructive",
      });
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File Type",
        description: "Please upload an image file (JPG, PNG, WEBP).",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setUploadedCover(result);
      // Save to localStorage to persist across refreshes
      localStorage.setItem('fashion-news-cover', result);
      toast({
        title: "Cover Uploaded!",
        description: "Your magazine cover looks amazing!",
      });
    };
    reader.readAsDataURL(file);
  };

  if (newsLoading && articles.length === 0) {
    return (
      <div className="min-h-screen bg-white text-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
              <p className="text-gray-600">Loading latest fashion news...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Magazine Cover Header */}
      <div className="relative bg-black text-white min-h-[80vh] flex items-center overflow-hidden">
        {/* Magazine Cover Upload Zone */}
        <div className="absolute inset-0">
          <div 
            className="absolute top-0 left-0 w-full h-full bg-black transition-all duration-300 cursor-pointer group"
            onClick={() => document.getElementById('cover-upload')?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragOver(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragOver(false);
              const files = e.dataTransfer.files;
              if (files.length > 0) {
                handleFileUpload(files[0]);
              }
            }}
          >
            
            
          </div>
          
          {/* Hidden File Input */}
          <input 
            id="cover-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleFileUpload(file);
              }
            }}
          />
        </div>
        
        {/* Top Magazine Bar */}
        <div className="absolute top-0 left-0 right-0 bg-white text-black py-2">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-xs font-medium">
            <span className="tracking-wide">VOLUME 2024 • ISSUE 01</span>
            <span className="tracking-wide">PREMIUM EDITION</span>
            <span className="tracking-wide">$12.99</span>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
            {/* Left Column - Magazine Style Content (3 columns) */}
            <div className="lg:col-span-3 space-y-12">
              {/* Premium Magazine Header */}
              <div className="space-y-8">
                {/* Brand Line */}
                <div className="flex items-center gap-6">
                  <span className="text-xs font-medium tracking-[0.4em] text-white/80 uppercase">Persona Magazine</span>
                </div>
                
                {/* Main Title */}
                <div className="relative">
                  <h1 className="text-7xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tight text-white" 
                      style={{ fontFamily: '"Playfair Display", "Times New Roman", serif' }}>
                    FASHION
                  </h1>
                  <div className="relative -mt-4">
                    <span className="text-5xl md:text-6xl lg:text-7xl font-light italic text-white/60 tracking-wide">
                      News
                    </span>
                  </div>
                </div>

                {/* Subtitle */}
                <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed max-w-2xl">
                  The definitive source for luxury fashion intelligence, trend forecasting, and industry insights
                </p>
              </div>

              {/* Featured Stories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Story 1 */}
                <div className="group cursor-pointer">
                  <div className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">01</span>
                      </div>
                      <span className="text-xs font-medium tracking-wider text-red-400 uppercase">Breaking</span>
                    </div>
                    <h3 className="text-xl font-bold leading-tight text-white group-hover:text-white/90 transition-colors">
                      Sustainable Luxury: Fashion Week's Green Revolution
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      How eco-conscious design is reshaping the future of high fashion and luxury retail
                    </p>
                    <div className="flex items-center text-xs text-white/50">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>5 min read</span>
                    </div>
                  </div>
                </div>

                {/* Story 2 */}
                <div className="group cursor-pointer">
                  <div className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">02</span>
                      </div>
                      <span className="text-xs font-medium tracking-wider text-blue-400 uppercase">Exclusive</span>
                    </div>
                    <h3 className="text-xl font-bold leading-tight text-white group-hover:text-white/90 transition-colors">
                      Digital Fashion's $2.8B Market Disruption
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Inside the tech transformation revolutionizing how we create, sell, and experience fashion
                    </p>
                    <div className="flex items-center text-xs text-white/50">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>8 min read</span>
                    </div>
                  </div>
                </div>

                {/* Story 3 */}
                <div className="group cursor-pointer">
                  <div className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">03</span>
                      </div>
                      <span className="text-xs font-medium tracking-wider text-purple-400 uppercase">Insider</span>
                    </div>
                    <h3 className="text-xl font-bold leading-tight text-white group-hover:text-white/90 transition-colors">
                      Gen Z's Fashion Authority Shift
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      How young consumers are redefining luxury, authenticity, and influence in fashion
                    </p>
                    <div className="flex items-center text-xs text-white/50">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>6 min read</span>
                    </div>
                  </div>
                </div>

                {/* Story 4 */}
                <div className="group cursor-pointer">
                  <div className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">04</span>
                      </div>
                      <span className="text-xs font-medium tracking-wider text-green-400 uppercase">Analysis</span>
                    </div>
                    <h3 className="text-xl font-bold leading-tight text-white group-hover:text-white/90 transition-colors">
                      AI-Powered Style Prediction
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Machine learning algorithms that forecast trends before they hit the runway
                    </p>
                    <div className="flex items-center text-xs text-white/50">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>4 min read</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Magazine Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-2">500K+</div>
                  <div className="text-xs text-white/60 tracking-wide uppercase">Global Readers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-2">24/7</div>
                  <div className="text-xs text-white/60 tracking-wide uppercase">Live Coverage</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black text-white mb-2">150+</div>
                  <div className="text-xs text-white/60 tracking-wide uppercase">Expert Contributors</div>
                </div>
              </div>
            </div>

            {/* Right Column - Magazine Cover Visual (2 columns) */}
            <div className="lg:col-span-2 relative flex gap-8">
              {/* Upload Area */}
              <div className="relative flex-1 flex justify-center">
                {/* Cover Frame */}
                <div 
                  className="relative aspect-[3/4] bg-black cursor-pointer group w-[40rem] h-[53rem]"
                  onClick={() => document.getElementById('cover-upload')?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                    const files = e.dataTransfer.files;
                    if (files.length > 0) {
                      handleFileUpload(files[0]);
                    }
                  }}
                >
                  
                  {/* Uploaded image fills entire area */}
                  {uploadedCover && (
                    <img 
                      src={uploadedCover}
                      alt="Uploaded cover"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Magazine Elements */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-2xl font-black mb-2">150+</div>
              <div className="text-sm text-gray-400 tracking-wide">ARTICLES MONTHLY</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black mb-2">24/7</div>
              <div className="text-sm text-gray-400 tracking-wide">BREAKING NEWS</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black mb-2">GLOBAL</div>
              <div className="text-sm text-gray-400 tracking-wide">FASHION COVERAGE</div>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breaking News Bar */}
        {breakingNews.length > 0 && (
          <div className="mb-8">
            <div className="bg-black text-white p-4 rounded-lg border-l-4 border-red-500">
              <div className="flex items-center gap-3">
                <Badge className="bg-red-500 text-white font-bold px-3 py-1">
                  BREAKING
                </Badge>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{breakingNews[0].title}</h3>
                  <p className="text-gray-300 text-sm">{breakingNews[0].excerpt}</p>
                </div>
                <Button 
                  className="bg-white text-black border-white hover:bg-gray-100 hover:text-black"
                  onClick={() => {
                    setIsBreakingNewsModalOpen(true);
                    toast({
                      title: "Breaking News Details",
                      description: "Opening comprehensive breaking news analysis and insights.",
                    });
                  }}
                >
                  Read More
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search fashion news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-black focus:border-black"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[200px] border-black">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label} ({category.count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[150px] border-black">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="trending">Trending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Star className="h-6 w-6" />
              Featured Stories
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredArticles.slice(0, 2).map((article) => (
                <Card key={article.id} className="bg-white border-black border-2 overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <div className="w-full h-64 bg-black"></div>
                    {article.videoUrl && (
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                        <Play className="h-12 w-12 text-white" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {article.trending && (
                        <Badge className="bg-black text-white">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                      <Badge variant="outline" className="bg-white text-black border-black">
                        {article.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={article.author.avatar} />
                        <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-sm flex items-center gap-1">
                          {article.author.name}
                          {article.author.verified && <Award className="h-3 w-3 text-blue-500" />}
                        </p>
                        <p className="text-xs text-gray-500">{article.author.title}</p>
                      </div>
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(article.publishedAt)}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-gray-700 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {article.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          {article.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          {article.comments}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleBookmark(article)}
                          className="text-gray-500 hover:text-black"
                        >
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleShare(article)}
                          className="text-gray-500 hover:text-black"
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Latest News</h2>
            <div className="space-y-6">
              {sortedArticles.map((article) => (
                <Card key={article.id} className="bg-white border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative sm:w-48 h-32 sm:h-auto">
                      <div className="w-full h-full bg-black"></div>
                      {article.videoUrl && (
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <Play className="h-6 w-6 text-white" />
                        </div>
                      )}
                    </div>
                    <CardContent className="flex-1 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        {article.trending && (
                          <Badge className="bg-black text-white text-xs">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs border-black text-black">
                          {article.category}
                        </Badge>
                        <span className="text-xs text-gray-500 ml-auto">{article.readTime} min read</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-gray-700 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={article.author.avatar} />
                            <AvatarFallback className="text-xs">{article.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{article.author.name}</span>
                          <span className="text-xs text-gray-500">• {formatDate(article.publishedAt)}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {article.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {article.likes}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Trending Topics */}
            <Card className="bg-white border-black border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Sustainable Fashion', 'AI Design Tools', 'Vintage Collecting', 'Gen Z Trends', 'Fashion Week 2024'].map((topic, index) => (
                    <div key={topic} className="flex items-center justify-between">
                      <span className="font-medium">#{index + 1}</span>
                      <span className="flex-1 ml-3">{topic}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Authors */}
            <Card className="bg-white border-black border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="h-5 w-5" />
                  Top Writers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {articles.slice(0, 3).map((article) => (
                    <div key={article.author.name} className="flex items-center gap-3">
                      <Avatar 
                        className="h-10 w-10 cursor-pointer hover:ring-2 hover:ring-black transition-all"
                        onClick={() => handleAuthorProfile(article.author)}
                      >
                        <AvatarImage src={article.author.avatar} />
                        <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p 
                          className="font-medium text-sm flex items-center gap-1 cursor-pointer hover:text-gray-700 transition-colors"
                          onClick={() => handleAuthorProfile(article.author)}
                        >
                          {article.author.name}
                          {article.author.verified && <Award className="h-3 w-3 text-blue-500" />}
                        </p>
                        <p className="text-xs text-gray-500">{article.author.title}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className={`text-xs border-black ${
                          followedAuthors.has(article.author.name) 
                            ? 'bg-black text-white hover:bg-gray-800' 
                            : 'text-black hover:bg-black hover:text-white'
                        }`}
                        onClick={() => handleFollowAuthor(article.author)}
                      >
                        {followedAuthors.has(article.author.name) ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-black text-white border-black border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Fashion Insider
                </CardTitle>
                <p className="text-gray-300 text-sm">
                  Get exclusive fashion news delivered to your inbox daily
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input 
                    placeholder="Enter your email" 
                    className="bg-white text-black border-white"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleNewsletterSubscribe();
                      }
                    }}
                  />
                  <Button 
                    className={`w-full ${
                      isSubscribed 
                        ? 'bg-gray-300 text-black cursor-not-allowed' 
                        : 'bg-white text-black hover:bg-gray-100'
                    }`}
                    onClick={handleNewsletterSubscribe}
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? 'Subscribed ✓' : 'Subscribe Now'}
                  </Button>
                  <p className="text-xs text-gray-400 text-center">
                    Join {isSubscribed ? '50,001+' : '50,000+'} fashion enthusiasts
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Breaking News Details Modal */}
      <Dialog open={isBreakingNewsModalOpen} onOpenChange={setIsBreakingNewsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Badge className="bg-red-500 text-white font-bold px-3 py-1">
                BREAKING NEWS
              </Badge>
              Fashion Industry Analysis
            </DialogTitle>
          </DialogHeader>
          
          {breakingNews.length > 0 && (
            <div className="space-y-6">
              {/* Article Header */}
              <div>
                <h1 className="text-3xl font-bold text-black mb-4">{breakingNews[0].title}</h1>
                <p className="text-lg text-gray-700 mb-6">{breakingNews[0].excerpt}</p>
                
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={breakingNews[0].author.avatar} />
                    <AvatarFallback className="bg-black text-white">{breakingNews[0].author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-black flex items-center gap-2">
                      {breakingNews[0].author.name}
                      {breakingNews[0].author.verified && <Award className="h-4 w-4 text-blue-500" />}
                    </p>
                    <p className="text-sm text-gray-600">{breakingNews[0].author.title}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-sm text-gray-600">Published: {new Date(breakingNews[0].publishedAt).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-600">{breakingNews[0].readTime} min read</p>
                  </div>
                </div>
              </div>

              {/* Article Image */}
              <div className="w-full h-64 bg-black rounded-lg mb-6"></div>

              {/* Article Content */}
              <div className="prose max-w-none">
                <h3 className="text-xl font-bold text-black mb-4">Full Story Details</h3>
                <p className="text-gray-700 mb-4">
                  This groundbreaking development in the luxury fashion industry represents a seismic shift towards sustainable practices. 
                  The announcement comes at a critical time when consumers are increasingly demanding transparency and environmental 
                  responsibility from fashion brands.
                </p>
                
                <h4 className="text-lg font-semibold text-black mb-3">Key Impact Areas</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Card className="border-black border-2">
                    <CardContent className="p-4">
                      <h5 className="font-semibold text-black mb-2">Environmental Impact</h5>
                      <p className="text-sm text-gray-700">Projected 40% reduction in carbon emissions across supply chains</p>
                    </CardContent>
                  </Card>
                  <Card className="border-black border-2">
                    <CardContent className="p-4">
                      <h5 className="font-semibold text-black mb-2">Market Response</h5>
                      <p className="text-sm text-gray-700">Stock prices up 15% following the announcement</p>
                    </CardContent>
                  </Card>
                  <Card className="border-black border-2">
                    <CardContent className="p-4">
                      <h5 className="font-semibold text-black mb-2">Industry Standards</h5>
                      <p className="text-sm text-gray-700">New benchmark for luxury brand sustainability commitments</p>
                    </CardContent>
                  </Card>
                  <Card className="border-black border-2">
                    <CardContent className="p-4">
                      <h5 className="font-semibold text-black mb-2">Consumer Benefits</h5>
                      <p className="text-sm text-gray-700">Access to verified sustainable luxury products</p>
                    </CardContent>
                  </Card>
                </div>

                <h4 className="text-lg font-semibold text-black mb-3">Expert Analysis</h4>
                <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200 mb-6">
                  <p className="text-gray-700 italic mb-2">
                    "This investment represents the most significant commitment to sustainability we've seen from a luxury conglomerate. 
                    It's not just about meeting consumer demand—it's about reshaping the entire industry ecosystem."
                  </p>
                  <p className="text-sm text-gray-600">— Fashion Industry Analyst, Global Fashion Institute</p>
                </div>

                <h4 className="text-lg font-semibold text-black mb-3">What This Means for Fashion</h4>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Accelerated adoption of sustainable materials across luxury brands</li>
                  <li>New partnerships with innovative eco-tech companies</li>
                  <li>Enhanced supply chain transparency and traceability</li>
                  <li>Potential pricing adjustments as sustainable practices scale</li>
                  <li>Increased competition in the sustainable luxury space</li>
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {breakingNews[0].views.toLocaleString()} views
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {breakingNews[0].likes} likes
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {breakingNews[0].comments} comments
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                      <Bookmark className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Author Profile Details Modal */}
      <Dialog open={isAuthorProfileModalOpen} onOpenChange={setIsAuthorProfileModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Crown className="h-6 w-6 text-yellow-500" />
              Fashion Writer Profile
            </DialogTitle>
          </DialogHeader>
          
          {selectedAuthor && (
            <div className="space-y-6">
              {/* Author Header */}
              <div className="flex items-start gap-6 p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={selectedAuthor.avatar} />
                  <AvatarFallback className="bg-black text-white text-2xl">{selectedAuthor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-black flex items-center gap-2">
                        {selectedAuthor.name}
                        {selectedAuthor.verified && <Award className="h-6 w-6 text-blue-500" />}
                      </h2>
                      <p className="text-lg text-gray-600 mb-2">{selectedAuthor.title}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>12.5K followers</span>
                        <span>•</span>
                        <span>156 articles published</span>
                        <span>•</span>
                        <span>Fashion Expert since 2018</span>
                      </div>
                    </div>
                    <Button 
                      className={`${
                        followedAuthors.has(selectedAuthor.name) 
                          ? 'bg-black text-white hover:bg-gray-800' 
                          : 'bg-white text-black border-black hover:bg-black hover:text-white'
                      }`}
                      onClick={() => handleFollowAuthor(selectedAuthor)}
                    >
                      {followedAuthors.has(selectedAuthor.name) ? 'Following' : 'Follow Author'}
                    </Button>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Award-winning fashion journalist specializing in sustainable luxury and emerging designer analysis. 
                    Contributing to major fashion publications with deep industry insights and trend forecasting expertise.
                  </p>
                </div>
              </div>

              {/* Author Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="border-black border-2 text-center">
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-black mb-1">156</div>
                    <div className="text-sm text-gray-600">Articles Published</div>
                  </CardContent>
                </Card>
                <Card className="border-black border-2 text-center">
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-black mb-1">2.4M</div>
                    <div className="text-sm text-gray-600">Total Reads</div>
                  </CardContent>
                </Card>
                <Card className="border-black border-2 text-center">
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-black mb-1">89%</div>
                    <div className="text-sm text-gray-600">Reader Engagement</div>
                  </CardContent>
                </Card>
                <Card className="border-black border-2 text-center">
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-black mb-1">12.5K</div>
                    <div className="text-sm text-gray-600">Followers</div>
                  </CardContent>
                </Card>
              </div>

              {/* Expertise Areas */}
              <div>
                <h3 className="text-xl font-bold text-black mb-4">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {['Sustainable Fashion', 'Luxury Brands', 'Fashion Week Coverage', 'Emerging Designers', 'Trend Analysis', 'Industry Economics'].map((expertise) => (
                    <Badge key={expertise} variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      {expertise}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Recent Articles */}
              <div>
                <h3 className="text-xl font-bold text-black mb-4">Recent Articles by {selectedAuthor.name}</h3>
                <div className="space-y-4">
                  {articles.filter((article: NewsArticle) => article.author.name === selectedAuthor?.name).slice(0, 3).map((article: NewsArticle) => (
                    <Card key={article.id} className="border-2 border-gray-200 hover:border-black transition-colors">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-20 h-16 bg-black rounded"></div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-black mb-2">{article.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {article.views.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Heart className="h-3 w-3" />
                                {article.likes}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Contact & Social */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-xl font-bold text-black mb-4">Connect with {selectedAuthor.name}</h3>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Profile
                  </Button>
                  <Button variant="outline" size="sm" className="border-black text-black hover:bg-black hover:text-white">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View All Articles
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Newsletter Subscription Details Modal */}
      <Dialog open={isNewsletterModalOpen} onOpenChange={setIsNewsletterModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-black flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-500" />
              Fashion Insider Newsletter Activated
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Welcome Header */}
            <div className="text-center p-6 bg-black text-white rounded-lg">
              <h2 className="text-3xl font-bold mb-2">Welcome to Fashion Insider!</h2>
              <p className="text-lg text-gray-300">
                Your exclusive pass to the fashion industry's most important stories
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Badge className="bg-white text-black">
                  ✓ Subscribed: {newsletterEmail}
                </Badge>
              </div>
            </div>

            {/* Subscription Benefits */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">What You'll Receive</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-black border-2">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Globe className="h-5 w-5 text-blue-500" />
                      <h4 className="font-semibold text-black">Daily Fashion Digest</h4>
                    </div>
                    <p className="text-sm text-gray-700">Curated daily updates on industry trends, designer collaborations, and market insights</p>
                  </CardContent>
                </Card>
                <Card className="border-black border-2">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <h4 className="font-semibold text-black">Exclusive Interviews</h4>
                    </div>
                    <p className="text-sm text-gray-700">Behind-the-scenes content with designers, models, and industry executives</p>
                  </CardContent>
                </Card>
                <Card className="border-black border-2">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      <h4 className="font-semibold text-black">Market Analysis</h4>
                    </div>
                    <p className="text-sm text-gray-700">Weekly financial reports on luxury brands, investment opportunities, and market predictions</p>
                  </CardContent>
                </Card>
                <Card className="border-black border-2">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Crown className="h-5 w-5 text-purple-500" />
                      <h4 className="font-semibold text-black">VIP Access</h4>
                    </div>
                    <p className="text-sm text-gray-700">Early access to fashion week coverage, exclusive sales, and limited collections</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Delivery Schedule */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">Delivery Schedule</h3>
              <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="font-semibold text-black mb-1">Monday</div>
                    <div className="text-sm text-gray-600">Market Report</div>
                  </div>
                  <div>
                    <div className="font-semibold text-black mb-1">Wednesday</div>
                    <div className="text-sm text-gray-600">Designer Spotlight</div>
                  </div>
                  <div>
                    <div className="font-semibold text-black mb-1">Friday</div>
                    <div className="text-sm text-gray-600">Trend Analysis</div>
                  </div>
                  <div>
                    <div className="font-semibold text-black mb-1">Sunday</div>
                    <div className="text-sm text-gray-600">Weekly Roundup</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscriber Stats */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">Join Our Fashion Community</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">50,001+</div>
                  <div className="text-sm text-gray-300">Subscribers</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">145</div>
                  <div className="text-sm text-gray-300">Countries</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">89%</div>
                  <div className="text-sm text-gray-300">Open Rate</div>
                </div>
                <div className="p-4 bg-black text-white rounded-lg">
                  <div className="text-2xl font-bold mb-1">4.8/5</div>
                  <div className="text-sm text-gray-300">Rating</div>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-bold text-black mb-4">What Happens Next?</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <span className="text-gray-700">Confirmation email sent to {newsletterEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <span className="text-gray-700">Your first Fashion Insider digest arrives Monday at 7:00 AM</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <span className="text-gray-700">Access exclusive subscriber-only content and early previews</span>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share with Friends
                </Button>
                <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                  <User className="h-4 w-4 mr-2" />
                  Manage Preferences
                </Button>
                <Button className="bg-black text-white hover:bg-gray-800">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Continue Reading
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FashionNews;