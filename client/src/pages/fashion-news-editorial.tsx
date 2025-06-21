import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  PenTool, 
  Eye, 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark, 
  Search, 
  Filter, 
  Clock, 
  TrendingUp, 
  Users, 
  Globe, 
  Zap, 
  Camera, 
  Video, 
  Edit3, 
  Send, 
  Crown, 
  Sparkles,
  Play,
  Image as ImageIcon,
  BarChart3,
  CheckCircle,
  Plus,
  Flame,
  FileText,
  Archive,
  Download,
  Upload
} from "lucide-react";

export default function FashionNewsEditorial() {
  const [selectedCategory, setSelectedCategory] = useState('trending');
  const [isWriting, setIsWriting] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({
    readers: 47239,
    engagement: 8.7,
    revenue: 2847.32,
    trending: 12
  });
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [activeTab, setActiveTab] = useState('feed');

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        readers: prev.readers + Math.floor(Math.random() * 50),
        engagement: prev.engagement + (Math.random() - 0.5) * 0.2,
        revenue: prev.revenue + Math.random() * 10,
        trending: prev.trending + (Math.random() > 0.8 ? 1 : 0)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'trending', name: 'Trending Now', icon: TrendingUp, color: 'from-red-500 to-orange-500' },
    { id: 'runway', name: 'Runway Reports', icon: Crown, color: 'from-purple-500 to-pink-500' },
    { id: 'beauty', name: 'Beauty Insider', icon: Sparkles, color: 'from-pink-500 to-rose-500' },
    { id: 'street', name: 'Street Style', icon: Camera, color: 'from-blue-500 to-cyan-500' },
    { id: 'business', name: 'Fashion Business', icon: Users, color: 'from-green-500 to-emerald-500' },
    { id: 'sustainability', name: 'Sustainable Fashion', icon: Globe, color: 'from-teal-500 to-green-500' }
  ];

  const articles = [
    {
      id: 1,
      title: 'Milan Fashion Week 2025: The Revolutionary Designs Reshaping Luxury',
      excerpt: 'Exclusive backstage access reveals the creative processes behind this season\'s most talked-about collections...',
      author: 'Isabella Rodriguez',
      authorTitle: 'Senior Fashion Editor',
      publishedAt: '2 hours ago',
      readTime: '8 min read',
      views: '24.7K',
      likes: '847',
      comments: '156',
      category: 'runway',
      trending: true,
      premium: true,
      tags: ['Milan Fashion Week', 'Luxury', 'Runway', 'Designer']
    },
    {
      id: 2,
      title: 'The $50 Billion Beauty Revolution: How AI is Transforming Cosmetics',
      excerpt: 'Inside the technology that\'s personalizing beauty for millions of consumers worldwide...',
      author: 'Marcus Chen',
      authorTitle: 'Beauty Technology Correspondent',
      publishedAt: '4 hours ago',
      readTime: '12 min read',
      views: '18.2K',
      likes: '632',
      comments: '89',
      category: 'beauty',
      trending: true,
      premium: false,
      tags: ['AI', 'Beauty Tech', 'Innovation', 'Cosmetics']
    },
    {
      id: 3,
      title: 'Sustainable Fashion\'s Next Chapter: Circular Economy Success Stories',
      excerpt: 'Major brands are finally making meaningful progress in environmental responsibility...',
      author: 'Dr. Sarah Green',
      authorTitle: 'Sustainability Editor',
      publishedAt: '6 hours ago',
      readTime: '10 min read',
      views: '15.8K',
      likes: '543',
      comments: '127',
      category: 'sustainability',
      trending: false,
      premium: true,
      tags: ['Sustainability', 'Circular Economy', 'Environment', 'Innovation']
    }
  ];

  const renderMainContent = () => {
    if (isWriting) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-creator-title text-2xl text-white">Create New Article</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FileText className="h-4 w-4" />
                <span className="text-creator-mono">{wordCount} words</span>
                <span className="text-creator-caption">• {readingTime} min read</span>
              </div>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>

          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <Input 
                placeholder="Enter your article title..."
                className="text-xl font-bold bg-transparent border-none text-white placeholder-gray-500 text-creator-title"
              />
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Start writing your fashion story..."
                className="min-h-96 bg-transparent border-none text-white placeholder-gray-500 resize-none text-creator-body leading-relaxed"
                onChange={(e) => {
                  const words = e.target.value.split(' ').filter(word => word.length > 0).length;
                  setWordCount(words);
                  setReadingTime(Math.ceil(words / 200));
                }}
              />
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activeTab === 'analytics') {
      return (
        <div className="space-y-6">
          <h2 className="text-creator-title text-2xl text-white">Editorial Analytics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Total Readers', value: '847.2K', change: '+23.4%', icon: Users, color: 'from-blue-500 to-cyan-500' },
              { title: 'Engagement Rate', value: '12.8%', change: '+5.2%', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
              { title: 'Revenue Generated', value: '$34.7K', change: '+18.9%', icon: Crown, color: 'from-yellow-500 to-orange-500' },
              { title: 'Articles Published', value: '156', change: '+12.3%', icon: FileText, color: 'from-purple-500 to-pink-500' }
            ].map((metric, index) => (
              <Card key={index} className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${metric.color} flex items-center justify-center`}>
                      <metric.icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge className="bg-green-500/20 text-green-400">{metric.change}</Badge>
                  </div>
                  <h3 className="text-creator-body text-gray-400 mb-1">{metric.title}</h3>
                  <p className="text-creator-title text-2xl text-white font-bold">{metric.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-white">Article Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-16 w-16 text-white/60" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-white">Reader Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-16 w-16 text-white/60" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search fashion news, trends, designers..."
              className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 text-creator-body"
            />
          </div>
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <Card className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border-red-500/30">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-red-500" />
              <CardTitle className="text-creator-subtitle text-white">Trending Now</CardTitle>
              <Badge className="bg-red-500 text-white">LIVE</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {articles.filter(article => article.trending).map((article) => (
                <div key={article.id} className="bg-black/50 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors">
                  <h4 className="text-creator-body text-white font-semibold mb-2 line-clamp-2">{article.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Eye className="h-3 w-3" />
                    <span className="text-creator-mono">{article.views}</span>
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    <span className="text-creator-mono">{article.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="bg-gradient-to-br from-gray-900 to-black border-gray-800 overflow-hidden hover:border-gray-600 transition-all duration-300 group">
              <div className="relative h-48 bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 overflow-hidden">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon className="h-16 w-16 text-white/60" />
                </div>
                
                <div className="absolute top-4 left-4 flex gap-2">
                  {article.trending && (
                    <Badge className="bg-red-500 text-white text-xs">
                      <Flame className="h-3 w-3 mr-1" />
                      TRENDING
                    </Badge>
                  )}
                  {article.premium && (
                    <Badge className="bg-yellow-500 text-black text-xs">
                      <Crown className="h-3 w-3 mr-1" />
                      PREMIUM
                    </Badge>
                  )}
                </div>

                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-creator-mono text-xs text-white">{article.readTime}</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-creator-subtitle text-white font-bold mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-creator-body text-gray-400 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">{article.author[0]}</span>
                  </div>
                  <div>
                    <p className="text-creator-body text-white font-medium">{article.author}</p>
                    <p className="text-creator-caption text-gray-400">{article.authorTitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs text-gray-400 border-gray-600">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span className="text-creator-mono">{article.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4 text-red-500" />
                      <span className="text-creator-mono">{article.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4 text-blue-400" />
                      <span className="text-creator-mono">{article.comments}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Share className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-800">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="text-creator-caption">Published {article.publishedAt}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-creator-caption">Live metrics</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-gray-800 bg-gradient-to-r from-black via-gray-900 to-black sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-creator-display text-2xl bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                Fashion Editorial Hub
              </h1>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                Premium Platform
              </Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-gray-900 rounded-full p-1">
                {[
                  { id: 'feed', label: 'Feed', icon: FileText },
                  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                  { id: 'team', label: 'Team', icon: Users }
                ].map((tab) => (
                  <Button
                    key={tab.id}
                    variant="ghost"
                    size="sm"
                    className={`rounded-full px-4 py-2 text-sm transition-all ${
                      activeTab === tab.id 
                        ? 'bg-white text-black' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <tab.icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </Button>
                ))}
              </div>

              <div className="hidden lg:flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-creator-mono text-green-400">{liveMetrics.readers.toLocaleString()}</span>
                  <span className="text-creator-caption text-gray-400">readers</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  <span className="text-creator-mono text-blue-400">{liveMetrics.engagement.toFixed(1)}%</span>
                  <span className="text-creator-caption text-gray-400">engagement</span>
                </div>
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-yellow-400" />
                  <span className="text-earnings text-yellow-400">${liveMetrics.revenue.toFixed(0)}</span>
                  <span className="text-creator-caption text-gray-400">revenue</span>
                </div>
              </div>

              <Button 
                onClick={() => setIsWriting(!isWriting)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                <PenTool className="h-4 w-4 mr-2" />
                <span className="text-creator-body">Write Article</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-3">
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                <CardHeader>
                  <CardTitle className="text-creator-subtitle text-white">Editorial Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant="ghost"
                      className={`w-full justify-start text-left p-3 rounded-lg border transition-all duration-300 ${
                        selectedCategory === category.id
                          ? `bg-gradient-to-r ${category.color} text-white border-white/20`
                          : 'text-gray-300 border-gray-700 hover:border-gray-600 hover:bg-gray-800'
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <category.icon className="h-5 w-5 mr-3" />
                      <span className="text-creator-body">{category.name}</span>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                <CardHeader>
                  <CardTitle className="text-creator-subtitle text-white">Editor Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                    <Zap className="h-4 w-4 mr-2" />
                    <span className="text-creator-body">AI Writing Assistant</span>
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                    <Camera className="h-4 w-4 mr-2" />
                    <span className="text-creator-body">Photo Editor</span>
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    <span className="text-creator-body">Analytics Studio</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-9">
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  );
}