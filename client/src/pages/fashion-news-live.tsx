import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { 
  Search, Calendar, TrendingUp, Globe, Heart, Share2, 
  Bookmark, ExternalLink, Clock, Tag, Newspaper, Video,
  Camera, RefreshCw, Filter, ChevronRight
} from "lucide-react";
import Header from "@/components/header";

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
  category?: string;
}

interface FashionVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  embedUrl: string;
  duration: string;
  views: number;
  likes: number;
  channel: string;
  publishedAt: Date;
  category: string;
  tags: string[];
}

export default function FashionNewsLive() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [savedArticles, setSavedArticles] = useState<string[]>([]);

  // Fetch real fashion news from News API
  const { data: newsData, isLoading: newsLoading, refetch: refetchNews } = useQuery({
    queryKey: ['/api/news/fashion', searchQuery, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('q', searchQuery);
      if (selectedCategory !== 'all') params.append('q', selectedCategory);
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

  // Fetch real fashion videos from YouTube API
  const { data: videosData, isLoading: videosLoading } = useQuery({
    queryKey: ['/api/media/videos', selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('q', selectedCategory === 'all' ? 'fashion show 2024' : selectedCategory);
      params.append('maxResults', '12');
      
      const response = await fetch(`/api/media/videos?${params}`);
      return response.json();
    }
  });

  // Fetch fashion images from Unsplash
  const { data: imagesData } = useQuery({
    queryKey: ['/api/media/images'],
    queryFn: async () => {
      const response = await fetch('/api/media/images?q=luxury+fashion&perPage=8');
      return response.json();
    }
  });

  const handleSaveArticle = (url: string) => {
    if (savedArticles.includes(url)) {
      setSavedArticles(savedArticles.filter(a => a !== url));
      toast({
        title: "Article removed",
        description: "Article removed from saved items"
      });
    } else {
      setSavedArticles([...savedArticles, url]);
      toast({
        title: "Article saved",
        description: "Article added to your saved items"
      });
    }
  };

  const handleShareArticle = (article: NewsArticle) => {
    navigator.clipboard.writeText(article.url);
    toast({
      title: "Link copied",
      description: "Article link copied to clipboard"
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatViewCount = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Fashion News & Media Hub</h1>
          <p className="text-xl text-gray-400 mb-8">
            Real-time fashion news, runway videos, and industry updates
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search fashion news, brands, trends..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white"
                onKeyPress={(e) => e.key === 'Enter' && refetchNews()}
              />
            </div>
            <Button 
              onClick={() => refetchNews()}
              className="bg-white text-black hover:bg-gray-200"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {['all', 'runway', 'designer', 'trends', 'sustainability', 'celebrity', 'business'].map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-white text-black" : ""}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Button>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-gray-900">
            <TabsTrigger value="news">Latest News</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="fashion-week">Fashion Week</TabsTrigger>
          </TabsList>

          {/* Latest News Tab */}
          <TabsContent value="news" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsLoading ? (
                <div className="col-span-full text-center py-12">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
                  <p className="text-gray-400">Loading fashion news...</p>
                </div>
              ) : (
                newsData?.articles?.length > 0 ? (
                  newsData.articles.map((article: NewsArticle, index: number) => (
                    <Card key={index} className="bg-gray-900 border-gray-700">
                      {article.urlToImage && (
                        <div className="aspect-video relative overflow-hidden">
                          <img 
                            src={article.urlToImage} 
                            alt={article.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://source.unsplash.com/random/800x600/?fashion&sig=${index}`;
                            }}
                          />
                        </div>
                      )}
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {article.source.name}
                          </Badge>
                          <span className="text-xs text-gray-400">
                            {formatDate(article.publishedAt)}
                          </span>
                        </div>
                        <h3 className="font-bold text-white mb-2 line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                          {article.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleSaveArticle(article.url)}
                              className="text-gray-400 hover:text-white"
                            >
                              <Bookmark className={`w-4 h-4 ${savedArticles.includes(article.url) ? 'fill-current' : ''}`} />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleShareArticle(article)}
                              className="text-gray-400 hover:text-white"
                            >
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            asChild
                            className="text-white"
                          >
                            <a href={article.url} target="_blank" rel="noopener noreferrer">
                              Read More <ExternalLink className="w-3 h-3 ml-1" />
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <Newspaper className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400">No news articles found. Try a different search term.</p>
                  </div>
                )
              )}
            </div>
          </TabsContent>

          {/* Trending Tab */}
          <TabsContent value="trending" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trendingData?.articles?.map((article: NewsArticle, index: number) => (
                <Card key={index} className="bg-gray-900 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-bold text-gray-600">
                        #{index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white mb-2">
                          {article.title}
                        </h3>
                        <p className="text-gray-400 text-sm mb-3">
                          {article.description}
                        </p>
                        <div className="flex items-center gap-4">
                          <Badge variant="outline">{article.source.name}</Badge>
                          <span className="text-xs text-gray-400">
                            <TrendingUp className="w-3 h-3 inline mr-1" />
                            Trending
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videosLoading ? (
                <div className="col-span-full text-center py-12">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
                  <p className="text-gray-400">Loading fashion videos...</p>
                </div>
              ) : (
                videosData?.videos?.map((video: FashionVideo) => (
                  <Card key={video.id} className="bg-gray-900 border-gray-700 overflow-hidden">
                    <div className="aspect-video relative group">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="lg"
                          className="bg-white text-black hover:bg-gray-200"
                          asChild
                        >
                          <a href={video.videoUrl} target="_blank" rel="noopener noreferrer">
                            <Video className="w-5 h-5 mr-2" />
                            Watch
                          </a>
                        </Button>
                      </div>
                      <Badge className="absolute top-2 right-2 bg-black bg-opacity-75">
                        {video.duration}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-white mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3">
                        {video.channel}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{formatViewCount(video.views)} views</span>
                        <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Fashion Week Tab */}
          <TabsContent value="fashion-week" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {fashionWeekData?.articles?.map((article: NewsArticle, index: number) => (
                <Card key={index} className="bg-gray-900 border-gray-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-white text-black">Fashion Week</Badge>
                      <span className="text-sm text-gray-400">
                        <Globe className="w-4 h-4 inline mr-1" />
                        {article.source.name}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {article.title}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {article.description}
                    </p>
                    <Button
                      variant="outline"
                      className="w-full"
                      asChild
                    >
                      <a href={article.url} target="_blank" rel="noopener noreferrer">
                        Read Full Coverage <ChevronRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Fashion Images Gallery */}
        {imagesData?.images && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Fashion Photography</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {imagesData.images.slice(0, 8).map((image: any, index: number) => (
                <div key={index} className="aspect-[3/4] relative overflow-hidden rounded-lg">
                  <img 
                    src={image.url || image.thumbnailUrl} 
                    alt={image.description || 'Fashion photography'}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                    <p className="text-xs text-white">
                      <Camera className="w-3 h-3 inline mr-1" />
                      {image.photographer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}