import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, Search, Heart, BookmarkPlus, Share2, Download, Eye, 
  Grid3X3, Palette, Sparkles, TrendingUp, Users, Filter,
  Camera, Wand2, Layers, Shuffle, Star, Crown,
  Zap, Target, Globe, Lock, Image as ImageIcon, Video,
  Tag, MessageCircle, ChevronDown, MoreHorizontal, Copy,
  PaintBucket, Scissors, Ruler, Lightbulb, Music
} from 'lucide-react';

interface MoodboardPin {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  tags: string[];
  creator: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  likes: number;
  repins: number;
  comments: number;
  category: 'outfit' | 'color-palette' | 'texture' | 'inspiration' | 'trend' | 'styling';
  style: string[];
  colors: string[];
  mood: string;
  season: string;
  occasion: string;
  aspectRatio: 'square' | 'portrait' | 'landscape';
  isVideo: boolean;
  isPremium: boolean;
  timestamp: Date;
}

interface Board {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  pinCount: number;
  collaborators: number;
  isPublic: boolean;
  category: string;
  tags: string[];
  creator: string;
}

export default function FashionMoodboard() {
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<'feed' | 'boards' | 'trending' | 'create'>('feed');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'masonry' | 'grid' | 'magazine'>('masonry');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPin, setSelectedPin] = useState<MoodboardPin | null>(null);

  // Mock data for pins
  const moodboardPins: MoodboardPin[] = [
    {
      id: '1',
      imageUrl: 'https://picsum.photos/300/400?random=1',
      title: 'Minimalist Autumn Capsule',
      description: 'Clean lines, neutral tones, and timeless pieces for the perfect fall wardrobe. Focus on quality over quantity.',
      tags: ['minimalist', 'autumn', 'capsule', 'neutral'],
      creator: { name: 'Emma Chen', avatar: 'https://picsum.photos/40/40?random=101', verified: true },
      likes: 2847,
      repins: 892,
      comments: 156,
      category: 'outfit',
      style: ['minimalist', 'modern'],
      colors: ['#F5F5DC', '#8B7355', '#2F2F2F'],
      mood: 'serene',
      season: 'autumn',
      occasion: 'casual',
      aspectRatio: 'portrait',
      isVideo: false,
      isPremium: false,
      timestamp: new Date('2024-06-20')
    },
    {
      id: '2',
      imageUrl: 'https://picsum.photos/400/300?random=2',
      title: 'Sunset Color Palette Inspiration',
      description: 'Warm oranges, deep purples, and golden yellows creating the perfect evening vibe for summer collections.',
      tags: ['color-palette', 'sunset', 'warm-tones', 'summer'],
      creator: { name: 'Marcus Rivera', avatar: 'https://picsum.photos/40/40?random=102', verified: false },
      likes: 1523,
      repins: 445,
      comments: 89,
      category: 'color-palette',
      style: ['vibrant', 'warm'],
      colors: ['#FF6B35', '#F7931E', '#FFD23F', '#6A0572'],
      mood: 'energetic',
      season: 'summer',
      occasion: 'evening',
      aspectRatio: 'landscape',
      isVideo: false,
      isPremium: true,
      timestamp: new Date('2024-06-19')
    },
    {
      id: '3',
      imageUrl: 'https://picsum.photos/300/450?random=3',
      title: 'Vintage 90s Streetwear Revival',
      description: 'Oversized blazers, mom jeans, and chunky sneakers bring back the iconic 90s aesthetic with a modern twist.',
      tags: ['90s', 'vintage', 'streetwear', 'revival'],
      creator: { name: 'Sofia Park', avatar: 'https://picsum.photos/40/40?random=103', verified: true },
      likes: 4321,
      repins: 1234,
      comments: 287,
      category: 'trend',
      style: ['vintage', 'streetwear'],
      colors: ['#000000', '#FFFFFF', '#FF0000'],
      mood: 'nostalgic',
      season: 'all',
      occasion: 'casual',
      aspectRatio: 'portrait',
      isVideo: true,
      isPremium: false,
      timestamp: new Date('2024-06-18')
    },
    {
      id: '4',
      imageUrl: 'https://picsum.photos/350/350?random=4',
      title: 'Luxury Silk Texture Study',
      description: 'Exploring the interplay of light and shadow on premium silk fabrics. Perfect reference for designers working with luxury materials.',
      tags: ['texture', 'silk', 'luxury', 'fabric'],
      creator: { name: 'Alessandro Rossi', avatar: 'https://picsum.photos/40/40?random=104', verified: true },
      likes: 892,
      repins: 156,
      comments: 43,
      category: 'texture',
      style: ['luxury', 'elegant'],
      colors: ['#E6E6FA', '#DDA0DD', '#BA55D3'],
      mood: 'sophisticated',
      season: 'all',
      occasion: 'formal',
      aspectRatio: 'square',
      isVideo: false,
      isPremium: true,
      timestamp: new Date('2024-06-17')
    },
    {
      id: '5',
      imageUrl: 'https://picsum.photos/280/380?random=5',
      title: 'Cottagecore Summer Styling',
      description: 'Flowing dresses, floral patterns, and straw hats for the perfect countryside aesthetic. Embrace the romantic rural lifestyle.',
      tags: ['cottagecore', 'summer', 'floral', 'romantic'],
      creator: { name: 'Luna Thompson', avatar: 'https://picsum.photos/40/40?random=105', verified: false },
      likes: 1876,
      repins: 543,
      comments: 124,
      category: 'styling',
      style: ['romantic', 'cottagecore'],
      colors: ['#F0E68C', '#FFB6C1', '#98FB98'],
      mood: 'dreamy',
      season: 'summer',
      occasion: 'outdoor',
      aspectRatio: 'portrait',
      isVideo: false,
      isPremium: false,
      timestamp: new Date('2024-06-16')
    },
    {
      id: '6',
      imageUrl: 'https://picsum.photos/400/280?random=6',
      title: 'Avant-Garde Fashion Week Inspiration',
      description: 'Bold architectural silhouettes and experimental designs from the latest fashion week runways. Push creative boundaries.',
      tags: ['avant-garde', 'fashion-week', 'experimental', 'runway'],
      creator: { name: 'Viktor Kozlov', avatar: 'https://picsum.photos/40/40?random=106', verified: true },
      likes: 3245,
      repins: 987,
      comments: 198,
      category: 'inspiration',
      style: ['avant-garde', 'experimental'],
      colors: ['#000000', '#FF4500', '#8A2BE2'],
      mood: 'bold',
      season: 'all',
      occasion: 'artistic',
      aspectRatio: 'landscape',
      isVideo: true,
      isPremium: true,
      timestamp: new Date('2024-06-15')
    }
  ];

  // Mock data for boards
  const boards: Board[] = [
    {
      id: '1',
      title: 'Scandinavian Minimalism',
      description: 'Clean, functional design with neutral colors',
      coverImage: 'https://picsum.photos/300/200?random=201',
      pinCount: 124,
      collaborators: 3,
      isPublic: true,
      category: 'Style',
      tags: ['minimalist', 'scandinavian', 'neutral'],
      creator: 'Emma Chen'
    },
    {
      id: '2',
      title: 'Vintage Romance',
      description: 'Timeless pieces with romantic details',
      coverImage: 'https://picsum.photos/300/200?random=202',
      pinCount: 87,
      collaborators: 1,
      isPublic: true,
      category: 'Aesthetic',
      tags: ['vintage', 'romantic', 'feminine'],
      creator: 'Sofia Park'
    },
    {
      id: '3',
      title: 'Future Fashion',
      description: 'Tech-inspired and avant-garde designs',
      coverImage: 'https://picsum.photos/300/200?random=203',
      pinCount: 156,
      collaborators: 5,
      isPublic: false,
      category: 'Trends',
      tags: ['futuristic', 'tech', 'avant-garde'],
      creator: 'Viktor Kozlov'
    }
  ];

  const filteredPins = moodboardPins.filter(pin => {
    const matchesCategory = selectedCategory === 'all' || pin.category === selectedCategory;
    const matchesSearch = pin.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pin.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCreatePin = () => {
    toast({
      title: "Pin Created!",
      description: "Your fashion inspiration has been added to your board.",
    });
    setShowCreateModal(false);
  };

  const handleLikePin = (pinId: string) => {
    toast({
      title: "Added to Likes",
      description: "Pin saved to your liked inspiration collection.",
    });
  };

  const PinCard = ({ pin }: { pin: MoodboardPin }) => {
    const aspectRatioClass = pin.aspectRatio === 'portrait' ? 'aspect-[3/4]' : 
                            pin.aspectRatio === 'landscape' ? 'aspect-[4/3]' : 
                            'aspect-square';

    return (
      <Card className="group overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 bg-white dark:bg-gray-900 border-0 shadow-lg rounded-2xl backdrop-blur-sm">
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={pin.imageUrl}
            alt={pin.title}
            className={`w-full object-cover ${aspectRatioClass} group-hover:scale-110 transition-transform duration-700 ease-out`}
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Hover action buttons */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
            <div className="flex gap-3">
              <Button
                size="sm"
                className="bg-white/95 backdrop-blur-md text-gray-800 hover:bg-white hover:scale-105 transition-all duration-200 shadow-lg rounded-full px-4"
                onClick={() => handleLikePin(pin.id)}
              >
                <Heart className="h-4 w-4 mr-2" />
                {pin.likes > 999 ? `${(pin.likes / 1000).toFixed(1)}k` : pin.likes}
              </Button>
              <Button
                size="sm"
                className="bg-white/95 backdrop-blur-md text-gray-800 hover:bg-white hover:scale-105 transition-all duration-200 shadow-lg rounded-full"
              >
                <BookmarkPlus className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                className="bg-white/95 backdrop-blur-md text-gray-800 hover:bg-white hover:scale-105 transition-all duration-200 shadow-lg rounded-full"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Pin indicators with glassmorphism */}
          <div className="absolute top-4 left-4 flex gap-2">
            {pin.isVideo && (
              <Badge className="bg-red-500/90 backdrop-blur-md text-white border-0 rounded-full px-3 py-1 shadow-lg">
                <Video className="h-3 w-3 mr-1" />
                Video
              </Badge>
            )}
            {pin.isPremium && (
              <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0 rounded-full px-3 py-1 shadow-lg">
                <Crown className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>

          {/* Enhanced color palette with glassmorphism */}
          {pin.colors.length > 0 && (
            <div className="absolute bottom-4 left-4">
              <div className="bg-white/20 backdrop-blur-md rounded-full p-2 shadow-lg">
                <div className="flex gap-1">
                  {pin.colors.slice(0, 4).map((color, index) => (
                    <div
                      key={index}
                      className="w-5 h-5 rounded-full border-2 border-white/50 shadow-md hover:scale-110 transition-transform cursor-pointer"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  {pin.colors.length > 4 && (
                    <div className="w-5 h-5 rounded-full bg-white/30 border-2 border-white/50 flex items-center justify-center">
                      <span className="text-xs text-white font-bold">+{pin.colors.length - 4}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Quick actions menu */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
            <Button
              size="sm"
              variant="ghost"
              className="bg-white/20 backdrop-blur-md text-white hover:bg-white/30 rounded-full border border-white/20"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          {/* Mood indicator */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Badge className="bg-black/40 backdrop-blur-md text-white border-0 rounded-full px-2 py-1 text-xs">
              {pin.mood}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6 space-y-4">
          {/* Creator info with enhanced styling */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={pin.creator.avatar}
                alt={pin.creator.name}
                className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-sm"
              />
              {pin.creator.verified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                  <Star className="h-3 w-3 text-white fill-current" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-gray-900 dark:text-white">{pin.creator.name}</span>
                <Badge variant="outline" className="text-xs px-2 py-0.5 rounded-full">
                  {pin.category}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{pin.season} • {pin.occasion}</p>
            </div>
          </div>
              
          {/* Enhanced title */}
          <h3 className="font-bold text-lg leading-tight text-gray-900 dark:text-white line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
            {pin.title}
          </h3>
              
          {/* Description with better typography */}
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
            {pin.description}
          </p>

          {/* Enhanced tags with styling */}
          <div className="flex flex-wrap gap-2">
            {pin.tags.slice(0, 4).map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                #{tag}
              </Badge>
            ))}
            {pin.tags.length > 4 && (
              <Badge 
                variant="secondary" 
                className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700"
              >
                +{pin.tags.length - 4} more
              </Badge>
            )}
          </div>

          {/* Style indicators */}
          <div className="flex items-center gap-2 pt-2">
            {pin.style.slice(0, 2).map((style) => (
              <div key={style} className="flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                <Palette className="h-3 w-3 text-blue-500" />
                <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">{style}</span>
              </div>
            ))}
          </div>

          {/* Enhanced engagement stats */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors group/btn">
                <Heart className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                <span className="text-sm font-medium">{pin.likes > 999 ? `${(pin.likes / 1000).toFixed(1)}k` : pin.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-500 hover:text-green-500 transition-colors group/btn">
                <Shuffle className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                <span className="text-sm font-medium">{pin.repins > 999 ? `${(pin.repins / 1000).toFixed(1)}k` : pin.repins}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors group/btn">
                <MessageCircle className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
                <span className="text-sm font-medium">{pin.comments}</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-3 w-3 text-gray-400" />
              <span className="text-xs text-gray-400">{pin.timestamp.toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-blue-950/30 dark:to-purple-950/30 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-300/20 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-300/20 to-cyan-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-200/10 to-purple-200/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      {/* Enhanced Header with Glassmorphism */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Palette className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    Fashion Inspiration Hub
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Discover, create, and share fashion inspiration</p>
                </div>
              </div>
              
              <Tabs value={activeView} onValueChange={(value: any) => setActiveView(value)}>
                <TabsList className="bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-sm rounded-xl">
                  <TabsTrigger value="feed" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-md transition-all">
                    <Grid3X3 className="h-4 w-4" />
                    Discover
                  </TabsTrigger>
                  <TabsTrigger value="boards" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-md transition-all">
                    <Layers className="h-4 w-4" />
                    Boards
                  </TabsTrigger>
                  <TabsTrigger value="trending" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-md transition-all">
                    <TrendingUp className="h-4 w-4" />
                    Trending
                  </TabsTrigger>
                  <TabsTrigger value="create" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-md transition-all">
                    <Plus className="h-4 w-4" />
                    Create
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex items-center gap-4">
              {/* Enhanced Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search fashion inspiration..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 w-80 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-sm focus:shadow-lg transition-all"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <kbd className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded border">⌘K</kbd>
                </div>
              </div>

              {/* Enhanced View mode switcher */}
              <div className="flex items-center gap-1 bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-1 border border-gray-200/50 dark:border-gray-700/50 shadow-sm">
                <Button
                  variant={viewMode === 'masonry' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('masonry')}
                  className={`rounded-lg transition-all ${viewMode === 'masonry' ? 'shadow-md' : ''}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-lg transition-all ${viewMode === 'grid' ? 'shadow-md' : ''}`}
                >
                  <Layers className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'magazine' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('magazine')}
                  className={`rounded-lg transition-all ${viewMode === 'magazine' ? 'shadow-md' : ''}`}
                >
                  <ImageIcon className="h-4 w-4" />
                </Button>
              </div>

              <Button 
                onClick={() => setShowCreateModal(true)} 
                className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 rounded-xl px-6 py-3"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Pin
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'feed' && (
          <div className="space-y-6">
            {/* Enhanced Filters with Glassmorphism */}
            <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Discover Inspiration</h2>
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0 px-3 py-1 rounded-full">
                  {filteredPins.length} pins found
                </Badge>
              </div>
              
              <div className="flex items-center gap-4 flex-wrap">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-52 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-sm">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-xl">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="outfit">👗 Outfit Ideas</SelectItem>
                    <SelectItem value="color-palette">🎨 Color Palettes</SelectItem>
                    <SelectItem value="texture">🧵 Textures</SelectItem>
                    <SelectItem value="inspiration">✨ Inspiration</SelectItem>
                    <SelectItem value="trend">📈 Trends</SelectItem>
                    <SelectItem value="styling">💄 Styling Tips</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-3 flex-wrap">
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 rounded-full px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <Palette className="h-3 w-3 mr-2" />
                    Color Theory
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 rounded-full px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <Sparkles className="h-3 w-3 mr-2" />
                    Seasonal
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-600 transition-all duration-200 rounded-full px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <TrendingUp className="h-3 w-3 mr-2" />
                    Hot Right Now
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="cursor-pointer hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:border-yellow-300 dark:hover:border-yellow-600 transition-all duration-200 rounded-full px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <Crown className="h-3 w-3 mr-2" />
                    Premium
                  </Badge>
                </div>

                <div className="ml-auto">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-xl hover:bg-white dark:hover:bg-gray-700 transition-all duration-200"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>
            </div>

            {/* Pins Grid */}
            <div className={`
              ${viewMode === 'masonry' ? 'columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4' : ''}
              ${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' : ''}
              ${viewMode === 'magazine' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : ''}
            `}>
              {filteredPins.map((pin) => (
                <div key={pin.id} className={viewMode === 'masonry' ? 'mb-4 break-inside-avoid' : ''}>
                  <PinCard pin={pin} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'boards' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">My Boards</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Board
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {boards.map((board) => (
                <Card key={board.id} className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-0 rounded-2xl overflow-hidden">
                  <div className="relative">
                    <img
                      src={board.coverImage}
                      alt={board.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/80 transition-all duration-300" />
                    
                    {/* Enhanced board stats */}
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 mb-2">
                        <div className="text-sm font-bold">{board.pinCount} pins</div>
                      </div>
                      {board.collaborators > 0 && (
                        <div className="bg-white/20 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          <span className="text-xs">{board.collaborators} collaborators</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Privacy indicator */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/20 backdrop-blur-md rounded-full p-2">
                        {board.isPublic ? (
                          <Globe className="h-4 w-4 text-white" />
                        ) : (
                          <Lock className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </div>

                    {/* Quick actions on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Button className="bg-white/95 text-gray-800 hover:bg-white rounded-full px-6 py-2 shadow-lg backdrop-blur-sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Board
                      </Button>
                    </div>
                  </div>
                  
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {board.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                          {board.description}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className="ml-3 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full px-3 py-1"
                      >
                        {board.category}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {board.tags.slice(0, 3).map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="secondary" 
                          className="text-xs px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer"
                        >
                          #{tag}
                        </Badge>
                      ))}
                      {board.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs px-3 py-1 rounded-full">
                          +{board.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white font-bold">{board.creator.charAt(0)}</span>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{board.creator}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeView === 'trending' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">What's Trending</h2>
              <p className="text-gray-600 dark:text-gray-400">Discover the latest fashion inspiration taking the world by storm</p>
            </div>

            {/* Trending categories */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Minimalist Core', posts: '12.4K', growth: '+45%', color: 'bg-gray-500' },
                { name: 'Sunset Palettes', posts: '8.7K', growth: '+67%', color: 'bg-orange-500' },
                { name: 'Y2K Revival', posts: '15.2K', growth: '+34%', color: 'bg-purple-500' },
                { name: 'Cottagecore', posts: '6.9K', growth: '+28%', color: 'bg-green-500' }
              ].map((trend) => (
                <Card key={trend.name} className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className={`w-12 h-12 ${trend.color} rounded-full mx-auto mb-3 flex items-center justify-center`}>
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{trend.name}</h3>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{trend.posts} pins</div>
                  <div className="text-green-500 text-sm font-medium">{trend.growth}</div>
                </Card>
              ))}
            </div>

            {/* Trending pins */}
            <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
              {filteredPins.slice(0, 10).map((pin) => (
                <div key={pin.id} className="mb-4 break-inside-avoid">
                  <PinCard pin={pin} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'create' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">Create Your Fashion Inspiration</h2>
              <p className="text-gray-600 dark:text-gray-400">Share your unique style vision with the community</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Upload Pin',
                  description: 'Share your fashion photos and styling ideas',
                  icon: Camera,
                  color: 'bg-blue-500'
                },
                {
                  title: 'Color Palette',
                  description: 'Create beautiful color combinations',
                  icon: Palette,
                  color: 'bg-purple-500'
                },
                {
                  title: 'Mood Board',
                  description: 'Combine multiple inspirations into one board',
                  icon: Layers,
                  color: 'bg-green-500'
                },
                {
                  title: 'Style Guide',
                  description: 'Create step-by-step styling tutorials',
                  icon: Wand2,
                  color: 'bg-orange-500'
                },
                {
                  title: 'Texture Study',
                  description: 'Showcase fabric textures and materials',
                  icon: PaintBucket,
                  color: 'bg-pink-500'
                },
                {
                  title: 'Trend Analysis',
                  description: 'Share your take on emerging fashion trends',
                  icon: Target,
                  color: 'bg-red-500'
                }
              ].map((option) => (
                <Card key={option.title} className="group hover:shadow-lg transition-all cursor-pointer border-2 hover:border-gray-300">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 ${option.color} rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <option.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">{option.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{option.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Pin Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Pin</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="pin-image">Upload Image or Video</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                <Camera className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-400">PNG, JPG, GIF, MP4 up to 10MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Give your pin a catchy title..." />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="outfit">Outfit Ideas</SelectItem>
                    <SelectItem value="color-palette">Color Palettes</SelectItem>
                    <SelectItem value="texture">Textures</SelectItem>
                    <SelectItem value="inspiration">Inspiration</SelectItem>
                    <SelectItem value="trend">Trends</SelectItem>
                    <SelectItem value="styling">Styling Tips</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Describe your inspiration, styling tips, or the story behind this pin..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="tags">Tags</Label>
              <Input 
                id="tags" 
                placeholder="Add tags separated by commas (e.g., minimalist, autumn, cozy)"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="mood">Mood</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select mood" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="serene">Serene</SelectItem>
                    <SelectItem value="energetic">Energetic</SelectItem>
                    <SelectItem value="romantic">Romantic</SelectItem>
                    <SelectItem value="bold">Bold</SelectItem>
                    <SelectItem value="nostalgic">Nostalgic</SelectItem>
                    <SelectItem value="sophisticated">Sophisticated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="season">Season</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select season" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spring">Spring</SelectItem>
                    <SelectItem value="summer">Summer</SelectItem>
                    <SelectItem value="autumn">Autumn</SelectItem>
                    <SelectItem value="winter">Winter</SelectItem>
                    <SelectItem value="all">All Seasons</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="occasion">Occasion</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select occasion" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="party">Party</SelectItem>
                    <SelectItem value="outdoor">Outdoor</SelectItem>
                    <SelectItem value="artistic">Artistic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-red-500 hover:bg-red-600"
                onClick={handleCreatePin}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Create Pin
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}