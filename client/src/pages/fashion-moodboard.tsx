import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Plus, Search, Heart, BookmarkPlus, Share2, Download, Eye, 
  Grid3X3, Palette, Sparkles, TrendingUp, Users, Filter,
  Camera, Wand2, Layers, Shuffle, Star, Crown,
  Zap, Target, Globe, Lock, Image as ImageIcon, Video,
  Tag, MessageCircle, ChevronDown, MoreHorizontal, Copy,
  PaintBucket, Scissors, Ruler, Lightbulb, Music, Settings,
  Bell, Bookmark, Upload, Edit, Trash2, Archive, Save,
  Share, MousePointer, Move, RotateCcw, ZoomIn, ZoomOut,
  Maximize2, Minimize2, RefreshCw, Play, Pause, Volume2,
  VolumeX, SkipBack, SkipForward, Repeat, List,
  Grid, Columns, Layout, Crop, Contrast,
  Chrome, ExternalLink, Link,
  Facebook, Twitter, Instagram, Youtube, 
  Slack, Mail, Phone, MapPin, Calendar, Clock,
  Timer, Watch, Hourglass, ArrowUp,
  ArrowDown, ArrowLeft, ArrowRight, ChevronUp, ChevronLeft,
  ChevronRight, ChevronsUp, ChevronsDown, ChevronsLeft,
  ChevronsRight, CornerDownLeft, CornerDownRight, CornerUpLeft,
  CornerUpRight, Crosshair, Maximize, Minimize, Square,
  Circle, Triangle, Hexagon, Octagon, Pentagon, Diamond,
  Hash, AtSign, Percent, Euro, BarChart3
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Enhanced interfaces with collage-specific features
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
    followers: number;
    level: 'amateur' | 'pro' | 'expert' | 'influencer';
  };
  stats: {
    likes: number;
    saves: number;
    views: number;
    shares: number;
    comments: number;
  };
  category: string;
  mood: string;
  season: string;
  colors: string[];
  trending: boolean;
  premium: boolean;
  featured: boolean;
  collageData: {
    width: number;
    height: number;
    rotation: number;
    zIndex: number;
    opacity: number;
    borderRadius: number;
    shadowIntensity: number;
    aspectRatio: number;
  };
  metadata: {
    source: string;
    dateAdded: Date;
    style: string[];
    themes: string[];
    inspiration: string;
    difficulty: 'easy' | 'medium' | 'hard' | 'expert';
    timeToCreate: string;
    materials: string[];
    techniques: string[];
  };
  engagement: {
    averageViewTime: number;
    clickThroughRate: number;
    saveRate: number;
    shareRate: number;
    engagementScore: number;
  };
  collections: string[];
  relatedPins: string[];
  aiTags: string[];
  colorPalette: {
    dominant: string;
    accent: string;
    background: string;
    text: string;
    vibrant: string[];
    muted: string[];
  };
}

