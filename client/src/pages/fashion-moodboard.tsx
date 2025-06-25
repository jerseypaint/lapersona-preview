import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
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
  stats: {
    likes: number;
    saves: number;
    views: number;
  };
  category: string;
  mood: string;
  season: string;
  colors: string[];
  trending: boolean;
  premium: boolean;
}

export default function FashionMoodboard() {
  const { toast } = useToast();
  
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMood, setSelectedMood] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('masonry');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  // Sample data
  const samplePins: MoodboardPin[] = [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      title: 'Minimalist Autumn Look',
      description: 'Effortless neutral tones perfect for fall layering',
      tags: ['minimalist', 'autumn', 'layering', 'neutral'],
      creator: { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face', verified: true },
      stats: { likes: 2847, saves: 1203, views: 15672 },
      category: 'outfit',
      mood: 'serene',
      season: 'autumn',
      colors: ['#F5F5DC', '#8B7355', '#2F4F4F'],
      trending: true,
      premium: false
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop',
      title: 'Sunset Color Palette',
      description: 'Warm oranges and pinks inspired by golden hour',
      tags: ['color-palette', 'sunset', 'warm', 'golden-hour'],
      creator: { name: 'Maya Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face', verified: true },
      stats: { likes: 3921, saves: 2156, views: 22834 },
      category: 'color-palette',
      mood: 'energetic',
      season: 'summer',
      colors: ['#FF6B35', '#F7931E', '#FFD23F'],
      trending: true,
      premium: true
    },
    {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=700&fit=crop',
      title: 'Romantic Evening Style',
      description: 'Flowing fabrics and delicate details for special occasions',
      tags: ['romantic', 'evening', 'flowing', 'delicate'],
      creator: { name: 'Emma Thompson', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face', verified: false },
      stats: { likes: 1654, saves: 892, views: 8934 },
      category: 'outfit',
      mood: 'romantic',
      season: 'spring',
      colors: ['#FFB6C1', '#FFC0CB', '#E6E6FA'],
      trending: false,
      premium: false
    },
    {
      id: '4',
      imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=550&fit=crop',
      title: 'Bold Statement Pieces',
      description: 'Make an impact with striking patterns and colors',
      tags: ['bold', 'statement', 'patterns', 'impact'],
      creator: { name: 'Alex Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face', verified: true },
      stats: { likes: 2234, saves: 1567, views: 12456 },
      category: 'styling',
      mood: 'bold',
      season: 'winter',
      colors: ['#FF0000', '#000000', '#FFFFFF'],
      trending: true,
      premium: false
    },
    {
      id: '5',
      imageUrl: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=400&h=600&fit=crop',
      title: 'Textured Layers',
      description: 'Mix of knits, wool, and cotton for depth and interest',
      tags: ['texture', 'layers', 'knits', 'wool'],
      creator: { name: 'Olivia Park', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face', verified: true },
      stats: { likes: 1876, saves: 943, views: 9876 },
      category: 'texture',
      mood: 'sophisticated',
      season: 'autumn',
      colors: ['#8B4513', '#D2B48C', '#F5DEB3'],
      trending: false,
      premium: true
    },
    {
      id: '6',
      imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=650&fit=crop',
      title: 'Spring Awakening',
      description: 'Fresh florals and pastels celebrating new beginnings',
      tags: ['spring', 'florals', 'pastels', 'fresh'],
      creator: { name: 'Luna Martinez', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face', verified: true },
      stats: { likes: 3456, saves: 2234, views: 18765 },
      category: 'inspiration',
      mood: 'dreamy',
      season: 'spring',
      colors: ['#98FB98', '#FFB6C1', '#E0E6FF'],
      trending: true,
      premium: false
    }
  ];

  // Quick filter options
  const quickFilters = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'premium', label: 'Premium', icon: Crown },
    { id: 'verified', label: 'Verified Creators', icon: Star },
    { id: 'colors', label: 'Color Rich', icon: Palette },
    { id: 'new', label: 'Fresh Pins', icon: Sparkles },
    { id: 'popular', label: 'Most Saved', icon: Heart }
  ];

  // Filter and search logic
  const filteredPins = samplePins.filter(pin => {
    const matchesSearch = searchQuery === '' || 
      pin.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || pin.category === selectedCategory;
    const matchesMood = selectedMood === 'all' || pin.mood === selectedMood;
    const matchesSeason = selectedSeason === 'all' || pin.season === selectedSeason;
    
    const matchesQuickFilters = activeFilters.length === 0 || activeFilters.every(filter => {
      switch(filter) {
        case 'trending': return pin.trending;
        case 'premium': return pin.premium;
        case 'verified': return pin.creator.verified;
        case 'colors': return pin.colors.length > 2;
        case 'new': return pin.stats.views < 10000;
        case 'popular': return pin.stats.saves > 1000;
        default: return true;
      }
    });

    return matchesSearch && matchesCategory && matchesMood && matchesSeason && matchesQuickFilters;
  });

  // Sort pins
  const sortedPins = [...filteredPins].sort((a, b) => {
    switch(sortBy) {
      case 'trending': return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case 'newest': return b.stats.views - a.stats.views;
      case 'popular': return b.stats.saves - a.stats.saves;
      default: return 0;
    }
  });

  // Handle quick filter toggle
  const handleQuickFilter = (filterId: string) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
    
    const filter = quickFilters.find(f => f.id === filterId);
    toast({
      title: activeFilters.includes(filterId) ? "Filter Removed" : "Filter Applied",
      description: `${filter?.label} filter ${activeFilters.includes(filterId) ? 'removed' : 'applied'}`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Fashion Moodboard</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Discover, create, and share your fashion inspiration with our curated collection of style pins
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="discover" className="w-full">
          <TabsList className="mb-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <TabsTrigger value="discover" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="create" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Pin
            </TabsTrigger>
            <TabsTrigger value="trending" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Trending
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-6">
            {/* Filter Controls */}
            <Card className="p-6">
              {/* Search and View Toggle */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Search pins..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {sortedPins.length} pins
                  </span>
                  <Button
                    onClick={() => setViewMode(viewMode === 'grid' ? 'masonry' : 'grid')}
                    variant="outline"
                    size="sm"
                  >
                    <Grid3X3 className="w-4 h-4 mr-2" />
                    {viewMode === 'grid' ? 'Masonry' : 'Grid'}
                  </Button>
                </div>
              </div>

              {/* Filter Dropdowns */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      toast({
                        title: "Category Filter Applied",
                        description: `Showing ${e.target.value === 'all' ? 'all categories' : e.target.value.replace('-', ' ')}`,
                      });
                    }}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  >
                    <option value="all">All Categories</option>
                    <option value="outfit">Outfit Ideas</option>
                    <option value="color-palette">Color Palettes</option>
                    <option value="texture">Textures</option>
                    <option value="inspiration">Inspiration</option>
                    <option value="trend">Trends</option>
                    <option value="styling">Styling Tips</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Mood</label>
                  <select
                    value={selectedMood}
                    onChange={(e) => {
                      setSelectedMood(e.target.value);
                      toast({
                        title: "Mood Filter Applied",
                        description: `Showing ${e.target.value === 'all' ? 'all moods' : e.target.value} vibes`,
                      });
                    }}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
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
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Season</label>
                  <select
                    value={selectedSeason}
                    onChange={(e) => {
                      setSelectedSeason(e.target.value);
                      toast({
                        title: "Season Filter Applied",
                        description: `Filtered for ${e.target.value === 'all' ? 'all seasons' : e.target.value}`,
                      });
                    }}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  >
                    <option value="all">All Seasons</option>
                    <option value="spring">Spring</option>
                    <option value="summer">Summer</option>
                    <option value="autumn">Autumn</option>
                    <option value="winter">Winter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      toast({
                        title: "Sort Applied",
                        description: `Pins sorted by ${e.target.value}`,
                      });
                    }}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  >
                    <option value="trending">Trending</option>
                    <option value="newest">Newest</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
              </div>

              {/* Quick Filter Tags */}
              <div className="flex flex-wrap gap-2">
                {quickFilters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickFilter(filter.id)}
                    className={`transition-all ${
                      activeFilters.includes(filter.id)
                        ? 'bg-black text-white border-black hover:bg-gray-800'
                        : 'hover:border-gray-300'
                    }`}
                  >
                    <filter.icon className="w-4 h-4 mr-1.5" />
                    {filter.label}
                  </Button>
                ))}
              </div>
            </Card>

            {/* Pins Grid */}
            <div className={`grid gap-4 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'columns-1 md:columns-2 lg:columns-3 xl:columns-4'
            }`}>
              {sortedPins.map((pin) => (
                <Card key={pin.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 break-inside-avoid mb-4">
                  <div className="relative">
                    <img
                      src={pin.imageUrl}
                      alt={pin.title}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Overlay with actions */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="secondary" className="bg-white/90 text-black hover:bg-white">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="bg-white/90 text-black hover:bg-white">
                          <BookmarkPlus className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="secondary" className="bg-white/90 text-black hover:bg-white">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-2 right-2 flex gap-1">
                      {pin.trending && (
                        <Badge className="bg-red-500 text-white">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                      {pin.premium && (
                        <Badge className="bg-yellow-500 text-black">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>

                    {/* Color palette */}
                    <div className="absolute bottom-2 left-2 flex gap-1">
                      {pin.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-4 h-4 rounded-full border border-white/50"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{pin.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                      {pin.description}
                    </p>
                    
                    {/* Creator info */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={pin.creator.avatar}
                          alt={pin.creator.name}
                          className="w-6 h-6 rounded-full"
                        />
                        <span className="text-sm font-medium">{pin.creator.name}</span>
                        {pin.creator.verified && (
                          <Star className="w-3 h-3 text-blue-500 fill-current" />
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {pin.stats.likes.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookmarkPlus className="w-4 h-4" />
                          {pin.stats.saves.toLocaleString()}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {pin.stats.views.toLocaleString()}
                      </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {pin.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedPins.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No pins found</h3>
                <p className="text-gray-500">Try adjusting your filters or search terms</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="create" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Create New Pin</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Pin Title</Label>
                  <Input id="title" placeholder="Enter a catchy title for your pin" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your fashion inspiration..." />
                </div>
                <div>
                  <Label htmlFor="tags">Tags</Label>
                  <Input id="tags" placeholder="fashion, style, outfit, etc. (separated by commas)" />
                </div>
                <Button className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Pin
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trending" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {samplePins.filter(pin => pin.trending).map((pin) => (
                <Card key={pin.id} className="group overflow-hidden hover:shadow-lg transition-all">
                  <div className="relative">
                    <img
                      src={pin.imageUrl}
                      alt={pin.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{pin.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {pin.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{pin.stats.likes.toLocaleString()} likes</span>
                      <span>{pin.stats.saves.toLocaleString()} saves</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}