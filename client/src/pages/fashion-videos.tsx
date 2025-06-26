import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Play, Search, Filter, Clock, Users, ThumbsUp, Share2, Eye, Bookmark } from "lucide-react";

interface VideoContent {
  id: string;
  title: string;
  designer: string;
  type: 'documentary' | 'interview' | 'behind-scenes' | 'runway' | 'masterclass';
  duration: string;
  views: number;
  likes: number;
  thumbnail: string;
  description: string;
  releaseDate: string;
  tags: string[];
  isPremium: boolean;
  rating: number;
}

const mockVideos: VideoContent[] = [
  {
    id: '1',
    title: 'The Making of a Couture Collection',
    designer: 'Virginie Viard - Chanel',
    type: 'documentary',
    duration: '52:30',
    views: 2400000,
    likes: 89000,
    thumbnail: '/api/placeholder/400/300',
    description: 'An intimate look at the creation of Chanel\'s latest haute couture collection, from initial sketches to runway debut.',
    releaseDate: '2024-11-15',
    tags: ['Haute Couture', 'Chanel', 'Design Process', 'Paris Fashion Week'],
    isPremium: true,
    rating: 4.9
  },
  {
    id: '2',
    title: 'Rising Stars: New Generation Designers',
    designer: 'Christopher John Rogers',
    type: 'interview',
    duration: '28:45',
    views: 890000,
    likes: 34000,
    thumbnail: '/api/placeholder/400/300',
    description: 'Exclusive interview with emerging designer Christopher John Rogers about breaking barriers in fashion.',
    releaseDate: '2024-12-01',
    tags: ['Emerging Designers', 'Diversity', 'American Fashion', 'Innovation'],
    isPremium: false,
    rating: 4.7
  },
  {
    id: '3',
    title: 'Inside the Atelier: Handcrafted Excellence',
    designer: 'Maria Grazia Chiuri - Dior',
    type: 'behind-scenes',
    duration: '35:20',
    views: 1500000,
    likes: 67000,
    thumbnail: '/api/placeholder/400/300',
    description: 'Behind-the-scenes access to Dior\'s atelier where master artisans create extraordinary pieces by hand.',
    releaseDate: '2024-10-20',
    tags: ['Craftsmanship', 'Dior', 'Atelier', 'Traditional Techniques'],
    isPremium: true,
    rating: 4.8
  },
  {
    id: '4',
    title: 'Sustainable Fashion Revolution',
    designer: 'Stella McCartney',
    type: 'masterclass',
    duration: '44:15',
    views: 650000,
    likes: 28000,
    thumbnail: '/api/placeholder/400/300',
    description: 'Stella McCartney shares her vision for sustainable luxury fashion and innovative eco-friendly materials.',
    releaseDate: '2024-11-30',
    tags: ['Sustainability', 'Innovation', 'Luxury Fashion', 'Environment'],
    isPremium: false,
    rating: 4.6
  },
  {
    id: '5',
    title: 'The Art of Draping: Masterclass',
    designer: 'Rei Kawakubo - Comme des Garçons',
    type: 'masterclass',
    duration: '1:12:30',
    views: 320000,
    likes: 15000,
    thumbnail: '/api/placeholder/400/300',
    description: 'Learn the unconventional draping techniques that have made Rei Kawakubo a fashion legend.',
    releaseDate: '2024-09-10',
    tags: ['Techniques', 'Avant-garde', 'Japanese Fashion', 'Design'],
    isPremium: true,
    rating: 4.9
  },
  {
    id: '6',
    title: 'Milan Fashion Week: Behind the Curtain',
    designer: 'Various Designers',
    type: 'runway',
    duration: '1:45:00',
    views: 5200000,
    likes: 156000,
    thumbnail: '/api/placeholder/400/300',
    description: 'Complete coverage of Milan Fashion Week with exclusive backstage access and designer interviews.',
    releaseDate: '2024-09-25',
    tags: ['Milan Fashion Week', 'Runway Shows', 'Italian Fashion', 'Fashion Week'],
    isPremium: false,
    rating: 4.5
  }
];