interface Collection {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  pinCount: number;
  privacy: 'public' | 'private' | 'followers';
  collaborators: string[];
  tags: string[];
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

interface CollageLayout {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  gridPattern: string;
  popularity: number;
  difficulty: 'easy' | 'medium' | 'hard';
  pins: {
    position: { x: number; y: number };
    size: { width: number; height: number };
    rotation: number;
    zIndex: number;
  }[];
}

interface TrendingTheme {
  id: string;
  name: string;
  description: string;
  hashtag: string;
  pinCount: number;
  growthRate: number;
  relatedThemes: string[];
  colorScheme: string[];
  examples: string[];
}

export default function FashionMoodboard() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMood, setSelectedMood] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'masonry' | 'grid' | 'collage' | 'magazine'>('collage');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedPins, setSelectedPins] = useState<string[]>([]);
  const [isCollageMode, setIsCollageMode] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showTrendsModal, setShowTrendsModal] = useState(false);
  const [selectedLayout, setSelectedLayout] = useState<string>('dynamic');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [liveStats, setLiveStats] = useState({
    totalPins: 2847563,
    dailyUploads: 15234,
    activeMoodboards: 89234,
    trendingTags: 156
  });

  // Refs for collage functionality
  const collageRef = useRef<HTMLDivElement>(null);
  const draggedPin = useRef<string | null>(null);

  // Real-time stats simulation
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLiveStats(prev => ({
          totalPins: prev.totalPins + Math.floor(Math.random() * 50),
          dailyUploads: prev.dailyUploads + Math.floor(Math.random() * 20),
          activeMoodboards: prev.activeMoodboards + Math.floor(Math.random() * 100),
          trendingTags: prev.trendingTags + Math.floor(Math.random() * 5)
        }));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Enhanced sample data with collage properties
  const enhancedPins: MoodboardPin[] = [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
      title: 'Minimalist Autumn Capsule Collection',
      description: 'Effortless neutral tones perfect for fall layering with sustainable materials and timeless silhouettes',
      tags: ['minimalist', 'autumn', 'layering', 'neutral', 'sustainable', 'capsule'],
      creator: { 
        name: 'Sarah Chen', 
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face', 
        verified: true,
        followers: 45600,
        level: 'expert'
      },
      stats: { likes: 12847, saves: 8203, views: 156724, shares: 2341, comments: 892 },
      category: 'outfit',
      mood: 'serene',
      season: 'autumn',
      colors: ['#F5F5DC', '#8B7355', '#2F4F4F', '#D2B48C', '#556B2F'],
      trending: true,
      premium: false,
      featured: true,
      collageData: {
        width: 280,
        height: 420,
        rotation: -3,
        zIndex: 5,
        opacity: 0.95,
        borderRadius: 12,
        shadowIntensity: 8,
        aspectRatio: 0.67
      },
      metadata: {
        source: 'Original Creation',
        dateAdded: new Date('2024-01-15'),
        style: ['minimalist', 'scandinavian', 'sustainable'],
        themes: ['eco-friendly', 'timeless', 'versatile'],
        inspiration: 'Nordic fashion philosophy and autumn landscapes',
        difficulty: 'medium',
        timeToCreate: '2-3 hours',
        materials: ['organic cotton', 'wool', 'linen'],
        techniques: ['layering', 'color blocking', 'proportions']
      },
      engagement: {
        averageViewTime: 45.6,
        clickThroughRate: 12.4,
        saveRate: 52.1,
        shareRate: 14.9,
        engagementScore: 89.2
      },
      collections: ['Autumn Essentials', 'Sustainable Style', 'Minimalist Wardrobe'],
      relatedPins: ['2', '5', '8'],
      aiTags: ['earth-tones', 'cozy-chic', 'layered-textures', 'natural-fibers'],
      colorPalette: {
        dominant: '#8B7355',
        accent: '#F5F5DC',
        background: '#2F4F4F',
        text: '#FFFFFF',
        vibrant: ['#D2B48C', '#556B2F'],
        muted: ['#F5F5DC', '#8B7355', '#2F4F4F']
      }
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop',
      title: 'Golden Hour Color Psychology Palette',
      description: 'Warm oranges and pinks inspired by golden hour magic, perfect for creating energetic and optimistic mood boards',
      tags: ['color-palette', 'sunset', 'warm', 'golden-hour', 'psychology', 'energy'],
      creator: { 
        name: 'Maya Rodriguez', 
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face', 
        verified: true,
        followers: 89200,
        level: 'influencer'
      },
      stats: { likes: 18921, saves: 12156, views: 228347, shares: 4567, comments: 1234 },
      category: 'color-palette',
      mood: 'energetic',
      season: 'summer',
      colors: ['#FF6B35', '#F7931E', '#FFD23F', '#FF8C42', '#FFA726'],
      trending: true,
      premium: true,
      featured: true,
      collageData: {
        width: 320,
        height: 240,
        rotation: 2,
        zIndex: 8,
        opacity: 1.0,
        borderRadius: 8,
        shadowIntensity: 12,
        aspectRatio: 1.33
      },
      metadata: {
        source: 'Color Theory Study',
        dateAdded: new Date('2024-01-20'),
        style: ['vibrant', 'warm', 'energetic'],
        themes: ['sunset', 'optimism', 'creativity'],
        inspiration: 'Golden hour photography and color psychology research',
        difficulty: 'easy',
        timeToCreate: '30 minutes',
        materials: ['digital tools', 'color wheel'],
        techniques: ['color harmony', 'gradient blending', 'psychological impact']
      },
      engagement: {
        averageViewTime: 67.8,
        clickThroughRate: 18.9,
        saveRate: 64.3,
        shareRate: 19.7,
        engagementScore: 94.7
      },
      collections: ['Color Inspiration', 'Sunset Vibes', 'Warm Palettes'],
      relatedPins: ['1', '3', '6'],
      aiTags: ['warm-tones', 'sunset-inspired', 'energizing-colors', 'optimistic-palette'],
      colorPalette: {
        dominant: '#FF6B35',
        accent: '#FFD23F',
        background: '#F7931E',
        text: '#FFFFFF',
        vibrant: ['#FF6B35', '#F7931E', '#FFD23F', '#FF8C42'],
        muted: ['#FFA726', '#FFB74D']
      }
    },
    {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=700&fit=crop',
      title: 'Romantic Evening Ethereal Styling',
      description: 'Flowing fabrics and delicate details for special occasions, combining modern romance with timeless elegance',
      tags: ['romantic', 'evening', 'flowing', 'delicate', 'ethereal', 'elegant'],
      creator: { 
        name: 'Emma Thompson', 
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face', 
        verified: false,
        followers: 12400,
        level: 'pro'
      },
      stats: { likes: 9654, saves: 5892, views: 89347, shares: 1876, comments: 567 },
      category: 'outfit',
      mood: 'romantic',
      season: 'spring',
      colors: ['#FFB6C1', '#FFC0CB', '#E6E6FA', '#F0E68C', '#DDA0DD'],
      trending: false,
      premium: false,
      featured: false,
      collageData: {
        width: 240,
        height: 360,
        rotation: 1,
        zIndex: 3,
        opacity: 0.9,
        borderRadius: 16,
        shadowIntensity: 6,
        aspectRatio: 0.67
      },
      metadata: {
        source: 'Fashion Editorial',
        dateAdded: new Date('2024-01-18'),
        style: ['romantic', 'feminine', 'elegant'],
        themes: ['special-occasions', 'date-night', 'ethereal'],
        inspiration: 'Romantic poetry and impressionist paintings',
        difficulty: 'hard',
        timeToCreate: '4-5 hours',
        materials: ['silk', 'chiffon', 'lace', 'pearls'],
        techniques: ['draping', 'layering', 'accessorizing']
      },
      engagement: {
        averageViewTime: 52.3,
        clickThroughRate: 9.8,
        saveRate: 61.0,
        shareRate: 19.4,
        engagementScore: 82.5
      },
      collections: ['Romantic Looks', 'Evening Wear', 'Special Occasions'],
      relatedPins: ['4', '7', '9'],
      aiTags: ['feminine-style', 'soft-colors', 'flowing-silhouettes', 'delicate-details'],
      colorPalette: {
        dominant: '#FFB6C1',
        accent: '#E6E6FA',
        background: '#FFC0CB',
        text: '#8B008B',
        vibrant: ['#FFB6C1', '#FFC0CB', '#DDA0DD'],
        muted: ['#E6E6FA', '#F0E68C']
      }
    },
    {
      id: '4',
      imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=550&fit=crop',
      title: 'Bold Statement Power Dressing',
      description: 'Make an impact with striking patterns and colors that command attention and exude confidence',
      tags: ['bold', 'statement', 'patterns', 'impact', 'power-dressing', 'confident'],
      creator: { 
        name: 'Alex Kim', 
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face', 
        verified: true,
        followers: 67800,
        level: 'expert'
      },
      stats: { likes: 15234, saves: 9567, views: 124567, shares: 3456, comments: 1089 },
      category: 'styling',
      mood: 'bold',
      season: 'winter',
      colors: ['#FF0000', '#000000', '#FFFFFF', '#FFD700', '#8B0000'],
      trending: true,
      premium: false,
      featured: true,
      collageData: {
        width: 300,
        height: 400,
        rotation: -1,
        zIndex: 7,
        opacity: 1.0,
        borderRadius: 6,
        shadowIntensity: 10,
        aspectRatio: 0.75
      },
      metadata: {
        source: 'Street Style Photography',
        dateAdded: new Date('2024-01-22'),
        style: ['bold', 'edgy', 'powerful'],
        themes: ['confidence', 'leadership', 'impact'],
        inspiration: 'Power dressing movement and modern feminism',
        difficulty: 'expert',
        timeToCreate: '3-4 hours',
        materials: ['structured fabrics', 'bold accessories', 'statement pieces'],
        techniques: ['color blocking', 'pattern mixing', 'proportion play']
      },
      engagement: {
        averageViewTime: 41.7,
        clickThroughRate: 15.6,
        saveRate: 62.8,
        shareRate: 22.7,
        engagementScore: 91.3
      },
      collections: ['Power Dressing', 'Bold Statements', 'Winter Confidence'],
      relatedPins: ['2', '6', '10'],
      aiTags: ['power-dressing', 'bold-colors', 'statement-pieces', 'confident-style'],
      colorPalette: {
        dominant: '#FF0000',
        accent: '#FFD700',
        background: '#000000',
        text: '#FFFFFF',
        vibrant: ['#FF0000', '#FFD700'],
        muted: ['#8B0000', '#FFFFFF', '#000000']
      }
    },
    {
      id: '5',
      imageUrl: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=400&h=600&fit=crop',
      title: 'Textured Layers Artisan Collection',
      description: 'Mix of knits, wool, and cotton for depth and interest, celebrating craftsmanship and tactile beauty',
      tags: ['texture', 'layers', 'knits', 'wool', 'artisan', 'craftsmanship'],
      creator: { 
        name: 'Olivia Park', 
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face', 
        verified: true,
        followers: 34700,
        level: 'pro'
      },
      stats: { likes: 8876, saves: 6943, views: 98765, shares: 2134, comments: 678 },
      category: 'texture',
      mood: 'sophisticated',
      season: 'autumn',
      colors: ['#8B4513', '#D2B48C', '#F5DEB3', '#CD853F', '#A0522D'],
      trending: false,
      premium: true,
      featured: false,
      collageData: {
        width: 260,
        height: 390,
        rotation: 4,
        zIndex: 4,
        opacity: 0.92,
        borderRadius: 10,
        shadowIntensity: 7,
        aspectRatio: 0.67
      },
      metadata: {
        source: 'Artisan Showcase',
        dateAdded: new Date('2024-01-17'),
        style: ['textured', 'artisanal', 'sophisticated'],
        themes: ['craftsmanship', 'natural-materials', 'comfort'],
        inspiration: 'Traditional textile arts and modern comfort',
        difficulty: 'medium',
        timeToCreate: '2-3 hours',
        materials: ['hand-knit wool', 'organic cotton', 'linen blends'],
        techniques: ['texture mixing', 'layering', 'tactile styling']
      },
      engagement: {
        averageViewTime: 58.9,
        clickThroughRate: 11.2,
        saveRate: 78.3,
        shareRate: 24.0,
        engagementScore: 87.6
      },
      collections: ['Texture Focus', 'Artisan Pieces', 'Autumn Textures'],
      relatedPins: ['1', '8', '11'],
      aiTags: ['textured-fabrics', 'layered-styling', 'cozy-chic', 'artisanal-quality'],
      colorPalette: {
        dominant: '#8B4513',
        accent: '#F5DEB3',
        background: '#D2B48C',
        text: '#FFFFFF',
        vibrant: ['#CD853F', '#A0522D'],
        muted: ['#8B4513', '#D2B48C', '#F5DEB3']
      }
    },
    {
      id: '6',
      imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=650&fit=crop',
      title: 'Spring Awakening Botanical Dreams',
      description: 'Fresh florals and pastels celebrating new beginnings with nature-inspired prints and organic shapes',
      tags: ['spring', 'florals', 'pastels', 'fresh', 'botanical', 'nature-inspired'],
      creator: { 
        name: 'Luna Martinez', 
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face', 
        verified: true,
        followers: 78900,
        level: 'influencer'
      },
      stats: { likes: 21456, saves: 14234, views: 187650, shares: 5678, comments: 1567 },
      category: 'inspiration',
      mood: 'dreamy',
      season: 'spring',
      colors: ['#98FB98', '#FFB6C1', '#E0E6FF', '#F0FFF0', '#E6E6FA'],
      trending: true,
      premium: false,
      featured: true,
      collageData: {
        width: 340,
        height: 510,
        rotation: -2,
        zIndex: 6,
        opacity: 0.98,
        borderRadius: 14,
        shadowIntensity: 9,
        aspectRatio: 0.67
      },
      metadata: {
        source: 'Nature Photography',
        dateAdded: new Date('2024-01-25'),
        style: ['botanical', 'dreamy', 'fresh'],
        themes: ['renewal', 'growth', 'optimism'],
        inspiration: 'Spring gardens and botanical illustrations',
        difficulty: 'easy',
        timeToCreate: '1-2 hours',
        materials: ['floral prints', 'pastel colors', 'natural textures'],
        techniques: ['color coordination', 'print mixing', 'seasonal styling']
      },
      engagement: {
        averageViewTime: 72.4,
        clickThroughRate: 21.3,
        saveRate: 66.3,
        shareRate: 30.2,
        engagementScore: 96.8
      },
      collections: ['Spring Refresh', 'Floral Dreams', 'Pastel Paradise'],
      relatedPins: ['3', '7', '12'],
      aiTags: ['spring-fashion', 'floral-prints', 'pastel-colors', 'nature-inspired'],
      colorPalette: {
        dominant: '#98FB98',
        accent: '#FFB6C1',
        background: '#F0FFF0',
        text: '#228B22',
        vibrant: ['#98FB98', '#FFB6C1', '#E0E6FF'],
        muted: ['#F0FFF0', '#E6E6FA']
      }
    }
  ];

  // Collage layouts data
  const collageLayouts: CollageLayout[] = [
    {
      id: 'dynamic',
      name: 'Dynamic Scatter',
      description: 'Organic, Pinterest-style layout with varying sizes',
      thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop',
      gridPattern: 'organic',
      popularity: 94,
      difficulty: 'easy',
      pins: []
    },
    {
      id: 'magazine',
      name: 'Magazine Editorial',
      description: 'Clean, structured layout like fashion magazines',
      thumbnail: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=200&h=150&fit=crop',
      gridPattern: 'structured',
      popularity: 87,
      difficulty: 'medium',
      pins: []
    },
    {
      id: 'mosaic',
      name: 'Artistic Mosaic',
      description: 'Creative, overlapping arrangement with artistic flair',
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=200&h=150&fit=crop',
      gridPattern: 'mosaic',
      popularity: 76,
      difficulty: 'hard',
      pins: []
    }
  ];

  // Trending themes data
  const trendingThemes: TrendingTheme[] = [
    {
      id: 'sustainable-fashion',
      name: 'Sustainable Fashion',
      description: 'Eco-conscious styling and ethical fashion choices',
      hashtag: '#SustainableFashion',
      pinCount: 89234,
      growthRate: 45.6,
      relatedThemes: ['eco-friendly', 'ethical-fashion', 'slow-fashion'],
      colorScheme: ['#8FBC8F', '#556B2F', '#9ACD32'],
      examples: ['1', '5']
    },
    {
      id: 'y2k-revival',
      name: 'Y2K Revival',
      description: 'Nostalgic early 2000s fashion making a comeback',
      hashtag: '#Y2KFashion',
      pinCount: 67890,
      growthRate: 78.3,
      relatedThemes: ['nostalgic', 'retro', 'millennium-style'],
      colorScheme: ['#FF69B4', '#00FFFF', '#FF1493'],
      examples: ['2', '4']
    },
    {
      id: 'cottagecore',
      name: 'Cottagecore Aesthetic',
      description: 'Romantic, rural-inspired fashion and lifestyle',
      hashtag: '#Cottagecore',
      pinCount: 124567,
      growthRate: 32.1,
      relatedThemes: ['romantic', 'rural', 'vintage-inspired'],
      colorScheme: ['#F5DEB3', '#DDA0DD', '#98FB98'],
      examples: ['3', '6']
    }
  ];

  // Collections data
  const myCollections: Collection[] = [
    {
      id: 'autumn-essentials',
      name: 'Autumn Essentials',
      description: 'Cozy and chic pieces for fall season',
      thumbnail: enhancedPins[0].imageUrl,
      pinCount: 47,
      privacy: 'public',
      collaborators: [],
      tags: ['autumn', 'essentials', 'cozy'],
      category: 'seasonal',
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-25')
    },
    {
      id: 'color-inspiration',
      name: 'Color Inspiration',
      description: 'Beautiful color palettes and combinations',
      thumbnail: enhancedPins[1].imageUrl,
      pinCount: 89,
      privacy: 'public',
      collaborators: ['maya-rodriguez'],
      tags: ['colors', 'palettes', 'inspiration'],
      category: 'colors',
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-26')
    }
  ];

  // Enhanced categories with analytics
  const categories = [
    { id: 'all', label: 'All Pins', icon: Globe, count: 2847563, trend: '+12.4%', color: '#6B7280' },
    { id: 'outfit', label: 'Outfit Ideas', icon: Users, count: 1234567, trend: '+18.7%', color: '#EF4444' },
    { id: 'color-palette', label: 'Color Palettes', icon: Palette, count: 567890, trend: '+25.3%', color: '#F59E0B' },
    { id: 'texture', label: 'Textures', icon: Layers, count: 345678, trend: '+15.2%', color: '#10B981' },
    { id: 'inspiration', label: 'Inspiration', icon: Lightbulb, count: 456789, trend: '+22.1%', color: '#8B5CF6' },
    { id: 'styling', label: 'Styling Tips', icon: Wand2, count: 234567, trend: '+19.8%', color: '#F97316' },
    { id: 'trend', label: 'Trends', icon: TrendingUp, count: 345123, trend: '+35.6%', color: '#06B6D4' },
    { id: 'seasonal', label: 'Seasonal', icon: Calendar, count: 234890, trend: '+28.4%', color: '#84CC16' }
  ];

  // Quick filter options with enhanced data
  const quickFilters = [
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: '#EF4444', count: 15643 },
    { id: 'premium', label: 'Premium', icon: Crown, color: '#F59E0B', count: 8934 },
    { id: 'verified', label: 'Verified Creators', icon: Star, color: '#10B981', count: 23456 },
    { id: 'colors', label: 'Color Rich', icon: Palette, color: '#8B5CF6', count: 45678 },
    { id: 'new', label: 'Fresh Pins', icon: Sparkles, color: '#06B6D4', count: 9876 },
    { id: 'popular', label: 'Most Saved', icon: Heart, color: '#F97316', count: 34567 },
    { id: 'featured', label: 'Featured', icon: Zap, color: '#84CC16', count: 12345 },
    { id: 'collections', label: 'In Collections', icon: Bookmark, color: '#6366F1', count: 56789 }
  ];

  // Filter and search logic with enhanced matching
  const filteredPins = enhancedPins.filter(pin => {
    const matchesSearch = searchQuery === '' || 
      pin.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pin.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pin.aiTags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      pin.metadata.style.some(style => style.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || pin.category === selectedCategory;
    const matchesMood = selectedMood === 'all' || pin.mood === selectedMood;
    const matchesSeason = selectedSeason === 'all' || pin.season === selectedSeason;
    
    const matchesQuickFilters = activeFilters.length === 0 || activeFilters.every(filter => {
      switch(filter) {
        case 'trending': return pin.trending;
        case 'premium': return pin.premium;
        case 'featured': return pin.featured;
        case 'verified': return pin.creator.verified;
        case 'colors': return pin.colors.length > 3;
        case 'new': return pin.stats.views < 50000;
        case 'popular': return pin.stats.saves > 8000;
        case 'collections': return pin.collections.length > 0;
        default: return true;
      }
    });

    return matchesSearch && matchesCategory && matchesMood && matchesSeason && matchesQuickFilters;
  });

  // Enhanced sort logic
  const sortedPins = [...filteredPins].sort((a, b) => {
    switch(sortBy) {
      case 'trending': 
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0) || b.engagement.engagementScore - a.engagement.engagementScore;
      case 'newest': 
        return new Date(b.metadata.dateAdded).getTime() - new Date(a.metadata.dateAdded).getTime();
      case 'popular': 
        return b.stats.saves - a.stats.saves;
      case 'engagement':
        return b.engagement.engagementScore - a.engagement.engagementScore;
      case 'views':
        return b.stats.views - a.stats.views;
      default: 
        return 0;
    }
  });

  // Handle quick filter toggle with analytics
  const handleQuickFilter = (filterId: string) => {
    const isRemoving = activeFilters.includes(filterId);
    setActiveFilters(prev => 
      isRemoving 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
    
    const filter = quickFilters.find(f => f.id === filterId);
    toast({
      title: isRemoving ? "Filter Removed" : "Filter Applied",
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'} • ${filter?.count.toLocaleString()} pins`,
    });
  };

  // Handle pin interactions
  const handlePinInteraction = (pinId: string, action: 'like' | 'save' | 'share' | 'view') => {
    const pin = enhancedPins.find(p => p.id === pinId);
    if (!pin) return;

    const actions = {
      like: () => toast({ title: "Pin Liked!", description: `Added to your liked pins` }),
      save: () => toast({ title: "Pin Saved!", description: `Added to your saved collection` }),
      share: () => toast({ title: "Pin Shared!", description: `Shared "${pin.title}"` }),
      view: () => toast({ title: "Pin Opened", description: `Viewing "${pin.title}"` })
    };

    actions[action]();
  };

  // Generate dynamic grid classes based on view mode
  const getGridClasses = () => {
    switch(viewMode) {
      case 'masonry':
        return 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4';
      case 'grid':
        return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4';
      case 'magazine':
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
      case 'collage':
      default:
        return 'relative min-h-screen';
    }
  };

  // Enhanced Pin Card Component
  const EnhancedPinCard = ({ pin, index }: { pin: MoodboardPin; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    // Dynamic positioning for collage mode
    const collageStyle = viewMode === 'collage' ? {
      position: 'absolute' as const,
      left: `${(index % 5) * 20 + Math.random() * 10}%`,
      top: `${Math.floor(index / 5) * 25 + Math.random() * 5}%`,
      width: `${pin.collageData.width}px`,
      height: `${pin.collageData.height}px`,
      transform: `rotate(${pin.collageData.rotation}deg) scale(${zoomLevel / 100})`,
      zIndex: isHovered ? 1000 : pin.collageData.zIndex,
      opacity: pin.collageData.opacity,
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    } : {};

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl ${
          viewMode === 'collage' ? 'absolute' : 'break-inside-avoid mb-4'
        } ${selectedPins.includes(pin.id) ? 'ring-2 ring-blue-500' : ''} ${
          isHovered ? 'scale-105 z-50' : ''
        }`}
        style={collageStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => handlePinInteraction(pin.id, 'view')}
      >
        <div className="relative">
          {/* Enhanced Image */}
          <div className="relative overflow-hidden" style={{ borderRadius: `${pin.collageData.borderRadius}px` }}>
            <img 
              src={pin.imageUrl} 
              alt={pin.title}
              className={`w-full h-auto object-cover transition-all duration-500 ${
                isHovered ? 'scale-110 brightness-75' : ''
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            
            {/* Loading placeholder */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                <ImageIcon className="w-8 h-8 text-gray-400" />
              </div>
            )}

            {/* Enhanced overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`} />

            {/* Status badges */}
            <div className="absolute top-3 left-3 space-y-2">
              {pin.trending && (
                <Badge className="bg-red-500 text-white animate-pulse shadow-lg">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
              )}
              {pin.premium && (
                <Badge className="bg-yellow-500 text-black shadow-lg">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              {pin.featured && (
                <Badge className="bg-purple-500 text-white shadow-lg">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>

            {/* Creator badge */}
            <div className="absolute top-3 right-3">
              <div className="bg-black/80 backdrop-blur-sm rounded-full p-1 flex items-center gap-1">
                <img 
                  src={pin.creator.avatar} 
                  alt={pin.creator.name}
                  className="w-6 h-6 rounded-full border border-white"
                />
                {pin.creator.verified && (
                  <Star className="w-3 h-3 text-blue-400 fill-current" />
                )}
              </div>
            </div>

            {/* Color palette preview */}
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-black/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
                {/* Color swatches */}
                <div className="flex items-center gap-1">
                  {pin.colors.slice(0, 5).map((color, i) => (
                    <div 
                      key={i}
                      className="w-4 h-4 rounded-full border border-white/30"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  {pin.colors.length > 5 && (
                    <span className="text-xs text-white/70 ml-1">+{pin.colors.length - 5}</span>
                  )}
                </div>

                {/* Enhanced stats */}
                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center">
                      <Heart className="w-3 h-3 mr-1" />
                      {pin.stats.likes.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <BookmarkPlus className="w-3 h-3 mr-1" />
                      {pin.stats.saves.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {pin.stats.views.toLocaleString()}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-white border-white/30">
                    {pin.engagement.engagementScore.toFixed(1)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Interactive action buttons */}
            <div className={`absolute inset-0 flex items-center justify-center space-x-2 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-white/90 text-black hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinInteraction(pin.id, 'like');
                }}
              >
                <Heart className="w-4 h-4" />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-white/90 text-black hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinInteraction(pin.id, 'save');
                }}
              >
                <BookmarkPlus className="w-4 h-4" />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-white/90 text-black hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinInteraction(pin.id, 'share');
                }}
              >
                <Share2 className="w-4 h-4" />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-white/90 text-black hover:bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPins(prev => 
                    prev.includes(pin.id) 
                      ? prev.filter(id => id !== pin.id)
                      : [...prev, pin.id]
                  );
                }}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced content */}
        <CardContent className="p-4">
          {/* Creator info */}
          <div className="flex items-center gap-2 mb-3">
            <img 
              src={pin.creator.avatar} 
              alt={pin.creator.name}
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-black truncate">{pin.creator.name}</p>
                {pin.creator.verified && <Star className="w-3 h-3 text-blue-500 fill-current" />}
                <Badge variant="outline" className="text-xs">
                  {pin.creator.level}
                </Badge>
              </div>
              <p className="text-xs text-gray-500">{pin.creator.followers.toLocaleString()} followers</p>
            </div>
          </div>

          {/* Pin title and description */}
          <h3 className="font-semibold text-black mb-2 line-clamp-2">{pin.title}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{pin.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {pin.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Metadata */}
          <div className="space-y-2 text-xs text-gray-500">
            <div className="flex justify-between">
              <span>Difficulty:</span>
              <Badge variant="outline" className="text-xs">
                {pin.metadata.difficulty}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>Time to Create:</span>
              <span>{pin.metadata.timeToCreate}</span>
            </div>
            {pin.collections.length > 0 && (
              <div className="flex justify-between">
                <span>Collections:</span>
                <span>{pin.collections.length}</span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinInteraction(pin.id, 'like');
                }}
              >
                <Heart className="w-3 h-3 mr-1" />
                {pin.stats.likes.toLocaleString()}
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePinInteraction(pin.id, 'save');
                }}
              >
                <BookmarkPlus className="w-3 h-3 mr-1" />
                Save
              </Button>
            </div>
            <Button size="sm" variant="ghost">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
                  Fashion Moodboard Studio
                </h1>
                <p className="text-lg text-black">Create stunning visual collections with our advanced collage tools and AI-powered recommendations</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showTrendsModal} onOpenChange={setShowTrendsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trends
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
                  <DialogTrigger asChild>
                    <Button className="bg-black text-white hover:bg-gray-800">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Pin
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm font-medium text-black">{liveStats.totalPins.toLocaleString()} Total Pins</span>
                    </div>
                    <div className="flex items-center">
                      <Upload className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.dailyUploads.toLocaleString()} Today</span>
                    </div>
                    <div className="flex items-center">
                      <Grid className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.activeMoodboards.toLocaleString()} Active Boards</span>
                    </div>
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.trendingTags} Trending Tags</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setAutoRefresh(!autoRefresh)}
                    >
                      <RefreshCw className={`h-3 w-3 mr-1 ${autoRefresh ? 'animate-spin' : ''}`} />
                      {autoRefresh ? 'Live' : 'Refresh'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-3xl grid-cols-5 bg-white border-2 border-gray-200">
                <TabsTrigger value="discover" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Search className="h-4 w-4 mr-2" />
                  Discover
                </TabsTrigger>
                <TabsTrigger value="collections" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Collections
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="create" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create
                </TabsTrigger>
                <TabsTrigger value="ai-tools" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Wand2 className="h-4 w-4 mr-2" />
                  AI Tools
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-40 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="collage">Collage Layout</SelectItem>
                    <SelectItem value="masonry">Masonry</SelectItem>
                    <SelectItem value="grid">Grid</SelectItem>
                    <SelectItem value="magazine">Magazine</SelectItem>
                  </SelectContent>
                </Select>

                {viewMode === 'collage' && (
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-black text-black"
                      onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
                    >
                      <ZoomOut className="h-3 w-3" />
                    </Button>
                    <span className="text-sm text-black w-12 text-center">{zoomLevel}%</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-black text-black"
                      onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
                    >
                      <ZoomIn className="h-3 w-3" />
                    </Button>
                  </div>
                )}

                <Button variant="outline" size="sm" className="border-black text-black">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Discover Tab */}
            <TabsContent value="discover" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Enhanced Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Categories */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Grid className="h-5 w-5 mr-2" />
                        Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                              selectedCategory === category.id
                                ? 'bg-black text-white'
                                : 'hover:bg-gray-100 text-black'
                            }`}
                          >
                            <div className="flex items-center">
                              <IconComponent className="h-4 w-4 mr-3" />
                              <span className="text-sm">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end">
                              <Badge variant="outline" className={`text-xs mb-1 ${
                                selectedCategory === category.id ? 'border-white text-white' : 'border-black text-black'
                              }`}>
                                {category.count.toLocaleString()}
                              </Badge>
                              <span className={`text-xs ${
                                selectedCategory === category.id ? 'text-green-300' : 'text-green-600'
                              }`}>
                                {category.trend}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Trending Themes */}
                  <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <TrendingUp className="h-5 w-5 mr-2 text-purple-500" />
                        Trending Themes
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {trendingThemes.slice(0, 3).map((theme) => (
                        <div key={theme.id} className="p-3 bg-white rounded-lg border border-purple-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-black text-sm">{theme.name}</h4>
                            <Badge variant="outline" className="text-xs border-purple-500 text-purple-700">
                              +{theme.growthRate}%
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{theme.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-purple-600">{theme.hashtag}</span>
                            <span className="text-xs text-gray-500">{theme.pinCount.toLocaleString()} pins</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Collections */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Bookmark className="h-5 w-5 mr-2 text-blue-500" />
                        My Collections
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {myCollections.map((collection) => (
                        <div key={collection.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <img src={collection.thumbnail} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black truncate">{collection.name}</p>
                            <p className="text-xs text-gray-600">{collection.pinCount} pins</p>
                          </div>
                        </div>
                      ))}
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full border-black text-black"
                        onClick={() => setShowCollectionModal(true)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        New Collection
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-4">
                  {/* Enhanced Search and Filters */}
                  <div className="mb-6 space-y-4">
                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search pins, creators, or collections..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 border-black"
                        />
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-40 border-black">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="trending">Trending</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                          <SelectItem value="popular">Most Saved</SelectItem>
                          <SelectItem value="engagement">Top Engagement</SelectItem>
                          <SelectItem value="views">Most Viewed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick Filters */}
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
                          <filter.icon className="w-3 h-3 mr-1" style={{ color: filter.color }} />
                          {filter.label}
                          <Badge variant="secondary" className="ml-2 text-xs">
                            {filter.count.toLocaleString()}
                          </Badge>
                        </Button>
                      ))}
                    </div>

                    {/* Results summary */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        {sortedPins.length.toLocaleString()} pins found
                        {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                      </p>
                      {selectedPins.length > 0 && (
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="border-blue-500 text-blue-700">
                            {selectedPins.length} selected
                          </Badge>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            Add to Collection
                          </Button>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            Create Collage
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Pin Grid */}
                  <div 
                    ref={collageRef}
                    className={getGridClasses()}
                    style={viewMode === 'collage' ? { height: '150vh' } : {}}
                  >
                    {sortedPins.map((pin, index) => (
                      <EnhancedPinCard key={pin.id} pin={pin} index={index} />
                    ))}
                  </div>

                  {/* Load more */}
                  {sortedPins.length > 0 && (
                    <div className="text-center mt-8">
                      <Button variant="outline" className="border-black text-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Pins
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Create Pin Modal */}
            <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-black">Create New Pin</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-lg font-medium text-black mb-2">Upload Your Image</p>
                    <p className="text-sm text-gray-600 mb-4">Drag and drop or click to browse</p>
                    <Button variant="outline" className="border-black text-black">
                      <Camera className="h-4 w-4 mr-2" />
                      Choose Image
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-black">Title</Label>
                      <Input placeholder="Give your pin a title..." className="border-black" />
                    </div>
                    <div>
                      <Label className="text-black">Category</Label>
                      <Select>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.slice(1).map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label className="text-black">Description</Label>
                    <Textarea 
                      placeholder="Describe your pin..." 
                      className="border-black"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label className="text-black">Tags</Label>
                    <Input placeholder="Add tags separated by commas..." className="border-black" />
                  </div>

                  <div className="flex space-x-3">
                    <Button variant="outline" onClick={() => setShowCreateModal(false)} className="flex-1 border-black text-black">
                      Cancel
                    </Button>
                    <Button className="flex-1 bg-black text-white">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Create Pin
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </Tabs>
        </div>
      </div>
    </div>
  );
}