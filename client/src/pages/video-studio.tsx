import { useState, useEffect, useRef } from 'react';

// Type definitions
interface VideoData {
  id: string;
  title?: string;
  channelTitle?: string;
  type?: string;
  isPremium?: boolean;
  thumbnail?: string;
  duration?: string;
  statistics?: {
    viewCount?: number;
    likeCount?: number;
  };
  snippet?: {
    title?: string;
    channelTitle?: string;
    thumbnails?: {
      high?: {
        url?: string;
      };
    };
  };
  publishedAt?: string;
}

interface EpisodeData {
  id: string;
  title?: string;
  podcastName?: string;
  host?: string;
  category?: string;
  releaseDate?: string;
  duration?: string;
  listens?: number;
  likes?: number;
}

interface PanelData {
  id: string;
  title: string;
  host: string;
  description: string;
  scheduledDate: string;
  duration: number;
  category: string;
  status: string;
  participants: number;
  maxParticipants: number;
  isPublic: boolean;
  tags: string[];
  speakers: string[];
}

interface LikeResponse {
  liked: boolean;
}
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
  Play, Search, Filter, Clock, Users, ThumbsUp, Share2, Eye, Bookmark,
  Star, Crown, Sparkles, TrendingUp, Calendar, Film, Video,
  Settings, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward,
  Pause, Repeat, Shuffle, Download, Upload, Edit, Trash2, Archive,
  MoreHorizontal, MessageCircle, Heart, Send, UserPlus, Bell,
  Grid, List, Layers, Tag, Globe, Lock, Unlock, Award, Medal,
  Zap, Target, Lightbulb, Camera, Mic, Monitor, Smartphone,
  Headphones, Radio, Music, Palette, Wand2, RefreshCw, Save, Gift,
  Copy, Link, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  ArrowUp, ArrowDown, Hash, AtSign, DollarSign, Home, Compass,
  Library, History, Cast, BarChart3, Tablet, Activity, HardDrive,
  Folder, ShoppingBag, Shield, CreditCard, Brain, Plus, Check, X,
  MicOff, CameraOff, Phone, PhoneOff, Hand, FileText, UserCheck
} from "lucide-react";

