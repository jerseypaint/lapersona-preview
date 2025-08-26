import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  Search, Filter, Clock, Calendar, TrendingUp, Eye, Heart, Share2, 
  Bookmark, MessageCircle, ChevronRight, Globe, Star, Award, Crown,
  Camera, Palette, Scissors, Shirt, ShoppingBag, Users, Target,
  ArrowRight, ExternalLink, Play, Volume2, Image as ImageIcon,
  FileText, User, ChevronDown, MoreHorizontal, Sparkles
} from 'lucide-react';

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
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const { toast } = useToast();

  // Mock fashion news data
  const mockArticles: NewsArticle[] = [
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

  const categories = [
    { value: 'all', label: 'All News', count: mockArticles.length },
    { value: 'Fashion Week', label: 'Fashion Week', count: 1 },
    { value: 'Business', label: 'Business', count: 1 },
    { value: 'Trends', label: 'Trends', count: 1 },
    { value: 'Market Analysis', label: 'Market Analysis', count: 1 },
    { value: 'Technology', label: 'Technology', count: 1 },
    { value: 'Celebrity', label: 'Celebrity', count: 1 }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setArticles(mockArticles);
      setLoading(false);
    }, 1000);
  }, []);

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

  if (loading) {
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
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" 
               style={{
                 backgroundImage: `
                   linear-gradient(45deg, transparent 49%, white 49%, white 51%, transparent 51%),
                   linear-gradient(-45deg, transparent 49%, white 49%, white 51%, transparent 51%)
                 `,
                 backgroundSize: '40px 40px'
               }}>
          </div>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Magazine Style Content */}
            <div className="space-y-8">
              {/* Magazine Title */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-1 bg-white"></div>
                  <span className="text-sm font-medium tracking-[0.3em] text-gray-300">PERSONA</span>
                </div>
                
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight" 
                    style={{ fontFamily: '"Playfair Display", "Times New Roman", serif' }}>
                  FASHION
                  <br />
                  <span className="text-4xl md:text-5xl lg:text-6xl font-light italic text-gray-300">News</span>
                </h1>
              </div>

              {/* Featured Headlines */}
              <div className="space-y-6 border-l-2 border-white pl-6">
                <div className="space-y-2">
                  <span className="text-xs font-medium tracking-wide text-gray-400">EXCLUSIVE</span>
                  <h2 className="text-xl font-bold leading-tight">
                    Paris Fashion Week 2024: The Sustainability Revolution
                  </h2>
                  <p className="text-sm text-gray-300">
                    Inside the industry's most ambitious eco-friendly transformation
                  </p>
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-medium tracking-wide text-gray-400">BREAKING</span>
                  <h2 className="text-xl font-bold leading-tight">
                    $2B Investment Reshapes Luxury Market
                  </h2>
                  <p className="text-sm text-gray-300">
                    Major conglomerate commits to carbon neutrality by 2030
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-medium tracking-wide text-gray-400">INSIDER</span>
                  <h2 className="text-xl font-bold leading-tight">
                    Gen Z's Digital Fashion Revolution
                  </h2>
                  <p className="text-sm text-gray-300">
                    How young consumers are redefining style consumption
                  </p>
                </div>
              </div>

              {/* Magazine Info */}
              <div className="space-y-4 pt-8 border-t border-gray-600">
                <p className="text-lg text-gray-300 font-light italic">
                  Stay ahead with exclusive trends, breaking news, and insider insights from the fashion world's leading authorities
                </p>
                
                <div className="flex flex-wrap gap-6 text-xs text-gray-400">
                  <span>• 150+ PAGES OF CONTENT</span>
                  <span>• GLOBAL FASHION INSIGHTS</span>
                  <span>• INDUSTRY ANALYSIS</span>
                </div>
              </div>
            </div>

            {/* Right Column - Magazine Cover Visual */}
            <div className="relative">
              {/* Main Cover Image Area */}
              <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl transform rotate-2">
                <div className="aspect-[3/4] bg-gradient-to-br from-gray-800 to-black flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    {/* Mock Magazine Cover */}
                    <div className="space-y-6">
                      <div className="text-white text-center">
                        <div className="text-xs tracking-[0.2em] text-gray-400 mb-2">FASHION AUTHORITY</div>
                        <div className="text-4xl font-black" style={{ fontFamily: '"Playfair Display", serif' }}>
                          VOGUE
                        </div>
                        <div className="text-xs tracking-wide text-gray-400 mt-1">JANUARY 2024</div>
                      </div>
                      
                      {/* Mock Cover Story */}
                      <div className="bg-white text-black p-4 m-4 transform -rotate-1">
                        <div className="text-xs font-bold tracking-wide">COVER STORY</div>
                        <div className="text-lg font-black mt-1">SUSTAINABLE LUXURY</div>
                        <div className="text-xs mt-2">The Future of Fashion</div>
                      </div>
                      
                      {/* Cover Elements */}
                      <div className="space-y-2 text-white text-xs">
                        <div className="bg-red-600 text-white px-2 py-1 inline-block font-bold">EXCLUSIVE</div>
                        <div className="font-medium">CELEBRITY STYLE DECODED</div>
                        <div className="font-medium">AI FASHION REVOLUTION</div>
                        <div className="font-medium">VINTAGE MARKET BOOM</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Magazine Cover Overlay Effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rotate-12">
                  NEW
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-white text-black p-3 rounded-full shadow-lg transform -rotate-12">
                <Camera className="h-6 w-6" />
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white text-black p-3 rounded-full shadow-lg transform rotate-12">
                <Sparkles className="h-6 w-6" />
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

        {/* Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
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
                <Button className="bg-white text-black border-white hover:bg-gray-100 hover:text-black">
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
                    <img 
                      src={article.imageUrl} 
                      alt={article.title}
                      className="w-full h-64 object-cover"
                    />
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
                      <img 
                        src={article.imageUrl} 
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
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
                  {mockArticles.slice(0, 3).map((article) => (
                    <div key={article.author.name} className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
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
                      <Button variant="outline" size="sm" className="text-xs border-black text-black hover:bg-black hover:text-white">
                        Follow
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
                  />
                  <Button className="w-full bg-white text-black hover:bg-gray-100">
                    Subscribe Now
                  </Button>
                  <p className="text-xs text-gray-400 text-center">
                    Join 50,000+ fashion enthusiasts
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FashionNews;