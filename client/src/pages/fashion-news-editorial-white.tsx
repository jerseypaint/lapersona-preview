import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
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
  const [location] = useLocation();
  
  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const initialTab = urlParams.get('tab') || 'feed';
  const initialCategory = urlParams.get('category') || 'trending';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [isWriting, setIsWriting] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({
    readers: 47239,
    engagement: 8.7,
    revenue: 2847.32,
    trending: 12
  });
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        readers: prev.readers + Math.floor(Math.random() * 50),
        engagement: prev.engagement + (Math.random() - 0.5) * 0.1,
        revenue: prev.revenue + Math.random() * 10,
        trending: prev.trending + Math.floor(Math.random() * 3) - 1
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'runway', label: 'Runway', icon: Crown },
    { id: 'street-style', label: 'Street Style', icon: Camera },
    { id: 'beauty', label: 'Beauty', icon: Sparkles },
    { id: 'sustainability', label: 'Sustainability', icon: Globe },
    { id: 'technology', label: 'Tech', icon: Zap }
  ];

  const articles = [
    {
      id: 1,
      title: 'Paris Fashion Week 2024: The Return of Maximalist Glamour',
      excerpt: 'From Balenciaga\'s architectural marvels to Chanel\'s timeless elegance, this season showcased...',
      author: 'Isabella Rodriguez',
      authorTitle: 'Senior Fashion Editor',
      publishedAt: '2 hours ago',
      readTime: '8 min read',
      views: '23.4K',
      likes: '1.2K',
      comments: '156',
      category: 'runway',
      trending: true,
      premium: true,
      tags: ['Paris Fashion Week', 'Runway', 'Luxury', 'Trends']
    },
    {
      id: 2,
      title: 'AI-Powered Beauty: How Technology is Revolutionizing Cosmetics',
      excerpt: 'Virtual try-ons, personalized formulations, and smart packaging are transforming...',
      author: 'Marcus Chen',
      authorTitle: 'Beauty & Tech Writer',
      publishedAt: '4 hours ago',
      readTime: '6 min read',
      views: '18.7K',
      likes: '892',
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

  // Update state when URL parameters change
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const newTab = urlParams.get('tab') || 'feed';
    const newCategory = urlParams.get('category') || 'trending';
    
    setActiveTab(newTab);
    setSelectedCategory(newCategory);
  }, [location]);

  const renderMainContent = () => {
    if (isWriting) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-creator-title text-2xl text-black">Create New Article</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                <span className="text-creator-mono">{wordCount} words</span>
                <span className="text-creator-caption">• {readingTime} min read</span>
              </div>
              <Button variant="outline" className="border-black text-black hover:bg-gray-100">
                <Archive className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button className="bg-black text-white hover:bg-gray-800">
                <Send className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>

          <Card className="border-black">
            <CardHeader>
              <Input 
                placeholder="Enter your article title..."
                className="text-xl font-bold bg-transparent border-none text-black placeholder-gray-500 text-creator-title"
              />
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Start writing your fashion story..."
                className="min-h-96 bg-transparent border-none text-black placeholder-gray-500 resize-none text-creator-body leading-relaxed"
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

    if (activeTab === 'analytics' || activeTab === 'dashboard') {
      return (
        <div className="space-y-6">
          <h2 className="text-creator-title text-2xl text-black">
            {activeTab === 'dashboard' ? 'Editorial Dashboard' : 'Analytics Dashboard'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Total Readers', value: '847.2K', change: '+23.4%', icon: Users, color: 'border-black' },
              { title: 'Engagement Rate', value: '12.8%', change: '+5.2%', icon: TrendingUp, color: 'border-black' },
              { title: 'Revenue Generated', value: '$34.7K', change: '+18.9%', icon: Crown, color: 'border-black' },
              { title: 'Articles Published', value: '156', change: '+12.3%', icon: FileText, color: 'border-black' }
            ].map((metric, index) => (
              <Card key={index} className="border-black">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-full bg-black flex items-center justify-center ${metric.color}`}>
                      <metric.icon className="h-6 w-6 text-white" />
                    </div>
                    <Badge className="bg-black text-white">{metric.change}</Badge>
                  </div>
                  <h3 className="text-creator-body text-gray-600 mb-1">{metric.title}</h3>
                  <p className="text-creator-title text-2xl text-black font-bold">{metric.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-black">Article Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300">
                  <BarChart3 className="h-16 w-16 text-black/60" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-creator-subtitle text-black">Reader Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-300">
                  <TrendingUp className="h-16 w-16 text-black/60" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    if (activeTab === 'writer') {
      return (
        <div className="space-y-6">
          <h2 className="text-creator-title text-2xl text-black">Writer Studio</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-black">Writing Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  <PenTool className="h-4 w-4 mr-2" />
                  Article Generator
                </Button>
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  <Zap className="h-4 w-4 mr-2" />
                  AI Style Assistant
                </Button>
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  <Camera className="h-4 w-4 mr-2" />
                  Photo Library
                </Button>
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  SEO Optimizer
                </Button>
              </CardContent>
            </Card>

            <Card className="border-black">
              <CardHeader>
                <CardTitle className="text-black">Recent Drafts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Milan Fashion Week 2024 Recap', 'Sustainable Luxury Trends', 'Digital Fashion Revolution'].map((title, index) => (
                    <div key={index} className="p-3 border border-gray-300 rounded-lg hover:border-black transition-colors">
                      <div className="font-semibold text-black">{title}</div>
                      <div className="text-sm text-gray-600">Last edited 2 hours ago</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    // Filter articles based on selected category
    const filteredArticles = selectedCategory === 'trending' 
      ? articles 
      : articles.filter(article => article.category === selectedCategory);

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Input
              placeholder={`Search ${selectedCategory} content...`}
              className="w-full sm:w-80 border-black text-black placeholder-gray-500"
            />
            <Button variant="outline" className="border-black text-black hover:bg-gray-100 flex-shrink-0">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {selectedCategory === 'trending' && (
          <Card className="border-black">
            <CardHeader className="bg-white border-b border-black">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-black" />
                <CardTitle className="text-creator-subtitle text-black">Trending Now</CardTitle>
                <Badge className="bg-black text-white">LIVE</Badge>
              </div>
            </CardHeader>
            <CardContent className="bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {articles.filter(article => article.trending).map((article) => (
                  <div key={article.id} className="bg-white text-black rounded-lg p-4 border border-black hover:border-gray-500 transition-colors">
                    <h4 className="text-creator-body text-black font-semibold mb-2 line-clamp-2">{article.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Eye className="h-3 w-3 text-black" />
                      <span className="text-creator-mono text-black">{article.views}</span>
                      <span>•</span>
                      <Clock className="h-3 w-3 text-black" />
                      <span className="text-creator-mono text-black">{article.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mb-4">
          <h2 className="text-2xl font-bold text-black capitalize">
            {selectedCategory === 'runway' ? 'Runway Coverage' : 
             selectedCategory === 'beauty' ? 'Beauty Reviews' : 
             selectedCategory}
          </h2>
          <p className="text-gray-600">
            {selectedCategory === 'runway' ? 'Latest runway shows and fashion week coverage' :
             selectedCategory === 'beauty' ? 'In-depth beauty product reviews and tutorials' :
             `Latest ${selectedCategory} articles and insights`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="border-black hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-semibold">
                      {article.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-creator-body text-black font-semibold">{article.author}</span>
                          {article.premium && <Crown className="h-4 w-4 text-black" />}
                        </div>
                        <p className="text-creator-caption text-gray-600">{article.authorTitle}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button size="sm" variant="outline" className="border-black text-black hover:bg-gray-100">
                          <Bookmark className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-black text-black hover:bg-gray-100">
                          <Share className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-black mb-2 line-clamp-2">{article.title}</h3>
                    <p className="text-creator-body text-gray-700 mb-3 line-clamp-2">{article.excerpt}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {article.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="outline" className="border-black text-black text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          <span className="text-creator-mono">{article.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          <span className="text-creator-mono">{article.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          <span className="text-creator-mono">{article.comments}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-creator-mono">{article.readTime}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                        <span className="text-creator-caption">Published {article.publishedAt}</span>
                      </div>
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
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border border-black">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-creator-hero font-bold text-black">Fashion Editorial Hub</h1>
              <p className="text-creator-body text-gray-600">The definitive platform for fashion editors and writers</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                <span className="text-creator-mono text-black">{liveMetrics.readers.toLocaleString()} active readers</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-black" />
                <span className="text-creator-mono text-black">{liveMetrics.engagement.toFixed(1)}% engagement</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Crown className="h-4 w-4 text-black" />
                <span className="text-creator-mono text-black">${liveMetrics.revenue.toFixed(0)} revenue</span>
              </div>
            </div>
            <Button 
              onClick={() => setIsWriting(!isWriting)}
              className="bg-black text-white hover:bg-gray-800 flex-shrink-0"
            >
              <Plus className="h-4 w-4 mr-2" />
              {isWriting ? 'Cancel' : 'New Article'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Navigation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {[
                    { id: 'feed', label: 'Article Feed', icon: FileText },
                    { id: 'dashboard', label: 'News Dashboard', icon: BarChart3 },
                    { id: 'analytics', label: 'Article Analytics', icon: TrendingUp },
                    { id: 'writer', label: 'Writer Studio', icon: PenTool },
                    { id: 'drafts', label: 'Drafts', icon: Edit3 },
                    { id: 'archive', label: 'Archive', icon: Archive }
                  ].map((tab) => (
                    <Button
                      key={tab.id}
                      variant={activeTab === tab.id ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start text-sm ${
                        activeTab === tab.id 
                          ? 'bg-black text-white' 
                          : 'text-black hover:bg-gray-100'
                      }`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <tab.icon className="h-4 w-4 mr-2" />
                      {tab.label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Categories</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start text-sm ${
                        selectedCategory === category.id 
                          ? 'bg-black text-white' 
                          : 'text-black hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setActiveTab('feed'); // Reset to feed when changing category
                      }}
                    >
                      <category.icon className="h-4 w-4 mr-2" />
                      {category.label}
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-black">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-black">Editor Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button size="sm" className="w-full bg-black text-white hover:bg-gray-800 text-sm">
                    <Zap className="h-4 w-4 mr-2" />
                    AI Writing Assistant
                  </Button>
                  <Button size="sm" variant="outline" className="w-full border-black text-black hover:bg-gray-100 text-sm">
                    <Camera className="h-4 w-4 mr-2" />
                    Photo Editor
                  </Button>
                  <Button size="sm" className="w-full bg-black text-white hover:bg-gray-800 text-sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analytics Studio
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-3">
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  );
}