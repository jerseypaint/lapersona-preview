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
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-900 border-0 shadow-lg">
        <div className="relative">
          <img
            src={pin.imageUrl}
            alt={pin.title}
            className={`w-full object-cover ${aspectRatioClass} group-hover:scale-105 transition-transform duration-300`}
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex gap-2">
              <Button
                size="sm"
                className="bg-white text-black hover:bg-gray-100"
                onClick={() => handleLikePin(pin.id)}
              >
                <Heart className="h-4 w-4 mr-1" />
                {pin.likes}
              </Button>
              <Button
                size="sm"
                className="bg-white text-black hover:bg-gray-100"
              >
                <BookmarkPlus className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                className="bg-white text-black hover:bg-gray-100"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Pin indicators */}
          <div className="absolute top-3 left-3 flex gap-2">
            {pin.isVideo && (
              <Badge className="bg-red-500 text-white">
                <Video className="h-3 w-3 mr-1" />
                Video
              </Badge>
            )}
            {pin.isPremium && (
              <Badge className="bg-yellow-500 text-white">
                <Crown className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>

          {/* Color palette preview */}
          {pin.colors.length > 0 && (
            <div className="absolute bottom-3 left-3 flex gap-1">
              {pin.colors.slice(0, 3).map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border-2 border-white shadow-lg"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}

          {/* Quick actions */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="sm"
              variant="ghost"
              className="bg-white/90 text-black hover:bg-white"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <img
              src={pin.creator.avatar}
              alt={pin.creator.name}
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1 mb-1">
                <span className="font-medium text-sm">{pin.creator.name}</span>
                {pin.creator.verified && (
                  <Star className="h-3 w-3 text-blue-500 fill-current" />
                )}
              </div>
              
              <h3 className="font-semibold text-base mb-2 line-clamp-2">
                {pin.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                {pin.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {pin.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs px-2 py-1">
                    #{tag}
                  </Badge>
                ))}
                {pin.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs px-2 py-1">
                    +{pin.tags.length - 3}
                  </Badge>
                )}
              </div>

              {/* Engagement stats */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {pin.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Shuffle className="h-3 w-3" />
                    {pin.repins}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" />
                    {pin.comments}
                  </span>
                </div>
                <span>{pin.timestamp.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Fashion Inspiration Hub
              </h1>
              
              <Tabs value={activeView} onValueChange={(value: any) => setActiveView(value)}>
                <TabsList className="bg-gray-100 dark:bg-gray-700">
                  <TabsTrigger value="feed" className="flex items-center gap-2">
                    <Grid3X3 className="h-4 w-4" />
                    Discover
                  </TabsTrigger>
                  <TabsTrigger value="boards" className="flex items-center gap-2">
                    <Layers className="h-4 w-4" />
                    Boards
                  </TabsTrigger>
                  <TabsTrigger value="trending" className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Trending
                  </TabsTrigger>
                  <TabsTrigger value="create" className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Create
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search fashion inspiration..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>

              {/* View mode switcher */}
              <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                <Button
                  variant={viewMode === 'masonry' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('masonry')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Layers className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'magazine' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('magazine')}
                >
                  <ImageIcon className="h-4 w-4" />
                </Button>
              </div>

              <Button onClick={() => setShowCreateModal(true)} className="bg-red-500 hover:bg-red-600">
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
            {/* Filters */}
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="outfit">Outfit Ideas</SelectItem>
                  <SelectItem value="color-palette">Color Palettes</SelectItem>
                  <SelectItem value="texture">Textures</SelectItem>
                  <SelectItem value="inspiration">Inspiration</SelectItem>
                  <SelectItem value="trend">Trends</SelectItem>
                  <SelectItem value="styling">Styling Tips</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Palette className="h-3 w-3 mr-1" />
                  Color Theory
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Seasonal
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Hot Right Now
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Crown className="h-3 w-3 mr-1" />
                  Premium
                </Badge>
              </div>

              <div className="ml-auto">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {boards.map((board) => (
                <Card key={board.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="relative">
                    <img
                      src={board.coverImage}
                      alt={board.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors rounded-t-lg" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <div className="text-sm font-medium">{board.pinCount} pins</div>
                      {board.collaborators > 0 && (
                        <div className="text-xs">{board.collaborators} collaborators</div>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      {board.isPublic ? (
                        <Globe className="h-4 w-4 text-white" />
                      ) : (
                        <Lock className="h-4 w-4 text-white" />
                      )}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1">{board.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{board.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {board.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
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