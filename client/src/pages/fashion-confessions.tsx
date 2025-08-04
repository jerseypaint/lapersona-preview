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
import { Slider } from "@/components/ui/slider";
import { 
  Heart, MessageCircle, Share2, Flag, Eye, EyeOff, Plus, Search, Filter, Clock, TrendingUp,
  Star, Bookmark, Send, Copy, Link, Facebook, Twitter, Instagram, Shield, Lock,
  Youtube, Check, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Zap,
  ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Hash, AtSign, DollarSign, Flame,
  Home, Compass, Library, History, RefreshCw, Layers, Tag, Grid, List, Target,
  BarChart3, PieChart, LineChart, Globe, Crown, Sparkles, Award, Medal, Settings,
  Camera, CameraOff, Monitor, Smartphone, Tablet, Tv, Headphones, Archive,
  UserPlus, UserMinus, Upload, Download, Save, Edit, Trash2, Users, Calendar,
  MoreHorizontal, Settings2, Sliders, PlusCircle, MinusCircle, Rss, Mic, MicOff,
  Volume2, VolumeX, Play, Pause, SkipBack, SkipForward, Radio, Cast, Wifi,
  Bell, Lightbulb, AlertTriangle, Info, HelpCircle, ThumbsUp, ThumbsDown
} from "lucide-react";

// Enhanced interfaces for sophisticated confession platform
interface FashionConfession {
  id: string;
  title: string;
  confession: string;
  category: 'fashion-mistake' | 'guilty-pleasure' | 'secret-obsession' | 'shopping-addiction' | 'style-regret' | 'crush-confession' | 'trend-prediction' | 'brand-experience' | 'fashion-fail' | 'style-discovery';
  subcategory?: string;
  timestamp: string;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  bookmarks: number;
  reports: number;
  isAnonymous: boolean;
  mood: 'embarrassed' | 'proud' | 'regretful' | 'shameless' | 'confused' | 'excited' | 'angry' | 'hopeful' | 'nostalgic' | 'guilty';
  intensity: number; // 1-10 scale
  tags: string[];
  ageRange: string;
  location: string;
  genderIdentity?: string;
  fashionStyle?: string[];
  budgetRange?: string;
  isVerified: boolean;
  hasPhotos: boolean;
  hasVideo: boolean;
  isSponsored: boolean;
  triggerWarnings?: string[];
  engagement: {
    viewCount: number;
    uniqueViewers: number;
    avgReadTime: number;
    shareCount: number;
    discussionCount: number;
    supportReactions: number;
    empathyScore: number;
  };
  metadata: {
    wordsCount: number;
    readingTime: number;
    sentimentScore: number;
    popularityScore: number;
    viralityIndex: number;
    authenticity: number;
  };
  moderation: {
    isApproved: boolean;
    moderationScore: number;
    contentWarnings: string[];
    safetyLevel: 'safe' | 'caution' | 'sensitive';
    aiDetection: number;
  };
  interactions: {
    helpfulVotes: number;
    relatedStories: string[];
    expertResponses: number;
    communitySupport: number;
    followUpPosts: string[];
  };
  analytics: {
    peakEngagement: number;
    bestPerformingTime: string;
    demographicReach: Record<string, number>;
    emotionalImpact: Record<string, number>;
    discussionTopics: string[];
  };
  rewards: {
    couragePoints: number;
    honesttyBadges: string[];
    communityAwards: string[];
    supportGiven: number;
    inspirationLevel: number;
  };
}

interface ConfessionComment {
  id: string;
  confessionId: string;
  content: string;
  author: string;
  authorAvatar?: string;
  timestamp: Date;
  likes: number;
  replies: ConfessionComment[];
  isAnonymous: boolean;
  isExpert: boolean;
  isSupporter: boolean;
  mood: string;
  supportType: 'advice' | 'empathy' | 'humor' | 'solidarity' | 'practical';
  helpfulnessScore: number;
}

interface TrendingTopic {
  id: string;
  topic: string;
  count: number;
  growth: number;
  category: string;
  trending: boolean;
  sentiment: 'positive' | 'negative' | 'neutral';
  relatedConfessions: string[];
}

