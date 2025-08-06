import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Play, Search, Pause, Download, Share2, Heart, MessageCircle, Clock, Headphones, Star,
  Volume2, VolumeX, SkipBack, SkipForward, Repeat, Shuffle, List, Grid,
  Bookmark, Mic, Radio, Rss, Upload, Edit, Trash2, Archive, Save,
  MoreHorizontal, UserPlus, Bell, Filter, TrendingUp, Calendar, Music,
  Award, Medal, Crown, Sparkles, Target, Lightbulb, Globe, Lock,
  Settings, Users, Eye, Send, Copy, Link, Facebook, Twitter, Instagram,
  Youtube, Plus, Check, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Hash, AtSign, DollarSign,
  Home, Compass, Library, History, RefreshCw, Zap, Layers, Tag,
  BarChart3, PieChart, LineChart, MonitorSpeaker, Cast, Wifi, Signal,
  FileAudio, Waves, SpeakerIcon, Mic as Microphone, AudioLines, Volume1
} from "lucide-react";

// Enhanced interfaces for sophisticated podcast platform
interface PodcastEpisode {
  id: string;
  title: string;
  podcastName: string;
  host: string;
  guest?: string;
  duration: string;
  description: string;
  releaseDate: string;
  category: string;
  tags: string[];
  listens: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  rating: number;
  isExclusive: boolean;
  isPremium: boolean;
  isLive: boolean;
  audioUrl: string;
  transcript?: string;
  coverImage: string;
  ageRating: 'G' | 'PG' | 'PG-13' | 'R';
  language: string;
  subtitles: string[];
  quality: 'Standard' | 'High' | 'Lossless';
  seasonNumber?: number;
  episodeNumber?: number;
  seriesId?: string;
  chapters: {
    title: string;
    timestamp: string;
    description: string;
  }[];
  engagement: {
    averageListenTime: number;
    completionRate: number;
    retentionRate: number;
    engagementScore: number;
  };
  monetization: {
    revenue: number;
    sponsoredBy?: string[];
    advertisers: string[];
    affiliateLinks: string[];
  };
  analytics: {
    demographics: {
      ageGroups: Record<string, number>;
      genderSplit: Record<string, number>;
      topCountries: Record<string, number>;
    };
    listenHistory: {
      date: Date;
      listens: number;
      listenTime: number;
    }[];
  };
  fashionItems?: {
    brand: string;
    item: string;
    price?: number;
    link?: string;
    timestamp: string;
  }[];
  relatedEpisodes: string[];
  playlistIds?: string[];
  aiGeneratedSummary?: string;
}

interface Podcast {
  id: string;
  name: string;
  host: string;
  coHosts?: string[];
  description: string;
  episodeCount: number;
  subscribers: number;
  totalListens: number;
  rating: number;
  category: string;
  coverImage: string;
  bannerImage: string;
  isVerified: boolean;
  isPremium: boolean;
  createdDate: Date;
  lastEpisodeDate: Date;
  updateFrequency: 'Daily' | 'Weekly' | 'Biweekly' | 'Monthly' | 'Irregular';
  website?: string;
  socialMedia: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
    spotify?: string;
    apple?: string;
  };
  tags: string[];
  language: string;
  country: string;
  network?: string;
  sponsors: string[];
  achievements: string[];
  specialFeatures: string[];
  monetization: {
    totalRevenue: number;
    subscribers: number;
    premiumSubscribers: number;
    adRevenue: number;
    sponsorshipDeals: number;
  };
}

interface Creator {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner: string;
  verified: boolean;
  bio: string;
  podcasts: string[];
  totalEpisodes: number;
  totalSubscribers: number;
  totalListens: number;
  joinDate: Date;
  website?: string;
  socialMedia: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  specialties: string[];
  achievements: string[];
  level: 'amateur' | 'pro' | 'expert' | 'celebrity';
  country: string;
  languages: string[];
}

interface Playlist {
  id: string;
  title: string;
  description: string;
  creator: string;
  episodeCount: number;
  totalDuration: string;
  privacy: 'public' | 'unlisted' | 'private';
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  listens: number;
  likes: number;
  episodes: string[];
  coverImage: string;
}

interface LiveShow {
  id: string;
  title: string;
  description: string;
  host: string;
  coverImage: string;
  listeners: number;
  startTime: Date;
  category: string;
  tags: string[];
  isPremium: boolean;
  hasChat: boolean;
  language: string;
  scheduledEnd?: Date;
  guestList?: string[];
}

