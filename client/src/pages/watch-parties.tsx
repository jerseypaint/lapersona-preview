import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { 
  Play, Users, Calendar, Clock, MessageCircle, Heart, Share2, Settings, Plus, Video, Mic, MicOff,
  Volume2, VolumeX, Pause, SkipBack, SkipForward, Maximize, Minimize, Search, Filter,
  Bell, Star, Bookmark, Eye, Send, Copy, Link, Facebook, Twitter, Instagram,
  Youtube, Check, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Hash, AtSign, DollarSign,
  Home, Compass, Library, History, RefreshCw, Zap, Layers, Tag, Grid, List,
  BarChart3, PieChart, LineChart, TrendingUp, Globe, Crown, Sparkles,
  Award, Medal, Target, Lightbulb, Lock, Radio, Cast, Wifi, Signal,
  Camera, CameraOff, Monitor, Smartphone, Tablet, Tv, Headphones,
  UserPlus, UserMinus, Archive, Upload, Download, Save, Edit, Trash2,
  MoreHorizontal, Settings2, Sliders, PlusCircle, MinusCircle, Rss,
  Waves, SpeakerIcon as Speaker, Disc3, Info, ShoppingBag, HelpCircle,
  User, Gift, Trophy, Brain, Shield, BookOpen
} from "lucide-react";

// Enhanced interfaces for sophisticated watch party platform
interface WatchParty {
  id: string;
  title: string;
  host: string;
  hostAvatar: string;
  description: string;
  eventType: 'fashion-week' | 'runway-show' | 'documentary' | 'interview' | 'awards-show' | 'live-stream' | 'premiere' | 'discussion';
  scheduledDate: string;
  duration: number;
  status: 'upcoming' | 'live' | 'ended' | 'starting-soon';
  participants: number;
  maxParticipants: number;
  isPublic: boolean;
  isPremium: boolean;
  isExclusive: boolean;
  tags: string[];
  videoUrl?: string;
  chatEnabled: boolean;
  reactions: number;
  likes: number;
  shares: number;
  saves: number;
  comments: number;
  coverImage: string;
  bannerImage: string;
  category: string;
  language: string;
  ageRating: 'G' | 'PG' | 'PG-13' | 'R';
  quality: 'HD' | '4K' | '8K';
  hasSubtitles: boolean;
  isRecorded: boolean;
  replayAvailable: boolean;
  guestList?: string[];
  fashionBrands?: string[];
  sponsoredBy?: string[];
  engagement: {
    viewCount: number;
    avgWatchTime: number;
    chatMessages: number;
    polls: number;
    emotionReactions: Record<string, number>;
  };
  streaming: {
    platform: string;
    streamKey?: string;
    isLive: boolean;
    viewers: number;
    streamQuality: string;
    bitrate: number;
    fps: number;
  };
  monetization: {
    ticketPrice?: number;
    donations: number;
    sponsorshipRevenue: number;
    merchandiseLinks: string[];
  };
  socialFeatures: {
    allowScreenshots: boolean;
    allowRecording: boolean;
    enableReactions: boolean;
    enablePolls: boolean;
    enableChat: boolean;
    moderationLevel: 'strict' | 'moderate' | 'relaxed';
  };
  analytics: {
    peakViewers: number;
    avgViewerRetention: number;
    chatEngagement: number;
    reactionCount: number;
    demographics: {
      ageGroups: Record<string, number>;
      genderSplit: Record<string, number>;
      topCountries: Record<string, number>;
    };
  };
}

interface Participant {
  id: string;
  username: string;
  avatar: string;
  role: 'host' | 'moderator' | 'vip' | 'participant';
  joinedAt: Date;
  isVerified: boolean;
  isSpeaking: boolean;
  isVideoOn: boolean;
  isAudioOn: boolean;
  reactions: string[];
}

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: Date;
  type: 'message' | 'reaction' | 'system' | 'poll' | 'gift';
  isHost: boolean;
  isModerator: boolean;
  isVerified: boolean;
  reactions?: { emoji: string; count: number; users: string[] }[];
  replyTo?: string;
  attachments?: { type: string; url: string; }[];
}

interface LivePoll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number; percentage: number; }[];
  totalVotes: number;
  isActive: boolean;
  endTime?: Date;
  createdBy: string;
}

