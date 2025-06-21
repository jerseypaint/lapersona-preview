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
  Mic, 
  Edit3, 
  Send, 
  Star, 
  Award, 
  Crown, 
  Sparkles,
  ChevronRight,
  Play,
  Image as ImageIcon,
  Calendar,
  Target,
  BarChart3,
  CheckCircle,
  Plus,
  Settings,
  Bell,
  User,
  ChevronDown,
  Flame,
  Lightning,
  Briefcase,
  FileText,
  Layers,
  Scissors,
  Palette,
  Type,
  AlignLeft,
  Bold,
  Italic,
  Link,
  Quote,
  List,
  Archive,
  Upload,
  Download,
  Printer,
  Monitor,
  Smartphone,
  Tablet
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
  const [editorMode, setEditorMode] = useState('visual');
  const [wordCount, setWordCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [activeTab, setActiveTab] = useState('feed');
  const [collaborators, setCollaborators] = useState([
    { id: 1, name: 'Sarah Chen', role: 'Senior Editor', status: 'online', avatar: 'SC' },
    { id: 2, name: 'Marcus Rodriguez', role: 'Photo Editor', status: 'away', avatar: 'MR' },
    { id: 3, name: 'Elena Volkov', role: 'Beauty Editor', status: 'online', avatar: 'EV' }
  ]);
  const [aiSuggestions, setAiSuggestions] = useState([
    'Add trending hashtags for better social reach',
    'Include price points for featured items',
    'Consider adding sustainability angle',
    'Optimize headline for SEO performance'
  ]);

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
    { id: 'business', name: 'Fashion Business', icon: Briefcase, color: 'from-green-500 to-emerald-500' },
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
      image: '/api/placeholder/600/400',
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
      image: '/api/placeholder/600/400',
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
      image: '/api/placeholder/600/400',
      tags: ['Sustainability', 'Circular Economy', 'Environment', 'Innovation']
    }
  ];

  const editorTools = [
    { id: 'bold', icon: Bold, label: 'Bold' },
    { id: 'italic', icon: Italic, label: 'Italic' },
    { id: 'link', icon: Link, label: 'Link' },
    { id: 'quote', icon: Quote, label: 'Quote' },
    { id: 'list', icon: List, label: 'List' },
    { id: 'image', icon: ImageIcon, label: 'Image' },
    { id: 'video', icon: Video, label: 'Video' }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Enhanced Header */}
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
              {/* Tab Navigation */}
              <div className="hidden md:flex items-center gap-2 bg-gray-900 rounded-full p-1">
                {[
                  { id: 'feed', label: 'Feed', icon: FileText },
                  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                  { id: 'collaborate', label: 'Team', icon: Users }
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

              {/* Live Metrics */}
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
          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-3">
            <div className="space-y-6">
              {/* Category Navigation */}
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

              {/* Editor Tools */}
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

          {/* Main Content */}
          <div className="col-span-12 lg:col-span-9">
            {isWriting ? (
              /* Enhanced Writing Interface */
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

                {/* Editor Interface */}
                <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                  <CardHeader className="border-b border-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Input 
                          placeholder="Enter your article title..."
                          className="text-xl font-bold bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-creator-title"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        {['visual', 'code', 'preview'].map((mode) => (
                          <Button
                            key={mode}
                            variant="ghost"
                            size="sm"
                            className={`text-creator-body ${
                              editorMode === mode ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
                            }`}
                            onClick={() => setEditorMode(mode)}
                          >
                            {mode === 'visual' && <Edit3 className="h-4 w-4 mr-1" />}
                            {mode === 'code' && <FileText className="h-4 w-4 mr-1" />}
                            {mode === 'preview' && <Eye className="h-4 w-4 mr-1" />}
                            {mode.charAt(0).toUpperCase() + mode.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  
                  {/* Toolbar */}
                  <div className="p-4 border-b border-gray-800">
                    <div className="flex items-center gap-2 flex-wrap">
                      {editorTools.map((tool) => (
                        <Button
                          key={tool.id}
                          variant="ghost"
                          size="sm"
                          className="text-gray-400 hover:text-white hover:bg-gray-700"
                          title={tool.label}
                        >
                          <tool.icon className="h-4 w-4" />
                        </Button>
                      ))}
                      <div className="w-px h-6 bg-gray-700 mx-2"></div>
                      <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10">
                        <Zap className="h-4 w-4 mr-1" />
                        AI Assist
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="relative">
                      <Textarea
                        placeholder="Start writing your fashion story..."
                        className="min-h-96 bg-transparent border-none text-white placeholder-gray-500 resize-none focus:ring-0 text-creator-body leading-relaxed pr-80"
                        onChange={(e) => {
                          const words = e.target.value.split(' ').filter(word => word.length > 0).length;
                          setWordCount(words);
                          setReadingTime(Math.ceil(words / 200));
                        }}
                      />

                      {/* AI Writing Assistant Sidebar */}
                      <div className="absolute top-0 right-0 w-72 h-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-l border-gray-700 p-4 overflow-y-auto">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 mb-4">
                            <Zap className="h-4 w-4 text-purple-400" />
                            <h4 className="text-creator-body text-white font-medium">AI Assistant</h4>
                          </div>

                          {/* AI Suggestions */}
                          <div className="space-y-2">
                            <h5 className="text-creator-caption text-gray-400 font-medium">Smart Suggestions</h5>
                            {aiSuggestions.map((suggestion, index) => (
                              <div key={index} className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-sm">
                                <p className="text-creator-body text-purple-200">{suggestion}</p>
                                <Button variant="ghost" size="sm" className="mt-2 h-6 px-2 text-purple-400 hover:text-purple-300">
                                  Apply
                                </Button>
                              </div>
                            ))}
                          </div>

                          {/* Quick Actions */}
                          <div className="space-y-2">
                            <h5 className="text-creator-caption text-gray-400 font-medium">Quick Actions</h5>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { label: 'Rephrase', icon: Edit3 },
                                { label: 'Summarize', icon: FileText },
                                { label: 'Expand', icon: Plus },
                                { label: 'Check Grammar', icon: CheckCircle }
                              ].map((action) => (
                                <Button key={action.label} variant="ghost" size="sm" className="h-8 text-xs text-gray-400 hover:text-white">
                                  <action.icon className="h-3 w-3 mr-1" />
                                  {action.label}
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Writing Analytics */}
                          <div className="space-y-3">
                            <h5 className="text-creator-caption text-gray-400 font-medium">Content Analysis</h5>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-creator-caption text-gray-400">Readability</span>
                                <span className="text-creator-mono text-green-400">Excellent</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-creator-caption text-gray-400">SEO Score</span>
                                <span className="text-creator-mono text-yellow-400">Good</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-creator-caption text-gray-400">Engagement</span>
                                <span className="text-creator-mono text-blue-400">High</span>
                              </div>
                            </div>
                          </div>

                          {/* Trending Topics */}
                          <div className="space-y-2">
                            <h5 className="text-creator-caption text-gray-400 font-medium">Trending Now</h5>
                            <div className="flex flex-wrap gap-1">
                              {['#MilanFW', '#SustainableFashion', '#BeautyTech', '#StreetStyle', '#LuxuryTrends'].map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs text-blue-400 border-blue-500/30 hover:bg-blue-500/10 cursor-pointer">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Publishing Options */}
                <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-creator-subtitle text-white">Publishing Options</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="text-creator-body text-gray-300 mb-2 block">Category</label>
                      <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-creator-body">
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-creator-body text-gray-300 mb-2 block">Publication Status</label>
                      <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-creator-body">
                        <option value="draft">Draft</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-creator-body text-gray-300 mb-2 block">Access Level</label>
                      <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-creator-body">
                        <option value="free">Free</option>
                        <option value="premium">Premium</option>
                        <option value="exclusive">Exclusive</option>
                      </select>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              {/* Dynamic Content Based on Tab */}
              {activeTab === 'analytics' ? (
                /* Analytics Dashboard */
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-creator-title text-2xl text-white">Editorial Analytics</h2>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" className="border-gray-600 text-gray-300">
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </Button>
                      <select className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 3 months</option>
                      </select>
                    </div>
                  </div>

                  {/* Analytics Cards */}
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

                  {/* Performance Charts */}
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

                  {/* Top Performing Articles */}
                  <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-creator-subtitle text-white">Top Performing Articles</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {articles.map((article, index) => (
                          <div key={article.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                            <div className="flex items-center gap-4">
                              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                                {index + 1}
                              </div>
                              <div>
                                <h4 className="text-creator-body text-white font-medium">{article.title}</h4>
                                <p className="text-creator-caption text-gray-400">{article.author}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                              <div className="text-center">
                                <div className="text-creator-mono text-white">{article.views}</div>
                                <div className="text-creator-caption text-gray-400">views</div>
                              </div>
                              <div className="text-center">
                                <div className="text-creator-mono text-green-400">{((parseInt(article.likes.replace('K', '')) / parseInt(article.views.replace('.', '').replace('K', '')) * 100) * 100).toFixed(1)}%</div>
                                <div className="text-creator-caption text-gray-400">engagement</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : activeTab === 'collaborate' ? (
                /* Team Collaboration Dashboard */
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-creator-title text-2xl text-white">Team Collaboration</h2>
                    <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Invite Editor
                    </Button>
                  </div>

                  {/* Active Collaborators */}
                  <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-creator-subtitle text-white">Editorial Team</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {collaborators.map((collaborator) => (
                          <div key={collaborator.id} className="bg-gray-800/50 rounded-lg p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="relative">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                                  {collaborator.avatar}
                                </div>
                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-800 ${
                                  collaborator.status === 'online' ? 'bg-green-500' : 'bg-yellow-500'
                                }`}></div>
                              </div>
                              <div>
                                <h4 className="text-creator-body text-white font-medium">{collaborator.name}</h4>
                                <p className="text-creator-caption text-gray-400">{collaborator.role}</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                collaborator.status === 'online' 
                                  ? 'bg-green-500/20 text-green-400' 
                                  : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {collaborator.status}
                              </span>
                              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-creator-subtitle text-white">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { user: 'Sarah Chen', action: 'published article', target: 'Milan Fashion Week 2025', time: '2 hours ago', type: 'publish' },
                          { user: 'Marcus Rodriguez', action: 'uploaded photos for', target: 'Beauty Tech Revolution', time: '4 hours ago', type: 'upload' },
                          { user: 'Elena Volkov', action: 'reviewed draft', target: 'Sustainable Fashion Report', time: '6 hours ago', type: 'review' }
                        ].map((activity, index) => (
                          <div key={index} className="flex items-center gap-4 p-3 bg-gray-800/30 rounded-lg">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              activity.type === 'publish' ? 'bg-green-500/20 text-green-400' :
                              activity.type === 'upload' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-purple-500/20 text-purple-400'
                            }`}>
                              {activity.type === 'publish' && <CheckCircle className="h-4 w-4" />}
                              {activity.type === 'upload' && <Upload className="h-4 w-4" />}
                              {activity.type === 'review' && <Eye className="h-4 w-4" />}
                            </div>
                            <div className="flex-1">
                              <p className="text-creator-body text-white">
                                <span className="font-medium">{activity.user}</span> {activity.action} <span className="font-medium">{activity.target}</span>
                              </p>
                              <p className="text-creator-caption text-gray-400">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                /* Article Feed */
                <div className="space-y-6">
                  {/* Search and Filters */}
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

                {/* Trending Stories */}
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

                {/* Main Articles Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {articles.map((article) => (
                    <Card key={article.id} className="bg-gradient-to-br from-gray-900 to-black border-gray-800 overflow-hidden hover:border-gray-600 transition-all duration-300 group">
                      {/* Article Image */}
                      <div className="relative h-48 bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 overflow-hidden">
                        <div className="absolute inset-0 bg-black/40"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ImageIcon className="h-16 w-16 text-white/60" />
                        </div>
                        
                        {/* Article Badges */}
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

                        {/* Read Time */}
                        <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                          <span className="text-creator-mono text-xs text-white">{article.readTime}</span>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        {/* Article Header */}
                        <div className="mb-4">
                          <h3 className="text-creator-subtitle text-white font-bold mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-creator-body text-gray-400 line-clamp-3 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>

                        {/* Author Info */}
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">{article.author[0]}</span>
                          </div>
                          <div>
                            <p className="text-creator-body text-white font-medium">{article.author}</p>
                            <p className="text-creator-caption text-gray-400">{article.authorTitle}</p>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {article.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs text-gray-400 border-gray-600">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Article Stats */}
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

                        {/* Published Time */}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}