export default function FashionPodcasts() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedQuality, setSelectedQuality] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'compact'>('grid');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [currentEpisode, setCurrentEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const [isRepeatOn, setIsRepeatOn] = useState(false);
  const [showPlayerModal, setShowPlayerModal] = useState(false);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [selectedEpisodeToSave, setSelectedEpisodeToSave] = useState<PodcastEpisode | null>(null);
  const [listenHistory, setListenHistory] = useState<string[]>([]);
  const [subscriptions, setSubscriptions] = useState<string[]>([]);
  const [likedEpisodes, setLikedEpisodes] = useState<string[]>([]);
  const [savedEpisodes, setSavedEpisodes] = useState<string[]>([]);
  const [currentPlaylist, setCurrentPlaylist] = useState<string[]>([]);
  const [queue, setQueue] = useState<string[]>([]);
  const [liveStats, setLiveStats] = useState({
    totalPodcasts: 12456,
    totalEpisodes: 345678,
    totalCreators: 4567,
    liveShows: 89,
    premiumContent: 23456,
    totalListens: 567890123,
    dailyUploads: 234
  });

  // Audio refs
  const audioRef = useRef<HTMLAudioElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  // Real-time stats simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        totalPodcasts: prev.totalPodcasts + Math.floor(Math.random() * 5),
        totalEpisodes: prev.totalEpisodes + Math.floor(Math.random() * 20),
        totalCreators: prev.totalCreators + Math.floor(Math.random() * 3),
        liveShows: prev.liveShows + Math.floor(Math.random() * 2) - 1,
        premiumContent: prev.premiumContent + Math.floor(Math.random() * 8),
        totalListens: prev.totalListens + Math.floor(Math.random() * 5000),
        dailyUploads: prev.dailyUploads + Math.floor(Math.random() * 3)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedPodcasts: Podcast[] = [
    {
      id: '1',
      name: 'The Fashion Business Insider',
      host: 'Imran Amed',
      coHosts: ['Sarah Mower', 'Tim Blanks'],
      description: 'Deep dives into the business side of fashion with industry leaders, entrepreneurs, and changemakers shaping the future of style.',
      episodeCount: 256,
      subscribers: 1890000,
      totalListens: 45600000,
      rating: 4.8,
      category: 'Business',
      coverImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=200&fit=crop',
      isVerified: true,
      isPremium: true,
      createdDate: new Date('2019-01-15'),
      lastEpisodeDate: new Date('2024-01-20'),
      updateFrequency: 'Weekly',
      website: 'fashionbusinessinsider.com',
      socialMedia: {
        instagram: '@fashionbizinsider',
        twitter: '@fashionbiz',
        youtube: 'FashionBusinessInsider',
        spotify: 'spotify:show:123456',
        apple: 'apple-podcasts:123456'
      },
      tags: ['Business', 'Strategy', 'Leadership', 'Innovation'],
      language: 'English',
      country: 'United Kingdom',
      network: 'BoF Media',
      sponsors: ['LVMH', 'Kering', 'Fashion Institute'],
      achievements: ['Apple Podcast Award', 'Webby Award', 'Fashion Media Award'],
      specialFeatures: ['Exclusive Interviews', 'Industry Reports', 'Trend Analysis'],
      monetization: {
        totalRevenue: 2500000,
        subscribers: 1890000,
        premiumSubscribers: 450000,
        adRevenue: 850000,
        sponsorshipDeals: 12
      }
    },
    {
      id: '2',
      name: 'Designer Stories & Secrets',
      host: 'Sarah Mower',
      description: 'Intimate conversations with the world\'s most influential fashion designers, revealing their creative processes and untold stories.',
      episodeCount: 189,
      subscribers: 1250000,
      totalListens: 28900000,
      rating: 4.9,
      category: 'Interviews',
      coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=200&fit=crop',
      isVerified: true,
      isPremium: false,
      createdDate: new Date('2020-03-10'),
      lastEpisodeDate: new Date('2024-01-18'),
      updateFrequency: 'Biweekly',
      website: 'designerstories.com',
      socialMedia: {
        instagram: '@designerstories',
        twitter: '@designerstories',
        youtube: 'DesignerStoriesShow'
      },
      tags: ['Interviews', 'Creativity', 'Design Process', 'Fashion History'],
      language: 'English',
      country: 'United States',
      sponsors: ['Chanel', 'Dior', 'Fashion Institute of Technology'],
      achievements: ['Podcast Hall of Fame', 'Fashion Journalism Award'],
      specialFeatures: ['Behind-the-Scenes Access', 'Archive Interviews', 'Designer Collaborations'],
      monetization: {
        totalRevenue: 1800000,
        subscribers: 1250000,
        premiumSubscribers: 0,
        adRevenue: 600000,
        sponsorshipDeals: 8
      }
    },
    {
      id: '3',
      name: 'Sustainable Style Revolution',
      host: 'Livia Firth',
      coHosts: ['Stella McCartney'],
      description: 'Exploring sustainable fashion practices, eco-conscious design, and the future of responsible luxury.',
      episodeCount: 134,
      subscribers: 890000,
      totalListens: 18700000,
      rating: 4.7,
      category: 'Sustainability',
      coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=200&fit=crop',
      isVerified: true,
      isPremium: false,
      createdDate: new Date('2020-06-05'),
      lastEpisodeDate: new Date('2024-01-15'),
      updateFrequency: 'Weekly',
      website: 'sustainablestylerev.com',
      socialMedia: {
        instagram: '@sustainablestyle',
        twitter: '@sustfashion',
        youtube: 'SustainableStyleRev'
      },
      tags: ['Sustainability', 'Environment', 'Innovation', 'Future Fashion'],
      language: 'English',
      country: 'United Kingdom',
      sponsors: ['Stella McCartney', 'Reformation', 'Environmental Fashion Council'],
      achievements: ['Green Media Award', 'Sustainability Champion Award'],
      specialFeatures: ['Expert Panel Discussions', 'Brand Spotlights', 'Impact Stories'],
      monetization: {
        totalRevenue: 950000,
        subscribers: 890000,
        premiumSubscribers: 0,
        adRevenue: 320000,
        sponsorshipDeals: 6
      }
    }
  ];

  const enhancedEpisodes: PodcastEpisode[] = [
    {
      id: '1',
      title: 'The Future of Luxury Fashion: AI and Innovation',
      podcastName: 'The Fashion Business Insider',
      host: 'Imran Amed',
      guest: 'Bernard Arnault',
      duration: '52:30',
      description: 'LVMH Chairman Bernard Arnault discusses the evolution of luxury fashion, the role of AI in design and retail, and what lies ahead for the industry in the next decade.',
      releaseDate: '2024-01-20',
      category: 'Business',
      tags: ['Luxury', 'LVMH', 'AI', 'Innovation', 'Future Trends'],
      listens: 3847563,
      likes: 185847,
      comments: 12934,
      shares: 34567,
      saves: 78901,
      rating: 4.9,
      isExclusive: true,
      isPremium: true,
      isLive: false,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
      coverImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=300&fit=crop',
      ageRating: 'G',
      language: 'English',
      subtitles: ['French', 'Spanish', 'Italian', 'Japanese'],
      quality: 'Lossless',
      seasonNumber: 5,
      episodeNumber: 12,
      seriesId: 'fashion-business-insider',
      chapters: [
        { title: 'Introduction', timestamp: '0:00', description: 'Welcome and guest introduction' },
        { title: 'LVMH Overview', timestamp: '5:30', description: 'Current state of LVMH and luxury market' },
        { title: 'AI in Fashion', timestamp: '15:45', description: 'How AI is transforming design and retail' },
        { title: 'Sustainability Focus', timestamp: '28:20', description: 'Luxury fashion\'s environmental responsibility' },
        { title: 'Future Vision', timestamp: '42:15', description: 'Predictions for the next decade' }
      ],
      engagement: {
        averageListenTime: 78.6,
        completionRate: 89.2,
        retentionRate: 92.1,
        engagementScore: 96.8
      },
      monetization: {
        revenue: 125000,
        sponsoredBy: ['LVMH', 'Fashion Institute'],
        advertisers: ['Mercedes-Benz', 'American Express'],
        affiliateLinks: ['lvmh.com', 'fashioninstitute.com']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 12, '25-34': 35, '35-44': 32, '45-54': 18, '55+': 3 },
          genderSplit: { 'Female': 68, 'Male': 30, 'Other': 2 },
          topCountries: { 'USA': 28, 'UK': 18, 'France': 15, 'Italy': 12, 'Germany': 8 }
        },
        listenHistory: [
          { date: new Date('2024-01-20'), listens: 125000, listenTime: 6500000 },
          { date: new Date('2024-01-21'), listens: 98000, listenTime: 5100000 }
        ]
      },
      fashionItems: [
        { brand: 'Louis Vuitton', item: 'Capucines Bag', price: 6200, timestamp: '18:30', link: 'louisvuitton.com' },
        { brand: 'Dior', item: 'J\'adior Pumps', price: 1250, timestamp: '35:45', link: 'dior.com' }
      ],
      relatedEpisodes: ['2', '3', '5'],
      playlistIds: ['business-insights', 'luxury-leaders'],
      aiGeneratedSummary: 'A comprehensive discussion on luxury fashion\'s future, covering AI integration, sustainability, and market evolution with LVMH\'s Bernard Arnault.'
    },
    {
      id: '2',
      title: 'Breaking Barriers: The Christopher John Rogers Story',
      podcastName: 'Designer Stories & Secrets',
      host: 'Sarah Mower',
      guest: 'Christopher John Rogers',
      duration: '45:15',
      description: 'An intimate conversation with Christopher John Rogers about his journey from fashion school to dressing celebrities, breaking barriers in luxury fashion, and building an inclusive brand.',
      releaseDate: '2024-01-18',
      category: 'Interviews',
      tags: ['Emerging Designers', 'Diversity', 'American Fashion', 'Celebrity Fashion'],
      listens: 2134567,
      likes: 98123,
      comments: 8456,
      shares: 18976,
      saves: 45678,
      rating: 4.8,
      isExclusive: false,
      isPremium: false,
      isLive: false,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
      coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&h=300&fit=crop',
      ageRating: 'G',
      language: 'English',
      subtitles: ['Spanish', 'French'],
      quality: 'High',
      seasonNumber: 3,
      episodeNumber: 8,
      seriesId: 'designer-stories',
      chapters: [
        { title: 'Early Beginnings', timestamp: '0:00', description: 'Childhood and fashion inspiration' },
        { title: 'Fashion School Journey', timestamp: '8:20', description: 'Education and early challenges' },
        { title: 'Celebrity Moments', timestamp: '18:45', description: 'Dressing stars and red carpet success' },
        { title: 'Brand Philosophy', timestamp: '28:30', description: 'Inclusivity and design principles' },
        { title: 'Future Plans', timestamp: '38:10', description: 'Upcoming projects and vision' }
      ],
      engagement: {
        averageListenTime: 68.3,
        completionRate: 82.5,
        retentionRate: 88.7,
        engagementScore: 91.2
      },
      monetization: {
        revenue: 45000,
        advertisers: ['Nordstrom', 'Sephora'],
        affiliateLinks: ['christopherjohnrogers.com']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 28, '25-34': 38, '35-44': 22, '45-54': 10, '55+': 2 },
          genderSplit: { 'Female': 74, 'Male': 24, 'Other': 2 },
          topCountries: { 'USA': 45, 'Canada': 15, 'UK': 12, 'Australia': 8, 'France': 6 }
        },
        listenHistory: []
      },
      fashionItems: [
        { brand: 'Christopher John Rogers', item: 'Signature Gown', price: 4500, timestamp: '22:15' }
      ],
      relatedEpisodes: ['1', '4', '6'],
      playlistIds: ['designer-interviews', 'emerging-voices'],
      aiGeneratedSummary: 'Christopher John Rogers shares his inspiring journey in fashion, from overcoming barriers to creating inclusive luxury fashion that celebrates individuality.'
    },
    {
      id: '3',
      title: 'Circular Fashion: Reimagining the Industry',
      podcastName: 'Sustainable Style Revolution',
      host: 'Livia Firth',
      guest: 'Stella McCartney',
      duration: '48:42',
      description: 'Stella McCartney and Livia Firth explore innovative approaches to sustainable fashion, circular economy principles, and how luxury brands can lead environmental change.',
      releaseDate: '2024-01-15',
      category: 'Sustainability',
      tags: ['Sustainability', 'Circular Economy', 'Innovation', 'Luxury Fashion'],
      listens: 1567890,
      likes: 76543,
      comments: 5432,
      shares: 12345,
      saves: 34567,
      rating: 4.7,
      isExclusive: false,
      isPremium: false,
      isLive: false,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
      coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=300&fit=crop',
      ageRating: 'G',
      language: 'English',
      subtitles: ['German', 'French', 'Spanish'],
      quality: 'High',
      seasonNumber: 2,
      episodeNumber: 15,
      seriesId: 'sustainable-style',
      chapters: [
        { title: 'Sustainability Vision', timestamp: '0:00', description: 'Opening discussion on fashion\'s environmental impact' },
        { title: 'Material Innovation', timestamp: '10:30', description: 'New sustainable materials and technologies' },
        { title: 'Circular Principles', timestamp: '22:15', description: 'Implementing circular economy in fashion' },
        { title: 'Consumer Education', timestamp: '32:45', description: 'Changing consumer behavior and awareness' },
        { title: 'Future Outlook', timestamp: '42:00', description: 'Vision for sustainable fashion future' }
      ],
      engagement: {
        averageListenTime: 71.8,
        completionRate: 85.2,
        retentionRate: 89.5,
        engagementScore: 87.9
      },
      monetization: {
        revenue: 32000,
        advertisers: ['Patagonia', 'Eileen Fisher'],
        affiliateLinks: ['stellamccartney.com', 'fashionrevolution.org']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 22, '25-34': 35, '35-44': 28, '45-54': 12, '55+': 3 },
          genderSplit: { 'Female': 72, 'Male': 26, 'Other': 2 },
          topCountries: { 'UK': 25, 'USA': 22, 'Germany': 15, 'Netherlands': 10, 'Sweden': 8 }
        },
        listenHistory: []
      },
      fashionItems: [
        { brand: 'Stella McCartney', item: 'Vegan Leather Bag', price: 1850, timestamp: '28:20' }
      ],
      relatedEpisodes: ['4', '7', '9'],
      playlistIds: ['sustainability-focus', 'eco-fashion'],
      aiGeneratedSummary: 'An enlightening discussion on circular fashion principles, sustainable innovation, and how luxury brands can lead the environmental transformation of the industry.'
    }
  ];

  // Categories with enhanced analytics
  const categories = [
    { id: 'all', label: 'All Podcasts', icon: Globe, count: liveStats.totalPodcasts, trend: '+8.4%', color: '#6B7280' },
    { id: 'business', label: 'Business', icon: TrendingUp, count: 2345, trend: '+12.7%', color: '#EF4444' },
    { id: 'interviews', label: 'Interviews', icon: Mic, count: 3456, trend: '+18.3%', color: '#F59E0B' },
    { id: 'sustainability', label: 'Sustainability', icon: Globe, count: 1234, trend: '+25.6%', color: '#10B981' },
    { id: 'design', label: 'Design Process', icon: Lightbulb, count: 1567, trend: '+15.2%', color: '#8B5CF6' },
    { id: 'culture', label: 'Fashion Culture', icon: Star, count: 2789, trend: '+22.1%', color: '#F97316' },
    { id: 'technology', label: 'Fashion Tech', icon: Zap, count: 987, trend: '+35.8%', color: '#06B6D4' },
    { id: 'history', label: 'Fashion History', icon: Calendar, count: 654, trend: '+9.3%', color: '#84CC16' },
    { id: 'news', label: 'Fashion News', icon: Radio, count: 1890, trend: '+28.7%', color: '#EC4899' }
  ];

  // Quick filter options
  const quickFilters = [
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: '#EF4444', count: 1856 },
    { id: 'premium', label: 'Premium', icon: Crown, color: '#F59E0B', count: liveStats.premiumContent },
    { id: 'live', label: 'Live Shows', icon: Radio, color: '#EF4444', count: liveStats.liveShows },
    { id: 'new', label: 'New Episodes', icon: Sparkles, color: '#10B981', count: liveStats.dailyUploads },
    { id: 'exclusive', label: 'Exclusive', icon: Star, color: '#8B5CF6', count: 456 },
    { id: 'series', label: 'Series', icon: List, color: '#06B6D4', count: 234 },
    { id: 'lossless', label: 'Lossless Quality', icon: AudioLines, color: '#F97316', count: 789 },
    { id: 'transcribed', label: 'Transcribed', icon: FileAudio, color: '#84CC16', count: 2345 }
  ];

  // Filter and sort logic
  const filteredEpisodes = enhancedEpisodes.filter(episode => {
    const matchesSearch = searchQuery === '' || 
      episode.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.podcastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.guest?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || episode.category.toLowerCase() === selectedCategory;
    const matchesLanguage = selectedLanguage === 'all' || episode.language === selectedLanguage;
    const matchesQuality = selectedQuality === 'all' || episode.quality === selectedQuality;
    const matchesPremium = !showPremiumOnly || episode.isPremium;
    const matchesLive = !showLiveOnly || episode.isLive;
    
    const matchesQuickFilters = activeFilters.length === 0 || activeFilters.every(filter => {
      switch(filter) {
        case 'trending': return episode.listens > 1000000;
        case 'premium': return episode.isPremium;
        case 'live': return episode.isLive;
        case 'new': return new Date(episode.releaseDate) > new Date('2024-01-15');
        case 'exclusive': return episode.isExclusive;
        case 'series': return !!episode.seriesId;
        case 'lossless': return episode.quality === 'Lossless';
        case 'transcribed': return !!episode.transcript;
        default: return true;
      }
    });

    return matchesSearch && matchesCategory && matchesLanguage && matchesQuality && matchesPremium && matchesLive && matchesQuickFilters;
  });

  const sortedEpisodes = [...filteredEpisodes].sort((a, b) => {
    switch(sortBy) {
      case 'trending': return b.listens - a.listens;
      case 'newest': return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
      case 'popular': return b.likes - a.likes;
      case 'rating': return b.rating - a.rating;
      case 'duration': return parseInt(b.duration.split(':')[0]) * 60 + parseInt(b.duration.split(':')[1]) - (parseInt(a.duration.split(':')[0]) * 60 + parseInt(a.duration.split(':')[1]));
      case 'engagement': return b.engagement.engagementScore - a.engagement.engagementScore;
      default: return 0;
    }
  });

  // Handle interactions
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
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'} • ${filter?.count.toLocaleString()} episodes`,
    });
  };

  const handleEpisodeAction = (episodeId: string, action: 'like' | 'save' | 'share' | 'play') => {
    const episode = enhancedEpisodes.find(e => e.id === episodeId);
    if (!episode) return;

    switch(action) {
      case 'like':
        setLikedEpisodes(prev => 
          prev.includes(episodeId) 
            ? prev.filter(id => id !== episodeId)
            : [...prev, episodeId]
        );
        toast({ title: likedEpisodes.includes(episodeId) ? "Removed from liked episodes" : "Added to liked episodes" });
        break;
      case 'save':
        setSelectedEpisodeToSave(episode);
        setShowSaveModal(true);
        break;
      case 'share':
        navigator.clipboard.writeText(`${window.location.origin}/podcast/${episodeId}`);
        toast({ title: "Link copied!", description: "Episode link copied to clipboard" });
        break;
      case 'play':
        setListenHistory(prev => [episodeId, ...prev.filter(id => id !== episodeId)].slice(0, 50));
        setCurrentEpisode(episode);
        setShowPlayerModal(true);
        setIsPlaying(true);
        break;
    }
  };

  // Enhanced Episode Card Component
  const EnhancedEpisodeCard = ({ episode, index }: { episode: PodcastEpisode; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const formatDuration = (duration: string) => {
      const parts = duration.split(':');
      if (parts.length === 3) return duration;
      return `${parts[0]}:${parts[1]}`;
    };

    const formatListens = (listens: number) => {
      if (listens >= 1000000) return `${(listens / 1000000).toFixed(1)}M`;
      if (listens >= 1000) return `${(listens / 1000).toFixed(0)}K`;
      return listens.toString();
    };

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl ${
          viewMode === 'list' ? 'flex' : ''
        } ${isHovered ? 'scale-105' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => handleEpisodeAction(episode.id, 'play')}
      >
        <div className={`relative ${viewMode === 'list' ? 'w-80' : ''}`}>
          {/* Enhanced Cover Art */}
          <div className="relative overflow-hidden rounded-t-lg">
            <img 
              src={episode.coverImage} 
              alt={episode.title}
              className={`w-full h-48 object-cover transition-all duration-500 ${
                isHovered ? 'scale-110' : ''
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            
            {/* Loading placeholder */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                <Headphones className="w-12 h-12 text-gray-400" />
              </div>
            )}

            {/* Audio overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                size="lg" 
                className="bg-white/90 text-black hover:bg-white rounded-full w-16 h-16"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'play');
                }}
              >
                <Play className="w-8 h-8 fill-current" />
              </Button>
            </div>

            {/* Status badges */}
            <div className="absolute top-3 left-3 space-y-2">
              {episode.isPremium && (
                <Badge className="bg-yellow-500 text-black">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              {episode.isLive && (
                <Badge className="bg-red-500 text-white animate-pulse">
                  <Radio className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              )}
              {episode.isExclusive && (
                <Badge className="bg-purple-500 text-white">
                  <Star className="w-3 h-3 mr-1" />
                  Exclusive
                </Badge>
              )}
              {episode.quality === 'Lossless' && (
                <Badge className="bg-blue-500 text-white">
                  <AudioLines className="w-3 h-3 mr-1" />
                  Lossless
                </Badge>
              )}
            </div>

            {/* Duration and quality */}
            <div className="absolute bottom-3 right-3 space-y-1">
              <Badge className="bg-black/80 text-white">
                <Clock className="w-3 h-3 mr-1" />
                {formatDuration(episode.duration)}
              </Badge>
              <Badge className="bg-black/80 text-white">
                {episode.quality}
              </Badge>
            </div>

            {/* Progress bar for listened episodes */}
            {listenHistory.includes(episode.id) && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-300">
                <div className="h-full bg-blue-500" style={{ width: `${Math.random() * 100}%` }} />
              </div>
            )}

            {/* Quick action buttons */}
            <div className={`absolute top-3 right-3 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/80 text-white hover:bg-black w-8 h-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'save');
                }}
              >
                <Bookmark className={`w-3 h-3 ${savedEpisodes.includes(episode.id) ? 'fill-current' : ''}`} />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/80 text-white hover:bg-black w-8 h-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'like');
                }}
              >
                <Heart className={`w-3 h-3 ${likedEpisodes.includes(episode.id) ? 'fill-current text-red-500' : ''}`} />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/80 text-white hover:bg-black w-8 h-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'share');
                }}
              >
                <Share2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Content */}
        <CardContent className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
          {/* Podcast info */}
          <div className="mb-3">
            <p className="text-sm font-medium text-black mb-1">{episode.podcastName}</p>
            <div className="flex items-center gap-2">
              <p className="text-xs text-gray-600">by {episode.host}</p>
              {episode.guest && (
                <p className="text-xs text-gray-600">with {episode.guest}</p>
              )}
            </div>
          </div>

          {/* Episode title and category */}
          <div className="mb-3">
            <h3 className="font-semibold text-black mb-1 line-clamp-2">{episode.title}</h3>
            <Badge variant="outline" className="text-xs">
              {episode.category}
            </Badge>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <Headphones className="w-3 h-3 mr-1" />
                {formatListens(episode.listens)}
              </span>
              <span className="flex items-center">
                <Heart className="w-3 h-3 mr-1" />
                {formatListens(episode.likes)}
              </span>
              <span className="flex items-center">
                <MessageCircle className="w-3 h-3 mr-1" />
                {formatListens(episode.comments)}
              </span>
            </div>
            <div className="flex items-center">
              <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
              <span>{episode.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{episode.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {episode.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
            {episode.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{episode.tags.length - 3} more
              </Badge>
            )}
          </div>

          {/* Engagement metrics */}
          <div className="space-y-2 text-xs text-gray-500 mb-3">
            <div className="flex justify-between">
              <span>Engagement Score:</span>
              <div className="flex items-center">
                <Progress value={episode.engagement.engagementScore} className="w-16 h-1 mr-2" />
                <span>{episode.engagement.engagementScore.toFixed(1)}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span>Average Listen Time:</span>
              <span>{episode.engagement.averageListenTime.toFixed(1)}%</span>
            </div>
          </div>

          {/* Series info */}
          {episode.seriesId && (
            <div className="bg-gray-50 rounded-lg p-2 mb-3">
              <p className="text-xs font-medium text-black">{episode.podcastName}</p>
              {episode.seasonNumber && episode.episodeNumber && (
                <p className="text-xs text-gray-500">S{episode.seasonNumber} E{episode.episodeNumber}</p>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'play');
                }}
              >
                <Play className="w-3 h-3 mr-1" />
                Listen
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEpisodeAction(episode.id, 'save');
                }}
              >
                <Bookmark className="w-3 h-3 mr-1" />
                Save
              </Button>
            </div>
            <Button size="sm" variant="ghost">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Release date */}
          <p className="text-xs text-gray-400 mt-2">
            {new Date(episode.releaseDate).toLocaleDateString()}
          </p>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  Fashion Podcast Studio
                </h1>
                <p className="text-lg text-black">Discover exclusive fashion podcasts, interviews, and audio content from industry leaders and innovators</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showCreatorModal} onOpenChange={setShowCreatorModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black">
                      <Users className="h-4 w-4 mr-2" />
                      Creators
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Button className="bg-black text-white">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Podcast
                </Button>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm font-medium text-black">{liveStats.totalPodcasts.toLocaleString()} Podcasts</span>
                    </div>
                    <div className="flex items-center">
                      <Headphones className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalEpisodes.toLocaleString()} Episodes</span>
                    </div>
                    <div className="flex items-center">
                      <Radio className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.liveShows} Live Shows</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalCreators.toLocaleString()} Creators</span>
                    </div>
                    <div className="flex items-center">
                      <Crown className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.premiumContent.toLocaleString()} Premium</span>
                    </div>
                    <div className="flex items-center">
                      <Volume2 className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalListens.toLocaleString()} Total Listens</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-white border-2 border-gray-200">
                <TabsTrigger value="trending" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live Shows
                </TabsTrigger>
                <TabsTrigger value="podcasts" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Mic className="h-4 w-4 mr-2" />
                  Podcasts
                </TabsTrigger>
                <TabsTrigger value="creators" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Users className="h-4 w-4 mr-2" />
                  Creators
                </TabsTrigger>
                <TabsTrigger value="playlists" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <List className="h-4 w-4 mr-2" />
                  Playlists
                </TabsTrigger>
                <TabsTrigger value="library" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Library className="h-4 w-4 mr-2" />
                  Library
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-black">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="grid">Grid</SelectItem>
                    <SelectItem value="list">List</SelectItem>
                    <SelectItem value="compact">Compact</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="border-black text-black">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Trending Tab */}
            <TabsContent value="trending" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Enhanced Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Categories */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-black flex items-center text-lg">
                        <Grid className="h-5 w-5 mr-2" />
                        Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 pt-0">
                      {categories.map((category) => {
                        const IconComponent = category.icon;
                        const isSelected = selectedCategory === category.id;
                        return (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 group ${
                              isSelected
                                ? 'bg-black text-white border border-black'
                                : 'text-black border border-transparent hover:bg-gray-50 hover:border-gray-200'
                            }`}
                          >
                            <div className="flex items-center flex-1 min-w-0">
                              <IconComponent className={`h-4 w-4 mr-3 flex-shrink-0 ${
                                isSelected ? 'text-white' : 'text-gray-600'
                              }`} />
                              <span className="text-sm font-medium truncate">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end ml-2 flex-shrink-0">
                              <div className={`text-xs font-bold px-2 py-1 rounded-md mb-1 ${
                                isSelected 
                                  ? 'bg-white text-black' 
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {category.count.toLocaleString()}+
                              </div>
                              <div className={`text-xs font-medium ${
                                isSelected ? 'text-green-300' : 'text-green-600'
                              }`}>
                                {category.trend}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Live Shows */}
                  <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Radio className="h-5 w-5 mr-2 text-blue-500" />
                        Live Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 bg-white rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black text-sm line-clamp-1">Fashion Week Live Commentary</h4>
                          <Badge className="bg-blue-500 text-white animate-pulse">
                            <Radio className="w-3 h-3 mr-1" />
                            Live
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-2 line-clamp-2">Real-time analysis of Paris Fashion Week shows with expert commentary and behind-the-scenes insights.</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-blue-600">Fashion Insider Radio</span>
                          <span className="text-xs text-gray-500">12.4K listeners</span>
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black text-sm line-clamp-1">Sustainable Style Q&A</h4>
                          <Badge className="bg-blue-500 text-white animate-pulse">
                            <Radio className="w-3 h-3 mr-1" />
                            Live
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-2 line-clamp-2">Live Q&A session about sustainable fashion practices with industry experts.</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-blue-600">Eco Fashion Talk</span>
                          <span className="text-xs text-gray-500">8.7K listeners</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Trending Podcasts */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Mic className="h-5 w-5 mr-2 text-purple-500" />
                        Trending Podcasts
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {enhancedPodcasts.slice(0, 2).map((podcast) => (
                        <div key={podcast.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <img src={podcast.coverImage} alt="" className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black line-clamp-1">{podcast.name}</p>
                            <p className="text-xs text-gray-600">{podcast.episodeCount} episodes • {podcast.host}</p>
                            <div className="flex items-center mt-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                              <span className="text-xs text-gray-500">{podcast.rating}</span>
                              <span className="text-xs text-gray-400 ml-2">{(podcast.subscribers / 1000000).toFixed(1)}M subs</span>
                            </div>
                          </div>
                        </div>
                      ))}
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
                          placeholder="Search episodes, podcasts, hosts, or guests..."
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
                          <SelectItem value="popular">Most Liked</SelectItem>
                          <SelectItem value="rating">Highest Rated</SelectItem>
                          <SelectItem value="duration">Duration</SelectItem>
                          <SelectItem value="engagement">Engagement</SelectItem>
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

                    {/* Advanced Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Languages</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="French">French</SelectItem>
                          <SelectItem value="Italian">Italian</SelectItem>
                          <SelectItem value="Spanish">Spanish</SelectItem>
                          <SelectItem value="German">German</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Audio Quality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Qualities</SelectItem>
                          <SelectItem value="Standard">Standard</SelectItem>
                          <SelectItem value="High">High Quality</SelectItem>
                          <SelectItem value="Lossless">Lossless</SelectItem>
                        </SelectContent>
                      </Select>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="premium-only"
                          checked={showPremiumOnly}
                          onChange={(e) => setShowPremiumOnly(e.target.checked)}
                          className="rounded border-black"
                        />
                        <Label htmlFor="premium-only" className="text-sm text-black">Premium Only</Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="live-only"
                          checked={showLiveOnly}
                          onChange={(e) => setShowLiveOnly(e.target.checked)}
                          className="rounded border-black"
                        />
                        <Label htmlFor="live-only" className="text-sm text-black">Live Only</Label>
                      </div>
                    </div>

                    {/* Results summary */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        {sortedEpisodes.length.toLocaleString()} episodes found
                        {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                      </p>
                    </div>
                  </div>

                  {/* Enhanced Episode Grid */}
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 gap-8'
                  }`}>
                    {sortedEpisodes.map((episode, index) => (
                      <EnhancedEpisodeCard key={episode.id} episode={episode} index={index} />
                    ))}
                  </div>

                  {/* Load more */}
                  {sortedEpisodes.length > 0 && (
                    <div className="text-center mt-8">
                      <Button variant="outline" className="border-black text-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Episodes
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Audio Player Modal */}
          <Dialog open={showPlayerModal} onOpenChange={setShowPlayerModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] p-0">
              {currentEpisode && (
                <div className="space-y-4">
                  {/* Audio Player */}
                  <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-t-lg overflow-hidden p-6">
                    <div className="flex items-center space-x-6">
                      <img 
                        src={currentEpisode.coverImage} 
                        alt={currentEpisode.title}
                        className="w-32 h-32 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-black mb-2">{currentEpisode.title}</h2>
                        <p className="text-lg text-gray-600 mb-2">{currentEpisode.podcastName}</p>
                        <p className="text-sm text-gray-500">by {currentEpisode.host}</p>
                        {currentEpisode.guest && (
                          <p className="text-sm text-gray-500">with {currentEpisode.guest}</p>
                        )}
                      </div>
                    </div>

                    {/* Audio Controls */}
                    <div className="mt-6 space-y-4">
                      <div className="flex items-center justify-center space-x-4">
                        <Button variant="outline" size="sm">
                          <SkipBack className="w-4 h-4" />
                        </Button>
                        <Button size="lg" className="bg-black text-white hover:bg-gray-800">
                          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                        </Button>
                        <Button variant="outline" size="sm">
                          <SkipForward className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>00:00</span>
                          <span>{currentEpisode.duration}</span>
                        </div>
                        <Progress value={25} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Button variant="ghost" size="sm">
                            <Shuffle className={`w-4 h-4 ${isShuffleOn ? 'text-blue-500' : ''}`} />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Repeat className={`w-4 h-4 ${isRepeatOn ? 'text-blue-500' : ''}`} />
                          </Button>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </Button>
                          <div className="w-24">
                            <Progress value={volume} className="h-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Episode Info */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <span className="flex items-center text-sm text-gray-600">
                          <Headphones className="w-4 h-4 mr-1" />
                          {currentEpisode.listens.toLocaleString()} listens
                        </span>
                        <span className="text-sm text-gray-600">
                          {new Date(currentEpisode.releaseDate).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEpisodeAction(currentEpisode.id, 'like')}
                          className={likedEpisodes.includes(currentEpisode.id) ? 'bg-red-50 border-red-200' : ''}
                        >
                          <Heart className={`w-4 h-4 mr-1 ${likedEpisodes.includes(currentEpisode.id) ? 'text-red-500 fill-current' : ''}`} />
                          {currentEpisode.likes.toLocaleString()}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEpisodeAction(currentEpisode.id, 'save')}
                        >
                          <Bookmark className={`w-4 h-4 mr-1 ${savedEpisodes.includes(currentEpisode.id) ? 'fill-current' : ''}`} />
                          Save
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEpisodeAction(currentEpisode.id, 'share')}
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-gray-700 mb-4">{currentEpisode.description}</p>
                      
                      {/* Chapters */}
                      {currentEpisode.chapters.length > 0 && (
                        <div>
                          <h4 className="font-medium text-black mb-3">Chapters</h4>
                          <div className="space-y-2">
                            {currentEpisode.chapters.map((chapter, index) => (
                              <div key={index} className="flex items-center justify-between p-2 rounded hover:bg-gray-50 cursor-pointer">
                                <div>
                                  <p className="text-sm font-medium text-black">{chapter.title}</p>
                                  <p className="text-xs text-gray-500">{chapter.description}</p>
                                </div>
                                <span className="text-xs text-gray-400">{chapter.timestamp}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {currentEpisode.tags.map(tag => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Save Episode Modal */}
          <Dialog open={showSaveModal} onOpenChange={setShowSaveModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] bg-white border-2 border-gray-200">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <Bookmark className="h-6 w-6 mr-3 text-black" />
                  Save Episode to Collection
                </DialogTitle>
              </DialogHeader>

              {selectedEpisodeToSave && (
                <div className="space-y-6 p-6">
                  {/* Episode Preview */}
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <img 
                      src={selectedEpisodeToSave.coverImage} 
                      alt={selectedEpisodeToSave.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-black text-lg line-clamp-1">{selectedEpisodeToSave.title}</h3>
                      <p className="text-gray-600">{selectedEpisodeToSave.podcastName}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-sm text-gray-500">{selectedEpisodeToSave.duration}</span>
                        <Badge variant="outline" className="text-xs">
                          {selectedEpisodeToSave.category}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Collection Management Tabs */}
                  <Tabs defaultValue="collections" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 bg-gray-100 border border-gray-200">
                      <TabsTrigger value="collections" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Bookmark className="h-4 w-4 mr-2" />
                        Collections
                      </TabsTrigger>
                      <TabsTrigger value="playlists" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <List className="h-4 w-4 mr-2" />
                        Playlists
                      </TabsTrigger>
                      <TabsTrigger value="tags" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Tag className="h-4 w-4 mr-2" />
                        Tags
                      </TabsTrigger>
                      <TabsTrigger value="notes" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Edit className="h-4 w-4 mr-2" />
                        Notes
                      </TabsTrigger>
                    </TabsList>

                    {/* Collections Tab */}
                    <TabsContent value="collections" className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-black">My Collections</h4>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Plus className="h-4 w-4 mr-2" />
                            New Collection
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: 'listen-later', name: 'Listen Later', count: 24, icon: Clock, color: 'blue' },
                            { id: 'favorites', name: 'Favorites', count: 18, icon: Heart, color: 'red' },
                            { id: 'business-insights', name: 'Business Insights', count: 12, icon: TrendingUp, color: 'green' },
                            { id: 'sustainability', name: 'Sustainability Focus', count: 8, icon: Globe, color: 'emerald' },
                            { id: 'interviews', name: 'Best Interviews', count: 15, icon: Mic, color: 'purple' },
                            { id: 'weekly-digest', name: 'Weekly Digest', count: 6, icon: Calendar, color: 'orange' }
                          ].map((collection) => {
                            const IconComponent = collection.icon;
                            return (
                              <div
                                key={collection.id}
                                className="p-3 border border-gray-200 rounded-lg cursor-pointer"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-3">
                                    <div className={`p-2 rounded-lg bg-${collection.color}-100`}>
                                      <IconComponent className={`h-4 w-4 text-${collection.color}-600`} />
                                    </div>
                                    <div>
                                      <p className="font-medium text-black text-sm">{collection.name}</p>
                                      <p className="text-xs text-gray-500">{collection.count} episodes</p>
                                    </div>
                                  </div>
                                  <input 
                                    type="checkbox" 
                                    className="w-4 h-4 rounded border-gray-300" 
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </TabsContent>

                    {/* Playlists Tab */}
                    <TabsContent value="playlists" className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-black">Smart Playlists</h4>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            <Plus className="h-4 w-4 mr-2" />
                            Create Playlist
                          </Button>
                        </div>

                        <div className="space-y-2">
                          {[
                            { name: 'Morning Motivation', episodes: 12, duration: '2h 34m', auto: true },
                            { name: 'Fashion Week Special', episodes: 8, duration: '3h 45m', auto: false },
                            { name: 'Sustainability Series', episodes: 15, duration: '4h 12m', auto: true },
                            { name: 'Designer Interviews', episodes: 20, duration: '6h 28m', auto: false }
                          ].map((playlist, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-purple-100 rounded-lg">
                                  <List className="h-4 w-4 text-purple-600" />
                                </div>
                                <div>
                                  <div className="flex items-center space-x-2">
                                    <p className="font-medium text-black text-sm">{playlist.name}</p>
                                    {playlist.auto && (
                                      <Badge variant="outline" className="text-xs border-blue-200 text-blue-600">
                                        Auto
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-gray-500">{playlist.episodes} episodes • {playlist.duration}</p>
                                </div>
                              </div>
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 rounded border-gray-300" 
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    {/* Tags Tab */}
                    <TabsContent value="tags" className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Add Tags</h4>
                        
                        <div className="space-y-3">
                          <Input
                            placeholder="Add custom tags (comma separated)"
                            className="border-black text-black"
                          />
                          
                          <div className="space-y-2">
                            <p className="text-sm text-gray-600">Suggested Tags:</p>
                            <div className="flex flex-wrap gap-2">
                              {['business-strategy', 'sustainability', 'fashion-week', 'designer-profile', 'trend-analysis', 'innovation', 'luxury-fashion', 'retail-insights'].map((tag) => (
                                <Button
                                  key={tag}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs border-gray-300"
                                >
                                  <Hash className="h-3 w-3 mr-1" />
                                  {tag}
                                </Button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm text-gray-600">Popular Tags:</p>
                            <div className="flex flex-wrap gap-2">
                              {[
                                { tag: 'must-listen', count: 156 },
                                { tag: 'expert-interview', count: 89 },
                                { tag: 'industry-insights', count: 234 },
                                { tag: 'fashion-history', count: 67 },
                                { tag: 'sustainable-fashion', count: 145 }
                              ].map((item) => (
                                <Button
                                  key={item.tag}
                                  variant="outline"
                                  size="sm"
                                  className="text-xs border-gray-300"
                                >
                                  <Hash className="h-3 w-3 mr-1" />
                                  {item.tag}
                                  <Badge variant="secondary" className="ml-2 text-xs">
                                    {item.count}
                                  </Badge>
                                </Button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    {/* Notes Tab */}
                    <TabsContent value="notes" className="space-y-4">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-black">Personal Notes</h4>
                        
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="episode-notes" className="text-sm text-black">Episode Notes</Label>
                            <textarea
                              id="episode-notes"
                              placeholder="Add your thoughts, key takeaways, or reminders about this episode..."
                              className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none text-black"
                            />
                          </div>

                          <div>
                            <Label htmlFor="timestamp-notes" className="text-sm text-black">Timestamp Notes</Label>
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Input
                                  placeholder="Timestamp (e.g., 12:34)"
                                  className="w-24 border-black text-black"
                                />
                                <Input
                                  placeholder="Note for this timestamp..."
                                  className="flex-1 border-black text-black"
                                />
                                <Button size="sm" variant="outline" className="border-black text-black">
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>

                          <div>
                            <Label className="text-sm text-black">Rating & Review</Label>
                            <div className="flex items-center space-x-4 mt-2">
                              <div className="flex items-center space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className="h-5 w-5 cursor-pointer hover:text-yellow-500 text-gray-300"
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">Rate this episode</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Save Options */}
                  <div className="border-t border-gray-200 pt-4 space-y-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-black">Save Options</h4>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="auto-download"
                              className="w-4 h-4 rounded border-gray-300"
                            />
                            <Label htmlFor="auto-download" className="text-sm text-black">Auto-download for offline listening</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="notifications"
                              className="w-4 h-4 rounded border-gray-300"
                            />
                            <Label htmlFor="notifications" className="text-sm text-black">Notify when similar episodes are released</Label>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="transcript"
                              className="w-4 h-4 rounded border-gray-300"
                            />
                            <Label htmlFor="transcript" className="text-sm text-black">Save transcript for searchability</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="share-publicly"
                              className="w-4 h-4 rounded border-gray-300"
                            />
                            <Label htmlFor="share-publicly" className="text-sm text-black">Add to public saved episodes</Label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          onClick={() => setShowSaveModal(false)}
                          className="border-gray-300 text-gray-600"
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="outline"
                          className="border-black text-black"
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          Quick Save to Listen Later
                        </Button>
                      </div>
                      
                      <Button
                        onClick={() => {
                          if (selectedEpisodeToSave) {
                            setSavedEpisodes(prev => [...prev, selectedEpisodeToSave.id]);
                            toast({
                              title: "Episode Saved Successfully",
                              description: `"${selectedEpisodeToSave.title}" has been saved to your collections with all selected options.`,
                            });
                            setShowSaveModal(false);
                            setSelectedEpisodeToSave(null);
                          }
                        }}
                        className="bg-black text-white"
                      >
                        <Bookmark className="h-4 w-4 mr-2" />
                        Save Episode
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Analytics Modal */}
          <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
            <DialogContent className="max-w-7xl max-h-[90vh] bg-white border-2 border-gray-200">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-black flex items-center">
                  <BarChart3 className="h-6 w-6 mr-3 text-black" />
                  Fashion Podcast Analytics Dashboard
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 p-6">
                {/* Analytics Navigation */}
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-6 bg-gray-100 border border-gray-200">
                    <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <PieChart className="h-4 w-4 mr-2" />
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="audience" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Audience
                    </TabsTrigger>
                    <TabsTrigger value="content" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Mic className="h-4 w-4 mr-2" />
                      Content
                    </TabsTrigger>
                    <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Engagement
                    </TabsTrigger>
                    <TabsTrigger value="revenue" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Revenue
                    </TabsTrigger>
                    <TabsTrigger value="insights" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Insights
                    </TabsTrigger>
                  </TabsList>

                  {/* Overview Tab */}
                  <TabsContent value="overview" className="space-y-6">
                    {/* Key Metrics Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card className="border-2 border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Total Listens</p>
                              <p className="text-2xl font-bold text-black">24.8M</p>
                              <p className="text-xs text-green-600">+18.5% vs last month</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg">
                              <Headphones className="h-6 w-6 text-blue-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Active Listeners</p>
                              <p className="text-2xl font-bold text-black">485K</p>
                              <p className="text-xs text-green-600">+12.3% vs last month</p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg">
                              <Users className="h-6 w-6 text-green-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Avg. Listen Time</p>
                              <p className="text-2xl font-bold text-black">34m</p>
                              <p className="text-xs text-green-600">+8.7% vs last month</p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-lg">
                              <Clock className="h-6 w-6 text-purple-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="border-2 border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Revenue</p>
                              <p className="text-2xl font-bold text-black">$127K</p>
                              <p className="text-xs text-green-600">+25.4% vs last month</p>
                            </div>
                            <div className="p-3 bg-yellow-100 rounded-lg">
                              <DollarSign className="h-6 w-6 text-yellow-600" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Charts Row */}
                    <div className="grid lg:grid-cols-2 gap-6">
                      {/* Listen Trends Chart */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <LineChart className="h-5 w-5 mr-2" />
                            Listen Trends (Last 30 Days)
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-64 flex items-center justify-center border border-gray-200 rounded bg-gray-50">
                            <div className="text-center">
                              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                              <p className="text-sm text-gray-600">Interactive listening trends chart</p>
                              <p className="text-xs text-gray-500">Peak: 2.4M daily listens on Mar 15</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Top Categories Performance */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Target className="h-5 w-5 mr-2" />
                            Top Performing Categories
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {[
                              { category: 'Business & Strategy', listens: '8.2M', growth: '+28%', color: 'blue' },
                              { category: 'Designer Interviews', listens: '6.7M', growth: '+22%', color: 'purple' },
                              { category: 'Sustainability', listens: '4.1M', growth: '+35%', color: 'green' },
                              { category: 'Fashion History', listens: '3.8M', growth: '+15%', color: 'orange' },
                              { category: 'Trend Analysis', listens: '2.0M', growth: '+42%', color: 'red' }
                            ].map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-3 h-3 rounded-full bg-${item.color}-500`}></div>
                                  <div>
                                    <p className="font-medium text-black text-sm">{item.category}</p>
                                    <p className="text-xs text-gray-500">{item.listens} total listens</p>
                                  </div>
                                </div>
                                <Badge className={`bg-green-100 text-green-700 border-green-200`}>
                                  {item.growth}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Audience Tab */}
                  <TabsContent value="audience" className="space-y-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                      {/* Demographics */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black">Listener Demographics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Age Groups</p>
                            <div className="space-y-2">
                              {[
                                { range: '18-24', percentage: 22, count: '106K' },
                                { range: '25-34', percentage: 38, count: '184K' },
                                { range: '35-44', percentage: 25, count: '121K' },
                                { range: '45-54', percentage: 12, count: '58K' },
                                { range: '55+', percentage: 3, count: '14K' }
                              ].map((age) => (
                                <div key={age.range} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{age.range}</span>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-20 h-2 bg-gray-200 rounded">
                                      <div 
                                        className="h-2 bg-blue-500 rounded" 
                                        style={{ width: `${age.percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs text-gray-500 w-12">{age.percentage}%</span>
                                    <span className="text-xs text-gray-500 w-12">{age.count}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-sm text-gray-600 mb-2">Gender Distribution</p>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Female</span>
                                <span className="text-sm font-medium text-black">68% (330K)</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Male</span>
                                <span className="text-sm font-medium text-black">30% (145K)</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">Other</span>
                                <span className="text-sm font-medium text-black">2% (10K)</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Geographic Data */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black">Top Locations</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {[
                              { country: 'United States', listeners: '145K', percentage: 30 },
                              { country: 'United Kingdom', listeners: '67K', percentage: 14 },
                              { country: 'France', listeners: '52K', percentage: 11 },
                              { country: 'Italy', listeners: '39K', percentage: 8 },
                              { country: 'Germany', listeners: '34K', percentage: 7 },
                              { country: 'Canada', listeners: '29K', percentage: 6 },
                              { country: 'Australia', listeners: '24K', percentage: 5 }
                            ].map((location) => (
                              <div key={location.country} className="flex items-center justify-between">
                                <span className="text-sm text-black">{location.country}</span>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm text-gray-600">{location.listeners}</span>
                                  <span className="text-xs text-gray-500">({location.percentage}%)</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Listening Behavior */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black">Listening Behavior</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <p className="text-sm text-gray-600 mb-2">Peak Listening Times</p>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Morning (6-10 AM)</span>
                                <span className="text-sm font-medium text-black">35%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Commute (5-7 PM)</span>
                                <span className="text-sm font-medium text-black">28%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Evening (8-11 PM)</span>
                                <span className="text-sm font-medium text-black">22%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Lunch (12-2 PM)</span>
                                <span className="text-sm font-medium text-black">15%</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm text-gray-600 mb-2">Platform Distribution</p>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Mobile App</span>
                                <span className="text-sm font-medium text-black">52%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Web Browser</span>
                                <span className="text-sm font-medium text-black">31%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Smart Speakers</span>
                                <span className="text-sm font-medium text-black">17%</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Content Tab */}
                  <TabsContent value="content" className="space-y-6">
                    <div className="grid lg:grid-cols-2 gap-6">
                      {/* Top Episodes */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black">Top Performing Episodes</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {enhancedEpisodes.slice(0, 5).map((episode, index) => (
                              <div key={episode.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                                <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded text-sm font-bold text-black">
                                  #{index + 1}
                                </div>
                                <img src={episode.coverImage} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-black text-sm line-clamp-1">{episode.title}</p>
                                  <p className="text-xs text-gray-600">{episode.host}</p>
                                  <div className="flex items-center space-x-4 mt-1">
                                    <span className="text-xs text-gray-500">{(episode.listens / 1000000).toFixed(1)}M listens</span>
                                    <span className="text-xs text-gray-500">{episode.engagement.completionRate}% completion</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Content Performance Metrics */}
                      <Card className="border-2 border-gray-200">
                        <CardHeader>
                          <CardTitle className="text-black">Content Performance Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <p className="text-sm text-blue-600">Avg. Episode Length</p>
                              <p className="text-xl font-bold text-blue-700">42m 35s</p>
                              <p className="text-xs text-blue-600">+5m vs last month</p>
                            </div>
                            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                              <p className="text-sm text-green-600">Completion Rate</p>
                              <p className="text-xl font-bold text-green-700">73.8%</p>
                              <p className="text-xs text-green-600">+2.1% vs last month</p>
                            </div>
                            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <p className="text-sm text-purple-600">Episodes Published</p>
                              <p className="text-xl font-bold text-purple-700">156</p>
                              <p className="text-xs text-purple-600">+23 vs last month</p>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                              <p className="text-sm text-orange-600">Avg. Rating</p>
                              <p className="text-xl font-bold text-orange-700">4.7★</p>
                              <p className="text-xs text-orange-600">+0.2 vs last month</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm text-gray-600 mb-3">Content Type Performance</p>
                            <div className="space-y-2">
                              {[
                                { type: 'Expert Interviews', engagement: 89, listens: '12.4M' },
                                { type: 'Industry Analysis', engagement: 82, listens: '8.7M' },
                                { type: 'Designer Spotlights', engagement: 78, listens: '6.2M' },
                                { type: 'Trend Discussions', engagement: 75, listens: '4.8M' },
                                { type: 'News & Updates', engagement: 71, listens: '3.1M' }
                              ].map((content) => (
                                <div key={content.type} className="flex items-center justify-between">
                                  <span className="text-sm text-black">{content.type}</span>
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xs text-gray-500">{content.listens}</span>
                                    <div className="w-16 h-2 bg-gray-200 rounded">
                                      <div 
                                        className="h-2 bg-purple-500 rounded" 
                                        style={{ width: `${content.engagement}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs text-gray-500 w-8">{content.engagement}%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                    <div className="flex items-center space-x-3">
                      <Button variant="outline" className="border-black text-black">
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </Button>
                      <Button variant="outline" className="border-black text-black">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Dashboard
                      </Button>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" onClick={() => setShowAnalyticsModal(false)} className="border-gray-300 text-gray-600">
                        Close
                      </Button>
                      <Button className="bg-black text-white">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure Analytics
                      </Button>
                    </div>
                  </div>
                </Tabs>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}