export default function WatchParties() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('live');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedQuality, setSelectedQuality] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'theater'>('grid');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showGoLiveModal, setShowGoLiveModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showWatchModal, setShowWatchModal] = useState(false);
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showLoadMoreModal, setShowLoadMoreModal] = useState(false);
  const [showAdvancedFiltersModal, setShowAdvancedFiltersModal] = useState(false);
  const [selectedParty, setSelectedParty] = useState<WatchParty | null>(null);
  const [loadMoreCategory, setLoadMoreCategory] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [currentPoll, setCurrentPoll] = useState<LivePoll | null>(null);
  const [userReactions, setUserReactions] = useState<Record<string, string>>({});
  const [joinedParties, setJoinedParties] = useState<string[]>([]);
  const [bookmarkedParties, setBookmarkedParties] = useState<string[]>([]);
  const [notificationSettings, setNotificationSettings] = useState({
    partyStarting: true,
    newMessages: true,
    hostActions: true,
    polls: true
  });
  const [liveStats, setLiveStats] = useState({
    totalParties: 4567,
    liveParties: 234,
    totalViewers: 89234,
    premiumParties: 456,
    scheduledToday: 89,
    totalCreators: 2345,
    avgViewTime: 34.7
  });

  // Refs for video and chat
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  // Real-time stats simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        totalParties: prev.totalParties + Math.floor(Math.random() * 3),
        liveParties: prev.liveParties + Math.floor(Math.random() * 2) - 1,
        totalViewers: prev.totalViewers + Math.floor(Math.random() * 500) - 250,
        premiumParties: prev.premiumParties + Math.floor(Math.random() * 2),
        scheduledToday: prev.scheduledToday + Math.floor(Math.random() * 2),
        totalCreators: prev.totalCreators + Math.floor(Math.random() * 5),
        avgViewTime: prev.avgViewTime + (Math.random() - 0.5) * 2
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedWatchParties: WatchParty[] = [
    {
      id: '1',
      title: 'Paris Fashion Week Spring 2025 Live Coverage',
      host: 'FashionWeek Official',
      hostAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      description: 'Join us for exclusive live coverage of Paris Fashion Week featuring Chanel, Dior, Louis Vuitton, and emerging designers. Expert commentary and behind-the-scenes access included.',
      eventType: 'fashion-week',
      scheduledDate: '2024-12-20T14:00:00Z',
      duration: 240,
      status: 'live',
      participants: 12847,
      maxParticipants: 25000,
      isPublic: true,
      isPremium: false,
      isExclusive: false,
      tags: ['Paris Fashion Week', 'Live Stream', 'Luxury', 'Runway', 'Designer Fashion'],
      videoUrl: 'https://example.com/stream1',
      chatEnabled: true,
      reactions: 25420,
      likes: 18934,
      shares: 5647,
      saves: 8932,
      comments: 3456,
      coverImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=200&fit=crop',
      category: 'Fashion Week',
      language: 'English',
      ageRating: 'G',
      quality: '4K',
      hasSubtitles: true,
      isRecorded: true,
      replayAvailable: true,
      guestList: ['Anna Wintour', 'Suzy Menkes', 'Tim Blanks'],
      fashionBrands: ['Chanel', 'Dior', 'Louis Vuitton', 'Saint Laurent'],
      sponsoredBy: ['LVMH', 'Kering'],
      engagement: {
        viewCount: 156789,
        avgWatchTime: 67.8,
        chatMessages: 45678,
        polls: 12,
        emotionReactions: { '❤️': 8934, '🔥': 6547, '👏': 4321, '😍': 3456, '🤩': 2876 }
      },
      streaming: {
        platform: 'Professional Stream',
        isLive: true,
        viewers: 12847,
        streamQuality: '4K UHD',
        bitrate: 8000,
        fps: 60
      },
      monetization: {
        donations: 15678,
        sponsorshipRevenue: 125000,
        merchandiseLinks: ['https://shop.fashionweek.com']
      },
      socialFeatures: {
        allowScreenshots: true,
        allowRecording: false,
        enableReactions: true,
        enablePolls: true,
        enableChat: true,
        moderationLevel: 'moderate'
      },
      analytics: {
        peakViewers: 18934,
        avgViewerRetention: 78.4,
        chatEngagement: 92.1,
        reactionCount: 25420,
        demographics: {
          ageGroups: { '18-24': 28, '25-34': 35, '35-44': 22, '45-54': 12, '55+': 3 },
          genderSplit: { 'Female': 72, 'Male': 26, 'Other': 2 },
          topCountries: { 'USA': 35, 'France': 18, 'UK': 15, 'Italy': 12, 'Germany': 8 }
        }
      }
    },
    {
      id: '2',
      title: 'Virgil Abloh: Figures of Speech Documentary Premiere',
      host: 'StyleCommunity',
      hostAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
      description: 'World premiere viewing of the highly anticipated documentary exploring Virgil Abloh\'s revolutionary impact on fashion, art, and culture. Q&A with director and special guests following.',
      eventType: 'premiere',
      scheduledDate: '2024-12-18T20:00:00Z',
      duration: 135,
      status: 'starting-soon',
      participants: 2456,
      maxParticipants: 3000,
      isPublic: true,
      isPremium: true,
      isExclusive: true,
      tags: ['Documentary', 'Virgil Abloh', 'Streetwear', 'Art', 'Culture', 'Premiere'],
      videoUrl: 'https://example.com/stream2',
      chatEnabled: true,
      reactions: 8340,
      likes: 6547,
      shares: 2891,
      saves: 4321,
      comments: 1876,
      coverImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=200&fit=crop',
      category: 'Documentary',
      language: 'English',
      ageRating: 'PG-13',
      quality: '4K',
      hasSubtitles: true,
      isRecorded: true,
      replayAvailable: false,
      guestList: ['Kanye West', 'Kim Jones', 'Takashi Murakami'],
      fashionBrands: ['Off-White', 'Louis Vuitton'],
      sponsoredBy: ['Nike', 'Louis Vuitton'],
      engagement: {
        viewCount: 45678,
        avgWatchTime: 89.2,
        chatMessages: 12456,
        polls: 5,
        emotionReactions: { '❤️': 3456, '🔥': 2876, '👏': 2145, '😢': 1234, '🙏': 987 }
      },
      streaming: {
        platform: 'Premium Stream',
        isLive: false,
        viewers: 2456,
        streamQuality: '4K HDR',
        bitrate: 10000,
        fps: 24
      },
      monetization: {
        ticketPrice: 15,
        donations: 5678,
        sponsorshipRevenue: 85000,
        merchandiseLinks: ['https://shop.off---white.com']
      },
      socialFeatures: {
        allowScreenshots: false,
        allowRecording: false,
        enableReactions: true,
        enablePolls: true,
        enableChat: true,
        moderationLevel: 'strict'
      },
      analytics: {
        peakViewers: 3456,
        avgViewerRetention: 91.7,
        chatEngagement: 87.3,
        reactionCount: 8340,
        demographics: {
          ageGroups: { '18-24': 45, '25-34': 32, '35-44': 18, '45-54': 4, '55+': 1 },
          genderSplit: { 'Female': 48, 'Male': 50, 'Other': 2 },
          topCountries: { 'USA': 55, 'UK': 12, 'France': 10, 'Germany': 8, 'Canada': 6 }
        }
      }
    },
    {
      id: '3',
      title: 'Met Gala 2024: Fashion Critique & Analysis',
      host: 'Fashion Critics United',
      hostAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
      description: 'Join renowned fashion critics and industry experts for an in-depth analysis of Met Gala 2024\'s most iconic looks, themes, and cultural significance. Interactive polls and live voting included.',
      eventType: 'discussion',
      scheduledDate: '2024-12-15T19:00:00Z',
      duration: 150,
      status: 'ended',
      participants: 5203,
      maxParticipants: 6000,
      isPublic: true,
      isPremium: false,
      isExclusive: false,
      tags: ['Met Gala', 'Red Carpet', 'Analysis', 'Fashion Critique', 'Live Discussion'],
      videoUrl: 'https://example.com/stream3',
      chatEnabled: true,
      reactions: 18950,
      likes: 14567,
      shares: 6789,
      saves: 8234,
      comments: 4567,
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=300&fit=crop',
      bannerImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=200&fit=crop',
      category: 'Fashion Analysis',
      language: 'English',
      ageRating: 'G',
      quality: 'HD',
      hasSubtitles: true,
      isRecorded: true,
      replayAvailable: true,
      guestList: ['André Leon Talley', 'Rachel Zoe', 'Hamish Bowles'],
      fashionBrands: ['Versace', 'Valentino', 'Thom Browne'],
      engagement: {
        viewCount: 89234,
        avgWatchTime: 76.3,
        chatMessages: 23456,
        polls: 15,
        emotionReactions: { '❤️': 7234, '🔥': 4567, '👏': 3456, '😍': 2876, '👗': 2145 }
      },
      streaming: {
        platform: 'Standard Stream',
        isLive: false,
        viewers: 0,
        streamQuality: 'Full HD',
        bitrate: 5000,
        fps: 30
      },
      monetization: {
        donations: 8934,
        sponsorshipRevenue: 45000,
        merchandiseLinks: ['https://metgalashop.com']
      },
      socialFeatures: {
        allowScreenshots: true,
        allowRecording: true,
        enableReactions: true,
        enablePolls: true,
        enableChat: true,
        moderationLevel: 'relaxed'
      },
      analytics: {
        peakViewers: 6789,
        avgViewerRetention: 84.6,
        chatEngagement: 89.4,
        reactionCount: 18950,
        demographics: {
          ageGroups: { '18-24': 22, '25-34': 38, '35-44': 28, '45-54': 10, '55+': 2 },
          genderSplit: { 'Female': 78, 'Male': 20, 'Other': 2 },
          topCountries: { 'USA': 68, 'UK': 12, 'Canada': 7, 'Australia': 5, 'France': 4 }
        }
      }
    }
  ];

  // Categories with enhanced analytics
  const categories = [
    { id: 'all', label: 'All Parties', icon: Globe, count: liveStats.totalParties, trend: '+12.3%', color: '#6B7280' },
    { id: 'fashion-week', label: 'Fashion Week', icon: Star, count: 234, trend: '+18.7%', color: '#EF4444' },
    { id: 'runway-show', label: 'Runway Shows', icon: Eye, count: 567, trend: '+24.1%', color: '#F59E0B' },
    { id: 'documentary', label: 'Documentaries', icon: Video, count: 123, trend: '+15.6%', color: '#10B981' },
    { id: 'interview', label: 'Interviews', icon: Mic, count: 345, trend: '+22.3%', color: '#8B5CF6' },
    { id: 'awards-show', label: 'Awards Shows', icon: Award, count: 89, trend: '+28.9%', color: '#F97316' },
    { id: 'live-stream', label: 'Live Streams', icon: Radio, count: liveStats.liveParties, trend: '+35.4%', color: '#06B6D4' },
    { id: 'premiere', label: 'Premieres', icon: Sparkles, count: 67, trend: '+19.8%', color: '#EC4899' },
    { id: 'discussion', label: 'Discussions', icon: MessageCircle, count: 456, trend: '+16.2%', color: '#84CC16' }
  ];

  // Quick filter options
  const quickFilters = [
    { id: 'live', label: 'Live Now', icon: Radio, color: '#EF4444', count: liveStats.liveParties },
    { id: 'starting-soon', label: 'Starting Soon', icon: Clock, color: '#F59E0B', count: 45 },
    { id: 'premium', label: 'Premium', icon: Crown, color: '#8B5CF6', count: liveStats.premiumParties },
    { id: 'exclusive', label: 'Exclusive', icon: Star, color: '#EC4899', count: 123 },
    { id: 'recorded', label: 'Recorded', icon: Archive, color: '#10B981', count: 789 },
    { id: '4k', label: '4K Quality', icon: Monitor, color: '#06B6D4', count: 234 },
    { id: 'subtitles', label: 'Subtitles', icon: MessageCircle, color: '#84CC16', count: 567 },
    { id: 'interactive', label: 'Interactive', icon: Users, color: '#F97316', count: 345 }
  ];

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
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'} • ${filter?.count?.toLocaleString() || 0} parties`,
    });
  };

  const handlePartyAction = (partyId: string, action: 'join' | 'bookmark' | 'share' | 'watch') => {
    const party = enhancedWatchParties.find(p => p.id === partyId);
    if (!party) return;

    switch(action) {
      case 'join':
        setJoinedParties(prev => 
          prev.includes(partyId) 
            ? prev.filter(id => id !== partyId)
            : [...prev, partyId]
        );
        toast({ title: joinedParties.includes(partyId) ? "Left party" : "Joined party" });
        break;
      case 'bookmark':
        setBookmarkedParties(prev => 
          prev.includes(partyId) 
            ? prev.filter(id => id !== partyId)
            : [...prev, partyId]
        );
        toast({ title: bookmarkedParties.includes(partyId) ? "Removed from bookmarks" : "Bookmarked party" });
        break;
      case 'share':
        navigator.clipboard.writeText(`${window.location.origin}/watch-party/${partyId}`);
        toast({ title: "Link copied!", description: "Watch party link copied to clipboard" });
        break;
      case 'watch':
        setSelectedParty(party);
        setShowPartyModal(true);
        break;
    }
  };

  // Enhanced Watch Party Card Component
  const EnhancedWatchPartyCard = ({ party, index }: { party: WatchParty; index: number }) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    const getStatusColor = (status: string) => {
      switch(status) {
        case 'live': return 'bg-black';
        case 'starting-soon': return 'bg-black';
        case 'upcoming': return 'bg-black';
        case 'ended': return 'bg-gray-500';
        default: return 'bg-black';
      }
    };

    const getStatusText = (status: string) => {
      switch(status) {
        case 'live': return 'LIVE';
        case 'starting-soon': return 'Starting Soon';
        case 'upcoming': return 'Upcoming';
        case 'ended': return 'Ended';
        default: return status;
      }
    };

    const formatViewers = (count: number) => {
      if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
      if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
      return count.toString();
    };

    return (
      <Card 
        className={`overflow-hidden cursor-pointer border-2 border-black bg-white ${
          viewMode === 'list' ? 'flex' : ''
        }`}
        onClick={() => handlePartyAction(party.id, 'watch')}
      >
        <div className={`relative ${viewMode === 'list' ? 'w-80' : ''}`}>
          {/* Enhanced Cover Art */}
          <div className="relative overflow-hidden rounded-t-lg">
            <img 
              src={party.coverImage} 
              alt={party.title}
              className={`w-full h-48 object-cover ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            
            {/* Loading placeholder */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <Video className="w-12 h-12 text-gray-400" />
              </div>
            )}

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black border border-black rounded-full w-16 h-16"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePartyAction(party.id, 'watch');
                }}
              >
                <Play className="w-8 h-8 fill-current" />
              </Button>
            </div>

            {/* Status badge */}
            <div className="absolute top-3 left-3">
              <Badge className={`${getStatusColor(party.status)} text-white font-bold`}>
                {party.status === 'live' && <Radio className="w-3 h-3 mr-1" />}
                {getStatusText(party.status)}
              </Badge>
            </div>

            {/* Quality and features */}
            <div className="absolute top-3 right-3 space-y-2">
              {party.quality === '4K' && (
                <Badge className="bg-black text-white">4K</Badge>
              )}
              {party.isPremium && (
                <Badge className="bg-black text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              {party.isExclusive && (
                <Badge className="bg-black text-white">
                  <Star className="w-3 h-3 mr-1" />
                  Exclusive
                </Badge>
              )}
            </div>

            {/* Live viewer count */}
            {party.status === 'live' && (
              <div className="absolute bottom-3 left-3">
                <Badge className="bg-black text-white">
                  <Eye className="w-3 h-3 mr-1" />
                  {formatViewers(party.streaming.viewers)} watching
                </Badge>
              </div>
            )}

            {/* Duration */}
            <div className="absolute bottom-3 right-3">
              <Badge className="bg-black text-white">
                <Clock className="w-3 h-3 mr-1" />
                {Math.floor(party.duration / 60)}h {party.duration % 60}m
              </Badge>
            </div>
          </div>
        </div>

        {/* Enhanced Content */}
        <CardContent className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
          {/* Host info */}
          <div className="flex items-center space-x-3 mb-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={party.hostAvatar} />
              <AvatarFallback>{party.host[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium text-black">{party.host}</p>
              <p className="text-xs text-gray-500">{party.category}</p>
            </div>
          </div>

          {/* Title and description */}
          <div className="mb-3">
            <h3 className="font-semibold text-black mb-1 line-clamp-2">{party.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{party.description}</p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <Users className="w-3 h-3 mr-1" />
                {formatViewers(party.participants)}
              </span>
              <span className="flex items-center">
                <Heart className="w-3 h-3 mr-1" />
                {formatViewers(party.likes)}
              </span>
              <span className="flex items-center">
                <MessageCircle className="w-3 h-3 mr-1" />
                {formatViewers(party.comments)}
              </span>
            </div>
            <div className="flex items-center">
              {party.hasSubtitles && <Badge variant="outline" className="text-xs mr-1">CC</Badge>}
              <Badge variant="outline" className="text-xs">{party.language}</Badge>
            </div>
          </div>

          {/* Scheduled time */}
          <div className="mb-3">
            <p className="text-sm text-gray-600 flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              {new Date(party.scheduledDate).toLocaleDateString()} at {new Date(party.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {party.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
            {party.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{party.tags.length - 3} more
              </Badge>
            )}
          </div>

          {/* Engagement metrics */}
          <div className="space-y-2 text-xs text-gray-500 mb-3">
            <div className="flex justify-between">
              <span>Viewer Retention:</span>
              <div className="flex items-center">
                <Progress value={party.analytics.avgViewerRetention} className="w-16 h-1 mr-2" />
                <span>{party.analytics.avgViewerRetention.toFixed(1)}%</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span>Chat Engagement:</span>
              <span>{party.analytics.chatEngagement.toFixed(1)}%</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                className="text-xs bg-black text-white border border-black"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowJoinModal(true);
                }}
              >
                <Users className="w-3 h-3 mr-1" />
                {joinedParties.includes(party.id) ? 'Leave' : 'Join'}
              </Button>
              <Button 
                size="sm" 
                className="text-xs bg-black text-white border border-black"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedParty(party);
                  setShowWatchModal(true);
                }}
              >
                <Play className="w-3 h-3 mr-1" />
                Watch
              </Button>
            </div>
            <Button size="sm" variant="outline" className="border-black text-black bg-white">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Sponsored content indicator */}
          {party.sponsoredBy && party.sponsoredBy.length > 0 && (
            <div className="mt-2 p-2 bg-white border border-black rounded">
              <p className="text-xs text-black">
                Sponsored by {party.sponsoredBy.join(', ')}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-black mb-2">
                  Fashion Watch Parties
                </h1>
                <p className="text-lg text-black">Join live fashion events, premieres, and exclusive watch parties with fashion enthusiasts worldwide</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
                    <DialogHeader>
                      <DialogTitle className="text-xl font-bold text-black flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Watch Party Analytics Dashboard
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="p-6">
                      {/* Analytics Navigation */}
                      <Tabs defaultValue="overview" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                          <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Overview
                          </TabsTrigger>
                          <TabsTrigger value="performance" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Performance
                          </TabsTrigger>
                          <TabsTrigger value="audience" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <Users className="h-4 w-4 mr-2" />
                            Audience
                          </TabsTrigger>
                          <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <Heart className="h-4 w-4 mr-2" />
                            Engagement
                          </TabsTrigger>
                          <TabsTrigger value="revenue" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <DollarSign className="h-4 w-4 mr-2" />
                            Revenue
                          </TabsTrigger>
                          <TabsTrigger value="reports" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                            <Archive className="h-4 w-4 mr-2" />
                            Reports
                          </TabsTrigger>
                        </TabsList>

                        {/* Overview Tab */}
                        <TabsContent value="overview" className="space-y-6">
                          {/* Key Metrics Cards */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="border-2 border-black bg-white">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-gray-600">Total Watch Time</p>
                                    <p className="text-2xl font-bold text-black">1,247h</p>
                                    <p className="text-xs text-green-600">+12.3% vs last week</p>
                                  </div>
                                  <Clock className="h-8 w-8 text-black" />
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="border-2 border-black bg-white">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-gray-600">Total Viewers</p>
                                    <p className="text-2xl font-bold text-black">45.2K</p>
                                    <p className="text-xs text-green-600">+8.7% vs last week</p>
                                  </div>
                                  <Eye className="h-8 w-8 text-black" />
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="border-2 border-black bg-white">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-gray-600">Live Parties</p>
                                    <p className="text-2xl font-bold text-black">142</p>
                                    <p className="text-xs text-green-600">+5.2% vs last week</p>
                                  </div>
                                  <Radio className="h-8 w-8 text-black" />
                                </div>
                              </CardContent>
                            </Card>
                            
                            <Card className="border-2 border-black bg-white">
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-gray-600">Avg. Engagement</p>
                                    <p className="text-2xl font-bold text-black">78.5%</p>
                                    <p className="text-xs text-green-600">+3.1% vs last week</p>
                                  </div>
                                  <TrendingUp className="h-8 w-8 text-black" />
                                </div>
                              </CardContent>
                            </Card>
                          </div>

                          {/* Charts Section */}
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Viewership Trends */}
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black flex items-center">
                                  <LineChart className="h-5 w-5 mr-2" />
                                  Viewership Trends (Last 30 Days)
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                                  <div className="text-center">
                                    <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                                    <p className="text-gray-600">Interactive Chart</p>
                                    <p className="text-sm text-gray-500">Daily viewer analytics</p>
                                  </div>
                                </div>
                                <div className="mt-4 flex items-center justify-between text-sm">
                                  <div className="flex items-center space-x-4">
                                    <div className="flex items-center">
                                      <div className="w-3 h-3 bg-black rounded-full mr-2"></div>
                                      <span className="text-black">Live Viewers</span>
                                    </div>
                                    <div className="flex items-center">
                                      <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                                      <span className="text-black">Total Views</span>
                                    </div>
                                  </div>
                                  <span className="text-gray-600">Peak: 3.2K viewers</span>
                                </div>
                              </CardContent>
                            </Card>

                            {/* Top Performing Content */}
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black flex items-center">
                                  <Award className="h-5 w-5 mr-2" />
                                  Top Performing Parties
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="space-y-4">
                                  {[
                                    { title: "Fashion Week Runway Show", views: "12.5K", duration: "2h 15m" },
                                    { title: "Designer Interview Series", views: "8.7K", duration: "1h 45m" },
                                    { title: "Luxury Brand Showcase", views: "6.2K", duration: "1h 30m" },
                                    { title: "Street Style Analysis", views: "5.1K", duration: "55m" },
                                    { title: "Behind the Scenes", views: "4.8K", duration: "40m" }
                                  ].map((party, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                      <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
                                          {index + 1}
                                        </div>
                                        <div>
                                          <p className="font-medium text-black text-sm">{party.title}</p>
                                          <p className="text-xs text-gray-600">{party.duration}</p>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <p className="font-bold text-black">{party.views}</p>
                                        <p className="text-xs text-gray-600">views</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Performance Tab */}
                        <TabsContent value="performance" className="space-y-6">
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Performance Metrics */}
                            <div className="lg:col-span-2 space-y-6">
                              <Card className="border-2 border-black bg-white">
                                <CardHeader>
                                  <CardTitle className="text-black">Stream Quality Metrics</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4">
                                  <div className="grid grid-cols-2 gap-6">
                                    <div>
                                      <p className="text-sm text-gray-600 mb-2">Average Bitrate</p>
                                      <div className="flex items-center space-x-3">
                                        <Progress value={85} className="flex-1" />
                                        <span className="text-sm font-medium text-black">6.2 Mbps</span>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-600 mb-2">Frame Drop Rate</p>
                                      <div className="flex items-center space-x-3">
                                        <Progress value={5} className="flex-1" />
                                        <span className="text-sm font-medium text-green-600">0.3%</span>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-600 mb-2">Connection Stability</p>
                                      <div className="flex items-center space-x-3">
                                        <Progress value={92} className="flex-1" />
                                        <span className="text-sm font-medium text-green-600">98.7%</span>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-600 mb-2">Audio Quality</p>
                                      <div className="flex items-center space-x-3">
                                        <Progress value={88} className="flex-1" />
                                        <span className="text-sm font-medium text-black">320 kbps</span>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>

                              <Card className="border-2 border-black bg-white">
                                <CardHeader>
                                  <CardTitle className="text-black">Device & Browser Analytics</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4">
                                  <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center">
                                      <Smartphone className="w-8 h-8 mx-auto mb-2 text-black" />
                                      <p className="font-bold text-black">62%</p>
                                      <p className="text-xs text-gray-600">Mobile</p>
                                    </div>
                                    <div className="text-center">
                                      <Monitor className="w-8 h-8 mx-auto mb-2 text-black" />
                                      <p className="font-bold text-black">28%</p>
                                      <p className="text-xs text-gray-600">Desktop</p>
                                    </div>
                                    <div className="text-center">
                                      <Tablet className="w-8 h-8 mx-auto mb-2 text-black" />
                                      <p className="font-bold text-black">10%</p>
                                      <p className="text-xs text-gray-600">Tablet</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>

                            {/* Key Performance Indicators */}
                            <div className="space-y-6">
                              <Card className="border-2 border-black bg-white">
                                <CardHeader>
                                  <CardTitle className="text-black">KPIs</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Completion Rate</span>
                                    <span className="font-bold text-green-600">87.2%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Replay Rate</span>
                                    <span className="font-bold text-black">34.1%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Share Rate</span>
                                    <span className="font-bold text-black">12.8%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Chat Activity</span>
                                    <span className="font-bold text-black">156 msg/hr</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Avg. Session</span>
                                    <span className="font-bold text-black">42.5 min</span>
                                  </div>
                                </CardContent>
                              </Card>

                              <Card className="border-2 border-black bg-white">
                                <CardHeader>
                                  <CardTitle className="text-black">Growth Metrics</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Follower Growth</span>
                                    <span className="font-bold text-green-600">+15.3%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">New Subscribers</span>
                                    <span className="font-bold text-green-600">+892</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Return Viewers</span>
                                    <span className="font-bold text-black">68.7%</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Viral Coefficient</span>
                                    <span className="font-bold text-black">1.24</span>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </TabsContent>

                        {/* Audience Tab */}
                        <TabsContent value="audience" className="space-y-6">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Demographics</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="space-y-4">
                                  <div>
                                    <p className="text-sm text-gray-600 mb-2">Age Groups</p>
                                    <div className="space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-black">18-24</span>
                                        <div className="flex items-center space-x-2">
                                          <Progress value={35} className="w-24" />
                                          <span className="text-sm font-medium text-black">35%</span>
                                        </div>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-black">25-34</span>
                                        <div className="flex items-center space-x-2">
                                          <Progress value={42} className="w-24" />
                                          <span className="text-sm font-medium text-black">42%</span>
                                        </div>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-black">35-44</span>
                                        <div className="flex items-center space-x-2">
                                          <Progress value={18} className="w-24" />
                                          <span className="text-sm font-medium text-black">18%</span>
                                        </div>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-black">45+</span>
                                        <div className="flex items-center space-x-2">
                                          <Progress value={5} className="w-24" />
                                          <span className="text-sm font-medium text-black">5%</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Geographic Distribution</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="space-y-3">
                                  {[
                                    { country: "United States", percentage: 38 },
                                    { country: "United Kingdom", percentage: 15 },
                                    { country: "France", percentage: 12 },
                                    { country: "Italy", percentage: 10 },
                                    { country: "Germany", percentage: 8 },
                                    { country: "Canada", percentage: 7 },
                                    { country: "Australia", percentage: 5 },
                                    { country: "Others", percentage: 5 }
                                  ].map((item, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                      <span className="text-sm text-black">{item.country}</span>
                                      <div className="flex items-center space-x-2">
                                        <Progress value={item.percentage} className="w-20" />
                                        <span className="text-sm font-medium text-black w-8">{item.percentage}%</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Engagement Tab */}
                        <TabsContent value="engagement" className="space-y-6">
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Engagement Metrics</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4 space-y-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Heart className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Likes</span>
                                  </div>
                                  <span className="font-bold text-black">24.7K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <MessageCircle className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Comments</span>
                                  </div>
                                  <span className="font-bold text-black">12.1K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Share2 className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Shares</span>
                                  </div>
                                  <span className="font-bold text-black">3.2K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Bookmark className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Saves</span>
                                  </div>
                                  <span className="font-bold text-black">5.8K</span>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Chat Analytics</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4 space-y-4">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-black">Total Messages</span>
                                  <span className="font-bold text-black">89.2K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-black">Active Chatters</span>
                                  <span className="font-bold text-black">12.7K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-black">Avg. Messages/User</span>
                                  <span className="font-bold text-black">7.2</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-black">Peak Chat Activity</span>
                                  <span className="font-bold text-black">247 msg/min</span>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Social Sharing</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4 space-y-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Instagram className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Instagram</span>
                                  </div>
                                  <span className="font-bold text-black">45%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Twitter className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Twitter</span>
                                  </div>
                                  <span className="font-bold text-black">28%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Facebook className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Facebook</span>
                                  </div>
                                  <span className="font-bold text-black">18%</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <Link className="w-4 h-4 text-black" />
                                    <span className="text-sm text-black">Direct Link</span>
                                  </div>
                                  <span className="font-bold text-black">9%</span>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Revenue Tab */}
                        <TabsContent value="revenue" className="space-y-6">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Revenue Overview</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Premium Subscriptions</span>
                                    <span className="font-bold text-black">$12,450</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Brand Partnerships</span>
                                    <span className="font-bold text-black">$8,730</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Affiliate Commissions</span>
                                    <span className="font-bold text-black">$5,920</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-black">Virtual Gifts</span>
                                    <span className="font-bold text-black">$3,180</span>
                                  </div>
                                  <div className="border-t border-black pt-4">
                                    <div className="flex items-center justify-between">
                                      <span className="font-semibold text-black">Total Revenue</span>
                                      <span className="text-xl font-bold text-black">$30,280</span>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Revenue Growth</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                                  <div className="text-center">
                                    <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                                    <p className="text-gray-600">Revenue Chart</p>
                                    <p className="text-sm text-gray-500">Monthly growth trends</p>
                                  </div>
                                </div>
                                <div className="mt-4 text-center">
                                  <p className="text-sm text-gray-600">Monthly Growth Rate</p>
                                  <p className="text-2xl font-bold text-green-600">+24.7%</p>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>

                        {/* Reports Tab */}
                        <TabsContent value="reports" className="space-y-6">
                          <div className="space-y-4">
                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Generate Reports</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <Button variant="outline" className="border-black text-black bg-white h-auto p-4">
                                    <div className="text-center">
                                      <BarChart3 className="w-8 h-8 mx-auto mb-2" />
                                      <p className="font-medium">Performance Report</p>
                                      <p className="text-xs text-gray-600">Last 30 days analytics</p>
                                    </div>
                                  </Button>
                                  <Button variant="outline" className="border-black text-black bg-white h-auto p-4">
                                    <div className="text-center">
                                      <Users className="w-8 h-8 mx-auto mb-2" />
                                      <p className="font-medium">Audience Report</p>
                                      <p className="text-xs text-gray-600">Demographics & behavior</p>
                                    </div>
                                  </Button>
                                  <Button variant="outline" className="border-black text-black bg-white h-auto p-4">
                                    <div className="text-center">
                                      <DollarSign className="w-8 h-8 mx-auto mb-2" />
                                      <p className="font-medium">Revenue Report</p>
                                      <p className="text-xs text-gray-600">Financial summary</p>
                                    </div>
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="border-2 border-black bg-white">
                              <CardHeader>
                                <CardTitle className="text-black">Recent Reports</CardTitle>
                              </CardHeader>
                              <CardContent className="p-4">
                                <div className="space-y-3">
                                  {[
                                    { name: "Weekly Performance Summary", date: "Dec 1, 2024", type: "Performance", size: "2.4 MB" },
                                    { name: "November Revenue Report", date: "Nov 30, 2024", type: "Financial", size: "1.8 MB" },
                                    { name: "Q4 Audience Analytics", date: "Nov 25, 2024", type: "Audience", size: "3.1 MB" },
                                    { name: "Fashion Week Campaign Analysis", date: "Nov 20, 2024", type: "Campaign", size: "4.2 MB" }
                                  ].map((report, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                      <div className="flex items-center space-x-3">
                                        <Archive className="w-5 h-5 text-black" />
                                        <div>
                                          <p className="font-medium text-black text-sm">{report.name}</p>
                                          <p className="text-xs text-gray-600">{report.date} • {report.type} • {report.size}</p>
                                        </div>
                                      </div>
                                      <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                        <Download className="w-3 h-3 mr-1" />
                                        Download
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button 
                  variant="outline" 
                  className="border-black text-black bg-white"
                  onClick={() => setShowCreateModal(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Party
                </Button>

                <Button 
                  className="bg-black text-white border border-black"
                  onClick={() => setShowGoLiveModal(true)}
                >
                  <Radio className="h-4 w-4 mr-2" />
                  Go Live
                </Button>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-black">{liveStats.liveParties} Live Parties</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalViewers.toLocaleString()} Watching</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.scheduledToday} Scheduled Today</span>
                    </div>
                    <div className="flex items-center">
                      <Crown className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.premiumParties} Premium</span>
                    </div>
                    <div className="flex items-center">
                      <Video className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalParties.toLocaleString()} Total Parties</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.avgViewTime.toFixed(1)}m Avg Watch</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-white border-2 border-black">
                <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live Now
                </TabsTrigger>
                <TabsTrigger value="upcoming" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Clock className="h-4 w-4 mr-2" />
                  Upcoming
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="premium" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Crown className="h-4 w-4 mr-2" />
                  Premium
                </TabsTrigger>
                <TabsTrigger value="following" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Bell className="h-4 w-4 mr-2" />
                  Following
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
                    <SelectItem value="theater">Theater</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black"
                  onClick={() => setShowAdvancedFiltersModal(true)}
                >
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Live Tab */}
            <TabsContent value="live" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Enhanced Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Categories */}
                  <Card className="border-2 border-black bg-white">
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
                            className={`w-full flex items-center justify-between p-3 rounded-lg ${
                              selectedCategory === category.id
                                ? 'bg-black text-white'
                                : 'bg-white text-black border border-gray-200'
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

                  {/* Live Parties */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Radio className="h-5 w-5 mr-2 text-black" />
                        Live Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {enhancedWatchParties.filter(p => p.status === 'live').slice(0, 2).map((party) => (
                        <div key={party.id} className="p-3 bg-white rounded-lg border border-black cursor-pointer"
                             onClick={() => handlePartyAction(party.id, 'watch')}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-black text-sm line-clamp-1">{party.title}</h4>
                            <Badge className="bg-black text-white">
                              <Radio className="w-3 h-3 mr-1" />
                              Live
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">{party.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-red-600">{party.host}</span>
                            <span className="text-xs text-gray-500">{party.streaming.viewers.toLocaleString()} watching</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Hosts */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Users className="h-5 w-5 mr-2 text-black" />
                        Trending Hosts
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {enhancedWatchParties.slice(0, 3).map((party) => (
                        <div key={party.id} className="flex items-center space-x-3 p-2 rounded-lg bg-white border border-gray-200 cursor-pointer">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={party.hostAvatar} />
                            <AvatarFallback>{party.host[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black line-clamp-1">{party.host}</p>
                            <p className="text-xs text-gray-600">{party.category}</p>
                            <div className="flex items-center mt-1">
                              <Badge variant="outline" className="text-xs mr-2">{party.participants.toLocaleString()} followers</Badge>
                              {party.status === 'live' && (
                                <Badge className="bg-red-500 text-white text-xs">Live</Badge>
                              )}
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
                          placeholder="Search watch parties, hosts, or events..."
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
                          <SelectItem value="viewers">Most Viewers</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                          <SelectItem value="starting-soon">Starting Soon</SelectItem>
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
                          className={`${
                            activeFilters.includes(filter.id)
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-black border-black'
                          }`}
                        >
                          <filter.icon className="w-3 h-3 mr-1 text-black" />
                          {filter.label}
                          <Badge variant="secondary" className="ml-2 text-xs bg-gray-200 text-black">
                            {filter.count?.toLocaleString() || '0'}
                          </Badge>
                        </Button>
                      ))}
                    </div>

                    {/* Results summary */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        {enhancedWatchParties.filter(p => p.status === 'live').length.toLocaleString()} live parties found
                        {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                      </p>
                    </div>
                  </div>

                  {/* Enhanced Watch Party Grid */}
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 gap-8'
                  }`}>
                    {enhancedWatchParties.filter(p => p.status === 'live').map((party, index) => (
                      <EnhancedWatchPartyCard key={party.id} party={party} index={index} />
                    ))}
                  </div>

                  {/* Load more */}
                  {enhancedWatchParties.filter(p => p.status === 'live').length > 0 && (
                    <div className="text-center mt-8">
                      <Button 
                        variant="outline" 
                        className="border-black text-black bg-white"
                        onClick={() => {
                          setLoadMoreCategory('live');
                          setShowLoadMoreModal(true);
                        }}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Live Parties
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Upcoming Tab */}
            <TabsContent value="upcoming" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  {/* Upcoming Schedule */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        Today's Schedule
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 bg-white rounded-lg border border-black">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-black">8:00 PM EST</span>
                          <Badge className="bg-black text-white">Starting Soon</Badge>
                        </div>
                        <h4 className="text-sm font-medium text-black">Fashion Week Preview</h4>
                        <p className="text-xs text-gray-600">Exclusive behind-the-scenes</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-black">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-black">9:30 PM EST</span>
                          <Badge variant="outline" className="border-black text-black">Upcoming</Badge>
                        </div>
                        <h4 className="text-sm font-medium text-black">Luxury Brand Showcase</h4>
                        <p className="text-xs text-gray-600">Premium designers collection</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Popular Hosts */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Star className="h-5 w-5 mr-2" />
                        Popular Hosts
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {['StyleExpert_Maya', 'FashionGuru_Alex', 'TrendSetter_Kim'].map((host, index) => (
                        <div key={host} className="flex items-center space-x-3 p-2 rounded-lg bg-white border border-gray-200">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback>{host[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-black">{host}</p>
                            <p className="text-xs text-gray-600">{(index + 1) * 25}K followers</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-black mb-4">Upcoming Fashion Events</h3>
                    <p className="text-gray-600">Don't miss these scheduled watch parties and fashion shows</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enhancedWatchParties.filter(p => p.status === 'upcoming').map((party, index) => (
                      <Card key={party.id} className="border-2 border-black bg-white cursor-pointer"
                            onClick={() => handlePartyAction(party.id, 'watch')}>
                        <div className="relative">
                          <img src={party.coverImage} alt={party.title} className="w-full h-48 object-cover rounded-t-lg" />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-black text-white">
                              <Clock className="w-3 h-3 mr-1" />
                              {new Date(party.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Badge>
                          </div>
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-black text-white">
                              {Math.floor(Math.random() * 24)}h {Math.floor(Math.random() * 60)}m
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-black mb-2">{party.title}</h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{party.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={party.hostAvatar} />
                                <AvatarFallback>{party.host[0]}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-black">{party.host}</span>
                            </div>
                            <Button size="sm" variant="outline" className="border-black text-black bg-white">
                              <Bell className="w-3 h-3 mr-1" />
                              Remind Me
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Trending Tab */}
            <TabsContent value="trending" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  {/* Trending Stats */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        Trending Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-black">142%</p>
                        <p className="text-xs text-gray-600">Growth today</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-black">2.1M</p>
                        <p className="text-xs text-gray-600">Total views</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-black">847</p>
                        <p className="text-xs text-gray-600">Active parties</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Viral Tags */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Hash className="h-5 w-5 mr-2" />
                        Viral Tags
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {['#FashionWeek2024', '#StreetStyle', '#LuxuryFashion', '#SustainableFashion', '#VintageVibes'].map((tag) => (
                        <div key={tag} className="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                          <span className="text-sm text-black">{tag}</span>
                          <Badge variant="outline" className="border-black text-black text-xs">
                            {Math.floor(Math.random() * 50) + 10}K
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-black mb-4">Trending Watch Parties</h3>
                    <p className="text-gray-600">Most popular and fastest-growing fashion content right now</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enhancedWatchParties.sort((a, b) => b.participants - a.participants).slice(0, 9).map((party, index) => (
                      <Card key={party.id} className="border-2 border-black bg-white cursor-pointer"
                            onClick={() => handlePartyAction(party.id, 'watch')}>
                        <div className="relative">
                          <img src={party.coverImage} alt={party.title} className="w-full h-48 object-cover rounded-t-lg" />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-black text-white">
                              #{index + 1} Trending
                            </Badge>
                          </div>
                          {party.status === 'live' && (
                            <div className="absolute top-3 right-3">
                              <Badge className="bg-black text-white">
                                <Radio className="w-3 h-3 mr-1" />
                                Live
                              </Badge>
                            </div>
                          )}
                          <div className="absolute bottom-3 left-3">
                            <Badge className="bg-black text-white">
                              <Eye className="w-3 h-3 mr-1" />
                              {party.participants.toLocaleString()}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-black mb-2">{party.title}</h3>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={party.hostAvatar} />
                                <AvatarFallback>{party.host[0]}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-black">{party.host}</span>
                            </div>
                            <div className="flex items-center text-green-600">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              <span className="text-xs">+{Math.floor(Math.random() * 100) + 20}%</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {party.tags.slice(0, 2).map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs border-black text-black">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Premium Tab */}
            <TabsContent value="premium" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  {/* Premium Benefits */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Crown className="h-5 w-5 mr-2" />
                        Premium Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-black">4K Quality</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-black">Ad-Free</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-black">Exclusive Content</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-black">Early Access</span>
                      </div>
                      <Button className="w-full bg-black text-white border border-black">
                        <Crown className="w-4 h-4 mr-2" />
                        Upgrade to Premium
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Premium Stats */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Premium Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">156</p>
                        <p className="text-xs text-gray-600">Exclusive events</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">89K</p>
                        <p className="text-xs text-gray-600">Premium members</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-black mb-4">Premium Exclusive Content</h3>
                    <p className="text-gray-600">High-quality fashion events and exclusive designer showcases</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enhancedWatchParties.filter(p => p.isPremium).map((party, index) => (
                      <Card key={party.id} className="border-2 border-black bg-white cursor-pointer"
                            onClick={() => handlePartyAction(party.id, 'watch')}>
                        <div className="relative">
                          <img src={party.coverImage} alt={party.title} className="w-full h-48 object-cover rounded-t-lg" />
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-black text-white">
                              <Crown className="w-3 h-3 mr-1" />
                              Premium
                            </Badge>
                          </div>
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-black text-white">4K</Badge>
                          </div>
                          {party.status === 'live' && (
                            <div className="absolute bottom-3 left-3">
                              <Badge className="bg-black text-white">
                                <Radio className="w-3 h-3 mr-1" />
                                Live
                              </Badge>
                            </div>
                          )}
                          <div className="absolute bottom-3 right-3">
                            <Badge className="bg-black text-white">
                              <Eye className="w-3 h-3 mr-1" />
                              {party.participants.toLocaleString()}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-black mb-2">{party.title}</h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{party.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={party.hostAvatar} />
                                <AvatarFallback>{party.host[0]}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-black">{party.host}</span>
                            </div>
                            <Button size="sm" className="bg-black text-white border border-black">
                              <Play className="w-3 h-3 mr-1" />
                              Watch
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Following Tab */}
            <TabsContent value="following" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  {/* Following Stats */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Heart className="h-5 w-5 mr-2" />
                        Your Network
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">24</p>
                        <p className="text-xs text-gray-600">Following</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">18</p>
                        <p className="text-xs text-gray-600">Active now</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">7</p>
                        <p className="text-xs text-gray-600">Live parties</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-2 rounded bg-white border border-gray-200">
                        <p className="text-sm text-black font-medium">StyleGuru_Maya</p>
                        <p className="text-xs text-gray-600">Started a new party • 2h ago</p>
                      </div>
                      <div className="p-2 rounded bg-white border border-gray-200">
                        <p className="text-sm text-black font-medium">FashionExpert_Alex</p>
                        <p className="text-xs text-gray-600">Going live in 30 minutes</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-black mb-4">Content from People You Follow</h3>
                    <p className="text-gray-600">Stay updated with your favorite fashion creators and hosts</p>
                  </div>

                  <div className="space-y-6">
                    {enhancedWatchParties.slice(0, 6).map((party, index) => (
                      <Card key={party.id} className="border-2 border-black bg-white">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={party.hostAvatar} />
                              <AvatarFallback>{party.host[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-semibold text-black">{party.host}</h4>
                                <Badge variant="outline" className="border-black text-black text-xs">Following</Badge>
                                <span className="text-sm text-gray-500">• {Math.floor(Math.random() * 24)}h ago</span>
                              </div>
                              <h3 className="text-lg font-semibold text-black mb-2">{party.title}</h3>
                              <p className="text-gray-600 mb-4">{party.description}</p>
                              
                              {party.status === 'live' && (
                                <div className="mb-4">
                                  <div className="relative">
                                    <img src={party.coverImage} alt={party.title} className="w-full h-64 object-cover rounded-lg" />
                                    <div className="absolute top-3 left-3">
                                      <Badge className="bg-black text-white">
                                        <Radio className="w-3 h-3 mr-1" />
                                        Live Now
                                      </Badge>
                                    </div>
                                    <div className="absolute bottom-3 right-3">
                                      <Badge className="bg-black text-white">
                                        <Eye className="w-3 h-3 mr-1" />
                                        {party.participants.toLocaleString()} watching
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                              )}

                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <span className="flex items-center">
                                    <Heart className="w-4 h-4 mr-1" />
                                    {party.likes.toLocaleString()}
                                  </span>
                                  <span className="flex items-center">
                                    <MessageCircle className="w-4 h-4 mr-1" />
                                    {party.comments.toLocaleString()}
                                  </span>
                                  <span className="flex items-center">
                                    <Share2 className="w-4 h-4 mr-1" />
                                    Share
                                  </span>
                                </div>
                                <Button 
                                  className="bg-black text-white border border-black"
                                  onClick={() => handlePartyAction(party.id, 'watch')}
                                >
                                  <Play className="w-4 h-4 mr-2" />
                                  Watch
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Library Tab */}
            <TabsContent value="library" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-1 space-y-6">
                  {/* Library Stats */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Library className="h-5 w-5 mr-2" />
                        Your Library
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">47</p>
                        <p className="text-xs text-gray-600">Saved parties</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">12</p>
                        <p className="text-xs text-gray-600">Watch later</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-black">156h</p>
                        <p className="text-xs text-gray-600">Total watch time</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Settings className="h-5 w-5 mr-2" />
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Download className="w-4 h-4 mr-2" />
                        Download All
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share Library
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear History
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <div className="lg:col-span-4">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-black mb-4">Your Watch Library</h3>
                    <p className="text-gray-600">Manage your saved parties, watch history, and favorites</p>
                  </div>

                  {/* Library Sections */}
                  <Tabs defaultValue="saved" className="space-y-6">
                    <TabsList className="grid w-full max-w-md grid-cols-4 bg-white border-2 border-black">
                      <TabsTrigger value="saved" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Bookmark className="h-4 w-4 mr-2" />
                        Saved
                      </TabsTrigger>
                      <TabsTrigger value="history" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Clock className="h-4 w-4 mr-2" />
                        History
                      </TabsTrigger>
                      <TabsTrigger value="likes" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Heart className="h-4 w-4 mr-2" />
                        Liked
                      </TabsTrigger>
                      <TabsTrigger value="downloads" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                        <Download className="h-4 w-4 mr-2" />
                        Downloads
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="saved" className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {enhancedWatchParties.slice(0, 6).map((party, index) => (
                          <Card key={party.id} className="border-2 border-black bg-white cursor-pointer"
                                onClick={() => handlePartyAction(party.id, 'watch')}>
                            <div className="relative">
                              <img src={party.coverImage} alt={party.title} className="w-full h-32 object-cover rounded-t-lg" />
                              <div className="absolute top-2 right-2">
                                <Button size="sm" variant="outline" className="border-black bg-white text-black p-1">
                                  <Bookmark className="w-3 h-3 fill-current" />
                                </Button>
                              </div>
                            </div>
                            <CardContent className="p-3">
                              <h4 className="font-semibold text-black text-sm mb-1 line-clamp-1">{party.title}</h4>
                              <p className="text-xs text-gray-600 mb-2">{party.host}</p>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500">Saved {Math.floor(Math.random() * 30) + 1} days ago</span>
                                <Badge variant="outline" className="border-black text-black">
                                  {party.category}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="history" className="space-y-4">
                      <div className="space-y-4">
                        {enhancedWatchParties.slice(0, 8).map((party, index) => (
                          <Card key={party.id} className="border-2 border-black bg-white">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-4">
                                <img src={party.coverImage} alt={party.title} className="w-20 h-20 object-cover rounded-lg" />
                                <div className="flex-1">
                                  <h4 className="font-semibold text-black mb-1">{party.title}</h4>
                                  <p className="text-sm text-gray-600 mb-1">{party.host}</p>
                                  <p className="text-xs text-gray-500">Watched {Math.floor(Math.random() * 7) + 1} days ago</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                    <Play className="w-3 h-3 mr-1" />
                                    Watch Again
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-black text-black bg-white p-2">
                                    <MoreHorizontal className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="likes" className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {enhancedWatchParties.slice(2, 8).map((party, index) => (
                          <Card key={party.id} className="border-2 border-black bg-white cursor-pointer"
                                onClick={() => handlePartyAction(party.id, 'watch')}>
                            <div className="relative">
                              <img src={party.coverImage} alt={party.title} className="w-full h-32 object-cover rounded-t-lg" />
                              <div className="absolute top-2 right-2">
                                <Button size="sm" variant="outline" className="border-black bg-white text-black p-1">
                                  <Heart className="w-3 h-3 fill-current text-red-500" />
                                </Button>
                              </div>
                            </div>
                            <CardContent className="p-3">
                              <h4 className="font-semibold text-black text-sm mb-1 line-clamp-1">{party.title}</h4>
                              <p className="text-xs text-gray-600 mb-2">{party.host}</p>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-500">Liked {Math.floor(Math.random() * 14) + 1} days ago</span>
                                <div className="flex items-center text-red-500">
                                  <Heart className="w-3 h-3 mr-1" />
                                  <span>{party.likes.toLocaleString()}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="downloads" className="space-y-4">
                      <div className="space-y-4">
                        {enhancedWatchParties.slice(4, 8).map((party, index) => (
                          <Card key={party.id} className="border-2 border-black bg-white">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-4">
                                <img src={party.coverImage} alt={party.title} className="w-16 h-16 object-cover rounded-lg" />
                                <div className="flex-1">
                                  <h4 className="font-semibold text-black mb-1">{party.title}</h4>
                                  <p className="text-sm text-gray-600 mb-1">{party.host}</p>
                                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                                    <span>Downloaded {Math.floor(Math.random() * 5) + 1} days ago</span>
                                    <span>{(Math.random() * 2 + 0.5).toFixed(1)} GB</span>
                                    <Badge className="bg-green-100 text-green-800 text-xs">HD Quality</Badge>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                    <Play className="w-3 h-3 mr-1" />
                                    Play
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-black text-black bg-white p-2">
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Go Live Modal */}
          <Dialog open={showGoLiveModal} onOpenChange={setShowGoLiveModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-black flex items-center">
                  <Radio className="h-5 w-5 mr-2" />
                  Go Live - Fashion Watch Party
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                {/* Live Preview & Controls */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Camera Preview */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Live Preview</h3>
                    <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
                      <div className="absolute inset-4 border-2 border-white rounded-lg flex items-center justify-center">
                        <div className="text-center text-white">
                          <Camera className="w-16 h-16 mx-auto mb-4" />
                          <p className="text-lg font-medium">Camera Preview</p>
                          <p className="text-sm opacity-75">1920x1080 • 60fps</p>
                        </div>
                      </div>
                      
                      {/* Live Indicators */}
                      <div className="absolute top-4 left-4 flex items-center space-x-2">
                        <div className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold flex items-center">
                          <Radio className="w-3 h-3 mr-1" />
                          LIVE
                        </div>
                        <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                          00:42:15
                        </div>
                      </div>
                      
                      <div className="absolute top-4 right-4 flex items-center space-x-2">
                        <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                          <Eye className="w-3 h-3 mr-1 inline" />
                          1,247
                        </div>
                        <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                          4K
                        </div>
                      </div>
                      
                      {/* Stream Health */}
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-green-600 text-white px-2 py-1 rounded text-sm flex items-center">
                          <Wifi className="w-3 h-3 mr-1" />
                          Excellent
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Streaming Controls */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Streaming Controls</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {/* Audio/Video Controls */}
                      <Card className="border-2 border-black bg-white">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-black mb-3">Audio & Video</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Camera</span>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                <Camera className="w-3 h-3 mr-1" />
                                On
                              </Button>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Microphone</span>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                <Mic className="w-3 h-3 mr-1" />
                                On
                              </Button>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Screen Share</span>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white">
                                <Monitor className="w-3 h-3 mr-1" />
                                Off
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Stream Quality */}
                      <Card className="border-2 border-black bg-white">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-black mb-3">Stream Quality</h4>
                          <div className="space-y-3">
                            <div>
                              <Label className="text-sm text-black">Resolution</Label>
                              <Select>
                                <SelectTrigger className="border-black">
                                  <SelectValue placeholder="4K (2160p)" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="4k">4K (2160p)</SelectItem>
                                  <SelectItem value="1080p">HD (1080p)</SelectItem>
                                  <SelectItem value="720p">HD (720p)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label className="text-sm text-black">Frame Rate</Label>
                              <Select>
                                <SelectTrigger className="border-black">
                                  <SelectValue placeholder="60 FPS" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="60">60 FPS</SelectItem>
                                  <SelectItem value="30">30 FPS</SelectItem>
                                  <SelectItem value="24">24 FPS</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Scene Management */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Scenes & Sources</h3>
                    <Card className="border-2 border-black bg-white">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Camera className="w-4 h-4 text-black" />
                              <span className="text-sm font-medium text-black">Fashion Studio Camera</span>
                              <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Settings className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center space-x-3">
                              <Monitor className="w-4 h-4 text-black" />
                              <span className="text-sm font-medium text-black">Product Display Screen</span>
                              <Badge variant="outline" className="border-black text-black text-xs">Standby</Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Settings className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center space-x-3">
                              <Mic className="w-4 h-4 text-black" />
                              <span className="text-sm font-medium text-black">Studio Microphone</span>
                              <Badge variant="outline" className="border-black text-black text-xs">Ready</Badge>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Settings className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-black text-black bg-white p-1">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Stream Settings & Information */}
                <div className="space-y-6">
                  {/* Stream Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Stream Information</h3>
                    <Card className="border-2 border-black bg-white">
                      <CardContent className="p-4 space-y-4">
                        <div>
                          <Label htmlFor="stream-title" className="text-black">Stream Title *</Label>
                          <Input 
                            id="stream-title"
                            placeholder="Fashion Week Behind the Scenes"
                            className="border-black"
                          />
                        </div>
                        <div>
                          <Label htmlFor="stream-description" className="text-black">Description</Label>
                          <Textarea 
                            id="stream-description"
                            placeholder="Describe what viewers can expect..."
                            className="border-black h-20"
                          />
                        </div>
                        <div>
                          <Label htmlFor="stream-category" className="text-black">Category</Label>
                          <Select>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fashion-show">Fashion Show</SelectItem>
                              <SelectItem value="behind-scenes">Behind the Scenes</SelectItem>
                              <SelectItem value="designer-talk">Designer Interview</SelectItem>
                              <SelectItem value="styling-session">Styling Session</SelectItem>
                              <SelectItem value="product-review">Product Review</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="stream-tags" className="text-black">Tags</Label>
                          <Input 
                            id="stream-tags"
                            placeholder="fashion, style, luxury (comma separated)"
                            className="border-black"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Live Stats */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Live Statistics</h3>
                    <Card className="border-2 border-black bg-white">
                      <CardContent className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Current Viewers</span>
                          <span className="text-lg font-bold text-black">1,247</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Peak Viewers</span>
                          <span className="text-lg font-bold text-black">1,893</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Chat Messages</span>
                          <span className="text-lg font-bold text-black">4,521</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Stream Duration</span>
                          <span className="text-lg font-bold text-black">42:15</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Likes</span>
                          <span className="text-lg font-bold text-black">2,156</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Stream Health */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Stream Health</h3>
                    <Card className="border-2 border-black bg-white">
                      <CardContent className="p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Connection</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm font-medium text-green-600">Excellent</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Bitrate</span>
                          <span className="text-sm font-medium text-black">6000 kbps</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Frame Drops</span>
                          <span className="text-sm font-medium text-green-600">0 (0%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">CPU Usage</span>
                          <span className="text-sm font-medium text-black">45%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-black">Memory Usage</span>
                          <span className="text-sm font-medium text-black">2.1 GB</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share Stream Link
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Users className="w-4 h-4 mr-2" />
                        Invite Guests
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Settings className="w-4 h-4 mr-2" />
                        Stream Settings
                      </Button>
                      <Button variant="outline" className="w-full border-black text-black bg-white">
                        <Archive className="w-4 h-4 mr-2" />
                        Save Recording
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Control Panel */}
              <div className="border-t border-black p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button variant="outline" className="border-black text-black bg-white">
                      <Pause className="w-4 h-4 mr-2" />
                      Pause Stream
                    </Button>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <Camera className="w-4 h-4 mr-2" />
                      Switch Scene
                    </Button>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Moderate Chat
                    </Button>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Button 
                      variant="outline" 
                      className="border-black text-black bg-white"
                      onClick={() => setShowGoLiveModal(false)}
                    >
                      Minimize
                    </Button>
                    <Button className="bg-red-600 text-white border border-red-600">
                      <Radio className="w-4 h-4 mr-2" />
                      End Stream
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Create Party Modal */}
          <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-black">Create New Watch Party</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                {/* Basic Information */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Basic Information</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title" className="text-black">Event Title *</Label>
                        <Input 
                          id="title"
                          placeholder="Enter your watch party title"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="description" className="text-black">Description *</Label>
                        <Textarea 
                          id="description"
                          placeholder="Describe your watch party event"
                          className="border-black h-24"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="category" className="text-black">Category *</Label>
                          <Select>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fashion-week">Fashion Week</SelectItem>
                              <SelectItem value="runway-show">Runway Show</SelectItem>
                              <SelectItem value="documentary">Documentary</SelectItem>
                              <SelectItem value="interview">Interview</SelectItem>
                              <SelectItem value="awards-show">Awards Show</SelectItem>
                              <SelectItem value="live-stream">Live Stream</SelectItem>
                              <SelectItem value="premiere">Premiere</SelectItem>
                              <SelectItem value="discussion">Discussion</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="language" className="text-black">Language</Label>
                          <Select>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="english">English</SelectItem>
                              <SelectItem value="french">French</SelectItem>
                              <SelectItem value="italian">Italian</SelectItem>
                              <SelectItem value="spanish">Spanish</SelectItem>
                              <SelectItem value="german">German</SelectItem>
                              <SelectItem value="japanese">Japanese</SelectItem>
                              <SelectItem value="korean">Korean</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Scheduling */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Schedule & Timing</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date" className="text-black">Event Date *</Label>
                          <Input 
                            id="date"
                            type="date"
                            className="border-black"
                          />
                        </div>
                        <div>
                          <Label htmlFor="time" className="text-black">Start Time *</Label>
                          <Input 
                            id="time"
                            type="time"
                            className="border-black"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="duration" className="text-black">Duration (minutes)</Label>
                          <Input 
                            id="duration"
                            type="number"
                            placeholder="90"
                            className="border-black"
                          />
                        </div>
                        <div>
                          <Label htmlFor="timezone" className="text-black">Timezone</Label>
                          <Select>
                            <SelectTrigger className="border-black">
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="est">EST (UTC-5)</SelectItem>
                              <SelectItem value="pst">PST (UTC-8)</SelectItem>
                              <SelectItem value="gmt">GMT (UTC+0)</SelectItem>
                              <SelectItem value="cet">CET (UTC+1)</SelectItem>
                              <SelectItem value="jst">JST (UTC+9)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Settings */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Content & Media</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cover-image" className="text-black">Cover Image</Label>
                        <Input 
                          id="cover-image"
                          type="file"
                          accept="image/*"
                          className="border-black"
                        />
                        <p className="text-xs text-gray-600 mt-1">Recommended: 1920x1080px, max 5MB</p>
                      </div>
                      <div>
                        <Label htmlFor="video-url" className="text-black">Video/Stream URL</Label>
                        <Input 
                          id="video-url"
                          placeholder="https://example.com/stream"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="quality" className="text-black">Stream Quality</Label>
                        <Select>
                          <SelectTrigger className="border-black">
                            <SelectValue placeholder="Select quality" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hd">HD (1080p)</SelectItem>
                            <SelectItem value="4k">4K (2160p)</SelectItem>
                            <SelectItem value="8k">8K (4320p)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Advanced Settings */}
                <div className="space-y-6">
                  {/* Access & Privacy */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Access & Privacy</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="is-public" className="rounded border-black" />
                        <Label htmlFor="is-public" className="text-black">Public Event</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="is-premium" className="rounded border-black" />
                        <Label htmlFor="is-premium" className="text-black">Premium Only</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="is-exclusive" className="rounded border-black" />
                        <Label htmlFor="is-exclusive" className="text-black">Exclusive Event</Label>
                      </div>
                      <div>
                        <Label htmlFor="max-participants" className="text-black">Max Participants</Label>
                        <Input 
                          id="max-participants"
                          type="number"
                          placeholder="1000"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="age-rating" className="text-black">Age Rating</Label>
                        <Select>
                          <SelectTrigger className="border-black">
                            <SelectValue placeholder="Select rating" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="g">G - General Audiences</SelectItem>
                            <SelectItem value="pg">PG - Parental Guidance</SelectItem>
                            <SelectItem value="pg-13">PG-13 - Parents Strongly Cautioned</SelectItem>
                            <SelectItem value="r">R - Restricted</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Features</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="chat-enabled" className="rounded border-black" defaultChecked />
                        <Label htmlFor="chat-enabled" className="text-black">Enable Live Chat</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="reactions-enabled" className="rounded border-black" defaultChecked />
                        <Label htmlFor="reactions-enabled" className="text-black">Enable Reactions</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="recording" className="rounded border-black" />
                        <Label htmlFor="recording" className="text-black">Record Event</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="subtitles" className="rounded border-black" />
                        <Label htmlFor="subtitles" className="text-black">Enable Subtitles</Label>
                      </div>
                      <div className="flex items-center space-x-3">
                        <input type="checkbox" id="replay" className="rounded border-black" />
                        <Label htmlFor="replay" className="text-black">Allow Replay</Label>
                      </div>
                    </div>
                  </div>

                  {/* Fashion Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Fashion Details</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="fashion-brands" className="text-black">Featured Brands</Label>
                        <Input 
                          id="fashion-brands"
                          placeholder="Chanel, Dior, Versace (comma separated)"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="guests" className="text-black">Special Guests</Label>
                        <Input 
                          id="guests"
                          placeholder="Celebrity names or fashion influencers"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="sponsors" className="text-black">Sponsors</Label>
                        <Input 
                          id="sponsors"
                          placeholder="Sponsor companies (comma separated)"
                          className="border-black"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tags" className="text-black">Tags</Label>
                        <Input 
                          id="tags"
                          placeholder="fashionweek, luxury, streetstyle (comma separated)"
                          className="border-black"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Preview */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-4">Event Preview</h3>
                    <Card className="border-2 border-black bg-white">
                      <CardContent className="p-4">
                        <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                          <Camera className="w-12 h-12 text-gray-400" />
                        </div>
                        <h4 className="font-semibold text-black mb-2">Your Event Title</h4>
                        <p className="text-sm text-gray-600 mb-3">Event description will appear here...</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback>YH</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-black">Your Host Name</span>
                          </div>
                          <Badge className="bg-black text-white">Upcoming</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between p-6 border-t border-black">
                <div className="flex items-center space-x-4">
                  <Button variant="outline" className="border-black text-black bg-white">
                    <Save className="w-4 h-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button variant="outline" className="border-black text-black bg-white">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </div>
                <div className="flex items-center space-x-4">
                  <Button 
                    variant="outline" 
                    className="border-black text-black bg-white"
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="bg-black text-white border border-black">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Party
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Watch Party Modal */}
          <Dialog open={showPartyModal} onOpenChange={setShowPartyModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0">
              {selectedParty && (
                <div className="space-y-4">
                  {/* Video Player */}
                  <div className="relative bg-black rounded-t-lg overflow-hidden aspect-video">
                    <video 
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      poster={selectedParty.bannerImage}
                      controls
                    >
                      <source src={selectedParty.videoUrl} type="video/mp4" />
                    </video>
                    
                    {/* Live indicator */}
                    {selectedParty.status === 'live' && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-black text-white">
                          <Radio className="w-3 h-3 mr-1" />
                          LIVE • {selectedParty.streaming.viewers.toLocaleString()} watching
                        </Badge>
                      </div>
                    )}

                    {/* Quality indicator */}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-black/80 text-white">
                        {selectedParty.quality} • {selectedParty.streaming.streamQuality}
                      </Badge>
                    </div>
                  </div>

                  {/* Party Info and Chat */}
                  <div className="grid grid-cols-3 gap-6 p-6">
                    {/* Party Info */}
                    <div className="col-span-2 space-y-4">
                      <div>
                        <h2 className="text-2xl font-bold text-black mb-2">{selectedParty.title}</h2>
                        <div className="flex items-center space-x-4 mb-3">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={selectedParty.hostAvatar} />
                            <AvatarFallback>{selectedParty.host[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-black">{selectedParty.host}</p>
                            <p className="text-sm text-gray-600">{selectedParty.category}</p>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4">{selectedParty.description}</p>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-black">{selectedParty.participants.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Participants</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-black">{selectedParty.likes.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Likes</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-black">{selectedParty.engagement.chatMessages.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Messages</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-black">{selectedParty.analytics.avgViewerRetention.toFixed(1)}%</p>
                          <p className="text-sm text-gray-600">Retention</p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center space-x-4">
                        <Button 
                          className="bg-black text-white border border-black"
                          onClick={() => handlePartyAction(selectedParty.id, 'join')}
                        >
                          <Users className="w-4 h-4 mr-2" />
                          {joinedParties.includes(selectedParty.id) ? 'Leave Party' : 'Join Party'}
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-black text-black bg-white"
                          onClick={() => handlePartyAction(selectedParty.id, 'bookmark')}
                        >
                          <Bookmark className={`w-4 h-4 mr-2 ${bookmarkedParties.includes(selectedParty.id) ? 'fill-current' : ''}`} />
                          {bookmarkedParties.includes(selectedParty.id) ? 'Bookmarked' : 'Bookmark'}
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-black text-black bg-white"
                          onClick={() => handlePartyAction(selectedParty.id, 'share')}
                        >
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {selectedParty.tags.map(tag => (
                          <Badge key={tag} variant="outline">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Live Chat */}
                    <div className="border-2 border-black rounded-lg bg-white">
                      <div className="border-b border-black p-4">
                        <h3 className="font-semibold text-black">Live Chat</h3>
                        <p className="text-sm text-gray-600">{selectedParty.engagement.chatMessages.toLocaleString()} messages</p>
                      </div>
                      
                      <div className="h-80 overflow-y-auto p-4 space-y-3">
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm font-medium text-black">fashionlover2024</span>
                              <Badge variant="outline" className="text-xs">VIP</Badge>
                            </div>
                            <p className="text-sm text-gray-700">This show is absolutely incredible! The details on that Chanel piece 😍</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face" />
                            <AvatarFallback>S</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-sm font-medium text-black">styleguru</span>
                              <Badge className="bg-purple-500 text-white text-xs">Host</Badge>
                            </div>
                            <p className="text-sm text-gray-700">Welcome everyone! We're about to see some amazing pieces from emerging designers</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t border-black p-4">
                        <div className="flex items-center space-x-2">
                          <Input 
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="flex-1 border-black"
                          />
                          <Button size="sm" className="bg-black text-white border border-black">
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Join Modal */}
          <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-black flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Join Fashion Watch Party
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {/* Join Navigation Tabs */}
                <Tabs defaultValue="details" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-5 bg-white border-2 border-black">
                    <TabsTrigger value="details" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Info className="h-4 w-4 mr-2" />
                      Details
                    </TabsTrigger>
                    <TabsTrigger value="social" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Social
                    </TabsTrigger>
                    <TabsTrigger value="features" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Star className="h-4 w-4 mr-2" />
                      Features
                    </TabsTrigger>
                    <TabsTrigger value="rewards" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Gift className="h-4 w-4 mr-2" />
                      Rewards
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </TabsTrigger>
                  </TabsList>

                  {/* Party Details Tab */}
                  <TabsContent value="details" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Party Information */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Party Information</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                              <Play className="w-8 h-8 text-black" />
                            </div>
                            <div>
                              <h3 className="font-bold text-black">Fashion Week 2025 Preview</h3>
                              <p className="text-sm text-gray-600">Hosted by @fashionista_maya</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge variant="outline" className="border-black text-black">Live</Badge>
                                <Badge variant="outline" className="border-black text-black">Premium</Badge>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Duration</span>
                              <span className="text-sm font-medium text-black">2h 30m</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Current Viewers</span>
                              <span className="text-sm font-medium text-black">3,247</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Started</span>
                              <span className="text-sm font-medium text-black">45 min ago</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Language</span>
                              <span className="text-sm font-medium text-black">English</span>
                            </div>
                          </div>

                          <div className="border-t border-black pt-4">
                            <p className="text-sm text-black">
                              Join us for an exclusive preview of the upcoming Fashion Week collections. 
                              We'll be analyzing trends, discussing key pieces, and taking live questions 
                              from the audience.
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Host Information */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Host Profile</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                              <User className="w-6 h-6 text-black" />
                            </div>
                            <div>
                              <h4 className="font-bold text-black">Maya Rodriguez</h4>
                              <p className="text-sm text-gray-600">@fashionista_maya</p>
                              <div className="flex items-center space-x-1">
                                <Star className="w-3 h-3 text-yellow-500" />
                                <span className="text-xs text-black">4.9 • 892 reviews</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <p className="font-bold text-black">127</p>
                              <p className="text-xs text-gray-600">Parties Hosted</p>
                            </div>
                            <div>
                              <p className="font-bold text-black">45.2K</p>
                              <p className="text-xs text-gray-600">Followers</p>
                            </div>
                            <div>
                              <p className="font-bold text-black">892K</p>
                              <p className="text-xs text-gray-600">Total Views</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium text-black">Specialties</p>
                            <div className="flex flex-wrap gap-2">
                              <Badge variant="outline" className="border-black text-black">Luxury Fashion</Badge>
                              <Badge variant="outline" className="border-black text-black">Trend Analysis</Badge>
                              <Badge variant="outline" className="border-black text-black">Designer Interviews</Badge>
                            </div>
                          </div>

                          <Button className="w-full bg-black text-white border-black">
                            <UserPlus className="w-4 h-4 mr-2" />
                            Follow Host
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Join Options */}
                    <Card className="border-2 border-black bg-white">
                      <CardHeader>
                        <CardTitle className="text-black">Participation Options</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 border border-black rounded-lg text-center">
                            <Eye className="w-8 h-8 mx-auto mb-2 text-black" />
                            <h4 className="font-medium text-black mb-2">Viewer</h4>
                            <p className="text-xs text-gray-600 mb-3">Watch and participate in chat</p>
                            <Button variant="outline" className="w-full border-black text-black bg-white">Join as Viewer</Button>
                          </div>
                          <div className="p-4 border border-black rounded-lg text-center">
                            <MessageCircle className="w-8 h-8 mx-auto mb-2 text-black" />
                            <h4 className="font-medium text-black mb-2">Active Participant</h4>
                            <p className="text-xs text-gray-600 mb-3">Chat, polls, and Q&A features</p>
                            <Button variant="outline" className="w-full border-black text-black bg-white">Join Actively</Button>
                          </div>
                          <div className="p-4 border border-black rounded-lg text-center">
                            <Crown className="w-8 h-8 mx-auto mb-2 text-black" />
                            <h4 className="font-medium text-black mb-2">VIP Guest</h4>
                            <p className="text-xs text-gray-600 mb-3">Video chat and exclusive access</p>
                            <Button className="w-full bg-black text-white">Join as VIP ($5)</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Social Features Tab */}
                  <TabsContent value="social" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Current Participants */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Current Participants (3,247)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            {[
                              { name: "Sarah Chen", role: "VIP", status: "Speaking", avatar: "SC" },
                              { name: "Mike Johnson", role: "Active", status: "Chatting", avatar: "MJ" },
                              { name: "Emma Watson", role: "Viewer", status: "Watching", avatar: "EW" },
                              { name: "Alex Kim", role: "VIP", status: "Q&A", avatar: "AK" },
                              { name: "Lisa Rodriguez", role: "Active", status: "Polling", avatar: "LR" }
                            ].map((participant, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                                    {participant.avatar}
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-black">{participant.name}</p>
                                    <p className="text-xs text-gray-600">{participant.status}</p>
                                  </div>
                                </div>
                                <Badge variant="outline" className="border-black text-black text-xs">
                                  {participant.role}
                                </Badge>
                              </div>
                            ))}
                          </div>
                          <Button variant="outline" className="w-full mt-4 border-black text-black bg-white">
                            View All Participants
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Social Features */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Social Features</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 border border-black rounded">
                              <div className="flex items-center space-x-3">
                                <MessageCircle className="w-5 h-5 text-black" />
                                <div>
                                  <p className="font-medium text-black">Live Chat</p>
                                  <p className="text-xs text-gray-600">Join the conversation</p>
                                </div>
                              </div>
                              <Switch />
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border border-black rounded">
                              <div className="flex items-center space-x-3">
                                <BarChart3 className="w-5 h-5 text-black" />
                                <div>
                                  <p className="font-medium text-black">Live Polls</p>
                                  <p className="text-xs text-gray-600">Vote on fashion choices</p>
                                </div>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border border-black rounded">
                              <div className="flex items-center space-x-3">
                                <HelpCircle className="w-5 h-5 text-black" />
                                <div>
                                  <p className="font-medium text-black">Q&A Sessions</p>
                                  <p className="text-xs text-gray-600">Ask questions to host</p>
                                </div>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border border-black rounded">
                              <div className="flex items-center space-x-3">
                                <Heart className="w-5 h-5 text-black" />
                                <div>
                                  <p className="font-medium text-black">Reactions</p>
                                  <p className="text-xs text-gray-600">Express your feelings</p>
                                </div>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between p-3 border border-black rounded">
                              <div className="flex items-center space-x-3">
                                <Share2 className="w-5 h-5 text-black" />
                                <div>
                                  <p className="font-medium text-black">Social Sharing</p>
                                  <p className="text-xs text-gray-600">Share to social media</p>
                                </div>
                              </div>
                              <Switch />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Interactive Features Tab */}
                  <TabsContent value="features" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {/* Shopping Integration */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <ShoppingBag className="w-5 h-5 mr-2" />
                            Shop Featured Items
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            {[
                              { item: "Designer Blazer", price: "$1,299", brand: "Saint Laurent" },
                              { item: "Luxury Handbag", price: "$2,850", brand: "Hermès" },
                              { item: "Statement Earrings", price: "$450", brand: "Chanel" }
                            ].map((product, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <div>
                                  <p className="text-sm font-medium text-black">{product.item}</p>
                                  <p className="text-xs text-gray-600">{product.brand}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-bold text-black">{product.price}</p>
                                  <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                                    Add to Cart
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Style Challenges */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Trophy className="w-5 h-5 mr-2" />
                            Style Challenges
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="p-3 border border-black rounded">
                              <h4 className="font-medium text-black">Outfit of the Day</h4>
                              <p className="text-xs text-gray-600 mb-2">Create your best OOTD</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-black">Prize: $100 voucher</span>
                                <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                                  Join
                                </Button>
                              </div>
                            </div>
                            
                            <div className="p-3 border border-black rounded">
                              <h4 className="font-medium text-black">Color Matching</h4>
                              <p className="text-xs text-gray-600 mb-2">Match the runway looks</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-black">Prize: Designer accessory</span>
                                <Button size="sm" variant="outline" className="border-black text-black bg-white text-xs">
                                  Join
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Exclusive Content */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Lock className="w-5 h-5 mr-2" />
                            VIP Features
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Video className="w-4 h-4 text-black" />
                                <span className="text-sm text-black">HD Video Quality</span>
                              </div>
                              <Check className="w-4 h-4 text-green-600" />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Mic className="w-4 h-4 text-black" />
                                <span className="text-sm text-black">Voice Questions</span>
                              </div>
                              <Crown className="w-4 h-4 text-black" />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Download className="w-4 h-4 text-black" />
                                <span className="text-sm text-black">Exclusive Downloads</span>
                              </div>
                              <Crown className="w-4 h-4 text-black" />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <MessageCircle className="w-4 h-4 text-black" />
                                <span className="text-sm text-black">Direct Chat with Host</span>
                              </div>
                              <Crown className="w-4 h-4 text-black" />
                            </div>
                          </div>
                          
                          <Button className="w-full mt-4 bg-black text-white">
                            Upgrade to VIP ($5)
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Rewards Tab */}
                  <TabsContent value="rewards" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Available Rewards */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Available Rewards</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-4">
                            {[
                              { 
                                title: "Participation Points", 
                                description: "Earn 10 points for joining", 
                                points: "+10",
                                icon: Star 
                              },
                              { 
                                title: "Engagement Bonus", 
                                description: "Active chat participation", 
                                points: "+25",
                                icon: MessageCircle 
                              },
                              { 
                                title: "Fashion Quiz", 
                                description: "Correct trend predictions", 
                                points: "+50",
                                icon: Brain 
                              },
                              { 
                                title: "VIP Upgrade Reward", 
                                description: "Exclusive content access", 
                                points: "+100",
                                icon: Crown 
                              }
                            ].map((reward, index) => (
                              <div key={index} className="flex items-center justify-between p-3 border border-black rounded">
                                <div className="flex items-center space-x-3">
                                  <reward.icon className="w-5 h-5 text-black" />
                                  <div>
                                    <p className="font-medium text-black">{reward.title}</p>
                                    <p className="text-xs text-gray-600">{reward.description}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-green-600">{reward.points}</p>
                                  <p className="text-xs text-gray-600">points</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Reward Store */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Reward Store</CardTitle>
                          <p className="text-sm text-gray-600">Your current balance: 1,247 points</p>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            {[
                              { item: "Fashion Week Tickets", cost: "5,000", available: true },
                              { item: "$50 Shopping Voucher", cost: "2,500", available: true },
                              { item: "Designer Consultation", cost: "1,500", available: true },
                              { item: "Premium Membership", cost: "1,000", available: true },
                              { item: "Exclusive Style Guide", cost: "500", available: true }
                            ].map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                <div>
                                  <p className="font-medium text-black">{item.item}</p>
                                  <p className="text-xs text-gray-600">{item.cost} points</p>
                                </div>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="border-black text-black bg-white text-xs"
                                  disabled={!item.available}
                                >
                                  {item.available ? 'Redeem' : 'Locked'}
                                </Button>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Settings Tab */}
                  <TabsContent value="settings" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Privacy Settings */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Privacy & Visibility</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Show Profile in Participant List</p>
                              <p className="text-xs text-gray-600">Others can see your profile</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Allow Direct Messages</p>
                              <p className="text-xs text-gray-600">Receive messages from other participants</p>
                            </div>
                            <Switch />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Share Activity Status</p>
                              <p className="text-xs text-gray-600">Show when you're active in chat</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Anonymous Mode</p>
                              <p className="text-xs text-gray-600">Join without showing identity</p>
                            </div>
                            <Switch />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Notification Settings */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Notifications</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Chat Mentions</p>
                              <p className="text-xs text-gray-600">When someone mentions you</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Host Announcements</p>
                              <p className="text-xs text-gray-600">Important updates from host</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Poll Notifications</p>
                              <p className="text-xs text-gray-600">New polls and voting reminders</p>
                            </div>
                            <Switch />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Reward Alerts</p>
                              <p className="text-xs text-gray-600">When you earn points or rewards</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Quality Settings */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Video & Audio Quality</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div>
                            <Label className="text-black">Video Quality</Label>
                            <select className="w-full mt-1 p-2 border border-black rounded bg-white text-black">
                              <option>Auto (Recommended)</option>
                              <option>1080p HD</option>
                              <option>720p</option>
                              <option>480p</option>
                            </select>
                          </div>
                          
                          <div>
                            <Label className="text-black">Audio Quality</Label>
                            <select className="w-full mt-1 p-2 border border-black rounded bg-white text-black">
                              <option>High Quality</option>
                              <option>Standard</option>
                              <option>Low Bandwidth</option>
                            </select>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Auto-adjust for Connection</p>
                              <p className="text-xs text-gray-600">Optimize based on internet speed</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        </CardContent>
                      </Card>

                      {/* Chat Settings */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Chat Preferences</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div>
                            <Label className="text-black">Chat Font Size</Label>
                            <select className="w-full mt-1 p-2 border border-black rounded bg-white text-black">
                              <option>Small</option>
                              <option>Medium</option>
                              <option>Large</option>
                            </select>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Auto-scroll Chat</p>
                              <p className="text-xs text-gray-600">Follow new messages automatically</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Sound Effects</p>
                              <p className="text-xs text-gray-600">Chat sounds and notifications</p>
                            </div>
                            <Switch />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Filter Inappropriate Content</p>
                              <p className="text-xs text-gray-600">Hide offensive messages</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Join Action Bar */}
                <div className="border-t border-black pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-black">
                        <span className="font-medium">Ready to join?</span>
                        <span className="ml-2 text-gray-600">3,247 people watching live</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Button 
                        variant="outline" 
                        className="border-black text-black bg-white"
                        onClick={() => setShowJoinModal(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="bg-black text-white">
                        <Users className="w-4 h-4 mr-2" />
                        Join Watch Party
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Watch Modal */}
          <Dialog open={showWatchModal} onOpenChange={setShowWatchModal}>
            <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-black flex items-center">
                  <Play className="h-5 w-5 mr-2" />
                  Live Watch Party: {selectedParty?.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {/* Watch Navigation */}
                <Tabs defaultValue="live" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                    <TabsTrigger value="live" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Video className="h-4 w-4 mr-2" />
                      Live Stream
                    </TabsTrigger>
                    <TabsTrigger value="chat" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Live Chat
                    </TabsTrigger>
                    <TabsTrigger value="participants" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Users className="h-4 w-4 mr-2" />
                      Participants
                    </TabsTrigger>
                    <TabsTrigger value="shopping" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Shop Live
                    </TabsTrigger>
                    <TabsTrigger value="reactions" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Reactions
                    </TabsTrigger>
                    <TabsTrigger value="controls" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Settings className="h-4 w-4 mr-2" />
                      Controls
                    </TabsTrigger>
                  </TabsList>

                  {/* Live Stream Tab */}
                  <TabsContent value="live" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {/* Main Video Player */}
                      <div className="lg:col-span-3 space-y-4">
                        <Card className="border-2 border-black bg-white">
                          <CardContent className="p-0">
                            {/* Video Player */}
                            <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-white">
                                  <Play className="w-16 h-16 mx-auto mb-4" />
                                  <p className="text-lg font-medium">Live Fashion Show</p>
                                  <p className="text-sm text-gray-300">Streaming in HD • 3,247 viewers</p>
                                </div>
                              </div>
                              
                              {/* Video Controls Overlay */}
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-4">
                                    <Button size="sm" className="bg-white/20 text-white border-white/30">
                                      <Pause className="w-4 h-4" />
                                    </Button>
                                    <Button size="sm" className="bg-white/20 text-white border-white/30">
                                      <Volume2 className="w-4 h-4" />
                                    </Button>
                                    <span className="text-white text-sm">1:23:45 / LIVE</span>
                                  </div>
                                  
                                  <div className="flex items-center space-x-2">
                                    <Button size="sm" className="bg-white/20 text-white border-white/30">
                                      <Settings className="w-4 h-4" />
                                    </Button>
                                    <Button size="sm" className="bg-white/20 text-white border-white/30">
                                      <Maximize className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Live Indicator */}
                              <div className="absolute top-4 left-4">
                                <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                                  LIVE
                                </div>
                              </div>
                              
                              {/* Viewer Count */}
                              <div className="absolute top-4 right-4">
                                <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center">
                                  <Eye className="w-3 h-3 mr-1" />
                                  3,247
                                </div>
                              </div>
                            </div>
                            
                            {/* Stream Information */}
                            <div className="p-4 border-t border-black">
                              <div className="flex items-center justify-between mb-4">
                                <div>
                                  <h3 className="font-bold text-black">{selectedParty?.title}</h3>
                                  <p className="text-sm text-gray-600">Hosted by {selectedParty?.host}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Badge className="bg-green-100 text-green-800 border-green-300">
                                    HD Quality
                                  </Badge>
                                  <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                                    Interactive
                                  </Badge>
                                </div>
                              </div>
                              
                              {/* Stream Stats */}
                              <div className="grid grid-cols-4 gap-4 text-center">
                                <div>
                                  <p className="text-2xl font-bold text-black">3,247</p>
                                  <p className="text-xs text-gray-600">Live Viewers</p>
                                </div>
                                <div>
                                  <p className="text-2xl font-bold text-black">1.2K</p>
                                  <p className="text-xs text-gray-600">Reactions</p>
                                </div>
                                <div>
                                  <p className="text-2xl font-bold text-black">847</p>
                                  <p className="text-xs text-gray-600">Comments</p>
                                </div>
                                <div>
                                  <p className="text-2xl font-bold text-black">1:24</p>
                                  <p className="text-xs text-gray-600">Hours Live</p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Interactive Features */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Card className="border-2 border-black bg-white">
                            <CardContent className="p-4 text-center">
                              <Heart className="w-8 h-8 mx-auto mb-2 text-black" />
                              <p className="font-medium text-black">Send Reactions</p>
                              <p className="text-xs text-gray-600">Express your style</p>
                            </CardContent>
                          </Card>
                          
                          <Card className="border-2 border-black bg-white">
                            <CardContent className="p-4 text-center">
                              <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-black" />
                              <p className="font-medium text-black">Shop Featured Items</p>
                              <p className="text-xs text-gray-600">Buy what you see</p>
                            </CardContent>
                          </Card>
                          
                          <Card className="border-2 border-black bg-white">
                            <CardContent className="p-4 text-center">
                              <Share2 className="w-8 h-8 mx-auto mb-2 text-black" />
                              <p className="font-medium text-black">Share Stream</p>
                              <p className="text-xs text-gray-600">Invite friends</p>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                      
                      {/* Live Sidebar */}
                      <div className="space-y-4">
                        {/* Host Information */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Crown className="h-4 w-4 mr-2" />
                              Host
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3 mb-4">
                              <Avatar className="border-2 border-black">
                                <AvatarImage src="/api/placeholder/40/40" />
                                <AvatarFallback className="bg-black text-white">
                                  {selectedParty?.host.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-black">{selectedParty?.host}</p>
                                <p className="text-xs text-gray-600">Fashion Expert</p>
                              </div>
                            </div>
                            
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-black">Followers:</span>
                                <span className="font-medium text-black">127K</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-black">Live Events:</span>
                                <span className="font-medium text-black">89</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-black">Rating:</span>
                                <div className="flex items-center">
                                  <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                  <span className="font-medium text-black">4.9</span>
                                </div>
                              </div>
                            </div>
                            
                            <Button className="w-full mt-4 bg-black text-white">
                              <UserPlus className="w-4 h-4 mr-2" />
                              Follow Host
                            </Button>
                          </CardContent>
                        </Card>
                        
                        {/* Quick Stats */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Stream Stats</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Peak Viewers:</span>
                              <span className="font-bold text-black">4,521</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Total Reactions:</span>
                              <span className="font-bold text-black">12.7K</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Chat Messages:</span>
                              <span className="font-bold text-black">8,942</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-black">Stream Quality:</span>
                              <Badge className="bg-green-100 text-green-800 border-green-300">HD</Badge>
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Featured Products */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Featured Now
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            {[
                              { name: "Designer Blazer", price: "$589", brand: "Tom Ford" },
                              { name: "Silk Scarf", price: "$245", brand: "Hermès" },
                              { name: "Leather Handbag", price: "$1,200", brand: "Chanel" }
                            ].map((item, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <div>
                                  <p className="font-medium text-black text-sm">{item.name}</p>
                                  <p className="text-xs text-gray-600">{item.brand}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-black text-sm">{item.price}</p>
                                  <Button size="sm" className="text-xs bg-black text-white mt-1">
                                    Shop
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Live Chat Tab */}
                  <TabsContent value="chat" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Chat Interface */}
                      <div className="lg:col-span-2">
                        <Card className="border-2 border-black bg-white h-[600px] flex flex-col">
                          <CardHeader className="border-b border-black">
                            <CardTitle className="text-black flex items-center">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Live Chat (8,942 messages)
                            </CardTitle>
                          </CardHeader>
                          
                          {/* Chat Messages */}
                          <CardContent className="flex-1 p-4 overflow-y-auto">
                            <div className="space-y-3">
                              {[
                                { user: "FashionLover23", message: "This blazer is absolutely stunning! 😍", time: "2:34 PM", verified: true },
                                { user: "StyleGuru", message: "Where can I get that scarf? Need it in my life!", time: "2:35 PM", verified: false },
                                { user: "TrendSetter", message: "The styling is on point today 👌", time: "2:35 PM", verified: true },
                                { user: "ModernMuse", message: "Love the color coordination in this look", time: "2:36 PM", verified: false },
                                { user: "ChicBoutique", message: "That handbag is from our collection! Use code LIVE20", time: "2:36 PM", verified: true },
                                { user: "FashionWeek", message: "This is giving me major runway vibes", time: "2:37 PM", verified: false },
                                { user: "DesignerDreams", message: "The attention to detail is incredible", time: "2:37 PM", verified: true }
                              ].map((msg, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                  <Avatar className="w-8 h-8 border border-black">
                                    <AvatarFallback className="bg-black text-white text-xs">
                                      {msg.user.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2">
                                      <span className="font-medium text-black text-sm">{msg.user}</span>
                                      {msg.verified && (
                                        <Check className="w-3 h-3 text-blue-500" />
                                      )}
                                      <span className="text-xs text-gray-500">{msg.time}</span>
                                    </div>
                                    <p className="text-sm text-black mt-1">{msg.message}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                          
                          {/* Chat Input */}
                          <div className="border-t border-black p-4">
                            <div className="flex items-center space-x-2">
                              <Input 
                                placeholder="Type your message..."
                                className="flex-1 border-black"
                              />
                              <Button className="bg-black text-white">
                                <Send className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </div>
                      
                      {/* Chat Features */}
                      <div className="space-y-4">
                        {/* Chat Settings */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Chat Settings</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-black">Show Timestamps</p>
                                <p className="text-xs text-gray-600">Display message times</p>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-black">Filter Keywords</p>
                                <p className="text-xs text-gray-600">Hide inappropriate content</p>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-black">Sound Notifications</p>
                                <p className="text-xs text-gray-600">Play sound for mentions</p>
                              </div>
                              <Switch />
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Moderators */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Moderators</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              {[
                                { name: "StyleAdmin", status: "online" },
                                { name: "FashionMod", status: "online" },
                                { name: "ChatHelper", status: "away" }
                              ].map((mod, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className={`w-2 h-2 rounded-full ${mod.status === 'online' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                    <span className="text-sm text-black">{mod.name}</span>
                                  </div>
                                  <Shield className="w-4 h-4 text-black" />
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Emoji Reactions */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Quick Reactions</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="grid grid-cols-4 gap-2">
                              {['❤️', '👏', '🔥', '😍', '✨', '👌', '💯', '🙌'].map((emoji, index) => (
                                <Button 
                                  key={index}
                                  variant="outline" 
                                  className="border-black text-lg p-2 h-12"
                                >
                                  {emoji}
                                </Button>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Participants Tab */}
                  <TabsContent value="participants" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Participants List */}
                      <div className="lg:col-span-2">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader className="border-b border-black">
                            <CardTitle className="text-black flex items-center justify-between">
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-2" />
                                Participants (3,247)
                              </div>
                              <div className="flex items-center space-x-2">
                                <Input 
                                  placeholder="Search participants..."
                                  className="w-48 border-black text-sm"
                                />
                                <Button size="sm" variant="outline" className="border-black">
                                  <Search className="w-4 h-4" />
                                </Button>
                              </div>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="space-y-3 max-h-[500px] overflow-y-auto">
                              {/* Host */}
                              <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded">
                                <div className="flex items-center space-x-3">
                                  <Avatar className="border-2 border-yellow-500">
                                    <AvatarImage src="/api/placeholder/40/40" />
                                    <AvatarFallback className="bg-yellow-500 text-white">
                                      {selectedParty?.host.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="flex items-center space-x-2">
                                      <p className="font-medium text-black">{selectedParty?.host}</p>
                                      <Crown className="w-4 h-4 text-yellow-600" />
                                      <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">HOST</Badge>
                                    </div>
                                    <p className="text-xs text-gray-600">Fashion Expert • 127K followers</p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                  <span className="text-xs text-green-600">Live</span>
                                </div>
                              </div>
                              
                              {/* Moderators */}
                              {[
                                { name: "StyleModerator", role: "Moderator", followers: "15.2K", verified: true },
                                { name: "FashionHelper", role: "Moderator", followers: "8.7K", verified: true }
                              ].map((user, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded">
                                  <div className="flex items-center space-x-3">
                                    <Avatar className="border-2 border-blue-500">
                                      <AvatarFallback className="bg-blue-500 text-white">
                                        {user.name.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <div className="flex items-center space-x-2">
                                        <p className="font-medium text-black">{user.name}</p>
                                        {user.verified && <Check className="w-3 h-3 text-blue-500" />}
                                        <Badge className="bg-blue-100 text-blue-800 border-blue-300">MOD</Badge>
                                      </div>
                                      <p className="text-xs text-gray-600">{user.role} • {user.followers} followers</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span className="text-xs text-green-600">Active</span>
                                  </div>
                                </div>
                              ))}
                              
                              {/* VIP Participants */}
                              {[
                                { name: "FashionInfluencer", role: "VIP Member", followers: "89.3K", verified: true },
                                { name: "StyleIcon", role: "VIP Member", followers: "156K", verified: true },
                                { name: "TrendSetter", role: "VIP Member", followers: "45.7K", verified: false }
                              ].map((user, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded">
                                  <div className="flex items-center space-x-3">
                                    <Avatar className="border-2 border-purple-500">
                                      <AvatarFallback className="bg-purple-500 text-white">
                                        {user.name.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <div className="flex items-center space-x-2">
                                        <p className="font-medium text-black">{user.name}</p>
                                        {user.verified && <Check className="w-3 h-3 text-purple-500" />}
                                        <Badge className="bg-purple-100 text-purple-800 border-purple-300">VIP</Badge>
                                      </div>
                                      <p className="text-xs text-gray-600">{user.role} • {user.followers} followers</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span className="text-xs text-green-600">Watching</span>
                                  </div>
                                </div>
                              ))}
                              
                              {/* Regular Participants */}
                              {[
                                { name: "FashionLover23", followers: "2.1K" },
                                { name: "StyleEnthusiast", followers: "5.8K" },
                                { name: "ModernMuse", followers: "1.2K" },
                                { name: "ChicBoutique", followers: "12.4K" },
                                { name: "TrendWatcher", followers: "3.7K" }
                              ].map((user, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded">
                                  <div className="flex items-center space-x-3">
                                    <Avatar className="border border-gray-300">
                                      <AvatarFallback className="bg-gray-300 text-black">
                                        {user.name.charAt(0)}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <p className="font-medium text-black">{user.name}</p>
                                      <p className="text-xs text-gray-600">{user.followers} followers</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span className="text-xs text-green-600">Watching</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Participant Stats */}
                      <div className="space-y-4">
                        {/* Live Statistics */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Live Statistics</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div className="text-center">
                              <p className="text-3xl font-bold text-black">3,247</p>
                              <p className="text-sm text-gray-600">Total Viewers</p>
                            </div>
                            
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Active Chatters:</span>
                                <span className="font-medium text-black">1,847</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">VIP Members:</span>
                                <span className="font-medium text-black">127</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">New Followers:</span>
                                <span className="font-medium text-green-600">+89</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-black">Peak Viewers:</span>
                                <span className="font-medium text-black">4,521</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Top Chatters */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Most Active</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              {[
                                { name: "FashionLover23", messages: 47 },
                                { name: "StyleGuru", messages: 39 },
                                { name: "TrendSetter", messages: 34 },
                                { name: "ModernMuse", messages: 28 },
                                { name: "ChicBoutique", messages: 21 }
                              ].map((chatter, index) => (
                                <div key={index} className="flex items-center justify-between">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                                      {index + 1}
                                    </div>
                                    <span className="text-sm text-black">{chatter.name}</span>
                                  </div>
                                  <span className="text-sm font-medium text-black">{chatter.messages}</span>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Engagement Tools */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Engage</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            <Button className="w-full bg-black text-white">
                              <UserPlus className="w-4 h-4 mr-2" />
                              Invite Friends
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <Share2 className="w-4 h-4 mr-2" />
                              Share Stream
                            </Button>
                            <Button variant="outline" className="w-full border-black text-black">
                              <Gift className="w-4 h-4 mr-2" />
                              Send Gift
                            </Button>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Shop Live Tab */}
                  <TabsContent value="shopping" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Featured Products */}
                      <div className="lg:col-span-2">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader className="border-b border-black">
                            <CardTitle className="text-black flex items-center">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Featured in Stream
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {[
                                {
                                  name: "Designer Blazer",
                                  brand: "Tom Ford",
                                  price: "$2,890",
                                  originalPrice: "$3,200",
                                  discount: "10% OFF",
                                  image: "/api/placeholder/300/300",
                                  featured: true,
                                  inStock: true
                                },
                                {
                                  name: "Silk Scarf",
                                  brand: "Hermès",
                                  price: "$245",
                                  originalPrice: null,
                                  discount: null,
                                  image: "/api/placeholder/300/300",
                                  featured: true,
                                  inStock: true
                                },
                                {
                                  name: "Leather Handbag",
                                  brand: "Chanel",
                                  price: "$4,200",
                                  originalPrice: "$4,500",
                                  discount: "LIMITED",
                                  image: "/api/placeholder/300/300",
                                  featured: true,
                                  inStock: false
                                },
                                {
                                  name: "Statement Necklace",
                                  brand: "Tiffany & Co.",
                                  price: "$1,250",
                                  originalPrice: null,
                                  discount: "NEW",
                                  image: "/api/placeholder/300/300",
                                  featured: false,
                                  inStock: true
                                }
                              ].map((product, index) => (
                                <Card key={index} className="border border-black bg-white">
                                  <CardContent className="p-4">
                                    <div className="relative mb-4">
                                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                                        <ShoppingBag className="w-12 h-12 text-gray-400" />
                                      </div>
                                      {product.discount && (
                                        <Badge className={`absolute top-2 right-2 ${
                                          product.discount === 'NEW' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                                          product.discount === 'LIMITED' ? 'bg-red-100 text-red-800 border-red-300' :
                                          'bg-green-100 text-green-800 border-green-300'
                                        }`}>
                                          {product.discount}
                                        </Badge>
                                      )}
                                      {product.featured && (
                                        <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                                          LIVE
                                        </div>
                                      )}
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <div>
                                        <p className="font-bold text-black">{product.name}</p>
                                        <p className="text-sm text-gray-600">{product.brand}</p>
                                      </div>
                                      
                                      <div className="flex items-center space-x-2">
                                        <span className="text-lg font-bold text-black">{product.price}</span>
                                        {product.originalPrice && (
                                          <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                                        )}
                                      </div>
                                      
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-1">
                                          <div className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                          <span className={`text-xs ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                                            {product.inStock ? 'In Stock' : 'Sold Out'}
                                          </span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                          <Star className="w-3 h-3 text-yellow-500" />
                                          <span className="text-xs text-black">4.8</span>
                                        </div>
                                      </div>
                                      
                                      <Button 
                                        className={`w-full ${product.inStock ? 'bg-black text-white' : 'bg-gray-300 text-gray-500'}`}
                                        disabled={!product.inStock}
                                      >
                                        {product.inStock ? 'Add to Cart' : 'Sold Out'}
                                      </Button>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Shopping Features */}
                      <div className="space-y-4">
                        {/* Cart Summary */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <ShoppingBag className="h-4 w-4 mr-2" />
                              Shopping Cart (2)
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-black text-sm">Designer Blazer</p>
                                  <p className="text-xs text-gray-600">Tom Ford • Size M</p>
                                </div>
                                <span className="font-bold text-black">$2,890</span>
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-black text-sm">Silk Scarf</p>
                                  <p className="text-xs text-gray-600">Hermès • One Size</p>
                                </div>
                                <span className="font-bold text-black">$245</span>
                              </div>
                            </div>
                            
                            <div className="border-t border-black pt-4">
                              <div className="flex justify-between mb-2">
                                <span className="text-sm text-black">Subtotal:</span>
                                <span className="font-medium text-black">$3,135</span>
                              </div>
                              <div className="flex justify-between mb-2">
                                <span className="text-sm text-black">Shipping:</span>
                                <span className="font-medium text-green-600">FREE</span>
                              </div>
                              <div className="flex justify-between mb-4">
                                <span className="font-bold text-black">Total:</span>
                                <span className="font-bold text-black">$3,135</span>
                              </div>
                              
                              <Button className="w-full bg-black text-white">
                                Checkout Now
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Live Shopping Stats */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Live Shopping</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Items Sold:</span>
                              <span className="font-bold text-black">247</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Revenue:</span>
                              <span className="font-bold text-green-600">$89,420</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Conversion:</span>
                              <span className="font-bold text-black">7.6%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Avg. Order:</span>
                              <span className="font-bold text-black">$362</span>
                            </div>
                          </CardContent>
                        </Card>
                        
                        {/* Exclusive Offers */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Live Exclusive</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="text-center space-y-3">
                              <div className="bg-red-100 border border-red-300 rounded-lg p-4">
                                <p className="font-bold text-red-800">FLASH SALE</p>
                                <p className="text-sm text-red-600">20% OFF everything</p>
                                <p className="text-xs text-red-500">Next 10 minutes only!</p>
                              </div>
                              
                              <div className="bg-blue-100 border border-blue-300 rounded-lg p-4">
                                <p className="font-bold text-blue-800">FREE SHIPPING</p>
                                <p className="text-sm text-blue-600">On orders over $200</p>
                                <p className="text-xs text-blue-500">Use code: LIVE2024</p>
                              </div>
                              
                              <Button className="w-full bg-black text-white">
                                <Gift className="w-4 h-4 mr-2" />
                                Claim Offers
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Reactions Tab */}
                  <TabsContent value="reactions" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Reaction Interface */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Heart className="h-4 w-4 mr-2" />
                            Send Reactions
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-6">
                          {/* Emoji Reactions */}
                          <div>
                            <h4 className="font-medium text-black mb-3">Quick Reactions</h4>
                            <div className="grid grid-cols-4 gap-3">
                              {[
                                { emoji: '❤️', name: 'Love', count: 1247 },
                                { emoji: '👏', name: 'Applause', count: 892 },
                                { emoji: '🔥', name: 'Fire', count: 756 },
                                { emoji: '😍', name: 'Heart Eyes', count: 634 },
                                { emoji: '✨', name: 'Sparkles', count: 521 },
                                { emoji: '👌', name: 'Perfect', count: 445 },
                                { emoji: '💯', name: '100', count: 378 },
                                { emoji: '🙌', name: 'Praise', count: 289 }
                              ].map((reaction, index) => (
                                <Button 
                                  key={index}
                                  variant="outline" 
                                  className="border-black h-16 flex flex-col items-center justify-center space-y-1"
                                >
                                  <span className="text-2xl">{reaction.emoji}</span>
                                  <span className="text-xs text-black">{reaction.count}</span>
                                </Button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Style Reactions */}
                          <div>
                            <h4 className="font-medium text-black mb-3">Style Reactions</h4>
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { icon: '👗', label: 'Love this outfit!', color: 'bg-pink-100 border-pink-300 text-pink-800' },
                                { icon: '👠', label: 'Amazing shoes!', color: 'bg-purple-100 border-purple-300 text-purple-800' },
                                { icon: '💎', label: 'Gorgeous accessories!', color: 'bg-blue-100 border-blue-300 text-blue-800' },
                                { icon: '🎨', label: 'Perfect styling!', color: 'bg-green-100 border-green-300 text-green-800' }
                              ].map((reaction, index) => (
                                <Button 
                                  key={index}
                                  variant="outline" 
                                  className={`border-2 h-16 flex flex-col items-center justify-center space-y-1 ${reaction.color}`}
                                >
                                  <span className="text-xl">{reaction.icon}</span>
                                  <span className="text-xs font-medium">{reaction.label}</span>
                                </Button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Custom Message */}
                          <div>
                            <h4 className="font-medium text-black mb-3">Send Custom Message</h4>
                            <div className="space-y-3">
                              <Textarea 
                                placeholder="Share your thoughts on this look..."
                                className="border-black"
                                rows={3}
                              />
                              <Button className="w-full bg-black text-white">
                                <Send className="w-4 h-4 mr-2" />
                                Send Message
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Live Reaction Feed */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Live Reaction Feed</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-3 max-h-[500px] overflow-y-auto">
                            {[
                              { user: 'FashionLover23', reaction: '❤️', message: 'This blazer is everything!', time: '2s ago' },
                              { user: 'StyleGuru', reaction: '🔥', message: 'The styling is on point!', time: '5s ago' },
                              { user: 'TrendSetter', reaction: '👏', message: 'Absolutely stunning look', time: '8s ago' },
                              { user: 'ModernMuse', reaction: '😍', message: 'Need this entire outfit', time: '12s ago' },
                              { user: 'ChicBoutique', reaction: '✨', message: 'Perfect for fall season', time: '15s ago' },
                              { user: 'FashionWeek', reaction: '💯', message: 'Runway worthy!', time: '18s ago' },
                              { user: 'DesignerDreams', reaction: '👌', message: 'Love the color coordination', time: '22s ago' },
                              { user: 'StyleIcon', reaction: '🙌', message: 'This is why I love fashion', time: '25s ago' }
                            ].map((item, index) => (
                              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                                <div className="text-2xl">{item.reaction}</div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <span className="font-medium text-black text-sm">{item.user}</span>
                                    <span className="text-xs text-gray-500">{item.time}</span>
                                  </div>
                                  <p className="text-sm text-black">{item.message}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* Controls Tab */}
                  <TabsContent value="controls" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Playback Controls */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Playback Controls</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex items-center justify-center space-x-4">
                            <Button size="lg" variant="outline" className="border-black">
                              <SkipBack className="w-6 h-6" />
                            </Button>
                            <Button size="lg" className="bg-black text-white">
                              <Pause className="w-6 h-6" />
                            </Button>
                            <Button size="lg" variant="outline" className="border-black">
                              <SkipForward className="w-6 h-6" />
                            </Button>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <Label className="text-black mb-2 block">Volume</Label>
                              <div className="flex items-center space-x-3">
                                <VolumeX className="w-4 h-4 text-black" />
                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                  <div className="bg-black h-2 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                                <Volume2 className="w-4 h-4 text-black" />
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-black">Auto-play Next</p>
                                <p className="text-xs text-gray-600">Continue to next party</p>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-black">Picture-in-Picture</p>
                                <p className="text-xs text-gray-600">Minimize while browsing</p>
                              </div>
                              <Switch />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Display Settings */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Display Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div>
                            <Label className="text-black">Video Quality</Label>
                            <Select>
                              <SelectTrigger className="border-black mt-1">
                                <SelectValue placeholder="Select quality" />
                              </SelectTrigger>
                              <SelectContent className="bg-white border-black">
                                <SelectItem value="auto">Auto (HD)</SelectItem>
                                <SelectItem value="1080p">1080p HD</SelectItem>
                                <SelectItem value="720p">720p</SelectItem>
                                <SelectItem value="480p">480p</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label className="text-black">Playback Speed</Label>
                            <Select>
                              <SelectTrigger className="border-black mt-1">
                                <SelectValue placeholder="Select speed" />
                              </SelectTrigger>
                              <SelectContent className="bg-white border-black">
                                <SelectItem value="0.5x">0.5x</SelectItem>
                                <SelectItem value="0.75x">0.75x</SelectItem>
                                <SelectItem value="1x">1x (Normal)</SelectItem>
                                <SelectItem value="1.25x">1.25x</SelectItem>
                                <SelectItem value="1.5x">1.5x</SelectItem>
                                <SelectItem value="2x">2x</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Fullscreen Mode</p>
                              <p className="text-xs text-gray-600">Immersive viewing experience</p>
                            </div>
                            <Button variant="outline" className="border-black">
                              <Maximize className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Theater Mode</p>
                              <p className="text-xs text-gray-600">Dim surrounding content</p>
                            </div>
                            <Switch />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-black">Captions</p>
                              <p className="text-xs text-gray-600">Show closed captions</p>
                            </div>
                            <Switch />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Watch Action Bar */}
                <div className="border-t border-black pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-black">
                        <span className="font-medium">Watching Live:</span>
                        <span className="ml-2 text-gray-600">{selectedParty?.title}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-red-600 font-medium">LIVE</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Button 
                        variant="outline" 
                        className="border-black text-black bg-white"
                        onClick={() => setShowWatchModal(false)}
                      >
                        Exit Stream
                      </Button>
                      <Button className="bg-black text-white">
                        <Heart className="w-4 h-4 mr-2" />
                        Share Experience
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Load More Parties Modal */}
          <Dialog open={showLoadMoreModal} onOpenChange={setShowLoadMoreModal}>
            <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto bg-white border-2 border-black">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-black flex items-center">
                  <RefreshCw className="h-5 w-5 mr-2" />
                  Load More {loadMoreCategory === 'live' ? 'Live' : loadMoreCategory.charAt(0).toUpperCase() + loadMoreCategory.slice(1)} Parties
                </DialogTitle>
              </DialogHeader>
              
              <div className="p-6">
                {/* Load More Navigation */}
                <Tabs defaultValue="discover" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-6 bg-white border-2 border-black">
                    <TabsTrigger value="discover" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Search className="h-4 w-4 mr-2" />
                      Discover
                    </TabsTrigger>
                    <TabsTrigger value="filters" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Filter className="h-4 w-4 mr-2" />
                      Advanced Filters
                    </TabsTrigger>
                    <TabsTrigger value="recommendations" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Brain className="h-4 w-4 mr-2" />
                      AI Recommendations
                    </TabsTrigger>
                    <TabsTrigger value="categories" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Grid className="h-4 w-4 mr-2" />
                      Categories
                    </TabsTrigger>
                    <TabsTrigger value="global" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <Globe className="h-4 w-4 mr-2" />
                      Global Feed
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Browse Analytics
                    </TabsTrigger>
                  </TabsList>

                  {/* Discover Tab */}
                  <TabsContent value="discover" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {/* Search and Discovery Tools */}
                      <div className="lg:col-span-1 space-y-4">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Smart Discovery</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div>
                              <Label className="text-black">Search Query</Label>
                              <Input 
                                placeholder="Search parties, hosts, brands..."
                                className="border-black mt-1"
                              />
                            </div>
                            
                            <div>
                              <Label className="text-black">Load Amount</Label>
                              <Select>
                                <SelectTrigger className="border-black mt-1">
                                  <SelectValue placeholder="Select amount" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border-black">
                                  <SelectItem value="12">12 more parties</SelectItem>
                                  <SelectItem value="24">24 more parties</SelectItem>
                                  <SelectItem value="48">48 more parties</SelectItem>
                                  <SelectItem value="100">100 more parties</SelectItem>
                                  <SelectItem value="all">All available</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div>
                              <Label className="text-black">Sort Priority</Label>
                              <Select>
                                <SelectTrigger className="border-black mt-1">
                                  <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border-black">
                                  <SelectItem value="trending">Most Trending</SelectItem>
                                  <SelectItem value="viewers">Most Viewers</SelectItem>
                                  <SelectItem value="recent">Most Recent</SelectItem>
                                  <SelectItem value="duration">Longest Duration</SelectItem>
                                  <SelectItem value="engagement">Highest Engagement</SelectItem>
                                  <SelectItem value="quality">Best Quality</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <Button className="w-full bg-black text-white">
                              <Search className="w-4 h-4 mr-2" />
                              Smart Load
                            </Button>
                          </CardContent>
                        </Card>
                        
                        {/* Loading Statistics */}
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Loading Stats</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Currently Loaded:</span>
                              <span className="font-bold text-black">24 parties</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Available Total:</span>
                              <span className="font-bold text-black">1,247 parties</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Load Progress:</span>
                              <span className="font-bold text-black">1.9%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-black">Estimated Time:</span>
                              <span className="font-bold text-black">2.3s</span>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Preview Results */}
                      <div className="lg:col-span-3">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Preview: Next Parties to Load</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {[
                                {
                                  title: "Milan Fashion Week Behind Scenes",
                                  host: "FashionInsider_Italia",
                                  viewers: 8947,
                                  category: "Fashion Week",
                                  status: "live",
                                  premium: false
                                },
                                {
                                  title: "Sustainable Fashion Documentary",
                                  host: "EcoFashion_World",
                                  viewers: 5632,
                                  category: "Documentary",
                                  status: "starting soon",
                                  premium: true
                                },
                                {
                                  title: "Street Style Tokyo Live",
                                  host: "TokyoStreet_Official",
                                  viewers: 12456,
                                  category: "Street Style",
                                  status: "live",
                                  premium: false
                                },
                                {
                                  title: "Luxury Brand Masterclass",
                                  host: "LuxuryEducation",
                                  viewers: 3247,
                                  category: "Education",
                                  status: "upcoming",
                                  premium: true
                                },
                                {
                                  title: "Vintage Fashion Auction",
                                  host: "VintageCollector_NYC",
                                  viewers: 7834,
                                  category: "Auction",
                                  status: "live",
                                  premium: false
                                },
                                {
                                  title: "Fashion Photography Workshop",
                                  host: "PhotoFashion_Pro",
                                  viewers: 4567,
                                  category: "Workshop",
                                  status: "upcoming",
                                  premium: true
                                }
                              ].map((party, index) => (
                                <Card key={index} className="border border-black bg-white">
                                  <CardContent className="p-3">
                                    <div className="aspect-video bg-gray-100 rounded mb-3 flex items-center justify-center">
                                      <Play className="w-8 h-8 text-gray-400" />
                                    </div>
                                    
                                    <div className="space-y-2">
                                      <h4 className="font-medium text-black text-sm line-clamp-2">{party.title}</h4>
                                      <p className="text-xs text-gray-600">{party.host}</p>
                                      
                                      <div className="flex items-center justify-between">
                                        <Badge className={`text-xs ${
                                          party.status === 'live' ? 'bg-red-100 text-red-800 border-red-300' :
                                          party.status === 'starting soon' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                                          'bg-blue-100 text-blue-800 border-blue-300'
                                        }`}>
                                          {party.status}
                                        </Badge>
                                        {party.premium && (
                                          <Badge className="bg-black text-white text-xs">
                                            <Crown className="w-2 h-2 mr-1" />
                                            Premium
                                          </Badge>
                                        )}
                                      </div>
                                      
                                      <div className="flex items-center justify-between text-xs">
                                        <span className="text-black">{party.category}</span>
                                        <div className="flex items-center text-gray-600">
                                          <Users className="w-3 h-3 mr-1" />
                                          {party.viewers.toLocaleString()}
                                        </div>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Advanced Filters Tab */}
                  <TabsContent value="filters" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Filter Controls */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Advanced Filter Options</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-6">
                          {/* Status Filters */}
                          <div>
                            <Label className="text-black font-medium mb-3 block">Party Status</Label>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { id: 'live', label: 'Live Now', icon: Radio, count: 234 },
                                { id: 'starting', label: 'Starting Soon', icon: Clock, count: 67 },
                                { id: 'upcoming', label: 'Upcoming', icon: Calendar, count: 189 },
                                { id: 'recorded', label: 'Recorded', icon: Archive, count: 1247 }
                              ].map((status) => (
                                <Button 
                                  key={status.id}
                                  variant="outline" 
                                  className="border-black text-black bg-white h-auto p-3"
                                >
                                  <div className="text-center">
                                    <status.icon className="w-4 h-4 mx-auto mb-1" />
                                    <p className="text-xs font-medium">{status.label}</p>
                                    <p className="text-xs text-gray-600">{status.count}</p>
                                  </div>
                                </Button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Quality Filters */}
                          <div>
                            <Label className="text-black font-medium mb-3 block">Video Quality</Label>
                            <div className="grid grid-cols-4 gap-2">
                              {['4K', 'HD', '720p', '480p'].map((quality) => (
                                <Button 
                                  key={quality}
                                  variant="outline" 
                                  size="sm"
                                  className="border-black text-black bg-white"
                                >
                                  {quality}
                                </Button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Viewer Range */}
                          <div>
                            <Label className="text-black font-medium mb-3 block">Viewer Range</Label>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">1K - 5K</span>
                                <span className="text-xs text-gray-600">247 parties</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">5K - 10K</span>
                                <span className="text-xs text-gray-600">189 parties</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">10K - 25K</span>
                                <span className="text-xs text-gray-600">98 parties</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-black">25K+</span>
                                <span className="text-xs text-gray-600">45 parties</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Duration Filter */}
                          <div>
                            <Label className="text-black font-medium mb-3 block">Duration</Label>
                            <Select>
                              <SelectTrigger className="border-black">
                                <SelectValue placeholder="Select duration" />
                              </SelectTrigger>
                              <SelectContent className="bg-white border-black">
                                <SelectItem value="short">Under 1 hour</SelectItem>
                                <SelectItem value="medium">1-3 hours</SelectItem>
                                <SelectItem value="long">3+ hours</SelectItem>
                                <SelectItem value="all-day">All day events</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          {/* Language Filter */}
                          <div>
                            <Label className="text-black font-medium mb-3 block">Language</Label>
                            <div className="grid grid-cols-3 gap-2">
                              {['English', 'French', 'Italian', 'Spanish', 'German', 'Japanese'].map((lang) => (
                                <Button 
                                  key={lang}
                                  variant="outline" 
                                  size="sm"
                                  className="border-black text-black bg-white text-xs"
                                >
                                  {lang}
                                </Button>
                              ))}
                            </div>
                          </div>
                          
                          <Button className="w-full bg-black text-white">
                            <Filter className="w-4 h-4 mr-2" />
                            Apply All Filters
                          </Button>
                        </CardContent>
                      </Card>
                      
                      {/* Filter Results Preview */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Filter Results</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                          <div className="space-y-4">
                            <div className="text-center p-6 bg-gray-50 rounded-lg">
                              <Filter className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                              <p className="text-gray-600">Apply filters to see results</p>
                              <p className="text-sm text-gray-500">Currently showing all 1,247 parties</p>
                            </div>
                            
                            {/* Active Filters */}
                            <div>
                              <Label className="text-black font-medium mb-2 block">Active Filters</Label>
                              <div className="space-y-2">
                                <Badge variant="outline" className="border-black text-black">
                                  Status: Live
                                  <MinusCircle className="w-3 h-3 ml-2" />
                                </Badge>
                              </div>
                            </div>
                            
                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black">
                              <div className="text-center">
                                <p className="text-lg font-bold text-black">234</p>
                                <p className="text-xs text-gray-600">Matching Results</p>
                              </div>
                              <div className="text-center">
                                <p className="text-lg font-bold text-black">18.8%</p>
                                <p className="text-xs text-gray-600">Of Total</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* AI Recommendations Tab */}
                  <TabsContent value="recommendations" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* AI Analysis */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black flex items-center">
                            <Brain className="h-4 w-4 mr-2" />
                            AI Analysis
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                            <p className="text-sm font-medium text-blue-900">Your Viewing Pattern</p>
                            <p className="text-xs text-blue-700 mt-1">You prefer fashion week content and luxury brands</p>
                          </div>
                          
                          <div className="p-3 bg-green-50 border border-green-200 rounded">
                            <p className="text-sm font-medium text-green-900">Trending Now</p>
                            <p className="text-xs text-green-700 mt-1">Sustainable fashion content is 140% more popular</p>
                          </div>
                          
                          <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                            <p className="text-sm font-medium text-purple-900">Peak Times</p>
                            <p className="text-xs text-purple-700 mt-1">Best content typically starts at 3 PM EST</p>
                          </div>
                          
                          <Button className="w-full bg-black text-white">
                            <Brain className="w-4 h-4 mr-2" />
                            Generate Smart List
                          </Button>
                        </CardContent>
                      </Card>
                      
                      {/* Personalized Recommendations */}
                      <div className="lg:col-span-2">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">AI-Powered Recommendations</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="space-y-4">
                              {[
                                {
                                  title: "Chanel Haute Couture Behind the Scenes",
                                  host: "Chanel_Official",
                                  match: "98%",
                                  reason: "Matches your luxury fashion interests",
                                  viewers: 15647,
                                  starting: "in 2 hours"
                                },
                                {
                                  title: "Sustainable Fashion Innovation Summit",
                                  host: "EcoFashion_Future",
                                  match: "94%",
                                  reason: "Trending in your network",
                                  viewers: 8934,
                                  starting: "live now"
                                },
                                {
                                  title: "Tokyo Fashion Week Exclusive",
                                  host: "Tokyo_Fashion_Official",
                                  match: "91%",
                                  reason: "Similar to your recent watches",
                                  viewers: 12456,
                                  starting: "in 45 minutes"
                                }
                              ].map((rec, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                      <h4 className="font-medium text-black text-sm">{rec.title}</h4>
                                      <Badge className="bg-green-100 text-green-800 border-green-300">
                                        {rec.match} match
                                      </Badge>
                                    </div>
                                    <p className="text-xs text-gray-600 mb-1">{rec.host}</p>
                                    <p className="text-xs text-blue-600">{rec.reason}</p>
                                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-600">
                                      <span>{rec.viewers.toLocaleString()} viewers</span>
                                      <span>Starting {rec.starting}</span>
                                    </div>
                                  </div>
                                  <Button size="sm" className="bg-black text-white">
                                    <Plus className="w-3 h-3 mr-1" />
                                    Add
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Categories Tab */}
                  <TabsContent value="categories" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {[
                        { name: "Fashion Week", count: 234, icon: Calendar, trend: "+12%" },
                        { name: "Street Style", count: 189, icon: User, trend: "+8%" },
                        { name: "Luxury Brands", count: 156, icon: Crown, trend: "+15%" },
                        { name: "Sustainable Fashion", count: 143, icon: Heart, trend: "+22%" },
                        { name: "Vintage Fashion", count: 127, icon: Archive, trend: "+5%" },
                        { name: "Fashion Education", count: 98, icon: BookOpen, trend: "+18%" },
                        { name: "Fashion Photography", count: 87, icon: Camera, trend: "+9%" },
                        { name: "Fashion Tech", count: 76, icon: Smartphone, trend: "+25%" }
                      ].map((category, index) => (
                        <Card key={index} className="border-2 border-black bg-white cursor-pointer">
                          <CardContent className="p-4 text-center">
                            <category.icon className="w-12 h-12 mx-auto mb-3 text-black" />
                            <h3 className="font-medium text-black mb-2">{category.name}</h3>
                            <p className="text-2xl font-bold text-black mb-1">{category.count}</p>
                            <p className="text-xs text-gray-600 mb-2">parties available</p>
                            <Badge className="bg-green-100 text-green-800 border-green-300">
                              {category.trend} growth
                            </Badge>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Global Feed Tab */}
                  <TabsContent value="global" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                      {/* Regional Stats */}
                      <div className="space-y-4">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Global Activity</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            {[
                              { region: "North America", parties: 456, growth: "+8%" },
                              { region: "Europe", parties: 234, growth: "+12%" },
                              { region: "Asia", parties: 189, growth: "+15%" },
                              { region: "South America", parties: 98, growth: "+6%" },
                              { region: "Africa", parties: 67, growth: "+18%" },
                              { region: "Oceania", parties: 45, growth: "+10%" }
                            ].map((region, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium text-black text-sm">{region.region}</p>
                                  <p className="text-xs text-gray-600">{region.parties} parties</p>
                                </div>
                                <Badge className="bg-green-100 text-green-800 border-green-300 text-xs">
                                  {region.growth}
                                </Badge>
                              </div>
                            ))}
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Global Timeline */}
                      <div className="lg:col-span-4">
                        <Card className="border-2 border-black bg-white">
                          <CardHeader>
                            <CardTitle className="text-black">Global Fashion Events Timeline</CardTitle>
                          </CardHeader>
                          <CardContent className="p-4">
                            <div className="space-y-4">
                              {[
                                { time: "Now", event: "Paris Fashion Week Live", location: "Paris, France", viewers: 25647, type: "live" },
                                { time: "2h ago", event: "Milan Street Style Tour", location: "Milan, Italy", viewers: 18934, type: "recorded" },
                                { time: "4h ago", event: "Tokyo Fashion Night", location: "Tokyo, Japan", viewers: 12456, type: "recorded" },
                                { time: "6h ago", event: "NYC Sustainable Fashion Summit", location: "New York, USA", viewers: 15678, type: "recorded" },
                                { time: "8h ago", event: "London Vintage Fashion Fair", location: "London, UK", viewers: 9834, type: "recorded" }
                              ].map((event, index) => (
                                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                                  <div className="text-center min-w-16">
                                    <p className="text-xs font-medium text-black">{event.time}</p>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <h4 className="font-medium text-black text-sm">{event.event}</h4>
                                      <Badge className={`text-xs ${
                                        event.type === 'live' ? 'bg-red-100 text-red-800 border-red-300' : 'bg-gray-100 text-gray-800 border-gray-300'
                                      }`}>
                                        {event.type}
                                      </Badge>
                                    </div>
                                    <p className="text-xs text-gray-600">{event.location}</p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-sm font-medium text-black">{event.viewers.toLocaleString()}</p>
                                    <p className="text-xs text-gray-600">viewers</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Browse Analytics Tab */}
                  <TabsContent value="analytics" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Loading Performance */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Loading Performance</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Average Load Time:</span>
                            <span className="font-bold text-black">1.2s</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Success Rate:</span>
                            <span className="font-bold text-green-600">99.7%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Cache Hit Rate:</span>
                            <span className="font-bold text-black">94.3%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Total Requests:</span>
                            <span className="font-bold text-black">847,293</span>
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* User Behavior */}
                      <Card className="border-2 border-black bg-white">
                        <CardHeader>
                          <CardTitle className="text-black">Browse Behavior</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Avg. Parties per Load:</span>
                            <span className="font-bold text-black">24</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Most Popular Filter:</span>
                            <span className="font-bold text-black">Live Status</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Peak Load Times:</span>
                            <span className="font-bold text-black">3-5 PM EST</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-black">Engagement Rate:</span>
                            <span className="font-bold text-green-600">87.2%</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Load Action Bar */}
                <div className="border-t border-black pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm text-black">
                        <span className="font-medium">Ready to load:</span>
                        <span className="ml-2 text-gray-600">24 more {loadMoreCategory} parties</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Button 
                        variant="outline" 
                        className="border-black text-black bg-white"
                        onClick={() => setShowLoadMoreModal(false)}
                      >
                        Cancel
                      </Button>
                      <Button className="bg-black text-white">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Load More Parties
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}