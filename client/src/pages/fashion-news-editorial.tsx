import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  PenTool, Eye, Heart, MessageCircle, Share, Bookmark, Search, Filter,
  Clock, TrendingUp, Users, Globe, Zap, Camera, Video, Edit3, Send,
  Crown, Sparkles, Play, Image as ImageIcon, BarChart3, CheckCircle,
  Plus, Flame, FileText, Archive, Download, Upload, Calendar, Tag,
  Star, Award, TrendingUp as Trending, Activity, Target, Settings, ChevronRight,
  ExternalLink, Copy, Flag, ThumbsUp, ThumbsDown, MoreHorizontal,
  Rss, Newspaper, Mic, Radio, Tv, MonitorPlay, Smartphone, Tablet,
  Laptop, Watch, Headphones, Volume2, Bell, AlertCircle, Info
} from 'lucide-react';
import { SiInstagram, SiTiktok, SiYoutube, SiLinkedin, SiFacebook } from "react-icons/si";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author: {
    name: string;
    title: string;
    avatar: string;
    verified: boolean;
    followers: number;
    bio: string;
  };
  publishedAt: string;
  lastUpdated?: string;
  readTime: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  bookmarks: number;
  category: string;
  tags: string[];
  trending: boolean;
  premium: boolean;
  exclusive: boolean;
  featured: boolean;
  coverImage: string;
  gallery?: string[];
  seoScore: number;
  engagementRate: number;
  revenueGenerated: number;
  affiliateLinks: number;
  readingProgress: number;
  location?: string;
  eventDate?: string;
  relatedArticles: string[];
  socialMetrics: {
    instagram: number;
    tiktok: number;
    youtube: number;
    twitter: number;
    facebook: number;
  };
}

interface NewsCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  articleCount: number;
  subscribers: number;
  trending: boolean;
  color: string;
  priority: number;
}

interface EditorialTeam {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  verified: boolean;
  articlesPublished: number;
  totalViews: number;
  averageEngagement: number;
  specialties: string[];
  socialFollowing: {
    instagram: number;
    twitter: number;
    linkedin: number;
  };
  lastActive: string;
  status: 'online' | 'busy' | 'away' | 'offline';
  expertise: string[];
}

interface TrendingTopic {
  id: string;
  topic: string;
  category: string;
  mentions: number;
  growth: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  peakTime: string;
  relatedHashtags: string[];
  influencers: string[];
  marketValue: number;
}

