import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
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
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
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

export default function FashionPodcasts() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Enhanced state management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedQuality, setSelectedQuality] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [likedEpisodes, setLikedEpisodes] = useState<string[]>([]);
  const [savedEpisodes, setSavedEpisodes] = useState<string[]>([]);

  // API Queries - Fetch real podcast data from backend
  const { data: episodesData, isLoading: episodesLoading } = useQuery({
    queryKey: ['/api/episodes', { 
      search: searchQuery,
      limit: 100 
    }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      params.append('limit', '100');
      
      const response = await fetch(`/api/episodes?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch episodes');
      return response.json();
    }
  });

  // Mutations for user interactions
  const likeMutation = useMutation({
    mutationFn: async (episodeId: string) => {
      return await apiRequest(`/api/episodes/${episodeId}/like`, {
        method: 'POST'
      });
    },
    onSuccess: (data, episodeId) => {
      if (data.liked) {
        setLikedEpisodes(prev => [...prev, episodeId]);
      } else {
        setLikedEpisodes(prev => prev.filter(id => id !== episodeId));
      }
      queryClient.invalidateQueries({ queryKey: ['/api/episodes'] });
      toast({
        title: data.liked ? "Episode Liked" : "Episode Unliked",
        description: data.liked ? "Added to your liked episodes" : "Removed from liked episodes"
      });
    }
  });

  // Get real data or fallback to empty arrays
  const enhancedEpisodes = episodesData?.episodes || [];

  // Quick filter options
  const quickFilters = [
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: '#EF4444', count: 1856 },
    { id: 'premium', label: 'Premium', icon: Crown, color: '#F59E0B', count: 456 },
    { id: 'live', label: 'Live Shows', icon: Radio, color: '#EF4444', count: 89 },
    { id: 'new', label: 'New Episodes', icon: Sparkles, color: '#10B981', count: 234 }
  ];

  // Filter and sort logic
  const filteredEpisodes = enhancedEpisodes.filter(episode => {
    const matchesSearch = searchQuery === '' || 
      episode.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.podcastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      episode.host.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || episode.category?.toLowerCase() === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const sortedEpisodes = [...filteredEpisodes].sort((a, b) => {
    switch(sortBy) {
      case 'trending': return (b.listens || 0) - (a.listens || 0);
      case 'newest': return new Date(b.releaseDate || 0).getTime() - new Date(a.releaseDate || 0).getTime();
      case 'popular': return (b.likes || 0) - (a.likes || 0);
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
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'}`,
    });
  };

  const handleEpisodeAction = (episodeId: string, action: 'like' | 'save' | 'share' | 'play') => {
    const episode = enhancedEpisodes.find(e => e.id === episodeId);
    if (!episode) return;

    switch(action) {
      case 'like':
        likeMutation.mutate(episodeId);
        break;
      case 'save':
        setSavedEpisodes(prev => 
          prev.includes(episodeId) 
            ? prev.filter(id => id !== episodeId)
            : [...prev, episodeId]
        );
        toast({ title: "Episode saved!", description: "Added to your saved episodes" });
        break;
      case 'share':
        navigator.clipboard.writeText(`${window.location.origin}/podcast/${episodeId}`);
        toast({ title: "Link copied!", description: "Episode link copied to clipboard" });
        break;
      case 'play':
        toast({ title: "Playing episode", description: episode.title });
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
      <div 
        key={index}
        data-testid={`episode-card-${episode.id}`}
        className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
          isHovered 
            ? 'border-purple-200 dark:border-purple-800 bg-gradient-to-br from-white to-purple-50/50 dark:from-gray-800 dark:to-purple-900/20 shadow-xl' 
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:shadow-lg'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Premium Badge */}
        {episode.isPremium && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Crown className="w-3 h-3" />
            Premium
          </div>
        )}

        {/* Episode Header */}
        <div className="flex gap-4 mb-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              {episode.coverImage && imageLoaded ? (
                <img 
                  src={episode.coverImage} 
                  alt={episode.title}
                  className="w-full h-full object-cover"
                  onLoad={() => setImageLoaded(true)}
                />
              ) : (
                <Headphones className="w-8 h-8 text-white" />
              )}
            </div>
            
            {/* Live Indicator */}
            {episode.isLive && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                LIVE
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-1 rounded-full">
                {episode.category}
              </span>
              {episode.isExclusive && <Star className="w-4 h-4 text-amber-500" />}
            </div>
            
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {episode.title}
            </h3>
            
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span className="font-medium">{episode.podcastName}</span>
              <span className="mx-2">•</span>
              <span>{episode.host}</span>
              {episode.guest && (
                <>
                  <span className="mx-2">•</span>
                  <span className="text-purple-600 dark:text-purple-400">ft. {episode.guest}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Episode Description */}
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
          {episode.description}
        </p>

        {/* Episode Stats & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatDuration(episode.duration || '0:00')}
            </div>
            <div className="flex items-center gap-1">
              <Headphones className="w-4 h-4" />
              {formatListens(episode.listens || 0)}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-amber-500" />
              {(episode.rating || 0).toFixed(1)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); handleEpisodeAction(episode.id, 'like'); }}
              className={`p-2 rounded-full transition-colors ${
                likedEpisodes.includes(episode.id)
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              data-testid={`button-like-${episode.id}`}
            >
              <Heart className="w-4 h-4" />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); handleEpisodeAction(episode.id, 'save'); }}
              className={`p-2 rounded-full transition-colors ${
                savedEpisodes.includes(episode.id)
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              data-testid={`button-save-${episode.id}`}
            >
              <Bookmark className="w-4 h-4" />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); handleEpisodeAction(episode.id, 'share'); }}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              data-testid={`button-share-${episode.id}`}
            >
              <Share2 className="w-4 h-4" />
            </button>
            
            <button
              onClick={(e) => { e.stopPropagation(); handleEpisodeAction(episode.id, 'play'); }}
              className="ml-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-colors flex items-center gap-2 font-medium"
              data-testid={`button-play-${episode.id}`}
            >
              <Play className="w-4 h-4" />
              Play
            </button>
          </div>
        </div>

        {/* Tags */}
        {episode.tags && episode.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {episode.tags.slice(0, 3).map((tag, tagIndex) => (
              <span 
                key={tagIndex}
                className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Main render - Fashion Podcasts Dashboard  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Fashion Podcasts
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover the latest in fashion, sustainability, and industry insights
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search episodes, podcasts, or hosts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg"
              data-testid="input-search"
            />
          </div>
        </div>

        {/* Quick Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {quickFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleQuickFilter(filter.id)}
                data-testid={`filter-${filter.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeFilters.includes(filter.id)
                    ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600'
                }`}
              >
                <filter.icon className="w-4 h-4" />
                {filter.label}
                <span className="ml-1 text-xs opacity-75">
                  {filter.count.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Episodes Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedEpisodes.map((episode, index) => (
            <EnhancedEpisodeCard key={episode.id} episode={episode} index={index} />
          ))}
        </div>

        {/* Loading State */}
        {episodesLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        )}

        {/* Empty State */}
        {!episodesLoading && sortedEpisodes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No episodes found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}