export default function VideoStudio() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // State management
  const [activeTab, setActiveTab] = useState('videos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Videos specific state
  const [selectedVideoType, setSelectedVideoType] = useState('all');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [likedVideos, setLikedVideos] = useState<string[]>([]);
  const [savedVideos, setSavedVideos] = useState<string[]>([]);
  
  // Podcasts specific state
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedQuality, setSelectedQuality] = useState('all');
  const [likedEpisodes, setLikedEpisodes] = useState<string[]>([]);
  const [savedEpisodes, setSavedEpisodes] = useState<string[]>([]);
  
  // Live panels specific state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [selectedPanel, setSelectedPanel] = useState<PanelData | null>(null);
  const [registeredPanels, setRegisteredPanels] = useState<string[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(true);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  // Fetch Videos from YouTube API
  const { data: videosData, isLoading: videosLoading } = useQuery({
    queryKey: ['/api/media/videos', { search: searchQuery, category: selectedCategory }],
    enabled: activeTab === 'videos',
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory !== 'all') params.append('category', selectedCategory);
      
      const response = await fetch(`/api/media/videos?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch videos');
      return response.json();
    }
  });

  // Fetch Podcasts from API
  const { data: episodesData, isLoading: episodesLoading } = useQuery({
    queryKey: ['/api/episodes', { search: searchQuery, limit: 100 }],
    enabled: activeTab === 'podcasts',
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      params.append('limit', '100');
      
      const response = await fetch(`/api/episodes?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch episodes');
      return response.json();
    }
  });

  // Mock Live Panels Data (can be replaced with real API)
  const mockPanels = [
    {
      id: '1',
      title: 'The Future of Sustainable Fashion',
      host: 'Sarah Chen',
      description: 'Join industry leaders discussing innovative approaches to sustainable fashion and circular economy practices.',
      scheduledDate: '2024-12-20T15:00:00Z',
      duration: 90,
      category: 'Sustainability',
      status: 'upcoming',
      participants: 234,
      maxParticipants: 500,
      isPublic: true,
      tags: ['Sustainability', 'Innovation', 'Environment'],
      speakers: ['Stella McCartney', 'Gabriela Hearst', 'Eileen Fisher']
    },
    {
      id: '2',
      title: 'Digital Fashion Week: Behind the Scenes',
      host: 'Marcus Rodriguez',
      description: 'Exclusive look at how major fashion weeks are embracing digital transformation and virtual experiences.',
      scheduledDate: '2024-12-18T20:00:00Z',
      duration: 60,
      category: 'Technology',
      status: 'live',
      participants: 1200,
      maxParticipants: 1000,
      isPublic: true,
      tags: ['Digital Fashion', 'Technology', 'Fashion Week'],
      speakers: ['Caroline Rush', 'Marco Bizzarri', 'Imran Amed']
    },
    {
      id: '3',
      title: 'Emerging Designers Spotlight',
      host: 'Elena Volkov',
      description: 'Discover the next generation of fashion talent and their groundbreaking design philosophies.',
      scheduledDate: '2024-12-15T18:00:00Z',
      duration: 75,
      category: 'Design',
      status: 'ended',
      participants: 567,
      maxParticipants: 750,
      isPublic: true,
      tags: ['Emerging Designers', 'Innovation', 'Creativity'],
      speakers: ['Christopher John Rogers', 'Peter Do', 'Telfar Clemens']
    }
  ];

  // Get data based on active tab
  const videos = videosData?.videos || [];
  const episodes = episodesData?.episodes || [];
  const panels = mockPanels;

  // Filter logic based on active tab
  const getFilteredContent = () => {
    if (activeTab === 'videos') {
      return videos.filter((video: VideoData) => {
        const matchesSearch = !searchQuery || 
          video.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.channelTitle?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = selectedVideoType === 'all' || video.type === selectedVideoType;
        const matchesPremium = !showPremiumOnly || video.isPremium;
        return matchesSearch && matchesType && matchesPremium;
      });
    } else if (activeTab === 'podcasts') {
      return episodes.filter((episode: EpisodeData) => {
        const matchesSearch = !searchQuery || 
          episode.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          episode.podcastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          episode.host?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || episode.category?.toLowerCase() === selectedCategory;
        return matchesSearch && matchesCategory;
      });
    } else {
      return panels.filter(panel => {
        const matchesSearch = !searchQuery || 
          panel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          panel.host.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || panel.category?.toLowerCase() === selectedCategory;
        return matchesSearch && matchesCategory;
      });
    }
  };

  const filteredContent = getFilteredContent();

  // Sort logic
  const sortedContent = [...filteredContent].sort((a, b) => {
    switch(sortBy) {
      case 'trending':
        if (activeTab === 'videos') return (b.statistics?.viewCount || 0) - (a.statistics?.viewCount || 0);
        if (activeTab === 'podcasts') return (b.listens || 0) - (a.listens || 0);
        return (b.participants || 0) - (a.participants || 0);
      case 'newest':
        const dateA = new Date(a.releaseDate || a.publishedAt || a.scheduledDate || 0);
        const dateB = new Date(b.releaseDate || b.publishedAt || b.scheduledDate || 0);
        return dateB.getTime() - dateA.getTime();
      case 'popular':
        if (activeTab === 'videos') return (b.statistics?.likeCount || 0) - (a.statistics?.likeCount || 0);
        if (activeTab === 'podcasts') return (b.likes || 0) - (a.likes || 0);
        return (b.maxParticipants || 0) - (a.maxParticipants || 0);
      default:
        return 0;
    }
  });

  // Handle video interaction
  const handleVideoClick = (video: VideoData) => {
    setSelectedVideo(video);
    toast({
      title: "Video Selected",
      description: `Playing: ${video.title}`,
    });
  };

  // Handle podcast like
  const likeMutation = useMutation({
    mutationFn: async (episodeId: string) => {
      const response = await apiRequest('POST', `/api/episodes/${episodeId}/like`);
      return await response.json() as LikeResponse;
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

  // Handle panel registration
  const handlePanelRegistration = (panel: PanelData) => {
    const isRegistered = registeredPanels.includes(panel.id);
    if (isRegistered) {
      setRegisteredPanels(prev => prev.filter(id => id !== panel.id));
      toast({
        title: "Registration Cancelled",
        description: `You've been unregistered from ${panel.title}`,
      });
    } else {
      setRegisteredPanels(prev => [...prev, panel.id]);
      toast({
        title: "Successfully Registered!",
        description: `You're registered for ${panel.title}`,
      });
    }
  };

  // Handle join panel
  const handleJoinPanel = (panel: PanelData) => {
    setSelectedPanel(panel);
    setShowJoinModal(true);
  };

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get status color for panels
  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-blue-500',
      live: 'bg-red-500',
      ended: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Video Studio</h1>
          <p className="text-gray-400">Your comprehensive fashion media hub - Videos, Podcasts, and Live Panels</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search across all media..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400"
                data-testid="input-search-media"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[150px] bg-gray-900 border-gray-700 text-white" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-700">
                  <SelectItem value="trending">Trending</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="bg-gray-900 border-gray-700 text-white"
                data-testid="button-toggle-view"
              >
                {viewMode === 'grid' ? <List className="h-4 w-4" /> : <Grid className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-gray-900">
            <TabsTrigger value="videos" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Video className="mr-2 h-4 w-4" />
              Videos
            </TabsTrigger>
            <TabsTrigger value="podcasts" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Headphones className="mr-2 h-4 w-4" />
              Podcasts
            </TabsTrigger>
            <TabsTrigger value="panels" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Radio className="mr-2 h-4 w-4" />
              Live Panels
            </TabsTrigger>
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos" className="space-y-6">
            {/* Video Type Filter */}
            <div className="flex gap-2 flex-wrap">
              {['all', 'documentary', 'interview', 'runway', 'tutorial'].map(type => (
                <Button
                  key={type}
                  variant={selectedVideoType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedVideoType(type)}
                  className={selectedVideoType === type ? "bg-white text-black" : "bg-transparent border-gray-700 text-white"}
                  data-testid={`button-video-type-${type}`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </div>

            {/* Videos Grid */}
            {videosLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
                <p className="mt-4 text-gray-400">Loading videos...</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
                {sortedContent.map((video: VideoData) => (
                  <Card 
                    key={video.id} 
                    className="bg-gray-900 border-gray-700 cursor-pointer"
                    onClick={() => handleVideoClick(video)}
                    data-testid={`card-video-${video.id}`}
                  >
                    <div className="aspect-video relative">
                      <img
                        src={video.thumbnail || video.snippet?.thumbnails?.high?.url || '/api/placeholder/400/225'}
                        alt={video.title}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                      {video.duration && (
                        <Badge className="absolute bottom-2 right-2 bg-black/75 text-white">
                          {video.duration}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-white line-clamp-2 mb-2">
                        {video.title || video.snippet?.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span>{video.channelTitle || video.snippet?.channelTitle}</span>
                        <span>{video.statistics?.viewCount ? `${(video.statistics.viewCount / 1000).toFixed(1)}K views` : ''}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400"
                          onClick={(e) => {
                            e.stopPropagation();
                            const isLiked = likedVideos.includes(video.id);
                            if (isLiked) {
                              setLikedVideos(prev => prev.filter(id => id !== video.id));
                            } else {
                              setLikedVideos(prev => [...prev, video.id]);
                            }
                            toast({
                              title: isLiked ? "Removed from liked" : "Added to liked",
                            });
                          }}
                          data-testid={`button-like-video-${video.id}`}
                        >
                          <Heart className={`h-4 w-4 ${likedVideos.includes(video.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400"
                          onClick={(e) => {
                            e.stopPropagation();
                            const isSaved = savedVideos.includes(video.id);
                            if (isSaved) {
                              setSavedVideos(prev => prev.filter(id => id !== video.id));
                            } else {
                              setSavedVideos(prev => [...prev, video.id]);
                            }
                            toast({
                              title: isSaved ? "Removed from saved" : "Saved for later",
                            });
                          }}
                          data-testid={`button-save-video-${video.id}`}
                        >
                          <Bookmark className={`h-4 w-4 ${savedVideos.includes(video.id) ? 'fill-white' : ''}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!videosLoading && sortedContent.length === 0 && (
              <div className="text-center py-12">
                <Video className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No videos found. Try adjusting your search or filters.</p>
              </div>
            )}
          </TabsContent>

          {/* Podcasts Tab */}
          <TabsContent value="podcasts" className="space-y-6">
            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {['all', 'interviews', 'fashion-news', 'trends', 'business', 'sustainability'].map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? "bg-white text-black" : "bg-transparent border-gray-700 text-white"}
                  data-testid={`button-podcast-category-${cat}`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
                </Button>
              ))}
            </div>

            {/* Podcasts Grid */}
            {episodesLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
                <p className="mt-4 text-gray-400">Loading podcasts...</p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                {sortedContent.map((episode: EpisodeData) => (
                  <Card key={episode.id} className="bg-gray-900 border-gray-700" data-testid={`card-podcast-${episode.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center">
                          <Headphones className="h-8 w-8 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white mb-1">{episode.title}</h3>
                          <p className="text-sm text-gray-400 mb-2">{episode.podcastName || 'Fashion Podcast'}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {episode.duration || '45 min'}
                            </span>
                            <span>{formatDate(episode.releaseDate || new Date().toISOString())}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-4">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-white text-black"
                          data-testid={`button-play-podcast-${episode.id}`}
                        >
                          <Play className="h-4 w-4 mr-1" />
                          Play
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400"
                          onClick={() => likeMutation.mutate(episode.id)}
                          data-testid={`button-like-podcast-${episode.id}`}
                        >
                          <Heart className={`h-4 w-4 ${likedEpisodes.includes(episode.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-gray-400"
                          onClick={() => {
                            const isSaved = savedEpisodes.includes(episode.id);
                            if (isSaved) {
                              setSavedEpisodes(prev => prev.filter(id => id !== episode.id));
                            } else {
                              setSavedEpisodes(prev => [...prev, episode.id]);
                            }
                            toast({
                              title: isSaved ? "Removed from saved" : "Saved for later",
                            });
                          }}
                          data-testid={`button-save-podcast-${episode.id}`}
                        >
                          <Bookmark className={`h-4 w-4 ${savedEpisodes.includes(episode.id) ? 'fill-white' : ''}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!episodesLoading && sortedContent.length === 0 && (
              <div className="text-center py-12">
                <Headphones className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No podcasts found. New episodes coming soon!</p>
              </div>
            )}
          </TabsContent>

          {/* Live Panels Tab */}
          <TabsContent value="panels" className="space-y-6">
            {/* Create Panel Button */}
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                {['all', 'upcoming', 'live', 'ended'].map(status => (
                  <Button
                    key={status}
                    variant={selectedCategory === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(status)}
                    className={selectedCategory === status ? "bg-white text-black" : "bg-transparent border-gray-700 text-white"}
                    data-testid={`button-panel-status-${status}`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </Button>
                ))}
              </div>
              <Button 
                className="bg-white text-black"
                onClick={() => setShowCreateModal(true)}
                data-testid="button-create-panel"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Panel
              </Button>
            </div>

            {/* Panels Grid */}
            <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {sortedContent.map((panel: PanelData) => (
                <Card key={panel.id} className="bg-gray-900 border-gray-700" data-testid={`card-panel-${panel.id}`}>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <Badge className={`${getStatusColor(panel.status)} text-white`}>
                        {panel.status}
                      </Badge>
                      {panel.isPublic ? (
                        <Globe className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-white mb-1">{panel.title}</h3>
                      <p className="text-sm text-gray-400">Hosted by {panel.host}</p>
                    </div>
                    
                    <p className="text-sm text-gray-500 line-clamp-2">{panel.description}</p>
                    
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(panel.scheduledDate)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {panel.duration} min
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">
                        <Users className="h-3 w-3 inline mr-1" />
                        {panel.participants}/{panel.maxParticipants}
                      </span>
                      <div className="flex gap-1">
                        {panel.tags.slice(0, 2).map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-xs border-gray-700 text-gray-400">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      {panel.status === 'live' ? (
                        <Button 
                          size="sm" 
                          className="flex-1 bg-red-600 text-white"
                          onClick={() => handleJoinPanel(panel)}
                          data-testid={`button-join-panel-${panel.id}`}
                        >
                          Join Live
                        </Button>
                      ) : panel.status === 'upcoming' ? (
                        <Button 
                          size="sm" 
                          variant={registeredPanels.includes(panel.id) ? "default" : "ghost"}
                          className={registeredPanels.includes(panel.id) ? "flex-1 bg-white text-black" : "flex-1 border border-gray-700 text-gray-300 bg-black hover:bg-gray-900 hover:text-white"}
                          onClick={() => handlePanelRegistration(panel)}
                          data-testid={`button-register-panel-${panel.id}`}
                        >
                          {registeredPanels.includes(panel.id) ? 'Registered' : 'Register'}
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="flex-1 border border-gray-700 text-gray-300 bg-black hover:bg-gray-900 hover:text-white"
                          data-testid={`button-watch-recording-${panel.id}`}
                        >
                          Watch Recording
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-gray-400"
                        data-testid={`button-share-panel-${panel.id}`}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {sortedContent.length === 0 && (
              <div className="text-center py-12">
                <Radio className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No live panels found. Check back later for upcoming events!</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Join Panel Modal */}
        <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
          <DialogContent className="max-w-4xl bg-gray-900 text-white border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-white">{selectedPanel?.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                <Radio className="h-12 w-12 text-gray-600" />
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <Button
                  size="sm"
                  variant={isMuted ? "ghost" : "default"}
                  onClick={() => setIsMuted(!isMuted)}
                  className={isMuted ? "border border-gray-700 text-gray-300 bg-black hover:bg-gray-900" : "bg-white text-black"}
                  data-testid="button-toggle-mute"
                >
                  {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                <Button
                  size="sm"
                  variant={isCameraOff ? "ghost" : "default"}
                  onClick={() => setIsCameraOff(!isCameraOff)}
                  className={isCameraOff ? "border border-gray-700 text-gray-300 bg-black hover:bg-gray-900" : "bg-white text-black"}
                  data-testid="button-toggle-camera"
                >
                  {isCameraOff ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
                </Button>
                <Button
                  size="sm"
                  variant={isHandRaised ? "default" : "ghost"}
                  onClick={() => setIsHandRaised(!isHandRaised)}
                  className={isHandRaised ? "bg-white text-black" : "border border-gray-700 text-gray-300 bg-black hover:bg-gray-900"}
                  data-testid="button-raise-hand"
                >
                  <Hand className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    setShowJoinModal(false);
                    setIsJoined(false);
                  }}
                  data-testid="button-leave-panel"
                >
                  <PhoneOff className="h-4 w-4 mr-2" />
                  Leave
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-gray-400">Participants</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {['Host: Sarah Chen', 'Speaker: Stella McCartney', 'You', '+ 231 others'].map((participant, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>{participant[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-gray-300">{participant}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm text-gray-400">Live Chat</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 h-32 overflow-y-auto mb-3">
                        <div className="text-xs">
                          <span className="text-gray-500">Host:</span>
                          <span className="text-gray-300 ml-1">Welcome everyone!</span>
                        </div>
                        <div className="text-xs">
                          <span className="text-gray-500">User123:</span>
                          <span className="text-gray-300 ml-1">Excited to be here!</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Type a message..."
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          className="bg-gray-700 border-gray-600 text-white text-sm"
                          data-testid="input-chat-message"
                        />
                        <Button size="sm" className="bg-white text-black" data-testid="button-send-chat">
                          <Send className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Create Panel Modal */}
        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <DialogContent className="max-w-2xl bg-gray-900 text-white border-gray-700">
            <DialogHeader>
              <DialogTitle className="text-white">Create New Panel</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="panel-title" className="text-gray-300">Panel Title</Label>
                <Input
                  id="panel-title"
                  placeholder="Enter panel title..."
                  className="bg-gray-800 border-gray-700 text-white"
                  data-testid="input-panel-title"
                />
              </div>
              <div>
                <Label htmlFor="panel-description" className="text-gray-300">Description</Label>
                <Input
                  id="panel-description"
                  placeholder="Describe your panel..."
                  className="bg-gray-800 border-gray-700 text-white"
                  data-testid="input-panel-description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="panel-date" className="text-gray-300">Date</Label>
                  <Input
                    id="panel-date"
                    type="date"
                    className="bg-gray-800 border-gray-700 text-white"
                    data-testid="input-panel-date"
                  />
                </div>
                <div>
                  <Label htmlFor="panel-time" className="text-gray-300">Time</Label>
                  <Input
                    id="panel-time"
                    type="time"
                    className="bg-gray-800 border-gray-700 text-white"
                    data-testid="input-panel-time"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  onClick={() => setShowCreateModal(false)}
                  className="border border-gray-700 text-gray-300 bg-black hover:bg-gray-900"
                  data-testid="button-cancel-create"
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-white text-black"
                  onClick={() => {
                    toast({
                      title: "Panel Created",
                      description: "Your panel has been scheduled successfully",
                    });
                    setShowCreateModal(false);
                  }}
                  data-testid="button-confirm-create"
                >
                  Create Panel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}