export default function FashionConfessions() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMood, setSelectedMood] = useState('all');
  const [selectedIntensity, setSelectedIntensity] = useState([1, 10]);
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedAgeRange, setSelectedAgeRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'detailed' | 'compact' | 'grid'>('detailed');
  const [showTriggerWarnings, setShowTriggerWarnings] = useState(true);
  const [safeMode, setSafeMode] = useState(true);
  const [anonymousMode, setAnonymousMode] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showTrendsModal, setShowTrendsModal] = useState(false);
  const [selectedConfession, setSelectedConfession] = useState<FashionConfession | null>(null);
  const [showConfessionModal, setShowConfessionModal] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [userReactions, setUserReactions] = useState<Record<string, string>>({});
  const [bookmarkedConfessions, setBookmarkedConfessions] = useState<string[]>([]);
  const [reportedConfessions, setReportedConfessions] = useState<string[]>([]);
  const [followedUsers, setFollowedUsers] = useState<string[]>([]);
  const [communitySettings, setCommunitySettings] = useState({
    showExpertAdvice: true,
    enableMentorship: true,
    allowDirectMessages: false,
    shareProgress: true,
    joinSupportGroups: true
  });
  const [realTimeStats, setRealTimeStats] = useState({
    totalConfessions: 45678,
    todayConfessions: 234,
    activeUsers: 12456,
    supportGiven: 89123,
    problemsSolved: 3456,
    couragePoints: 567890,
    averageHelpfulness: 8.7,
    safetyScore: 98.5
  });
  const [newConfession, setNewConfession] = useState({
    title: '',
    confession: '',
    category: '',
    mood: '',
    intensity: 5,
    isAnonymous: true,
    ageRange: '',
    location: 'Anonymous',
    genderIdentity: '',
    fashionStyle: [] as string[],
    budgetRange: '',
    tags: '',
    triggerWarnings: [] as string[],
    allowComments: true,
    allowSharing: true,
    seekAdvice: false,
    isPrivate: false
  });

  // Real-time stats simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeStats(prev => ({
        totalConfessions: prev.totalConfessions + Math.floor(Math.random() * 5),
        todayConfessions: prev.todayConfessions + Math.floor(Math.random() * 3),
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 50) - 25,
        supportGiven: prev.supportGiven + Math.floor(Math.random() * 10),
        problemsSolved: prev.problemsSolved + Math.floor(Math.random() * 2),
        couragePoints: prev.couragePoints + Math.floor(Math.random() * 100),
        averageHelpfulness: Math.max(0, Math.min(10, prev.averageHelpfulness + (Math.random() - 0.5) * 0.1)),
        safetyScore: Math.max(95, Math.min(100, prev.safetyScore + (Math.random() - 0.5) * 0.2))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedConfessions: FashionConfession[] = [
    {
      id: '1',
      title: 'I spent my entire salary on a single Hermès bag and lived on ramen for 3 months',
      confession: 'I saw this gorgeous Birkin bag at the boutique and I just HAD to have it. I used my entire monthly salary of $4,500 plus dipped into my emergency savings. For three months straight, I lived on instant ramen and avoided going out with friends. The worst part? I\'m too scared to actually use the bag because I might damage it. It sits in my closet in its dust bag, mocking me every morning. My friends think I\'m financially responsible but I\'m actually broke because of one impulsive luxury purchase.',
      category: 'shopping-addiction',
      subcategory: 'luxury-impulse',
      timestamp: '2024-12-15T10:30:00Z',
      likes: 2847,
      dislikes: 156,
      comments: 567,
      shares: 234,
      bookmarks: 891,
      reports: 12,
      isAnonymous: true,
      mood: 'regretful',
      intensity: 9,
      tags: ['Hermès', 'Birkin', 'Luxury', 'Financial Mistake', 'Impulse Buy', 'Regret', 'Designer Addiction'],
      ageRange: '26-35',
      location: 'New York',
      genderIdentity: 'Female',
      fashionStyle: ['Luxury', 'Minimalist', 'Professional'],
      budgetRange: '$3000-5000/month',
      isVerified: false,
      hasPhotos: false,
      hasVideo: false,
      isSponsored: false,
      triggerWarnings: ['Financial Distress', 'Addiction'],
      engagement: {
        viewCount: 45678,
        uniqueViewers: 23456,
        avgReadTime: 78.5,
        shareCount: 234,
        discussionCount: 567,
        supportReactions: 1234,
        empathyScore: 8.7
      },
      metadata: {
        wordsCount: 145,
        readingTime: 35,
        sentimentScore: -0.7,
        popularityScore: 8.9,
        viralityIndex: 7.8,
        authenticity: 9.2
      },
      moderation: {
        isApproved: true,
        moderationScore: 8.5,
        contentWarnings: ['Financial Content'],
        safetyLevel: 'safe',
        aiDetection: 0.1
      },
      interactions: {
        helpfulVotes: 1567,
        relatedStories: ['2', '8', '15'],
        expertResponses: 12,
        communitySupport: 89,
        followUpPosts: []
      },
      analytics: {
        peakEngagement: 1234,
        bestPerformingTime: '14:30',
        demographicReach: { 'female_25-35': 45, 'female_35-45': 28, 'male_25-35': 15, 'other': 12 },
        emotionalImpact: { 'empathy': 78, 'support': 65, 'advice': 89, 'solidarity': 72 },
        discussionTopics: ['luxury spending', 'financial advice', 'impulse control', 'bag addiction']
      },
      rewards: {
        couragePoints: 150,
        honesttyBadges: ['Brave Confession', 'Financial Honesty'],
        communityAwards: ['Most Relatable'],
        supportGiven: 0,
        inspirationLevel: 7.2
      }
    },
    {
      id: '2',
      title: 'I secretly wear my grandmother\'s vintage dresses and feel more beautiful than in any modern outfit',
      confession: 'My grandmother passed away two years ago and left me her entire wardrobe from the 1940s-1960s. Everyone told me to donate them because they\'re "outdated" but I couldn\'t bring myself to do it. One day I tried on her 1955 Christian Dior dress and I felt magical. The craftsmanship, the way it cinched my waist, the quality of the silk - nothing I own today compares. Now I wear her vintage pieces to special occasions and get more compliments than ever. People ask where I shop and I\'m too embarrassed to say "my dead grandmother\'s closet." I feel like I\'m living in her shadow but also honoring her legacy. Sometimes I catch myself in the mirror and see her face looking back at me.',
      category: 'secret-obsession',
      subcategory: 'vintage-heritage',
      timestamp: '2024-12-14T15:45:00Z',
      likes: 4512,
      dislikes: 23,
      comments: 789,
      shares: 456,
      bookmarks: 1234,
      reports: 3,
      isAnonymous: true,
      mood: 'nostalgic',
      intensity: 8,
      tags: ['Vintage', 'Grandmother', 'Heritage', 'Dior', '1950s', 'Family Legacy', 'Emotional Connection'],
      ageRange: '26-35',
      location: 'California',
      genderIdentity: 'Female',
      fashionStyle: ['Vintage', 'Classic', 'Romantic'],
      budgetRange: '$500-1000/month',
      isVerified: false,
      hasPhotos: true,
      hasVideo: false,
      isSponsored: false,
      triggerWarnings: ['Grief', 'Family Loss'],
      engagement: {
        viewCount: 67890,
        uniqueViewers: 34567,
        avgReadTime: 95.2,
        shareCount: 456,
        discussionCount: 789,
        supportReactions: 2345,
        empathyScore: 9.4
      },
      metadata: {
        wordsCount: 187,
        readingTime: 45,
        sentimentScore: 0.6,
        popularityScore: 9.7,
        viralityIndex: 8.9,
        authenticity: 9.8
      },
      moderation: {
        isApproved: true,
        moderationScore: 9.5,
        contentWarnings: [],
        safetyLevel: 'safe',
        aiDetection: 0.05
      },
      interactions: {
        helpfulVotes: 2890,
        relatedStories: ['7', '12', '22'],
        expertResponses: 8,
        communitySupport: 156,
        followUpPosts: ['grandmother_dress_photos']
      },
      analytics: {
        peakEngagement: 2134,
        bestPerformingTime: '19:15',
        demographicReach: { 'female_25-35': 38, 'female_35-45': 32, 'female_45-55': 18, 'other': 12 },
        emotionalImpact: { 'nostalgia': 92, 'inspiration': 87, 'support': 76, 'beauty': 89 },
        discussionTopics: ['vintage fashion', 'family heritage', 'grief healing', 'sustainable fashion']
      },
      rewards: {
        couragePoints: 200,
        honesttyBadges: ['Emotional Courage', 'Heritage Keeper', 'Beauty in Sadness'],
        communityAwards: ['Most Touching', 'Heritage Hero'],
        supportGiven: 45,
        inspirationLevel: 9.1
      }
    },
    {
      id: '3',
      title: 'I\'ve been wearing the same "perfect" outfit formula for 5 years because I\'m terrified of making fashion mistakes',
      confession: 'After a humiliating experience in college where someone photographed my outfit and posted it online with mean comments, I developed severe fashion anxiety. I created what I call my "safe formula": black skinny jeans, white button-down shirt, black blazer, and nude flats. That\'s literally all I wear. To work, to dates, to parties, to family dinners. I have 15 identical outfits hanging in my closet. People think I\'m "effortlessly chic" but really I\'m just terrified. I watch fashion YouTubers obsessively and save outfit ideas but I\'m too scared to actually try anything new. My friends always ask for style advice because they think I have it figured out, but inside I\'m dying to wear color, patterns, fun accessories. I even bought some trendy pieces but they still have tags on them two years later.',
      category: 'fashion-mistake',
      subcategory: 'anxiety-uniform',
      timestamp: '2024-12-13T20:15:00Z',
      likes: 3765,
      dislikes: 89,
      comments: 923,
      shares: 567,
      bookmarks: 1456,
      reports: 8,
      isAnonymous: true,
      mood: 'embarrassed',
      intensity: 7,
      tags: ['Fashion Anxiety', 'Uniform Dressing', 'Social Media Trauma', 'Safe Formula', 'Fear', 'Black and White'],
      ageRange: '22-28',
      location: 'Texas',
      genderIdentity: 'Female',
      fashionStyle: ['Minimalist', 'Professional', 'Safe'],
      budgetRange: '$200-500/month',
      isVerified: false,
      hasPhotos: false,
      hasVideo: false,
      isSponsored: false,
      triggerWarnings: ['Social Anxiety', 'Bullying', 'Body Image'],
      engagement: {
        viewCount: 56234,
        uniqueViewers: 28901,
        avgReadTime: 87.3,
        shareCount: 567,
        discussionCount: 923,
        supportReactions: 1987,
        empathyScore: 8.9
      },
      metadata: {
        wordsCount: 172,
        readingTime: 41,
        sentimentScore: -0.4,
        popularityScore: 8.6,
        viralityIndex: 7.9,
        authenticity: 9.5
      },
      moderation: {
        isApproved: true,
        moderationScore: 8.8,
        contentWarnings: ['Mental Health'],
        safetyLevel: 'caution',
        aiDetection: 0.08
      },
      interactions: {
        helpfulVotes: 2345,
        relatedStories: ['9', '14', '18'],
        expertResponses: 15,
        communitySupport: 234,
        followUpPosts: []
      },
      analytics: {
        peakEngagement: 1876,
        bestPerformingTime: '16:45',
        demographicReach: { 'female_22-28': 52, 'female_28-35': 28, 'female_18-22': 15, 'other': 5 },
        emotionalImpact: { 'support': 91, 'advice': 78, 'empathy': 95, 'encouragement': 83 },
        discussionTopics: ['fashion anxiety', 'building confidence', 'personal style', 'social media impact']
      },
      rewards: {
        couragePoints: 175,
        honesttyBadges: ['Vulnerability Champion', 'Anxiety Warrior'],
        communityAwards: ['Most Supportive Comments'],
        supportGiven: 23,
        inspirationLevel: 8.4
      }
    }
  ];

  // Categories with enhanced analytics
  const categories = [
    { id: 'all', label: 'All Confessions', icon: Globe, count: realTimeStats.totalConfessions, color: '#6B7280', mood: '🌍' },
    { id: 'fashion-mistake', label: 'Fashion Mistakes', icon: AlertTriangle, count: 12456, color: '#EF4444', mood: '😳' },
    { id: 'guilty-pleasure', label: 'Guilty Pleasures', icon: Heart, count: 8934, color: '#8B5CF6', mood: '😈' },
    { id: 'secret-obsession', label: 'Secret Obsessions', icon: Eye, count: 7543, color: '#EC4899', mood: '🤫' },
    { id: 'shopping-addiction', label: 'Shopping Addiction', icon: DollarSign, count: 6789, color: '#F59E0B', mood: '💸' },
    { id: 'style-regret', label: 'Style Regrets', icon: History, count: 5432, color: '#6B7280', mood: '😔' },
    { id: 'crush-confession', label: 'Fashion Crushes', icon: Sparkles, count: 4321, color: '#EF4444', mood: '💕' },
    { id: 'trend-prediction', label: 'Trend Predictions', icon: TrendingUp, count: 3456, color: '#10B981', mood: '🔮' },
    { id: 'brand-experience', label: 'Brand Experiences', icon: Star, count: 2987, color: '#F97316', mood: '⭐' },
    { id: 'fashion-fail', label: 'Epic Fashion Fails', icon: Flame, count: 2543, color: '#DC2626', mood: '🔥' },
    { id: 'style-discovery', label: 'Style Discoveries', icon: Lightbulb, count: 1876, color: '#84CC16', mood: '💡' }
  ];

  // Mood filters
  const moodFilters = [
    { id: 'all', label: 'All Moods', emoji: '🌈', count: realTimeStats.totalConfessions },
    { id: 'embarrassed', label: 'Embarrassed', emoji: '😳', count: 8945 },
    { id: 'regretful', label: 'Regretful', emoji: '😔', count: 7832 },
    { id: 'proud', label: 'Proud', emoji: '😎', count: 6743 },
    { id: 'shameless', label: 'Shameless', emoji: '🤷‍♀️', count: 5654 },
    { id: 'confused', label: 'Confused', emoji: '🤔', count: 4567 },
    { id: 'excited', label: 'Excited', emoji: '🤩', count: 3456 },
    { id: 'angry', label: 'Angry', emoji: '😤', count: 2345 },
    { id: 'hopeful', label: 'Hopeful', emoji: '🌟', count: 1987 },
    { id: 'nostalgic', label: 'Nostalgic', emoji: '🥺', count: 1543 },
    { id: 'guilty', label: 'Guilty', emoji: '😅', count: 1234 }
  ];

  // Quick filter options
  const quickFilters = [
    { id: 'trending', label: 'Trending Now', icon: TrendingUp, color: '#EF4444', count: 234 },
    { id: 'needs-support', label: 'Needs Support', icon: Heart, color: '#EC4899', count: 156 },
    { id: 'expert-advice', label: 'Expert Advice', icon: Star, color: '#F59E0B', count: 89 },
    { id: 'inspiring', label: 'Inspiring Stories', icon: Sparkles, color: '#8B5CF6', count: 123 },
    { id: 'recent', label: 'Last 24h', icon: Clock, color: '#10B981', count: realTimeStats.todayConfessions },
    { id: 'viral', label: 'Going Viral', icon: Flame, color: '#F97316', count: 67 },
    { id: 'with-photos', label: 'With Photos', icon: Camera, color: '#06B6D4', count: 345 },
    { id: 'luxury-related', label: 'Luxury Stories', icon: Crown, color: '#84CC16', count: 178 },
    { id: 'budget-friendly', label: 'Budget Stories', icon: Target, color: '#6B7280', count: 234 },
    { id: 'sustainable', label: 'Sustainable Fashion', icon: Globe, color: '#059669', count: 145 }
  ];

  // Trending topics
  const trendingTopics: TrendingTopic[] = [
    { id: '1', topic: 'Designer Dupes', count: 2847, growth: 156, category: 'shopping', trending: true, sentiment: 'positive', relatedConfessions: ['1', '5', '9'] },
    { id: '2', topic: 'Thrift Finds', count: 1934, growth: 289, category: 'sustainable', trending: true, sentiment: 'positive', relatedConfessions: ['2', '7', '12'] },
    { id: '3', topic: 'Fast Fashion Guilt', count: 1567, growth: 87, category: 'ethics', trending: true, sentiment: 'negative', relatedConfessions: ['3', '8', '14'] },
    { id: '4', topic: 'Closet Cleanouts', count: 1234, growth: 198, category: 'organization', trending: false, sentiment: 'neutral', relatedConfessions: ['4', '11', '16'] },
    { id: '5', topic: 'Fashion Week FOMO', count: 987, growth: 234, category: 'events', trending: true, sentiment: 'negative', relatedConfessions: ['6', '10', '18'] }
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
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'} • ${filter?.count?.toLocaleString() || 0} confessions`,
    });
  };

  const handleConfessionAction = (confessionId: string, action: 'like' | 'bookmark' | 'share' | 'report' | 'support') => {
    const confession = enhancedConfessions.find(c => c.id === confessionId);
    if (!confession) return;

    switch(action) {
      case 'like':
        setUserReactions(prev => ({
          ...prev,
          [confessionId]: prev[confessionId] === 'like' ? '' : 'like'
        }));
        toast({ title: userReactions[confessionId] === 'like' ? "Like removed" : "Confession liked" });
        break;
      case 'bookmark':
        setBookmarkedConfessions(prev => 
          prev.includes(confessionId) 
            ? prev.filter(id => id !== confessionId)
            : [...prev, confessionId]
        );
        toast({ title: bookmarkedConfessions.includes(confessionId) ? "Removed from bookmarks" : "Bookmarked confession" });
        break;
      case 'share':
        navigator.clipboard.writeText(`${window.location.origin}/confession/${confessionId}`);
        toast({ title: "Link copied!", description: "Confession link copied to clipboard" });
        break;
      case 'report':
        setReportedConfessions(prev => [...prev, confessionId]);
        toast({ title: "Confession reported", description: "Thank you for helping keep our community safe" });
        break;
      case 'support':
        toast({ title: "Support sent!", description: "Your encouragement means a lot to the author" });
        break;
    }
  };

  // Enhanced Confession Card Component
  const EnhancedConfessionCard = ({ confession, index }: { confession: FashionConfession; index: number }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const getCategoryColor = (category: string) => {
      const categoryData = categories.find(c => c.id === category);
      return categoryData?.color || '#6B7280';
    };

    const getMoodEmoji = (mood: string) => {
      const moodData = moodFilters.find(m => m.id === mood);
      return moodData?.emoji || '😐';
    };

    const formatTimestamp = (timestamp: string) => {
      const date = new Date(timestamp);
      const now = new Date();
      const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
      
      if (diffInHours < 1) return 'Just now';
      if (diffInHours < 24) return `${diffInHours}h ago`;
      
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) return `${diffInDays}d ago`;
      
      const diffInWeeks = Math.floor(diffInDays / 7);
      return `${diffInWeeks}w ago`;
    };

    const getIntensityColor = (intensity: number) => {
      if (intensity <= 3) return 'bg-green-500';
      if (intensity <= 6) return 'bg-yellow-500';
      if (intensity <= 8) return 'bg-orange-500';
      return 'bg-red-500';
    };

    const truncateText = (text: string, maxLength: number) => {
      if (text.length <= maxLength) return text;
      return text.substring(0, maxLength) + '...';
    };

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-300 border-2 ${
          isHovered ? 'shadow-2xl scale-[1.02] border-purple-500' : 'border-gray-200 hover:border-purple-300'
        } ${viewMode === 'compact' ? 'p-4' : 'p-6'}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          setSelectedConfession(confession);
          setShowConfessionModal(true);
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            {/* Category and mood badges */}
            <div className="flex items-center gap-2 mb-3">
              <Badge 
                className="text-white font-bold"
                style={{ backgroundColor: getCategoryColor(confession.category) }}
              >
                {confession.category.replace('-', ' ').toUpperCase()}
              </Badge>
              <div className="flex items-center gap-1">
                <span className="text-2xl">{getMoodEmoji(confession.mood)}</span>
                <Badge variant="outline" className="text-xs">
                  {confession.mood}
                </Badge>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${getIntensityColor(confession.intensity)}`}></div>
                <Badge variant="outline" className="text-xs">
                  Intensity {confession.intensity}/10
                </Badge>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-bold text-lg text-black mb-2 line-clamp-2">
              {confession.title}
            </h3>

            {/* Metadata */}
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{formatTimestamp(confession.timestamp)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>{confession.engagement.viewCount.toLocaleString()} views</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span>{confession.ageRange}</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-3 h-3" />
                <span>{confession.location}</span>
              </div>
            </div>

            {/* Trigger warnings */}
            {showTriggerWarnings && confession.triggerWarnings && confession.triggerWarnings.length > 0 && (
              <div className="mb-3">
                <div className="flex items-center gap-2 text-xs text-amber-600">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Content Warning:</span>
                  {confession.triggerWarnings.map(warning => (
                    <Badge key={warning} variant="outline" className="text-xs border-amber-400 text-amber-600">
                      {warning}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Anonymous indicator */}
          <div className="flex items-center gap-2">
            {confession.isAnonymous && (
              <Badge variant="outline" className="text-xs border-purple-400 text-purple-600">
                <Shield className="w-3 h-3 mr-1" />
                Anonymous
              </Badge>
            )}
            {confession.isVerified && (
              <Badge className="bg-blue-500 text-white text-xs">
                <Check className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>

        {/* Confession content */}
        <div className="mb-4">
          <p className="text-gray-700 leading-relaxed">
            {isExpanded ? confession.confession : truncateText(confession.confession, viewMode === 'compact' ? 150 : 300)}
            {confession.confession.length > (viewMode === 'compact' ? 150 : 300) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                }}
                className="text-purple-600 hover:text-purple-800 ml-2 font-medium"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {confession.tags.slice(0, viewMode === 'compact' ? 3 : 6).map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">
              #{tag.toLowerCase().replace(/\s+/g, '')}
            </Badge>
          ))}
          {confession.tags.length > (viewMode === 'compact' ? 3 : 6) && (
            <Badge variant="outline" className="text-xs">
              +{confession.tags.length - (viewMode === 'compact' ? 3 : 6)} more
            </Badge>
          )}
        </div>

        {/* Engagement metrics */}
        <div className="grid grid-cols-5 gap-2 mb-4 text-xs text-gray-500">
          <div className="text-center">
            <div className="font-bold text-black">{confession.engagement.empathyScore.toFixed(1)}</div>
            <div>Empathy</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-black">{confession.metadata.authenticity.toFixed(1)}</div>
            <div>Authentic</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-black">{confession.interactions.helpfulVotes}</div>
            <div>Helpful</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-black">{confession.rewards.couragePoints}</div>
            <div>Courage</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-black">{confession.metadata.readingTime}s</div>
            <div>Read Time</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className={`text-xs ${userReactions[confession.id] === 'like' ? 'text-red-500' : 'text-gray-600'} hover:text-red-500`}
              onClick={(e) => {
                e.stopPropagation();
                handleConfessionAction(confession.id, 'like');
              }}
            >
              <Heart className={`w-3 h-3 mr-1 ${userReactions[confession.id] === 'like' ? 'fill-current' : ''}`} />
              {confession.likes.toLocaleString()}
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-xs text-gray-600 hover:text-blue-500"
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              {confession.comments.toLocaleString()}
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-xs text-gray-600 hover:text-green-500"
              onClick={(e) => {
                e.stopPropagation();
                handleConfessionAction(confession.id, 'share');
              }}
            >
              <Share2 className="w-3 h-3 mr-1" />
              Share
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-xs text-gray-600 hover:text-purple-500"
              onClick={(e) => {
                e.stopPropagation();
                handleConfessionAction(confession.id, 'support');
              }}
            >
              <Heart className="w-3 h-3 mr-1" />
              Support
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className={`text-xs ${bookmarkedConfessions.includes(confession.id) ? 'text-yellow-500' : 'text-gray-400'} hover:text-yellow-500`}
              onClick={(e) => {
                e.stopPropagation();
                handleConfessionAction(confession.id, 'bookmark');
              }}
            >
              <Bookmark className={`w-3 h-3 ${bookmarkedConfessions.includes(confession.id) ? 'fill-current' : ''}`} />
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-xs text-gray-400 hover:text-red-500"
              onClick={(e) => {
                e.stopPropagation();
                handleConfessionAction(confession.id, 'report');
              }}
            >
              <Flag className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Rewards and badges */}
        {confession.rewards.honesttyBadges.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-500" />
              <div className="flex flex-wrap gap-1">
                {confession.rewards.honesttyBadges.slice(0, 2).map(badge => (
                  <Badge key={badge} className="bg-yellow-100 text-yellow-800 text-xs">
                    {badge}
                  </Badge>
                ))}
                {confession.rewards.honesttyBadges.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{confession.rewards.honesttyBadges.length - 2} more
                  </Badge>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Fashion style indicators */}
        {confession.fashionStyle && confession.fashionStyle.length > 0 && (
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <Tag className="w-3 h-3 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {confession.fashionStyle.map(style => (
                  <Badge key={style} variant="outline" className="text-xs text-purple-600 border-purple-300">
                    {style}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent mb-3 flex items-center gap-4">
                  <span className="text-4xl">🤫</span>
                  Anonymous Fashion Confessions
                </h1>
                <p className="text-xl text-gray-300 max-w-4xl leading-relaxed">
                  A safe, supportive space to share your deepest fashion truths, mistakes, and discoveries. 
                  No judgment, just honest conversations and genuine support from a caring community.
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showStatsModal} onOpenChange={setShowStatsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Dialog open={showTrendsModal} onOpenChange={setShowTrendsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-black">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Trends
                    </Button>
                  </DialogTrigger>
                </Dialog>

                <Button 
                  className="bg-purple-600 text-white hover:bg-purple-700"
                  onClick={() => setShowCreateModal(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Share Confession
                </Button>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm font-medium">{realTimeStats.activeUsers.toLocaleString()} Active Supporters</span>
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1 text-red-400" />
                      <span className="text-sm">{realTimeStats.supportGiven.toLocaleString()} Support Given Today</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 mr-1 text-green-400" />
                      <span className="text-sm">{realTimeStats.safetyScore.toFixed(1)}% Safety Score</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-400" />
                      <span className="text-sm">{realTimeStats.averageHelpfulness.toFixed(1)}/10 Helpfulness</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1 text-blue-400" />
                      <span className="text-sm">{realTimeStats.todayConfessions} New Today</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1 text-purple-400" />
                      <span className="text-sm">{realTimeStats.couragePoints.toLocaleString()} Courage Points</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-5xl grid-cols-7 bg-gray-800 border-2 border-purple-400">
                <TabsTrigger value="latest" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Clock className="h-4 w-4 mr-2" />
                  Latest
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="support" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Heart className="h-4 w-4 mr-2" />
                  Need Support
                </TabsTrigger>
                <TabsTrigger value="inspiring" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Inspiring
                </TabsTrigger>
                <TabsTrigger value="expert" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Star className="h-4 w-4 mr-2" />
                  Expert Advice
                </TabsTrigger>
                <TabsTrigger value="bookmarked" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Saved
                </TabsTrigger>
                <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Insights
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-purple-400 text-white bg-gray-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-purple-400">
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="compact">Compact</SelectItem>
                    <SelectItem value="grid">Grid</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="border-purple-400 text-purple-400">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Latest Tab */}
            <TabsContent value="latest" className="space-y-6">
              <div className="grid lg:grid-cols-5 gap-6">
                {/* Enhanced Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Categories */}
                  <Card className="border-2 border-purple-400 bg-gray-800/50">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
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
                                ? 'bg-purple-600 text-white'
                                : 'hover:bg-purple-800/30 text-gray-300'
                            }`}
                          >
                            <div className="flex items-center">
                              <span className="text-lg mr-2">{category.mood}</span>
                              <IconComponent className="h-4 w-4 mr-3" />
                              <span className="text-sm">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end">
                              <Badge variant="outline" className={`text-xs mb-1 ${
                                selectedCategory === category.id ? 'border-white text-white' : 'border-purple-400 text-purple-400'
                              }`}>
                                {category.count.toLocaleString()}
                              </Badge>
                            </div>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Mood Filters */}
                  <Card className="border-2 border-pink-400 bg-gray-800/50">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Heart className="h-5 w-5 mr-2" />
                        Moods
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {moodFilters.slice(0, 6).map((mood) => (
                        <button
                          key={mood.id}
                          onClick={() => setSelectedMood(mood.id)}
                          className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                            selectedMood === mood.id
                              ? 'bg-pink-600 text-white'
                              : 'hover:bg-pink-800/30 text-gray-300'
                          }`}
                        >
                          <div className="flex items-center">
                            <span className="text-lg mr-2">{mood.emoji}</span>
                            <span className="text-sm">{mood.label}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {mood.count.toLocaleString()}
                          </Badge>
                        </button>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Now */}
                  <Card className="border-2 border-red-400 bg-gradient-to-br from-red-900/20 to-orange-900/20">
                    <CardHeader>
                      <CardTitle className="flex items-center text-white">
                        <Flame className="h-5 w-5 mr-2 text-red-400 animate-pulse" />
                        Trending Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {trendingTopics.slice(0, 3).map((topic) => (
                        <div key={topic.id} className="p-3 bg-gray-800 rounded-lg border border-red-400/30 cursor-pointer hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-white text-sm">#{topic.topic}</h4>
                            <Badge className={`text-xs ${
                              topic.sentiment === 'positive' ? 'bg-green-500' : 
                              topic.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                            }`}>
                              {topic.growth > 0 ? '+' : ''}{topic.growth}%
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">{topic.count.toLocaleString()} posts</span>
                            <div className="flex items-center text-xs text-green-400">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Community Support */}
                  <Card className="border-2 border-green-400 bg-gradient-to-br from-green-900/20 to-emerald-900/20">
                    <CardHeader>
                      <CardTitle className="flex items-center text-white">
                        <Users className="h-5 w-5 mr-2 text-green-400" />
                        Support Groups
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 bg-gray-800 rounded-lg border border-green-400/30">
                        <h4 className="font-medium text-green-400 text-sm mb-1">Shopping Addiction Support</h4>
                        <p className="text-xs text-gray-400 mb-2">1,234 members • 45 online</p>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                          Join Group
                        </Button>
                      </div>
                      <div className="p-3 bg-gray-800 rounded-lg border border-green-400/30">
                        <h4 className="font-medium text-green-400 text-sm mb-1">Style Confidence Building</h4>
                        <p className="text-xs text-gray-400 mb-2">2,567 members • 89 online</p>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white w-full">
                          Join Group
                        </Button>
                      </div>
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
                          placeholder="Search confessions, feelings, or situations..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 bg-gray-800 border-purple-400 text-white placeholder-gray-400"
                        />
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-48 border-purple-400 text-white bg-gray-800">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-purple-400">
                          <SelectItem value="newest">Newest First</SelectItem>
                          <SelectItem value="trending">Most Trending</SelectItem>
                          <SelectItem value="helpful">Most Helpful</SelectItem>
                          <SelectItem value="supported">Most Supported</SelectItem>
                          <SelectItem value="courage">Highest Courage</SelectItem>
                          <SelectItem value="empathy">Most Empathy</SelectItem>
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
                              ? 'bg-purple-600 text-white border-purple-600 hover:bg-purple-700'
                              : 'border-gray-600 text-gray-300 hover:border-purple-400'
                          }`}
                        >
                          <filter.icon className="w-3 h-3 mr-1" style={{ color: filter.color }} />
                          {filter.label}
                          <Badge variant="secondary" className="ml-2 text-xs">
                            {filter.count?.toLocaleString() || '0'}
                          </Badge>
                        </Button>
                      ))}
                    </div>

                    {/* Advanced options */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showTriggerWarnings} 
                            onCheckedChange={setShowTriggerWarnings}
                            className="data-[state=checked]:bg-purple-600"
                          />
                          <Label className="text-sm text-gray-300">Show Trigger Warnings</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={safeMode} 
                            onCheckedChange={setSafeMode}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label className="text-sm text-gray-300">Safe Mode</Label>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400">
                        {enhancedConfessions.length.toLocaleString()} confessions found
                        {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                      </p>
                    </div>
                  </div>

                  {/* Enhanced Confessions Feed */}
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
                      : 'space-y-6'
                  }`}>
                    {enhancedConfessions.map((confession, index) => (
                      <EnhancedConfessionCard key={confession.id} confession={confession} index={index} />
                    ))}
                  </div>

                  {/* Load more */}
                  {enhancedConfessions.length > 0 && (
                    <div className="text-center mt-8">
                      <Button variant="outline" className="border-purple-400 text-purple-400">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Confessions
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Confession Detail Modal */}
          <Dialog open={showConfessionModal} onOpenChange={setShowConfessionModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-gray-900 text-white border-purple-400">
              {selectedConfession && (
                <div className="space-y-6 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge 
                          className="text-white font-bold"
                          style={{ backgroundColor: categories.find(c => c.id === selectedConfession.category)?.color || '#6B7280' }}
                        >
                          {selectedConfession.category.replace('-', ' ').toUpperCase()}
                        </Badge>
                        <span className="text-2xl">{moodFilters.find(m => m.id === selectedConfession.mood)?.emoji}</span>
                        <Badge variant="outline" className="border-purple-400 text-purple-400">
                          Intensity {selectedConfession.intensity}/10
                        </Badge>
                      </div>
                      <h2 className="text-2xl font-bold mb-4">{selectedConfession.title}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedConfession.isAnonymous && (
                        <Badge variant="outline" className="border-purple-400 text-purple-400">
                          <Shield className="w-3 h-3 mr-1" />
                          Anonymous
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="prose prose-invert max-w-none">
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {selectedConfession.confession}
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-gray-700">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{selectedConfession.engagement.empathyScore.toFixed(1)}</div>
                      <div className="text-sm text-gray-400">Empathy Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{selectedConfession.interactions.helpfulVotes.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Helpful Votes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">{selectedConfession.rewards.couragePoints}</div>
                      <div className="text-sm text-gray-400">Courage Points</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{selectedConfession.engagement.viewCount.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">Views</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {selectedConfession.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="border-purple-400 text-purple-400">
                        #{tag.toLowerCase().replace(/\s+/g, '')}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button 
                        className={`${userReactions[selectedConfession.id] === 'like' ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'}`}
                        onClick={() => handleConfessionAction(selectedConfession.id, 'like')}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${userReactions[selectedConfession.id] === 'like' ? 'fill-current' : ''}`} />
                        {selectedConfession.likes.toLocaleString()} Likes
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-purple-400 text-purple-400"
                        onClick={() => handleConfessionAction(selectedConfession.id, 'support')}
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Send Support
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => handleConfessionAction(selectedConfession.id, 'share')}
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleConfessionAction(selectedConfession.id, 'bookmark')}
                    >
                      <Bookmark className={`w-4 h-4 ${bookmarkedConfessions.includes(selectedConfession.id) ? 'fill-current text-yellow-400' : 'text-gray-400'}`} />
                    </Button>
                  </div>

                  {/* Support comment form */}
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Send Support & Encouragement</h3>
                    <Textarea 
                      placeholder="Share your support, advice, or similar experience..."
                      className="bg-gray-700 border-purple-400 text-white mb-3"
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Switch className="data-[state=checked]:bg-purple-600" />
                        <Label className="text-sm">Anonymous support</Label>
                      </div>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Send className="w-4 h-4 mr-2" />
                        Send Support
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}