export default function FashionNewsEditorial() {
  const [activeTab, setActiveTab] = useState('editorial');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isWriting, setIsWriting] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({
    totalReaders: 284750,
    dailyViews: 47239,
    engagement: 8.7,
    revenue: 15847.32,
    activeWriters: 23,
    publishedToday: 12,
    trending: 15,
    avgReadTime: 6.2
  });
  const { toast } = useToast();

  // Mock news categories
  const newsCategories: NewsCategory[] = [
    {
      id: 'all',
      name: 'All Stories',
      description: 'Complete fashion coverage',
      icon: Newspaper,
      articleCount: 1247,
      subscribers: 85000,
      trending: true,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      priority: 1
    },
    {
      id: 'runway',
      name: 'Runway Reports',
      description: 'Latest from global fashion weeks',
      icon: Crown,
      articleCount: 342,
      subscribers: 62000,
      trending: true,
      color: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      priority: 2
    },
    {
      id: 'celebrity',
      name: 'Celebrity Style',
      description: 'Red carpet and street style',
      icon: Star,
      articleCount: 508,
      subscribers: 95000,
      trending: true,
      color: 'bg-gradient-to-r from-pink-500 to-red-500',
      priority: 3
    },
    {
      id: 'sustainability',
      name: 'Sustainable Fashion',
      description: 'Eco-conscious fashion trends',
      icon: Globe,
      articleCount: 186,
      subscribers: 43000,
      trending: false,
      color: 'bg-gradient-to-r from-green-500 to-emerald-500',
      priority: 4
    },
    {
      id: 'technology',
      name: 'Fashion Tech',
      description: 'Innovation in fashion industry',
      icon: Zap,
      articleCount: 124,
      subscribers: 28000,
      trending: true,
      color: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      priority: 5
    },
    {
      id: 'beauty',
      name: 'Beauty Trends',
      description: 'Makeup, skincare & wellness',
      icon: Sparkles,
      articleCount: 267,
      subscribers: 71000,
      trending: false,
      color: 'bg-gradient-to-r from-purple-500 to-indigo-500',
      priority: 6
    },
    {
      id: 'street-style',
      name: 'Street Style',
      description: 'Real fashion from real people',
      icon: Camera,
      articleCount: 389,
      subscribers: 54000,
      trending: true,
      color: 'bg-gradient-to-r from-gray-600 to-gray-800',
      priority: 7
    },
    {
      id: 'business',
      name: 'Fashion Business',
      description: 'Industry insights and analysis',
      icon: BarChart3,
      articleCount: 156,
      subscribers: 31000,
      trending: false,
      color: 'bg-gradient-to-r from-indigo-500 to-purple-500',
      priority: 8
    }
  ];

  // Mock articles data
  const articles: Article[] = [
    {
      id: '1',
      title: 'Paris Fashion Week 2024: The Return of Maximalist Glamour and Bold Expression',
      excerpt: 'From Balenciaga\'s architectural marvels to Chanel\'s timeless elegance, this season showcased an unprecedented return to bold, maximalist designs that challenge contemporary minimalism.',
      author: {
        name: 'Isabella Rodriguez',
        title: 'Senior Fashion Editor',
        avatar: '/api/fashion-media/image/creator-avatar',
        verified: true,
        followers: 125000,
        bio: 'Award-winning fashion journalist with 15+ years covering international fashion weeks'
      },
      publishedAt: '2 hours ago',
      lastUpdated: '1 hour ago',
      readTime: 8,
      views: 23420,
      likes: 1247,
      comments: 156,
      shares: 89,
      bookmarks: 312,
      category: 'runway',
      tags: ['Paris Fashion Week', 'Runway', 'Luxury', 'Trends', 'Maximalism', 'Chanel', 'Balenciaga'],
      trending: true,
      premium: true,
      exclusive: true,
      featured: true,
      coverImage: '/api/fashion-media/image/editorial',
      gallery: ['/api/fashion-media/image/gallery', '/api/fashion-media/image/gallery', '/api/fashion-media/image/gallery'],
      seoScore: 94,
      engagementRate: 8.7,
      revenueGenerated: 2847,
      affiliateLinks: 12,
      readingProgress: 0,
      location: 'Paris, France',
      eventDate: '2024-08-01',
      relatedArticles: ['2', '3', '7'],
      socialMetrics: {
        instagram: 15000,
        tiktok: 8500,
        youtube: 3200,
        twitter: 12000,
        facebook: 5600
      }
    },
    {
      id: '2',
      title: 'AI-Powered Beauty Revolution: How Technology is Transforming Cosmetics Industry',
      excerpt: 'Virtual try-ons, personalized formulations, and smart packaging are revolutionizing how we discover, purchase, and experience beauty products in the digital age.',
      author: {
        name: 'Marcus Chen',
        title: 'Beauty & Tech Correspondent',
        avatar: '/api/fashion-media/image/creator-avatar',
        verified: true,
        followers: 89000,
        bio: 'Technology and beauty expert covering innovation in cosmetics and digital transformation'
      },
      publishedAt: '4 hours ago',
      readTime: 6,
      views: 18750,
      likes: 892,
      comments: 89,
      shares: 156,
      bookmarks: 267,
      category: 'technology',
      tags: ['AI', 'Beauty Tech', 'Innovation', 'Cosmetics', 'Digital Beauty', 'Virtual Try-On'],
      trending: true,
      premium: false,
      exclusive: false,
      featured: true,
      coverImage: '/api/fashion-media/image/editorial',
      seoScore: 91,
      engagementRate: 7.8,
      revenueGenerated: 1567,
      affiliateLinks: 8,
      readingProgress: 0,
      relatedArticles: ['5', '6'],
      socialMetrics: {
        instagram: 12000,
        tiktok: 9800,
        youtube: 4500,
        twitter: 8900,
        facebook: 3400
      }
    },
    {
      id: '3',
      title: 'Sustainable Fashion\'s Next Chapter: Circular Economy Success Stories',
      excerpt: 'Major fashion brands are finally making meaningful progress in environmental responsibility through innovative circular economy models and breakthrough sustainable materials.',
      author: {
        name: 'Dr. Sarah Green',
        title: 'Sustainability Editor',
        avatar: '/api/fashion-media/image/creator-avatar',
        verified: true,
        followers: 67000,
        bio: 'Environmental scientist turned fashion sustainability advocate and policy expert'
      },
      publishedAt: '6 hours ago',
      readTime: 10,
      views: 15830,
      likes: 543,
      comments: 127,
      shares: 234,
      bookmarks: 389,
      category: 'sustainability',
      tags: ['Sustainability', 'Circular Economy', 'Environment', 'Innovation', 'Green Fashion'],
      trending: false,
      premium: true,
      exclusive: false,
      featured: false,
      coverImage: '/api/fashion-media/image/editorial',
      seoScore: 88,
      engagementRate: 6.9,
      revenueGenerated: 987,
      affiliateLinks: 5,
      readingProgress: 0,
      relatedArticles: ['4', '8'],
      socialMetrics: {
        instagram: 8500,
        tiktok: 3200,
        youtube: 2100,
        twitter: 11000,
        facebook: 6700
      }
    },
    {
      id: '4',
      title: 'Gen Z Street Style: Redefining Fashion Rules Through Social Media Expression',
      excerpt: 'Young creators are disrupting traditional fashion hierarchies through authentic self-expression, vintage mixing, and bold experimental styling that challenges industry norms.',
      author: {
        name: 'Zoe Martinez',
        title: 'Street Style Photographer',
        avatar: '/api/fashion-media/image/creator-avatar',
        verified: true,
        followers: 156000,
        bio: 'Documentary photographer capturing authentic street fashion across global cities'
      },
      publishedAt: '8 hours ago',
      readTime: 5,
      views: 28450,
      likes: 1856,
      comments: 298,
      shares: 445,
      bookmarks: 567,
      category: 'street-style',
      tags: ['Gen Z', 'Street Style', 'Social Media', 'Vintage', 'Youth Culture', 'Self-Expression'],
      trending: true,
      premium: false,
      exclusive: false,
      featured: true,
      coverImage: '/api/fashion-media/image/editorial',
      seoScore: 92,
      engagementRate: 9.2,
      revenueGenerated: 3245,
      affiliateLinks: 15,
      readingProgress: 0,
      relatedArticles: ['1', '6'],
      socialMetrics: {
        instagram: 22000,
        tiktok: 18500,
        youtube: 6700,
        twitter: 9800,
        facebook: 4200
      }
    }
  ];

  // Mock editorial team
  const editorialTeam: EditorialTeam[] = [
    {
      id: '1',
      name: 'Isabella Rodriguez',
      role: 'Editor-in-Chief',
      department: 'Editorial',
      avatar: '/api/placeholder/150/150',
      verified: true,
      articlesPublished: 247,
      totalViews: 2840000,
      averageEngagement: 8.7,
      specialties: ['Luxury Fashion', 'Fashion Weeks', 'Designer Interviews'],
      socialFollowing: {
        instagram: 125000,
        twitter: 89000,
        linkedin: 34000
      },
      lastActive: '5 minutes ago',
      status: 'online',
      expertise: ['Fashion History', 'Brand Analysis', 'Trend Forecasting']
    },
    {
      id: '2',
      name: 'Marcus Chen',
      role: 'Senior Writer',
      department: 'Technology & Innovation',
      avatar: '/api/placeholder/150/150',
      verified: true,
      articlesPublished: 189,
      totalViews: 1560000,
      averageEngagement: 7.8,
      specialties: ['Fashion Tech', 'Digital Innovation', 'Beauty Technology'],
      socialFollowing: {
        instagram: 89000,
        twitter: 67000,
        linkedin: 45000
      },
      lastActive: '12 minutes ago',
      status: 'online',
      expertise: ['AI in Fashion', 'E-commerce', 'Virtual Reality']
    },
    {
      id: '3',
      name: 'Dr. Sarah Green',
      role: 'Sustainability Editor',
      department: 'Environmental',
      avatar: '/api/placeholder/150/150',
      verified: true,
      articlesPublished: 134,
      totalViews: 890000,
      averageEngagement: 6.9,
      specialties: ['Sustainable Fashion', 'Environmental Impact', 'Circular Economy'],
      socialFollowing: {
        instagram: 67000,
        twitter: 123000,
        linkedin: 78000
      },
      lastActive: '1 hour ago',
      status: 'busy',
      expertise: ['Environmental Science', 'Policy Analysis', 'Materials Innovation']
    }
  ];

  // Mock trending topics
  const trendingTopics: TrendingTopic[] = [
    {
      id: '1',
      topic: 'Sustainable Luxury',
      category: 'Sustainability',
      mentions: 15467,
      growth: 34.5,
      sentiment: 'positive',
      peakTime: '2:00 PM',
      relatedHashtags: ['#sustainableluxury', '#circularfashion', '#greenfashion'],
      influencers: ['@sustainability_expert', '@eco_fashionista', '@green_luxury'],
      marketValue: 2.4
    },
    {
      id: '2',
      topic: 'Virtual Fashion Shows',
      category: 'Technology',
      mentions: 12890,
      growth: 28.7,
      sentiment: 'positive',
      peakTime: '3:30 PM',
      relatedHashtags: ['#virtualfashion', '#digitalrunway', '#fashiontech'],
      influencers: ['@digital_fashion', '@virtual_style', '@tech_fashion'],
      marketValue: 1.8
    },
    {
      id: '3',
      topic: 'Y2K Revival',
      category: 'Trends',
      mentions: 23456,
      growth: 45.2,
      sentiment: 'positive',
      peakTime: '4:15 PM',
      relatedHashtags: ['#y2kfashion', '#2000sstyle', '#nostalgicfashion'],
      influencers: ['@y2k_queen', '@retro_style', '@nostalgic_fashion'],
      marketValue: 3.1
    }
  ];

  // Live metrics update
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        totalReaders: prev.totalReaders + Math.floor(Math.random() * 100),
        dailyViews: prev.dailyViews + Math.floor(Math.random() * 50),
        engagement: prev.engagement + (Math.random() - 0.5) * 0.1,
        revenue: prev.revenue + Math.random() * 50,
        activeWriters: prev.activeWriters + Math.floor(Math.random() * 3) - 1,
        publishedToday: prev.publishedToday,
        trending: prev.trending + Math.floor(Math.random() * 3) - 1,
        avgReadTime: prev.avgReadTime + (Math.random() - 0.5) * 0.1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleLikeArticle = (articleId: string) => {
    toast({
      title: "Article Liked",
      description: "Added to your favorite articles",
    });
  };

  const handleShareArticle = (articleId: string) => {
    toast({
      title: "Article Shared",
      description: "Shared to your social networks",
    });
  };

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* LAPERSONA Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                LAPERSONA Fashion Editorial
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Global fashion news, runway coverage, and editorial excellence
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-purple-500/20 text-purple-400 px-4 py-2">
                <TrendingUp className="h-4 w-4 mr-2" />
                {liveMetrics.trending} Trending
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                {(liveMetrics.totalReaders / 1000).toFixed(0)}K Readers
              </Badge>
              <Button 
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => setIsWriting(true)}
              >
                <PenTool className="h-4 w-4 mr-2" />
                Write Article
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          {/* Enhanced Navigation */}
          <TabsList className="grid w-full grid-cols-8 bg-gray-900/50 border border-gray-800 rounded-xl p-2">
            <TabsTrigger value="editorial" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Newspaper className="h-4 w-4 mr-2" />
              Editorial
            </TabsTrigger>
            <TabsTrigger value="articles" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <FileText className="h-4 w-4 mr-2" />
              Articles
            </TabsTrigger>
            <TabsTrigger value="trending" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Flame className="h-4 w-4 mr-2" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="team" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Editorial Team
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="categories" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Tag className="h-4 w-4 mr-2" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="multimedia" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Video className="h-4 w-4 mr-2" />
              Multimedia
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Editorial Overview Tab */}
          <TabsContent value="editorial" className="space-y-6">
            {/* Live Metrics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-300 text-sm font-medium">Total Readers</p>
                      <p className="text-3xl font-bold text-white">{(liveMetrics.totalReaders / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-purple-400 mr-1" />
                        <span className="text-xs text-purple-400">+12.5% this week</span>
                      </div>
                    </div>
                    <Users className="h-10 w-10 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-pink-900/50 to-pink-800/50 border-pink-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-300 text-sm font-medium">Daily Views</p>
                      <p className="text-3xl font-bold text-white">{(liveMetrics.dailyViews / 1000).toFixed(0)}K</p>
                      <div className="flex items-center mt-2">
                        <Eye className="h-3 w-3 text-pink-400 mr-1" />
                        <span className="text-xs text-pink-400">Live tracking</span>
                      </div>
                    </div>
                    <Eye className="h-10 w-10 text-pink-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-900/50 to-green-800/50 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm font-medium">Revenue Today</p>
                      <p className="text-3xl font-bold text-white">${(liveMetrics.revenue / 1000).toFixed(1)}K</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-400 mr-1" />
                        <span className="text-xs text-green-400">+{liveMetrics.engagement.toFixed(1)}% engagement</span>
                      </div>
                    </div>
                    <BarChart3 className="h-10 w-10 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-900/50 to-blue-800/50 border-blue-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-300 text-sm font-medium">Active Writers</p>
                      <p className="text-3xl font-bold text-white">{liveMetrics.activeWriters}</p>
                      <div className="flex items-center mt-2">
                        <PenTool className="h-3 w-3 text-blue-400 mr-1" />
                        <span className="text-xs text-blue-400">{liveMetrics.publishedToday} published today</span>
                      </div>
                    </div>
                    <PenTool className="h-10 w-10 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Articles */}
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Star className="h-6 w-6 mr-2 text-yellow-400" />
                  Featured Stories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {articles.filter(article => article.featured).slice(0, 4).map((article) => (
                    <Card key={article.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                      <div className="relative">
                        <div className="h-48 bg-gray-700 rounded-t-lg flex items-center justify-center">
                          <ImageIcon className="h-16 w-16 text-gray-500" />
                        </div>
                        {article.trending && (
                          <Badge className="absolute top-3 left-3 bg-red-500/90 text-white">
                            <Flame className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                        {article.premium && (
                          <Badge className="absolute top-3 right-3 bg-yellow-500/90 text-black">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-purple-500/20 text-purple-400 text-xs">
                            {newsCategories.find(cat => cat.id === article.category)?.name}
                          </Badge>
                          <span className="text-gray-400 text-xs">•</span>
                          <span className="text-gray-400 text-xs">{article.readTime} min read</span>
                        </div>
                        
                        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-purple-400 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-purple-600 text-white text-xs">
                                {article.author.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-white text-sm font-medium">{article.author.name}</p>
                              <p className="text-gray-400 text-xs">{article.publishedAt}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <div className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              <span>{(article.views / 1000).toFixed(1)}K</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              <span>{article.likes}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Button 
                            size="sm" 
                            className="flex-1 bg-purple-600 hover:bg-purple-700"
                            onClick={() => { setSelectedArticle(article); setShowArticleModal(true); }}
                          >
                            Read More
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-600"
                            onClick={() => handleLikeArticle(article.id)}
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-gray-600"
                            onClick={() => handleShareArticle(article.id)}
                          >
                            <Share className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Articles Tab */}
          <TabsContent value="articles" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search articles, authors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-gray-800 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {newsCategories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      <div className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        {category.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                  <div className="relative">
                    <div className="h-40 bg-gray-700 rounded-t-lg flex items-center justify-center">
                      <ImageIcon className="h-12 w-12 text-gray-500" />
                    </div>
                    {article.trending && (
                      <Badge className="absolute top-2 left-2 bg-red-500/90 text-white text-xs">
                        <Flame className="h-3 w-3 mr-1" />
                        Hot
                      </Badge>
                    )}
                    {article.premium && (
                      <Badge className="absolute top-2 right-2 bg-yellow-500/90 text-black text-xs">
                        <Crown className="h-3 w-3 mr-1" />
                        Pro
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-purple-500/20 text-purple-400 text-xs">
                        {newsCategories.find(cat => cat.id === article.category)?.name}
                      </Badge>
                      <span className="text-gray-400 text-xs">•</span>
                      <span className="text-gray-400 text-xs">{article.readTime}m</span>
                    </div>
                    
                    <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-400 text-xs mb-3 line-clamp-2">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="bg-purple-600 text-white text-xs">
                            {article.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-gray-400">{article.author.name}</span>
                      </div>
                      <span className="text-gray-500">{article.publishedAt}</span>
                    </div>

                    <Separator className="my-3 border-gray-700" />

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{(article.views / 1000).toFixed(1)}K</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="h-6 px-2">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Trending Tab */}
          <TabsContent value="trending" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Flame className="h-6 w-6 mr-2 text-red-400" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingTopics.map((topic, index) => (
                  <Card key={topic.id} className="bg-gray-800/50 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                            index === 0 ? 'bg-red-500' :
                            index === 1 ? 'bg-orange-500' : 'bg-yellow-500'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">{topic.topic}</h3>
                            <p className="text-gray-400 text-sm">{topic.mentions.toLocaleString()} mentions</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-green-400">
                            <TrendingUp className="h-4 w-4 mr-1" />
                            <span className="font-semibold">+{topic.growth}%</span>
                          </div>
                          <p className="text-gray-400 text-xs">Peak at {topic.peakTime}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-2">
                        {topic.relatedHashtags.map((hashtag, idx) => (
                          <Badge key={idx} className="bg-blue-500/20 text-blue-400 text-xs">
                            {hashtag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Editorial Team Tab */}
          <TabsContent value="team" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="h-6 w-6 mr-2 text-blue-400" />
                  Editorial Team
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {editorialTeam.map((member) => (
                    <Card key={member.id} className="bg-gray-800/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="relative">
                            <Avatar className="h-16 w-16">
                              <AvatarFallback className="bg-purple-600 text-white">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-800 ${
                              member.status === 'online' ? 'bg-green-500' :
                              member.status === 'busy' ? 'bg-red-500' :
                              member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-white font-semibold">{member.name}</h3>
                              {member.verified && (
                                <CheckCircle className="h-4 w-4 text-blue-400" />
                              )}
                            </div>
                            <p className="text-purple-400 text-sm font-medium">{member.role}</p>
                            <p className="text-gray-400 text-xs">{member.department}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="bg-gray-700/50 rounded-lg p-2">
                              <p className="text-gray-400 text-xs">Articles</p>
                              <p className="text-white font-semibold">{member.articlesPublished}</p>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-2">
                              <p className="text-gray-400 text-xs">Total Views</p>
                              <p className="text-green-400 font-semibold">{(member.totalViews / 1000000).toFixed(1)}M</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-gray-400 text-xs">Specialties</p>
                            <div className="flex flex-wrap gap-1">
                              {member.specialties.slice(0, 3).map((specialty, idx) => (
                                <Badge key={idx} className="bg-purple-500/20 text-purple-400 text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <span>Engagement: {member.averageEngagement}%</span>
                            <span>Active {member.lastActive}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Tag className="h-6 w-6 mr-2 text-green-400" />
                  Content Categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {newsCategories.filter(cat => cat.id !== 'all').map((category) => (
                    <Card key={category.id} className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`p-3 rounded-lg ${category.color}`}>
                            <category.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold text-lg group-hover:text-purple-400 transition-colors">
                              {category.name}
                            </h3>
                            <p className="text-gray-400 text-sm">{category.description}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="bg-gray-700/50 rounded-lg p-3">
                            <p className="text-gray-400 text-xs">Articles</p>
                            <p className="text-white font-bold text-lg">{category.articleCount}</p>
                          </div>
                          <div className="bg-gray-700/50 rounded-lg p-3">
                            <p className="text-gray-400 text-xs">Subscribers</p>
                            <p className="text-green-400 font-bold text-lg">{(category.subscribers / 1000).toFixed(0)}K</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <Badge className={`text-xs ${category.trending ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'}`}>
                            {category.trending ? 'Trending' : 'Stable'}
                          </Badge>
                          <Button size="sm" variant="outline" className="border-gray-600">
                            View Articles
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Content Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-400">
                    <BarChart3 className="h-16 w-16 mr-4" />
                    <span>Performance analytics chart would be displayed here</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Reader Engagement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-400">
                    <Activity className="h-16 w-16 mr-4" />
                    <span>Engagement metrics visualization would be displayed here</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="h-6 w-6 mr-2 text-blue-400" />
                  Editorial Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Auto-publish scheduled content</h4>
                      <p className="text-gray-400 text-sm">Automatically publish articles at scheduled times</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator className="border-gray-700" />

                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Content Categories</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {newsCategories.slice(1, 5).map((category) => (
                        <div key={category.id} className="flex items-center space-x-2">
                          <Switch defaultChecked />
                          <span className="text-gray-300 text-sm">{category.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Article Detail Modal */}
      {showArticleModal && selectedArticle && (
        <Dialog open={showArticleModal} onOpenChange={setShowArticleModal}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{selectedArticle.title}</DialogTitle>
              <DialogDescription className="text-gray-400">
                By {selectedArticle.author.name} • {selectedArticle.publishedAt} • {selectedArticle.readTime} min read
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center">
                <ImageIcon className="h-16 w-16 text-gray-500" />
              </div>

              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-purple-600 text-white">
                    {selectedArticle.author.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-white font-semibold">{selectedArticle.author.name}</h4>
                    {selectedArticle.author.verified && (
                      <CheckCircle className="h-4 w-4 text-blue-400" />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{selectedArticle.author.title}</p>
                  <p className="text-gray-500 text-xs">{selectedArticle.author.followers.toLocaleString()} followers</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-gray-600">
                    <Heart className="h-4 w-4 mr-2" />
                    {selectedArticle.likes}
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-600">
                    <Share className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button size="sm" variant="outline" className="border-gray-600">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed text-lg">
                  {selectedArticle.excerpt}
                </p>
                <p className="text-gray-300 leading-relaxed">
                  This would be the full article content with rich formatting, images, and interactive elements. 
                  The article would include detailed analysis, expert opinions, high-quality photography, 
                  and comprehensive coverage of the fashion topic.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedArticle.tags.map((tag, index) => (
                  <Badge key={index} className="bg-purple-500/20 text-purple-400">
                    #{tag}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Views</p>
                  <p className="text-white font-bold">{selectedArticle.views.toLocaleString()}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Likes</p>
                  <p className="text-pink-400 font-bold">{selectedArticle.likes.toLocaleString()}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Comments</p>
                  <p className="text-blue-400 font-bold">{selectedArticle.comments}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Shares</p>
                  <p className="text-green-400 font-bold">{selectedArticle.shares}</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}