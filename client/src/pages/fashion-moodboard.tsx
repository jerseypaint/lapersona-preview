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
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMood, setSelectedMood] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);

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
    const matchesMood = selectedMood === 'all' || pin.mood === selectedMood;
    const matchesSeason = selectedSeason === 'all' || pin.season === selectedSeason;
    const matchesPremium = !showPremiumOnly || pin.isPremium;
    return matchesCategory && matchesSearch && matchesMood && matchesSeason && matchesPremium;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'trending':
        return b.likes - a.likes;
      case 'newest':
        return b.timestamp.getTime() - a.timestamp.getTime();
      case 'popular':
        return (b.likes + b.repins) - (a.likes + a.repins);
      default:
        return 0;
    }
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
    const aspectRatioClass = pin.aspectRatio === 'portrait' ? 'aspect-[4/5]' : 
                            pin.aspectRatio === 'landscape' ? 'aspect-[16/10]' : 
                            'aspect-square';

    return (
      <div className="group relative cursor-pointer">
        {/* Enhanced card container */}
        <div className="relative bg-white dark:bg-black border border-gray-50 dark:border-gray-900 hover:border-gray-100 dark:hover:border-gray-800 transition-all duration-700 overflow-hidden hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-white/5">
          
          {/* Image container with enhanced interactions */}
          <div className="relative overflow-hidden">
            <img
              src={pin.imageUrl}
              alt={pin.title}
              className={`w-full object-cover ${aspectRatioClass} transition-all duration-1000 group-hover:scale-[1.02]`}
            />
            
            {/* Enhanced overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
            
            {/* Top action bar */}
            <div className="absolute top-3 left-3 right-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100">
              <div className="flex gap-2">
                {pin.isPremium && (
                  <div className="bg-black/80 backdrop-blur-sm text-white text-xs font-medium px-2 py-1">
                    PREMIUM
                  </div>
                )}
                {pin.isVideo && (
                  <div className="bg-red-500/90 backdrop-blur-sm text-white text-xs font-medium px-2 py-1">
                    VIDEO
                  </div>
                )}
              </div>
              
              <button 
                className="w-9 h-9 bg-white/95 hover:bg-white text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200"
                onClick={() => handleLikePin(pin.id)}
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>

            {/* Enhanced color palette */}
            {pin.colors.length > 0 && (
              <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <div className="flex gap-1">
                    {pin.colors.slice(0, 4).map((color, index) => (
                      <div
                        key={index}
                        className="w-3 h-3 rounded-full border border-white/60"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                    {pin.colors.length > 4 && (
                      <div className="w-3 h-3 rounded-full bg-gray-300 border border-white/60 flex items-center justify-center">
                        <span className="text-[8px] text-gray-600 font-bold">+{pin.colors.length - 4}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Quick actions overlay */}
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
              <div className="flex gap-2">
                <button className="w-8 h-8 bg-white/95 text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200">
                  <BookmarkPlus className="h-3 w-3" />
                </button>
                <button className="w-8 h-8 bg-white/95 text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200">
                  <Share2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced content section */}
          <div className="p-5 space-y-4">
            {/* Enhanced title with mood indicator */}
            <div className="space-y-2">
              <h3 className="font-medium text-base leading-tight text-gray-900 dark:text-white line-clamp-2 tracking-tight hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                {pin.title}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-light uppercase tracking-wide">
                  {pin.mood}
                </span>
                <span className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></span>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-light uppercase tracking-wide">
                  {pin.season}
                </span>
              </div>
            </div>

            {/* Enhanced creator info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={pin.creator.avatar}
                    alt={pin.creator.name}
                    className="w-7 h-7 rounded-full ring-1 ring-gray-100 dark:ring-gray-800"
                  />
                  {pin.creator.verified && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-black">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {pin.creator.name}
                  </span>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {pin.category}
                  </div>
                </div>
              </div>
              
              <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Enhanced engagement stats */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-900">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1">
                  <Heart className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                    {pin.likes > 999 ? `${(pin.likes / 1000).toFixed(1)}k` : pin.likes}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                    {pin.comments}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Shuffle className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                    {pin.repins > 999 ? `${(pin.repins / 1000).toFixed(1)}k` : pin.repins}
                  </span>
                </div>
              </div>
              <span className="text-xs text-gray-400 font-light">
                {pin.timestamp.toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black relative">

      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.3) 1px, transparent 0)`,
        backgroundSize: '20px 20px'
      }}></div>
      {/* Minimalist Header */}
      <div className="bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-gray-100 dark:border-gray-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-black dark:bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white dark:bg-black rounded-full"></div>
                </div>
                <h1 className="text-xl font-light tracking-wide text-black dark:text-white">
                  FASHION INSPIRATION
                </h1>
              </div>
              
              <Tabs value={activeView} onValueChange={(value: any) => setActiveView(value)}>
                <TabsList className="bg-transparent border-0 gap-8">
                  <TabsTrigger 
                    value="feed" 
                    className="bg-transparent text-gray-600 dark:text-gray-400 data-[state=active]:bg-transparent data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=active]:shadow-none border-0 font-light tracking-wide uppercase text-sm hover:text-black dark:hover:text-white transition-colors"
                  >
                    Discover
                  </TabsTrigger>
                  <TabsTrigger 
                    value="boards" 
                    className="bg-transparent text-gray-600 dark:text-gray-400 data-[state=active]:bg-transparent data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=active]:shadow-none border-0 font-light tracking-wide uppercase text-sm hover:text-black dark:hover:text-white transition-colors"
                  >
                    Boards
                  </TabsTrigger>
                  <TabsTrigger 
                    value="trending" 
                    className="bg-transparent text-gray-600 dark:text-gray-400 data-[state=active]:bg-transparent data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=active]:shadow-none border-0 font-light tracking-wide uppercase text-sm hover:text-black dark:hover:text-white transition-colors"
                  >
                    Trending
                  </TabsTrigger>
                  <TabsTrigger 
                    value="create" 
                    className="bg-transparent text-gray-600 dark:text-gray-400 data-[state=active]:bg-transparent data-[state=active]:text-black dark:data-[state=active]:text-white data-[state=active]:shadow-none border-0 font-light tracking-wide uppercase text-sm hover:text-black dark:hover:text-white transition-colors"
                  >
                    Create
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex items-center gap-6">
              {/* Minimal Search */}
              <div className="relative">
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 bg-transparent border-0 border-b border-gray-200 dark:border-gray-800 rounded-none focus:border-black dark:focus:border-white transition-colors font-light"
                />
                <Search className="absolute right-0 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>

              {/* Clean View Switcher */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewMode('masonry')}
                  className={`p-2 transition-colors ${viewMode === 'masonry' ? 'text-black dark:text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${viewMode === 'grid' ? 'text-black dark:text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                  <Layers className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('magazine')}
                  className={`p-2 transition-colors ${viewMode === 'magazine' ? 'text-black dark:text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                  <ImageIcon className="h-4 w-4" />
                </button>
              </div>

              <button 
                onClick={() => setShowCreateModal(true)} 
                className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 text-sm font-light tracking-wide uppercase hover:bg-gray-900 dark:hover:bg-gray-100 transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-8 py-12">
        {activeView === 'feed' && (
          <div className="space-y-6">
            {/* Enhanced Filter Bar */}
            <div className="border-b border-gray-100 dark:border-gray-900 pb-8 mb-12">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-12">
                  <div className="relative">
                    <select
                      value={selectedCategory}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        toast({
                          title: "Category Filter Applied",
                          description: `Showing ${e.target.value === 'all' ? 'all categories' : e.target.value.replace('-', ' ')} pins`,
                        });
                      }}
                      className="w-52 bg-transparent border-0 border-b border-gray-200 dark:border-gray-800 rounded-none focus:border-black dark:focus:border-white font-light hover:border-gray-400 dark:hover:border-gray-600 transition-colors appearance-none cursor-pointer text-gray-900 dark:text-white"
                    >
                      <option value="all">All Categories</option>
                      <option value="outfit">Outfit Ideas</option>
                      <option value="color-palette">Color Palettes</option>
                      <option value="texture">Textures</option>
                      <option value="inspiration">Inspiration</option>
                      <option value="trend">Trends</option>
                      <option value="styling">Styling Tips</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>

                  <div className="relative">
                    <select
                      value={selectedMood}
                      onChange={(e) => {
                        setSelectedMood(e.target.value);
                        toast({
                          title: "Mood Filter Applied",
                          description: `Showing ${e.target.value === 'all' ? 'all moods' : e.target.value} mood pins`,
                        });
                      }}
                      className="w-40 bg-transparent border-0 border-b border-gray-200 dark:border-gray-800 rounded-none focus:border-black dark:focus:border-white font-light hover:border-gray-400 dark:hover:border-gray-600 transition-colors appearance-none cursor-pointer text-gray-900 dark:text-white"
                    >
                      <option value="all">All Moods</option>
                      <option value="serene">Serene</option>
                      <option value="energetic">Energetic</option>
                      <option value="romantic">Romantic</option>
                      <option value="bold">Bold</option>
                      <option value="nostalgic">Nostalgic</option>
                      <option value="sophisticated">Sophisticated</option>
                      <option value="dreamy">Dreamy</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>

                  <div className="relative">
                    <select
                      value={selectedSeason}
                      onChange={(e) => {
                        setSelectedSeason(e.target.value);
                        toast({
                          title: "Season Filter Applied",
                          description: `Showing ${e.target.value === 'all' ? 'all seasons' : e.target.value} season pins`,
                        });
                      }}
                      className="w-40 bg-transparent border-0 border-b border-gray-200 dark:border-gray-800 rounded-none focus:border-black dark:focus:border-white font-light hover:border-gray-400 dark:hover:border-gray-600 transition-colors appearance-none cursor-pointer text-gray-900 dark:text-white"
                    >
                      <option value="all">All Seasons</option>
                      <option value="spring">Spring</option>
                      <option value="summer">Summer</option>
                      <option value="autumn">Autumn</option>
                      <option value="winter">Winter</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        toast({
                          title: "Sort Applied",
                          description: `Pins sorted by ${e.target.value}`,
                        });
                      }}
                      className="w-40 bg-transparent border-0 border-b border-gray-200 dark:border-gray-800 rounded-none focus:border-black dark:focus:border-white font-light hover:border-gray-400 dark:hover:border-gray-600 transition-colors appearance-none cursor-pointer text-gray-900 dark:text-white"
                    >
                      <option value="trending">Trending</option>
                      <option value="newest">Newest</option>
                      <option value="popular">Most Popular</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                  
                  <span className="text-sm font-light text-gray-500 dark:text-gray-400">
                    {filteredPins.length} pins found
                  </span>
                </div>
              </div>

              {/* Quick filter tags */}
              <div className="flex items-center gap-6">
                <button 
                  className={`text-sm font-light tracking-wide transition-all duration-300 uppercase pb-1 ${
                    selectedCategory === 'color-palette' 
                      ? 'text-black dark:text-white border-b-2 border-black dark:border-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border-b-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedCategory(selectedCategory === 'color-palette' ? 'all' : 'color-palette');
                    toast({
                      title: selectedCategory === 'color-palette' ? "Filter Cleared" : "Color Theory Filter Applied",
                      description: selectedCategory === 'color-palette' ? "Showing all categories" : "Showing color palette pins only",
                    });
                  }}
                >
                  Color Theory
                </button>
                <button 
                  className={`text-sm font-light tracking-wide transition-all duration-300 uppercase pb-1 ${
                    selectedMood === 'serene' 
                      ? 'text-black dark:text-white border-b-2 border-black dark:border-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border-b-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedMood(selectedMood === 'serene' ? 'all' : 'serene');
                    toast({
                      title: selectedMood === 'serene' ? "Filter Cleared" : "Minimal Filter Applied",
                      description: selectedMood === 'serene' ? "Showing all moods" : "Showing serene/minimal mood pins",
                    });
                  }}
                >
                  Minimal
                </button>
                <button 
                  className={`text-sm font-light tracking-wide transition-all duration-300 uppercase pb-1 ${
                    selectedSeason === 'autumn' 
                      ? 'text-black dark:text-white border-b-2 border-black dark:border-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border-b-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSelectedSeason(selectedSeason === 'autumn' ? 'all' : 'autumn');
                    toast({
                      title: selectedSeason === 'autumn' ? "Filter Cleared" : "Autumn Filter Applied",
                      description: selectedSeason === 'autumn' ? "Showing all seasons" : "Showing autumn season pins",
                    });
                  }}
                >
                  Autumn
                </button>
                <button 
                  className={`text-sm font-light tracking-wide transition-all duration-300 uppercase pb-1 ${
                    sortBy === 'trending' 
                      ? 'text-black dark:text-white border-b-2 border-black dark:border-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border-b-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setSortBy('trending');
                    toast({
                      title: "Trending Sort Applied",
                      description: "Showing most trending pins first",
                    });
                  }}
                >
                  Trending
                </button>
                <button 
                  className={`text-sm font-light tracking-wide transition-all duration-300 uppercase pb-1 ${
                    showPremiumOnly 
                      ? 'text-black dark:text-white border-b-2 border-black dark:border-white' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border-b-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => {
                    setShowPremiumOnly(!showPremiumOnly);
                    toast({
                      title: showPremiumOnly ? "Premium Filter Removed" : "Premium Filter Applied",
                      description: showPremiumOnly ? "Showing all pins" : "Showing premium pins only",
                    });
                  }}
                >
                  Premium Only
                </button>
              </div>
            </div>

            {/* Enhanced Pins Grid */}
            <div className={`relative ${
              viewMode === 'masonry' ? 'columns-2 md:columns-3 lg:columns-4 xl:columns-6 gap-8' : ''
            } ${
              viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8' : ''
            } ${
              viewMode === 'magazine' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12' : ''
            }`}>
              {filteredPins.map((pin, index) => (
                <div 
                  key={pin.id} 
                  className={`${viewMode === 'masonry' ? 'mb-8 break-inside-avoid' : ''} transform transition-all duration-500 hover:scale-[1.02]`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: 'fadeInUp 0.6s ease-out forwards'
                  }}
                >
                  <PinCard pin={pin} />
                </div>
              ))}
            </div>

            {/* Load More Section */}
            <div className="mt-16 text-center">
              <button className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 text-sm font-light tracking-wider uppercase hover:bg-gray-900 dark:hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                Load More Inspiration
              </button>
              <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 font-light tracking-wide uppercase">
                Scroll for endless inspiration
              </p>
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
          <div className="space-y-16">
            {/* Hero trending section */}
            <div className="text-center space-y-6">
              <div className="space-y-3">
                <h2 className="text-4xl font-light tracking-wide text-black dark:text-white">
                  TRENDING NOW
                </h2>
                <p className="text-gray-500 dark:text-gray-400 font-light max-w-2xl mx-auto">
                  Discover the latest fashion movements and aesthetic directions shaping the industry
                </p>
              </div>
              
              {/* Live trend indicator */}
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-light tracking-wider uppercase text-gray-500 dark:text-gray-400">
                  Live Updates
                </span>
              </div>
            </div>

            {/* Enhanced trending categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Minimalist Core', posts: '12.4K', growth: '+45%', description: 'Clean lines and essential pieces' },
                { name: 'Sunset Palettes', posts: '8.7K', growth: '+67%', description: 'Warm tones and golden hour vibes' },
                { name: 'Y2K Revival', posts: '15.2K', growth: '+34%', description: 'Futuristic nostalgia returns' },
                { name: 'Cottagecore', posts: '6.9K', growth: '+28%', description: 'Romantic rural aesthetics' }
              ].map((trend, index) => (
                <div 
                  key={trend.name} 
                  className="group cursor-pointer border border-gray-100 dark:border-gray-900 hover:border-gray-200 dark:hover:border-gray-800 transition-all duration-500 hover:shadow-xl p-8"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: 'fadeInUp 0.8s ease-out forwards'
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 bg-black dark:bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <TrendingUp className="h-4 w-4 text-white dark:text-black" />
                      </div>
                      <span className="text-xs font-light tracking-wider uppercase text-green-600 dark:text-green-400">
                        {trend.growth}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-medium text-lg tracking-tight text-black dark:text-white group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                        {trend.name}
                      </h3>
                      <p className="text-sm font-light text-gray-500 dark:text-gray-400 leading-relaxed">
                        {trend.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-900">
                      <span className="text-xs font-light text-gray-600 dark:text-gray-400">
                        {trend.posts} pins
                      </span>
                      <button className="text-xs font-light tracking-wider uppercase text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
                        Explore
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Featured trending content */}
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-light tracking-wide text-black dark:text-white">
                  MOST INFLUENTIAL PINS
                </h3>
                <button className="text-sm font-light tracking-wider uppercase text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                  View All
                </button>
              </div>
              
              <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-6 gap-8">
                {filteredPins.slice(0, 12).map((pin, index) => (
                  <div 
                    key={pin.id} 
                    className="mb-8 break-inside-avoid"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: 'fadeInUp 0.6s ease-out forwards'
                    }}
                  >
                    <PinCard pin={pin} />
                  </div>
                ))}
              </div>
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