export default function FashionVideos() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDesigner, setSelectedDesigner] = useState('all');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);

  const filteredVideos = mockVideos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.designer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || video.type === selectedType;
    const matchesDesigner = selectedDesigner === 'all' || video.designer.includes(selectedDesigner);
    const matchesPremium = !showPremiumOnly || video.isPremium;
    
    return matchesSearch && matchesType && matchesDesigner && matchesPremium;
  });

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
    return views.toString();
  };

  const getTypeColor = (type: string) => {
    const colors = {
      documentary: 'bg-purple-500',
      interview: 'bg-blue-500',
      'behind-scenes': 'bg-green-500',
      runway: 'bg-red-500',
      masterclass: 'bg-yellow-500'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <div className="bg-black dark:bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Fashion Videos & Documentaries</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore exclusive documentaries, interviews, and behind-the-scenes content featuring the world's most influential fashion designers and emerging talents.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search videos, designers, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Advanced Filters
            </Button>
          </div>

          <div className="flex flex-wrap gap-4">
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
              >
                <option value="all">All Types</option>
                <option value="documentary">Documentaries</option>
                <option value="interview">Interviews</option>
                <option value="behind-scenes">Behind the Scenes</option>
                <option value="runway">Runway Shows</option>
                <option value="masterclass">Masterclasses</option>
              </select>
            </div>

            <div>
              <select
                value={selectedDesigner}
                onChange={(e) => setSelectedDesigner(e.target.value)}
                className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
              >
                <option value="all">All Designers</option>
                <option value="Chanel">Chanel</option>
                <option value="Dior">Dior</option>
                <option value="Stella McCartney">Stella McCartney</option>
                <option value="Comme des Garçons">Comme des Garçons</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showPremiumOnly}
                onChange={(e) => setShowPremiumOnly(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">Premium Only</span>
            </label>
          </div>
        </div>

        {/* Featured Content */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured This Week</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredVideos.slice(0, 2).map((video) => (
              <Card key={video.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-t-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Button
                      size="lg"
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
                    >
                      <Play className="h-6 w-6 ml-1" />
                    </Button>
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className={`${getTypeColor(video.type)} text-white mb-2`}>
                        {video.type.replace('-', ' ').toUpperCase()}
                      </Badge>
                      <h3 className="text-xl font-bold mb-1">{video.title}</h3>
                      <p className="text-sm opacity-90">{video.designer}</p>
                    </div>
                    <div className="absolute bottom-4 right-4 text-white text-sm bg-black/50 px-2 py-1 rounded">
                      {video.duration}
                    </div>
                    {video.isPremium && (
                      <Badge className="absolute top-4 right-4 bg-yellow-500 text-black">
                        PREMIUM
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{video.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {formatViews(video.views)} views
                      </span>
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        {formatViews(video.likes)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">All Videos</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span>{filteredVideos.length} videos</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.slice(2).map((video) => (
              <Card key={video.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-t-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Button
                      size="sm"
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Play className="h-4 w-4 ml-1" />
                    </Button>
                    <div className="absolute bottom-2 right-2 text-white text-xs bg-black/50 px-2 py-1 rounded">
                      {video.duration}
                    </div>
                    {video.isPremium && (
                      <Badge className="absolute top-2 right-2 bg-yellow-500 text-black text-xs">
                        PREMIUM
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-4">
                  <Badge className={`${getTypeColor(video.type)} text-white text-xs mb-2`}>
                    {video.type.replace('-', ' ').toUpperCase()}
                  </Badge>
                  <h3 className="font-semibold mb-1 line-clamp-2">{video.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{video.designer}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {formatViews(video.views)}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="h-3 w-3" />
                      {formatViews(video.likes)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {video.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Documentaries', count: 45, icon: '🎬' },
              { name: 'Interviews', count: 78, icon: '🎤' },
              { name: 'Behind the Scenes', count: 92, icon: '🎭' },
              { name: 'Runway Shows', count: 156, icon: '✨' },
              { name: 'Masterclasses', count: 34, icon: '🎓' }
            ].map((category) => (
              <Card key={category.name} className="text-center p-6 hover:shadow-lg transition-all cursor-pointer">
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} videos</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}