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
  Bell, Lightbulb, AlertTriangle, Info, HelpCircle, ThumbsUp, ThumbsDown, BookOpen, Phone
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
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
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
  
  // New enhanced features state
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [showVirtualSupportGroup, setShowVirtualSupportGroup] = useState(false);
  const [showConfessionCreator, setShowConfessionCreator] = useState(false);
  const [showEmotionalJourney, setShowEmotionalJourney] = useState(false);
  const [showStyleTherapy, setShowStyleTherapy] = useState(false);
  const [userJourneyStep, setUserJourneyStep] = useState(1);
  const [emotionalState, setEmotionalState] = useState('neutral');
  const [personalityType, setPersonalityType] = useState('');
  const [styleConfidenceLevel, setStyleConfidenceLevel] = useState(50);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [selectedTherapyMode, setSelectedTherapyMode] = useState('supportive');
  const [dailyAffirmation, setDailyAffirmation] = useState('');
  const [moodTracking, setMoodTracking] = useState<Array<{date: string, mood: string, confidence: number}>>([]);
  const [styleGoals, setStyleGoals] = useState<string[]>([]);
  const [challengeParticipation, setChallengeParticipation] = useState<string[]>([]);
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
        className={`group overflow-hidden cursor-pointer bg-black border-2 border-white ${viewMode === 'compact' ? 'p-4' : 'p-6'}`}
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
                <Badge variant="outline" className="text-xs border-white text-white">
                  {confession.mood}
                </Badge>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${getIntensityColor(confession.intensity)}`}></div>
                <Badge variant="outline" className="text-xs border-white text-white">
                  Intensity {confession.intensity}/10
                </Badge>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">
              {confession.title}
            </h3>

            {/* Metadata */}
            <div className="flex items-center gap-3 text-xs text-white/70 mb-3">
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
                <div className="flex items-center gap-2 text-xs text-white">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Content Warning:</span>
                  {confession.triggerWarnings.map(warning => (
                    <Badge key={warning} variant="outline" className="text-xs border-white text-white">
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
              <Badge variant="outline" className="text-xs border-white text-white">
                <Shield className="w-3 h-3 mr-1" />
                Anonymous
              </Badge>
            )}
            {confession.isVerified && (
              <Badge className="bg-white text-black text-xs">
                <Check className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>

        {/* Confession content */}
        <div className="mb-4">
          <p className="text-white/90 leading-relaxed">
            {isExpanded ? confession.confession : truncateText(confession.confession, viewMode === 'compact' ? 150 : 300)}
            {confession.confession.length > (viewMode === 'compact' ? 150 : 300) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                }}
                className="text-white ml-2 font-medium underline"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {confession.tags.slice(0, viewMode === 'compact' ? 3 : 6).map(tag => (
            <Badge key={tag} variant="outline" className="text-xs border-white text-white">
              #{tag.toLowerCase().replace(/\s+/g, '')}
            </Badge>
          ))}
          {confession.tags.length > (viewMode === 'compact' ? 3 : 6) && (
            <Badge variant="outline" className="text-xs border-white text-white">
              +{confession.tags.length - (viewMode === 'compact' ? 3 : 6)} more
            </Badge>
          )}
        </div>

        {/* Engagement metrics */}
        <div className="grid grid-cols-5 gap-2 mb-4 text-xs text-white/70">
          <div className="text-center">
            <div className="font-bold text-white">{confession.engagement.empathyScore.toFixed(1)}</div>
            <div>Empathy</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-white">{confession.metadata.authenticity.toFixed(1)}</div>
            <div>Authentic</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-white">{confession.interactions.helpfulVotes}</div>
            <div>Helpful</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-white">{confession.rewards.couragePoints}</div>
            <div>Courage</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-white">{confession.metadata.readingTime}s</div>
            <div>Read Time</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="ghost" 
              className={`text-xs ${userReactions[confession.id] === 'like' ? 'text-white' : 'text-white/70'}`}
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
              className="text-xs text-white/70"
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
              className="text-xs text-white/70"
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
              className="text-xs text-white/70"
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
              className={`text-xs ${bookmarkedConfessions.includes(confession.id) ? 'text-white' : 'text-white/70'}`}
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
              className="text-xs text-white/70"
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
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-5xl font-bold text-black mb-3 flex items-center gap-4">
                  <span className="text-4xl">🤫</span>
                  Anonymous Fashion Confessions
                </h1>
                <p className="text-xl text-gray-600 max-w-4xl leading-relaxed">
                  A safe, supportive space to share your deepest fashion truths, mistakes, and discoveries. 
                  No judgment, just honest conversations and genuine support from a caring community.
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Dialog open={showAIInsights} onOpenChange={setShowAIInsights}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <Lightbulb className="h-4 w-4 mr-2" />
                      AI Insights
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-black">
                    <DialogHeader>
                      <DialogTitle className="text-black flex items-center">
                        <Lightbulb className="h-5 w-5 mr-2" />
                        AI Fashion Psychology Insights
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="personal" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-5 bg-gray-100">
                        <TabsTrigger value="personal" className="text-black data-[state=active]:bg-white">Personal Analysis</TabsTrigger>
                        <TabsTrigger value="community" className="text-black data-[state=active]:bg-white">Community Trends</TabsTrigger>
                        <TabsTrigger value="predictions" className="text-black data-[state=active]:bg-white">Predictions</TabsTrigger>
                        <TabsTrigger value="therapy" className="text-black data-[state=active]:bg-white">Style Therapy</TabsTrigger>
                        <TabsTrigger value="recommendations" className="text-black data-[state=active]:bg-white">Recommendations</TabsTrigger>
                      </TabsList>

                      <TabsContent value="personal" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <BarChart3 className="h-5 w-5 mr-2" />
                                Your Fashion Psychology Profile
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <div>
                                  <div className="flex justify-between mb-1">
                                    <span className="text-black text-sm">Style Confidence</span>
                                    <span className="text-black text-sm font-medium">78%</span>
                                  </div>
                                  <Progress value={78} className="h-2" />
                                </div>
                                <div>
                                  <div className="flex justify-between mb-1">
                                    <span className="text-black text-sm">Risk Taking</span>
                                    <span className="text-black text-sm font-medium">45%</span>
                                  </div>
                                  <Progress value={45} className="h-2" />
                                </div>
                                <div>
                                  <div className="flex justify-between mb-1">
                                    <span className="text-black text-sm">Brand Loyalty</span>
                                    <span className="text-black text-sm font-medium">62%</span>
                                  </div>
                                  <Progress value={62} className="h-2" />
                                </div>
                                <div>
                                  <div className="flex justify-between mb-1">
                                    <span className="text-black text-sm">Trend Sensitivity</span>
                                    <span className="text-black text-sm font-medium">89%</span>
                                  </div>
                                  <Progress value={89} className="h-2" />
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Users className="h-5 w-5 mr-2" />
                                Confession Patterns
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-gray-50 rounded">
                                  <div className="text-2xl font-bold text-black">23</div>
                                  <div className="text-xs text-gray-600">Total Confessions</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                  <div className="text-2xl font-bold text-black">4.8</div>
                                  <div className="text-xs text-gray-600">Avg. Empathy Score</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                  <div className="text-2xl font-bold text-black">92%</div>
                                  <div className="text-xs text-gray-600">Anonymous Rate</div>
                                </div>
                                <div className="text-center p-3 bg-gray-50 rounded">
                                  <div className="text-2xl font-bold text-black">156</div>
                                  <div className="text-xs text-gray-600">Support Given</div>
                                </div>
                              </div>
                              <div className="pt-3 border-t border-gray-200">
                                <h4 className="font-medium text-black mb-2">Most Common Themes</h4>
                                <div className="flex flex-wrap gap-2">
                                  <Badge className="bg-gray-100 text-gray-800">Shopping Guilt</Badge>
                                  <Badge className="bg-gray-100 text-gray-800">Body Image</Badge>
                                  <Badge className="bg-gray-100 text-gray-800">Trend Anxiety</Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Lightbulb className="h-5 w-5 mr-2" />
                              AI Analysis of Your Fashion Journey
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="p-4 bg-blue-50 rounded border border-blue-200">
                                <h4 className="font-bold text-black mb-2">Style Evolution</h4>
                                <p className="text-sm text-gray-600">You've shown increased confidence in bold patterns over the past 6 months, moving from safe basics to more experimental pieces.</p>
                              </div>
                              <div className="p-4 bg-green-50 rounded border border-green-200">
                                <h4 className="font-bold text-black mb-2">Emotional Triggers</h4>
                                <p className="text-sm text-gray-600">Shopping sprees often correlate with stress periods. Consider mindful purchasing during high-pressure times.</p>
                              </div>
                              <div className="p-4 bg-purple-50 rounded border border-purple-200">
                                <h4 className="font-bold text-black mb-2">Growth Opportunities</h4>
                                <p className="text-sm text-gray-600">Your authentic style emerges most when you ignore social media trends and trust your instincts.</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="community" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <TrendingUp className="h-5 w-5 mr-2" />
                                Community Fashion Trends
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { trend: "Sustainable Fashion Guilt", percentage: 67, change: "+12%" },
                                { trend: "Fast Fashion Confessions", percentage: 54, change: "+8%" },
                                { trend: "Vintage Regrets", percentage: 43, change: "-5%" },
                                { trend: "Designer Splurges", percentage: 38, change: "+15%" },
                                { trend: "Size Anxiety", percentage: 71, change: "+3%" }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                  <div>
                                    <p className="font-medium text-black">{item.trend}</p>
                                    <p className="text-xs text-gray-500">{item.percentage}% of confessions</p>
                                  </div>
                                  <div className="text-right">
                                    <Badge className={`${item.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                      {item.change}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Globe className="h-5 w-5 mr-2" />
                                Global Fashion Psychology
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                <div className="p-3 bg-gray-50 rounded">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-black">Most Supported Category</span>
                                    <Badge className="bg-blue-100 text-blue-700">Body Positivity</Badge>
                                  </div>
                                  <p className="text-xs text-gray-600">82% positive response rate</p>
                                </div>
                                <div className="p-3 bg-gray-50 rounded">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-black">Peak Confession Hours</span>
                                    <Badge className="bg-purple-100 text-purple-700">11PM - 1AM</Badge>
                                  </div>
                                  <p className="text-xs text-gray-600">Late night reflection time</p>
                                </div>
                                <div className="p-3 bg-gray-50 rounded">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium text-black">Average Response Time</span>
                                    <Badge className="bg-green-100 text-green-700">12 minutes</Badge>
                                  </div>
                                  <p className="text-xs text-gray-600">Community support speed</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="predictions" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Target className="h-5 w-5 mr-2" />
                              AI Fashion Predictions for You
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Style Evolution Predictions</h4>
                                {[
                                  { prediction: "You'll embrace more sustainable brands", confidence: 87, timeframe: "Next 3 months" },
                                  { prediction: "Shift towards minimalist aesthetic", confidence: 74, timeframe: "Next 6 months" },
                                  { prediction: "Increased confidence in bold colors", confidence: 92, timeframe: "Next month" }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-black text-sm">{item.prediction}</span>
                                      <Badge className="bg-blue-100 text-blue-700">{item.confidence}%</Badge>
                                    </div>
                                    <p className="text-xs text-gray-500">{item.timeframe}</p>
                                  </div>
                                ))}
                              </div>
                              
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Shopping Behavior Insights</h4>
                                {[
                                  { insight: "Likely to reduce impulse purchases", probability: "High", impact: "Positive" },
                                  { insight: "Increased investment in quality pieces", probability: "Very High", impact: "Positive" },
                                  { insight: "Growing interest in vintage items", probability: "Medium", impact: "Neutral" }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-black text-sm">{item.insight}</span>
                                      <Badge className={`${item.impact === 'Positive' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                        {item.impact}
                                      </Badge>
                                    </div>
                                    <p className="text-xs text-gray-500">Probability: {item.probability}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="therapy" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Heart className="h-5 w-5 mr-2" />
                              AI Style Therapy Session
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Emotional Style Patterns</h4>
                                <div className="space-y-3">
                                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                                    <h5 className="font-medium text-black mb-1">Comfort Dressing</h5>
                                    <p className="text-sm text-gray-600">You tend to wear oversized clothes when feeling vulnerable. This is a healthy coping mechanism.</p>
                                  </div>
                                  <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                                    <h5 className="font-medium text-black mb-1">Power Dressing</h5>
                                    <p className="text-sm text-gray-600">Structured blazers appear in your wardrobe before important meetings. Your clothes become armor.</p>
                                  </div>
                                  <div className="p-3 bg-green-50 rounded border border-green-200">
                                    <h5 className="font-medium text-black mb-1">Joy Expression</h5>
                                    <p className="text-sm text-gray-600">Bright colors and playful patterns emerge when you're genuinely happy.</p>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Therapeutic Recommendations</h4>
                                <div className="space-y-3">
                                  <div className="p-3 bg-purple-50 rounded border border-purple-200">
                                    <h5 className="font-medium text-black mb-1">Mindful Dressing</h5>
                                    <p className="text-sm text-gray-600">Spend 2 minutes each morning asking: "How do I want to feel today?" then dress accordingly.</p>
                                  </div>
                                  <div className="p-3 bg-pink-50 rounded border border-pink-200">
                                    <h5 className="font-medium text-black mb-1">Style Journaling</h5>
                                    <p className="text-sm text-gray-600">Document the emotional connection between your outfits and your mood.</p>
                                  </div>
                                  <div className="p-3 bg-orange-50 rounded border border-orange-200">
                                    <h5 className="font-medium text-black mb-1">Body Gratitude</h5>
                                    <p className="text-sm text-gray-600">Weekly appreciation practice: thank your body for carrying you through life's challenges.</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="recommendations" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Star className="h-5 w-5 mr-2" />
                              Personalized AI Recommendations
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Style Challenges</h4>
                                {[
                                  { challenge: "Wear one bold accessory daily", difficulty: "Easy", points: 10 },
                                  { challenge: "Try a new color family", difficulty: "Medium", points: 25 },
                                  { challenge: "Mix patterns confidently", difficulty: "Hard", points: 50 }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded border">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-black text-sm">{item.challenge}</span>
                                      <Badge className="bg-blue-100 text-blue-700">{item.points} pts</Badge>
                                    </div>
                                    <p className="text-xs text-gray-500">Difficulty: {item.difficulty}</p>
                                    <Button size="sm" className="mt-2 bg-black text-white w-full">Accept Challenge</Button>
                                  </div>
                                ))}
                              </div>
                              
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Support Actions</h4>
                                {[
                                  { action: "Comment on 3 confessions", impact: "Community building", reward: "Empathy badge" },
                                  { action: "Share personal success story", impact: "Inspiration", reward: "Courage points" },
                                  { action: "Mentor a new member", impact: "Leadership", reward: "Guide status" }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded border">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-black text-sm">{item.action}</span>
                                      <Badge className="bg-green-100 text-green-700">{item.reward}</Badge>
                                    </div>
                                    <p className="text-xs text-gray-500">Impact: {item.impact}</p>
                                    <Button size="sm" className="mt-2 bg-black text-white w-full">Start Action</Button>
                                  </div>
                                ))}
                              </div>
                              
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Wellness Goals</h4>
                                {[
                                  { goal: "Daily style affirmation", frequency: "Daily", benefit: "Confidence boost" },
                                  { goal: "Wardrobe gratitude practice", frequency: "Weekly", benefit: "Mindfulness" },
                                  { goal: "Style mentor session", frequency: "Monthly", benefit: "Growth" }
                                ].map((item, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded border">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-black text-sm">{item.goal}</span>
                                      <Badge className="bg-purple-100 text-purple-700">{item.frequency}</Badge>
                                    </div>
                                    <p className="text-xs text-gray-500">Benefit: {item.benefit}</p>
                                    <Button size="sm" className="mt-2 bg-black text-white w-full">Set Goal</Button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <Dialog open={showStyleTherapy} onOpenChange={setShowStyleTherapy}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <Heart className="h-4 w-4 mr-2" />
                      Style Therapy
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-black">
                    <DialogHeader>
                      <DialogTitle className="text-black flex items-center">
                        <Heart className="h-5 w-5 mr-2" />
                        Professional Style Therapy Sessions
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="sessions" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                        <TabsTrigger value="sessions" className="text-black data-[state=active]:bg-white">Live Sessions</TabsTrigger>
                        <TabsTrigger value="therapists" className="text-black data-[state=active]:bg-white">Therapists</TabsTrigger>
                        <TabsTrigger value="resources" className="text-black data-[state=active]:bg-white">Resources</TabsTrigger>
                        <TabsTrigger value="progress" className="text-black data-[state=active]:bg-white">My Progress</TabsTrigger>
                      </TabsList>

                      <TabsContent value="sessions" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Users className="h-5 w-5 mr-2" />
                                Live Group Sessions
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { title: "Body Positive Fashion", time: "Starting in 15 min", participants: 12, therapist: "Dr. Sarah Chen" },
                                { title: "Overcoming Shopping Addiction", time: "Tomorrow 2PM", participants: 8, therapist: "Dr. Maya Patel" },
                                { title: "Style Confidence Building", time: "Tonight 7PM", participants: 15, therapist: "Dr. Alex Rodriguez" },
                                { title: "Fashion Anxiety Support", time: "Friday 3PM", participants: 6, therapist: "Dr. Jordan Kim" }
                              ].map((session, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded border border-gray-200">
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-black">{session.title}</h4>
                                    <Badge className="bg-green-100 text-green-700">{session.participants} joined</Badge>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">with {session.therapist}</p>
                                  <p className="text-sm text-black mb-3">{session.time}</p>
                                  <Button size="sm" className="bg-black text-white w-full">
                                    Join Session
                                  </Button>
                                </div>
                              ))}
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Calendar className="h-5 w-5 mr-2" />
                                1-on-1 Therapy
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { therapist: "Dr. Emma Thompson", specialty: "Fashion Psychology", rating: 4.9, price: "$120/session" },
                                { therapist: "Dr. Michael Chen", specialty: "Body Dysmorphia", rating: 4.8, price: "$100/session" },
                                { therapist: "Dr. Sofia Rodriguez", specialty: "Style Confidence", rating: 4.9, price: "$95/session" },
                                { therapist: "Dr. James Wilson", specialty: "Shopping Addiction", rating: 4.7, price: "$110/session" }
                              ].map((therapist, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded border border-gray-200">
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-black">{therapist.therapist}</h4>
                                    <div className="text-right">
                                      <div className="flex items-center">
                                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                        <span className="text-sm text-black">{therapist.rating}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">{therapist.specialty}</p>
                                  <p className="text-sm font-medium text-black mb-3">{therapist.price}</p>
                                  <Button size="sm" className="bg-black text-white w-full">
                                    Book Session
                                  </Button>
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        </div>

                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <MessageCircle className="h-5 w-5 mr-2" />
                              Crisis Support & Immediate Help
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div className="p-4 bg-red-50 rounded border border-red-200">
                                <h4 className="font-bold text-black mb-2">Crisis Chat</h4>
                                <p className="text-sm text-gray-600 mb-3">24/7 immediate support for fashion-related crisis</p>
                                <Button className="bg-red-600 text-white w-full">
                                  Start Crisis Chat
                                </Button>
                              </div>
                              <div className="p-4 bg-blue-50 rounded border border-blue-200">
                                <h4 className="font-bold text-black mb-2">Peer Support</h4>
                                <p className="text-sm text-gray-600 mb-3">Connect with others who understand your struggles</p>
                                <Button className="bg-blue-600 text-white w-full">
                                  Find Peer Support
                                </Button>
                              </div>
                              <div className="p-4 bg-purple-50 rounded border border-purple-200">
                                <h4 className="font-bold text-black mb-2">Self-Care Tools</h4>
                                <p className="text-sm text-gray-600 mb-3">Immediate coping strategies and exercises</p>
                                <Button className="bg-purple-600 text-white w-full">
                                  Access Tools
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="therapists" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Users className="h-5 w-5 mr-2" />
                              Licensed Fashion Therapists
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                              {[
                                {
                                  name: "Dr. Sarah Chen",
                                  credentials: "PhD Fashion Psychology",
                                  experience: "8 years",
                                  specialties: ["Body Image", "Style Confidence", "Fashion Anxiety"],
                                  rating: 4.9,
                                  sessions: 1247,
                                  languages: ["English", "Mandarin"],
                                  price: "$120/session"
                                },
                                {
                                  name: "Dr. Maya Patel",
                                  credentials: "PhD Clinical Psychology",
                                  experience: "12 years",
                                  specialties: ["Shopping Addiction", "Impulse Control", "Financial Therapy"],
                                  rating: 4.8,
                                  sessions: 2156,
                                  languages: ["English", "Hindi"],
                                  price: "$100/session"
                                },
                                {
                                  name: "Dr. Alex Rodriguez",
                                  credentials: "PhD Behavioral Psychology",
                                  experience: "6 years",
                                  specialties: ["LGBTQ+ Fashion Identity", "Gender Expression", "Teen Style Issues"],
                                  rating: 4.9,
                                  sessions: 892,
                                  languages: ["English", "Spanish"],
                                  price: "$95/session"
                                }
                              ].map((therapist, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded border border-gray-200">
                                  <div className="text-center mb-4">
                                    <Avatar className="h-16 w-16 mx-auto mb-2">
                                      <AvatarFallback className="bg-black text-white">
                                        {therapist.name.split(' ').map(n => n[0]).join('')}
                                      </AvatarFallback>
                                    </Avatar>
                                    <h4 className="font-bold text-black">{therapist.name}</h4>
                                    <p className="text-sm text-gray-600">{therapist.credentials}</p>
                                  </div>
                                  
                                  <div className="space-y-2 mb-4">
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Experience:</span>
                                      <span className="text-sm text-black">{therapist.experience}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Rating:</span>
                                      <div className="flex items-center">
                                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                        <span className="text-sm text-black">{therapist.rating}</span>
                                      </div>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Sessions:</span>
                                      <span className="text-sm text-black">{therapist.sessions.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-gray-600">Price:</span>
                                      <span className="text-sm font-medium text-black">{therapist.price}</span>
                                    </div>
                                  </div>

                                  <div className="mb-4">
                                    <h5 className="font-medium text-black mb-2">Specialties:</h5>
                                    <div className="flex flex-wrap gap-1">
                                      {therapist.specialties.map((specialty, i) => (
                                        <Badge key={i} className="bg-gray-100 text-gray-700 text-xs">
                                          {specialty}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="mb-4">
                                    <h5 className="font-medium text-black mb-2">Languages:</h5>
                                    <p className="text-sm text-gray-600">{therapist.languages.join(', ')}</p>
                                  </div>

                                  <div className="space-y-2">
                                    <Button className="bg-black text-white w-full">
                                      Book Session
                                    </Button>
                                    <Button variant="outline" className="border-black text-black w-full">
                                      View Profile
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="resources" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <BookOpen className="h-5 w-5 mr-2" />
                                Self-Help Resources
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { title: "Body Positive Dressing Guide", type: "PDF", duration: "20 min read" },
                                { title: "Breaking Shopping Addiction", type: "Video Course", duration: "2 hours" },
                                { title: "Style Confidence Affirmations", type: "Audio", duration: "15 min" },
                                { title: "Fashion Anxiety Workbook", type: "Interactive", duration: "Self-paced" },
                                { title: "Mindful Wardrobe Planning", type: "Worksheet", duration: "30 min" }
                              ].map((resource, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                  <div>
                                    <h4 className="font-medium text-black">{resource.title}</h4>
                                    <p className="text-sm text-gray-600">{resource.type} • {resource.duration}</p>
                                  </div>
                                  <Button size="sm" variant="outline" className="border-black text-black">
                                    Access
                                  </Button>
                                </div>
                              ))}
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Target className="h-5 w-5 mr-2" />
                                Therapeutic Exercises
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { exercise: "Daily Style Gratitude", frequency: "Daily", benefit: "Self-acceptance" },
                                { exercise: "Mirror Work Practice", frequency: "3x per week", benefit: "Body positivity" },
                                { exercise: "Impulse Control Challenge", frequency: "Weekly", benefit: "Mindful shopping" },
                                { exercise: "Style Identity Exploration", frequency: "Monthly", benefit: "Authentic expression" },
                                { exercise: "Wardrobe Meditation", frequency: "As needed", benefit: "Stress relief" }
                              ].map((exercise, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                  <div>
                                    <h4 className="font-medium text-black">{exercise.exercise}</h4>
                                    <p className="text-sm text-gray-600">{exercise.frequency} • {exercise.benefit}</p>
                                  </div>
                                  <Button size="sm" className="bg-black text-white">
                                    Try Now
                                  </Button>
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="progress" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <BarChart3 className="h-5 w-5 mr-2" />
                              Your Therapy Progress
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="text-center p-4 bg-blue-50 rounded">
                                <div className="text-3xl font-bold text-black">12</div>
                                <div className="text-sm text-gray-600">Sessions Completed</div>
                              </div>
                              <div className="text-center p-4 bg-green-50 rounded">
                                <div className="text-3xl font-bold text-black">78%</div>
                                <div className="text-sm text-gray-600">Progress Score</div>
                              </div>
                              <div className="text-center p-4 bg-purple-50 rounded">
                                <div className="text-3xl font-bold text-black">45</div>
                                <div className="text-sm text-gray-600">Days Active</div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h4 className="font-bold text-black">Progress Areas</h4>
                              {[
                                { area: "Style Confidence", current: 78, goal: 85, improvement: "+22%" },
                                { area: "Body Acceptance", current: 65, goal: 75, improvement: "+15%" },
                                { area: "Shopping Control", current: 82, goal: 90, improvement: "+28%" },
                                { area: "Social Anxiety", current: 45, goal: 60, improvement: "+18%" }
                              ].map((item, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="text-black font-medium">{item.area}</span>
                                    <span className="text-green-600 font-medium">{item.improvement}</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <Progress value={item.current} className="flex-1" />
                                    <span className="text-sm text-black">{item.current}/{item.goal}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <Dialog open={showVirtualSupportGroup} onOpenChange={setShowVirtualSupportGroup}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <Users className="h-4 w-4 mr-2" />
                      Support Groups
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-black">
                    <DialogHeader>
                      <DialogTitle className="text-black flex items-center">
                        <Users className="h-5 w-5 mr-2" />
                        Virtual Fashion Support Groups
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="active" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                        <TabsTrigger value="active" className="text-black data-[state=active]:bg-white">Active Groups</TabsTrigger>
                        <TabsTrigger value="my-groups" className="text-black data-[state=active]:bg-white">My Groups</TabsTrigger>
                        <TabsTrigger value="create" className="text-black data-[state=active]:bg-white">Create Group</TabsTrigger>
                        <TabsTrigger value="moderation" className="text-black data-[state=active]:bg-white">Moderation</TabsTrigger>
                      </TabsList>

                      <TabsContent value="active" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {[
                            {
                              name: "Body Positive Fashion",
                              description: "Celebrating all bodies and finding styles that make you feel confident",
                              members: 247,
                              active: 23,
                              category: "Body Positivity",
                              lastActivity: "2 minutes ago",
                              nextMeeting: "Today 3PM",
                              moderator: "StyleTherapist_Sarah"
                            },
                            {
                              name: "Shopping Addiction Recovery",
                              description: "Support for those struggling with compulsive shopping behaviors",
                              members: 156,
                              active: 12,
                              category: "Addiction Support",
                              lastActivity: "5 minutes ago",
                              nextMeeting: "Tomorrow 7PM",
                              moderator: "RecoveryCoach_Maya"
                            },
                            {
                              name: "Teen Style Confidence",
                              description: "Safe space for teens navigating fashion, identity, and peer pressure",
                              members: 89,
                              active: 18,
                              category: "Teen Support",
                              lastActivity: "1 minute ago",
                              nextMeeting: "Tonight 6PM",
                              moderator: "YouthAdvocate_Alex"
                            },
                            {
                              name: "Plus Size Fashion Love",
                              description: "Finding beautiful, trendy clothes and building confidence in plus sizes",
                              members: 198,
                              active: 31,
                              category: "Size Inclusivity",
                              lastActivity: "3 minutes ago",
                              nextMeeting: "Friday 5PM",
                              moderator: "CurvyStyleGuru"
                            },
                            {
                              name: "Sustainable Fashion Warriors",
                              description: "Building eco-friendly wardrobes and dealing with fast fashion guilt",
                              members: 134,
                              active: 15,
                              category: "Sustainability",
                              lastActivity: "8 minutes ago",
                              nextMeeting: "Monday 4PM",
                              moderator: "EcoFashionista"
                            },
                            {
                              name: "Fashion Anxiety Relief",
                              description: "Support for those who experience anxiety around clothing and appearance",
                              members: 112,
                              active: 9,
                              category: "Anxiety Support",
                              lastActivity: "12 minutes ago",
                              nextMeeting: "Wednesday 2PM",
                              moderator: "CalmStyleCoach"
                            }
                          ].map((group, index) => (
                            <Card key={index} className="bg-white border-gray-200">
                              <CardHeader>
                                <div className="flex justify-between items-start">
                                  <div>
                                    <CardTitle className="text-black text-lg">{group.name}</CardTitle>
                                    <Badge className="bg-blue-100 text-blue-700 mt-1">{group.category}</Badge>
                                  </div>
                                  <div className="text-right">
                                    <div className="flex items-center text-green-600 text-sm">
                                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                                      {group.active} active
                                    </div>
                                  </div>
                                </div>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <p className="text-sm text-gray-600">{group.description}</p>
                                
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Members:</span>
                                    <span className="text-black font-medium">{group.members}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Last Activity:</span>
                                    <span className="text-black">{group.lastActivity}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Next Meeting:</span>
                                    <span className="text-black font-medium">{group.nextMeeting}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Moderator:</span>
                                    <span className="text-black">{group.moderator}</span>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Button className="bg-black text-white w-full">
                                    Join Group
                                  </Button>
                                  <Button variant="outline" className="border-black text-black w-full">
                                    Preview Messages
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="my-groups" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Users className="h-5 w-5 mr-2" />
                              Your Support Groups
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {[
                                {
                                  name: "Body Positive Fashion",
                                  role: "Member",
                                  joined: "3 weeks ago",
                                  posts: 12,
                                  reputation: 145,
                                  lastVisit: "2 hours ago",
                                  unreadMessages: 7
                                },
                                {
                                  name: "Teen Style Confidence",
                                  role: "Mentor",
                                  joined: "2 months ago",
                                  posts: 34,
                                  reputation: 289,
                                  lastVisit: "30 minutes ago",
                                  unreadMessages: 3
                                },
                                {
                                  name: "Sustainable Fashion Warriors",
                                  role: "Co-moderator",
                                  joined: "6 months ago",
                                  posts: 87,
                                  reputation: 512,
                                  lastVisit: "1 hour ago",
                                  unreadMessages: 15
                                }
                              ].map((group, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded border border-gray-200">
                                  <div className="flex justify-between items-start mb-3">
                                    <h4 className="font-bold text-black">{group.name}</h4>
                                    <Badge className={`${group.role === 'Co-moderator' ? 'bg-purple-100 text-purple-700' : group.role === 'Mentor' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                                      {group.role}
                                    </Badge>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                                    <div>
                                      <span className="text-gray-600">Joined:</span>
                                      <div className="text-black">{group.joined}</div>
                                    </div>
                                    <div>
                                      <span className="text-gray-600">Posts:</span>
                                      <div className="text-black font-medium">{group.posts}</div>
                                    </div>
                                    <div>
                                      <span className="text-gray-600">Reputation:</span>
                                      <div className="text-black font-medium">{group.reputation}</div>
                                    </div>
                                    <div>
                                      <span className="text-gray-600">Last Visit:</span>
                                      <div className="text-black">{group.lastVisit}</div>
                                    </div>
                                  </div>

                                  {group.unreadMessages > 0 && (
                                    <div className="mb-3 p-2 bg-blue-50 rounded border border-blue-200">
                                      <p className="text-sm text-blue-700">{group.unreadMessages} unread messages</p>
                                    </div>
                                  )}

                                  <div className="space-y-2">
                                    <Button className="bg-black text-white w-full">
                                      Open Group
                                    </Button>
                                    <div className="flex gap-2">
                                      <Button size="sm" variant="outline" className="border-black text-black flex-1">
                                        Settings
                                      </Button>
                                      <Button size="sm" variant="outline" className="border-black text-black flex-1">
                                        Leave
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Award className="h-5 w-5 mr-2" />
                              Community Contributions
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                              <div className="text-center p-4 bg-blue-50 rounded">
                                <div className="text-2xl font-bold text-black">133</div>
                                <div className="text-sm text-gray-600">Total Posts</div>
                              </div>
                              <div className="text-center p-4 bg-green-50 rounded">
                                <div className="text-2xl font-bold text-black">946</div>
                                <div className="text-sm text-gray-600">Reputation Points</div>
                              </div>
                              <div className="text-center p-4 bg-purple-50 rounded">
                                <div className="text-2xl font-bold text-black">47</div>
                                <div className="text-sm text-gray-600">People Helped</div>
                              </div>
                              <div className="text-center p-4 bg-orange-50 rounded">
                                <div className="text-2xl font-bold text-black">12</div>
                                <div className="text-sm text-gray-600">Badges Earned</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="create" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <PlusCircle className="h-5 w-5 mr-2" />
                              Create New Support Group
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <div>
                                  <Label className="text-black">Group Name</Label>
                                  <Input 
                                    placeholder="e.g., Vintage Fashion Lovers"
                                    className="bg-white border-black text-black placeholder-gray-500"
                                  />
                                </div>
                                
                                <div>
                                  <Label className="text-black">Category</Label>
                                  <Select>
                                    <SelectTrigger className="bg-white border-black text-black">
                                      <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="body-positivity">Body Positivity</SelectItem>
                                      <SelectItem value="addiction-support">Addiction Support</SelectItem>
                                      <SelectItem value="teen-support">Teen Support</SelectItem>
                                      <SelectItem value="size-inclusivity">Size Inclusivity</SelectItem>
                                      <SelectItem value="sustainability">Sustainability</SelectItem>
                                      <SelectItem value="anxiety-support">Anxiety Support</SelectItem>
                                      <SelectItem value="lgbtq-fashion">LGBTQ+ Fashion</SelectItem>
                                      <SelectItem value="professional-style">Professional Style</SelectItem>
                                      <SelectItem value="budget-fashion">Budget Fashion</SelectItem>
                                      <SelectItem value="cultural-fashion">Cultural Fashion</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <div>
                                  <Label className="text-black">Group Type</Label>
                                  <Select>
                                    <SelectTrigger className="bg-white border-black text-black">
                                      <SelectValue placeholder="Select group type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="open">Open (Anyone can join)</SelectItem>
                                      <SelectItem value="approval">Approval Required</SelectItem>
                                      <SelectItem value="invite">Invite Only</SelectItem>
                                      <SelectItem value="private">Private</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>

                                <div>
                                  <Label className="text-black">Maximum Members</Label>
                                  <Select>
                                    <SelectTrigger className="bg-white border-black text-black">
                                      <SelectValue placeholder="Select member limit" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="25">25 members</SelectItem>
                                      <SelectItem value="50">50 members</SelectItem>
                                      <SelectItem value="100">100 members</SelectItem>
                                      <SelectItem value="250">250 members</SelectItem>
                                      <SelectItem value="unlimited">Unlimited</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>

                              <div className="space-y-4">
                                <div>
                                  <Label className="text-black">Description</Label>
                                  <Textarea 
                                    placeholder="Describe the purpose and goals of your support group..."
                                    className="bg-white border-black text-black placeholder-gray-500"
                                    rows={6}
                                  />
                                </div>

                                <div>
                                  <Label className="text-black">Group Rules</Label>
                                  <Textarea 
                                    placeholder="List the community guidelines and rules for your group..."
                                    className="bg-white border-black text-black placeholder-gray-500"
                                    rows={4}
                                  />
                                </div>

                                <div className="space-y-2">
                                  <Label className="text-black">Group Features</Label>
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      <Switch className="data-[state=checked]:bg-black" />
                                      <Label className="text-black">Enable video meetings</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Switch className="data-[state=checked]:bg-black" />
                                      <Label className="text-black">Allow file sharing</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Switch className="data-[state=checked]:bg-black" />
                                      <Label className="text-black">Anonymous posting option</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <Switch className="data-[state=checked]:bg-black" />
                                      <Label className="text-black">Trigger warning system</Label>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="border-t border-gray-200 pt-6">
                              <div className="flex justify-between items-center">
                                <div>
                                  <h4 className="font-bold text-black">Moderation Requirements</h4>
                                  <p className="text-sm text-gray-600">Creating a group requires moderation commitment</p>
                                </div>
                                <div className="flex gap-3">
                                  <Button variant="outline" className="border-black text-black">
                                    Save Draft
                                  </Button>
                                  <Button className="bg-black text-white">
                                    Create Group
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="moderation" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Shield className="h-5 w-5 mr-2" />
                              Moderation Dashboard
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                              <div className="text-center p-4 bg-red-50 rounded">
                                <div className="text-2xl font-bold text-black">3</div>
                                <div className="text-sm text-gray-600">Pending Reports</div>
                              </div>
                              <div className="text-center p-4 bg-yellow-50 rounded">
                                <div className="text-2xl font-bold text-black">7</div>
                                <div className="text-sm text-gray-600">Join Requests</div>
                              </div>
                              <div className="text-center p-4 bg-blue-50 rounded">
                                <div className="text-2xl font-bold text-black">12</div>
                                <div className="text-sm text-gray-600">Flagged Messages</div>
                              </div>
                              <div className="text-center p-4 bg-green-50 rounded">
                                <div className="text-2xl font-bold text-black">98%</div>
                                <div className="text-sm text-gray-600">Community Safety</div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <h4 className="font-bold text-black">Recent Actions Required</h4>
                              {[
                                { action: "Review reported message", group: "Body Positive Fashion", priority: "High", time: "5 min ago" },
                                { action: "Approve new member", group: "Teen Style Confidence", priority: "Medium", time: "15 min ago" },
                                { action: "Handle content flag", group: "Sustainable Fashion Warriors", priority: "Low", time: "1 hour ago" }
                              ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                  <div>
                                    <p className="font-medium text-black">{item.action}</p>
                                    <p className="text-sm text-gray-600">{item.group} • {item.time}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Badge className={`${item.priority === 'High' ? 'bg-red-100 text-red-700' : item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                                      {item.priority}
                                    </Badge>
                                    <Button size="sm" className="bg-black text-white">
                                      Review
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <Dialog open={showStatsModal} onOpenChange={setShowStatsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black bg-white">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-black">
                    <DialogHeader>
                      <DialogTitle className="text-black flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Fashion Confessions Analytics Dashboard
                      </DialogTitle>
                    </DialogHeader>
                    
                    <Tabs defaultValue="overview" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-5 bg-gray-100">
                        <TabsTrigger value="overview" className="text-black data-[state=active]:bg-white">Overview</TabsTrigger>
                        <TabsTrigger value="trends" className="text-black data-[state=active]:bg-white">Trends</TabsTrigger>
                        <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-white">Engagement</TabsTrigger>
                        <TabsTrigger value="community" className="text-black data-[state=active]:bg-white">Community</TabsTrigger>
                        <TabsTrigger value="insights" className="text-black data-[state=active]:bg-white">AI Insights</TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardContent className="p-6 text-center">
                              <div className="text-3xl font-bold text-black">2,847</div>
                              <div className="text-sm text-gray-600">Total Confessions</div>
                              <div className="text-xs text-green-600 mt-1">+12% this week</div>
                            </CardContent>
                          </Card>
                          <Card className="bg-white border-gray-200">
                            <CardContent className="p-6 text-center">
                              <div className="text-3xl font-bold text-black">156K</div>
                              <div className="text-sm text-gray-600">Community Members</div>
                              <div className="text-xs text-green-600 mt-1">+8% this month</div>
                            </CardContent>
                          </Card>
                          <Card className="bg-white border-gray-200">
                            <CardContent className="p-6 text-center">
                              <div className="text-3xl font-bold text-black">4.8</div>
                              <div className="text-sm text-gray-600">Avg Support Score</div>
                              <div className="text-xs text-blue-600 mt-1">+0.3 this month</div>
                            </CardContent>
                          </Card>
                          <Card className="bg-white border-gray-200">
                            <CardContent className="p-6 text-center">
                              <div className="text-3xl font-bold text-black">97.2%</div>
                              <div className="text-sm text-gray-600">Safety Rating</div>
                              <div className="text-xs text-green-600 mt-1">Excellent</div>
                            </CardContent>
                          </Card>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <PieChart className="h-5 w-5 mr-2" />
                                Popular Confession Categories
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { category: "Shopping Addiction", percentage: 28, count: 798, color: "bg-blue-500" },
                                { category: "Body Image", percentage: 22, count: 626, color: "bg-green-500" },
                                { category: "Style Regret", percentage: 18, count: 512, color: "bg-purple-500" },
                                { category: "Fashion Mistakes", percentage: 16, count: 455, color: "bg-orange-500" },
                                { category: "Secret Obsessions", percentage: 11, count: 313, color: "bg-pink-500" },
                                { category: "Other", percentage: 5, count: 143, color: "bg-gray-500" }
                              ].map((item, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-black font-medium">{item.category}</span>
                                    <span className="text-sm text-gray-600">{item.count} confessions</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                      <div 
                                        className={`${item.color} h-2 rounded-full`}
                                        style={{ width: `${item.percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-sm font-medium text-black">{item.percentage}%</span>
                                  </div>
                                </div>
                              ))}
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <LineChart className="h-5 w-5 mr-2" />
                                Activity Timeline
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                {[
                                  { time: "12 AM - 6 AM", confessions: 89, support: 234, color: "bg-blue-100" },
                                  { time: "6 AM - 12 PM", confessions: 156, support: 445, color: "bg-green-100" },
                                  { time: "12 PM - 6 PM", confessions: 298, support: 678, color: "bg-purple-100" },
                                  { time: "6 PM - 12 AM", confessions: 445, support: 1023, color: "bg-orange-100" }
                                ].map((period, index) => (
                                  <div key={index} className={`p-3 rounded ${period.color}`}>
                                    <div className="flex justify-between items-center mb-2">
                                      <span className="font-medium text-black">{period.time}</span>
                                      <span className="text-sm text-gray-600">Peak activity</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                      <div>
                                        <span className="text-gray-600">Confessions:</span>
                                        <div className="font-medium text-black">{period.confessions}</div>
                                      </div>
                                      <div>
                                        <span className="text-gray-600">Support Given:</span>
                                        <div className="font-medium text-black">{period.support}</div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="trends" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <TrendingUp className="h-5 w-5 mr-2" />
                                Trending Topics This Week
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { topic: "Fast Fashion Guilt", growth: "+156%", mentions: 234, sentiment: "Concerned" },
                                { topic: "Sustainable Shopping", growth: "+89%", mentions: 189, sentiment: "Positive" },
                                { topic: "Body Positivity", growth: "+67%", mentions: 456, sentiment: "Uplifting" },
                                { topic: "Vintage Clothing", growth: "+45%", mentions: 123, sentiment: "Excited" },
                                { topic: "Budget Fashion", growth: "+23%", mentions: 178, sentiment: "Hopeful" }
                              ].map((trend, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                  <div>
                                    <h4 className="font-medium text-black">{trend.topic}</h4>
                                    <p className="text-sm text-gray-600">{trend.mentions} mentions • {trend.sentiment}</p>
                                  </div>
                                  <Badge className="bg-green-100 text-green-700">{trend.growth}</Badge>
                                </div>
                              ))}
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Calendar className="h-5 w-5 mr-2" />
                                Seasonal Fashion Patterns
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { season: "Winter Fashion Anxiety", peak: "December - February", intensity: 85 },
                                { season: "Spring Wardrobe Refresh", peak: "March - May", intensity: 78 },
                                { season: "Summer Body Confidence", peak: "June - August", intensity: 92 },
                                { season: "Fall Style Transition", peak: "September - November", intensity: 67 }
                              ].map((pattern, index) => (
                                <div key={index} className="space-y-2">
                                  <div className="flex justify-between">
                                    <span className="font-medium text-black">{pattern.season}</span>
                                    <span className="text-sm text-gray-600">{pattern.peak}</span>
                                  </div>
                                  <div className="flex items-center space-x-3">
                                    <Progress value={pattern.intensity} className="flex-1" />
                                    <span className="text-sm font-medium text-black">{pattern.intensity}%</span>
                                  </div>
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        </div>

                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Hash className="h-5 w-5 mr-2" />
                              Trending Hashtags & Keywords
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {[
                                { tag: "#sustainability", count: 1234, trend: "+45%" },
                                { tag: "#bodypositivity", count: 2156, trend: "+23%" },
                                { tag: "#thriftfind", count: 987, trend: "+67%" },
                                { tag: "#shopaddiction", count: 1567, trend: "+12%" },
                                { tag: "#ootdregret", count: 789, trend: "+34%" },
                                { tag: "#styletips", count: 2345, trend: "+56%" },
                                { tag: "#fashionfail", count: 1123, trend: "+29%" },
                                { tag: "#confidence", count: 1890, trend: "+18%" }
                              ].map((hashtag, index) => (
                                <div key={index} className="p-3 bg-gray-50 rounded text-center">
                                  <div className="font-bold text-black">{hashtag.tag}</div>
                                  <div className="text-sm text-gray-600">{hashtag.count.toLocaleString()}</div>
                                  <Badge className="bg-green-100 text-green-700 text-xs">{hashtag.trend}</Badge>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="engagement" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Heart className="h-5 w-5 mr-2" />
                                Support Metrics
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="text-center p-4 bg-pink-50 rounded">
                                <div className="text-2xl font-bold text-black">89.6%</div>
                                <div className="text-sm text-gray-600">Confessions Receive Support</div>
                              </div>
                              <div className="space-y-3">
                                <div className="flex justify-between">
                                  <span className="text-black">Avg Response Time</span>
                                  <span className="font-medium text-black">12 minutes</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">Support Quality Score</span>
                                  <span className="font-medium text-black">4.7/5.0</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-black">Helpful Comments</span>
                                  <span className="font-medium text-black">94.2%</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <MessageCircle className="h-5 w-5 mr-2" />
                                Comment Analysis
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="text-center p-4 bg-blue-50 rounded">
                                <div className="text-2xl font-bold text-black">24.7K</div>
                                <div className="text-sm text-gray-600">Total Comments This Month</div>
                              </div>
                              <div className="space-y-3">
                                {[
                                  { type: "Supportive", percentage: 78, color: "bg-green-500" },
                                  { type: "Advice", percentage: 15, color: "bg-blue-500" },
                                  { type: "Sharing Experience", percentage: 5, color: "bg-purple-500" },
                                  { type: "Questions", percentage: 2, color: "bg-orange-500" }
                                ].map((comment, index) => (
                                  <div key={index} className="space-y-1">
                                    <div className="flex justify-between">
                                      <span className="text-black text-sm">{comment.type}</span>
                                      <span className="text-black text-sm font-medium">{comment.percentage}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div className={`${comment.color} h-2 rounded-full`} style={{ width: `${comment.percentage}%` }}></div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Award className="h-5 w-5 mr-2" />
                                Top Contributors
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              {[
                                { user: "StyleSupporter_23", contributions: 456, badge: "Helper" },
                                { user: "FashionMentor_7", contributions: 389, badge: "Guide" },
                                { user: "ConfidenceCoach_19", contributions: 267, badge: "Mentor" },
                                { user: "WellnessWarrior_45", contributions: 234, badge: "Supporter" }
                              ].map((contributor, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                  <div>
                                    <div className="font-medium text-black">{contributor.user}</div>
                                    <div className="text-sm text-gray-600">{contributor.contributions} helpful responses</div>
                                  </div>
                                  <Badge className="bg-purple-100 text-purple-700">{contributor.badge}</Badge>
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="community" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Users className="h-5 w-5 mr-2" />
                                Community Health Metrics
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-4 bg-green-50 rounded">
                                  <div className="text-xl font-bold text-black">97.2%</div>
                                  <div className="text-sm text-gray-600">Safety Score</div>
                                </div>
                                <div className="text-center p-4 bg-blue-50 rounded">
                                  <div className="text-xl font-bold text-black">4.8/5</div>
                                  <div className="text-sm text-gray-600">Community Rating</div>
                                </div>
                                <div className="text-center p-4 bg-purple-50 rounded">
                                  <div className="text-xl font-bold text-black">0.03%</div>
                                  <div className="text-sm text-gray-600">Report Rate</div>
                                </div>
                                <div className="text-center p-4 bg-orange-50 rounded">
                                  <div className="text-xl font-bold text-black">8.7s</div>
                                  <div className="text-sm text-gray-600">Avg Moderation Time</div>
                                </div>
                              </div>
                              
                              <div className="space-y-3">
                                <h4 className="font-bold text-black">Moderation Statistics</h4>
                                {[
                                  { action: "Auto-resolved", count: 1847, percentage: 89 },
                                  { action: "Human review", count: 156, percentage: 8 },
                                  { action: "Content removed", count: 23, percentage: 2 },
                                  { action: "User warnings", count: 12, percentage: 1 }
                                ].map((stat, index) => (
                                  <div key={index} className="flex items-center justify-between">
                                    <span className="text-black">{stat.action}</span>
                                    <div className="flex items-center space-x-2">
                                      <span className="text-sm text-gray-600">{stat.count}</span>
                                      <span className="text-sm font-medium text-black">({stat.percentage}%)</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-white border-gray-200">
                            <CardHeader>
                              <CardTitle className="text-black flex items-center">
                                <Globe className="h-5 w-5 mr-2" />
                                Global Participation
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-3">
                                {[
                                  { region: "North America", users: 45678, percentage: 42 },
                                  { region: "Europe", users: 34567, percentage: 32 },
                                  { region: "Asia Pacific", users: 18923, percentage: 17 },
                                  { region: "Latin America", users: 6789, percentage: 6 },
                                  { region: "Other", users: 3245, percentage: 3 }
                                ].map((region, index) => (
                                  <div key={index} className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-black font-medium">{region.region}</span>
                                      <span className="text-sm text-gray-600">{region.users.toLocaleString()} users</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                      <Progress value={region.percentage} className="flex-1" />
                                      <span className="text-sm font-medium text-black">{region.percentage}%</span>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="pt-4 border-t border-gray-200">
                                <h4 className="font-bold text-black mb-3">Peak Activity Hours (GMT)</h4>
                                <div className="grid grid-cols-3 gap-2 text-sm">
                                  <div className="text-center p-2 bg-gray-50 rounded">
                                    <div className="font-medium text-black">Morning</div>
                                    <div className="text-gray-600">6AM - 12PM</div>
                                  </div>
                                  <div className="text-center p-2 bg-blue-50 rounded border border-blue-200">
                                    <div className="font-medium text-black">Evening</div>
                                    <div className="text-gray-600">6PM - 12AM</div>
                                    <div className="text-xs text-blue-600">Peak</div>
                                  </div>
                                  <div className="text-center p-2 bg-gray-50 rounded">
                                    <div className="font-medium text-black">Night</div>
                                    <div className="text-gray-600">12AM - 6AM</div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="insights" className="space-y-6">
                        <Card className="bg-white border-gray-200">
                          <CardHeader>
                            <CardTitle className="text-black flex items-center">
                              <Lightbulb className="h-5 w-5 mr-2" />
                              AI-Generated Platform Insights
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Behavioral Patterns</h4>
                                {[
                                  {
                                    insight: "Evening Vulnerability Window",
                                    description: "Users are 3x more likely to share sensitive confessions between 9-11 PM",
                                    confidence: 94,
                                    actionable: "Increase moderation during these hours"
                                  },
                                  {
                                    insight: "Support Response Correlation",
                                    description: "Confessions with vulnerability scores >7 receive 40% more supportive responses",
                                    confidence: 87,
                                    actionable: "Highlight vulnerable posts for community attention"
                                  },
                                  {
                                    insight: "Recovery Success Indicators",
                                    description: "Users who engage in support threads show 67% improvement in confidence metrics",
                                    confidence: 91,
                                    actionable: "Encourage community engagement features"
                                  }
                                ].map((pattern, index) => (
                                  <div key={index} className="p-4 bg-blue-50 rounded border border-blue-200">
                                    <div className="flex justify-between items-start mb-2">
                                      <h5 className="font-bold text-black">{pattern.insight}</h5>
                                      <Badge className="bg-blue-100 text-blue-700">{pattern.confidence}% confident</Badge>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
                                    <div className="text-xs text-blue-700 font-medium">💡 {pattern.actionable}</div>
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-4">
                                <h4 className="font-bold text-black">Predictive Analytics</h4>
                                {[
                                  {
                                    prediction: "Seasonal Fashion Anxiety Peak",
                                    forecast: "23% increase in body image confessions expected in next 2 weeks",
                                    probability: 89,
                                    preparation: "Schedule additional therapy sessions"
                                  },
                                  {
                                    prediction: "Community Growth Trajectory",
                                    forecast: "Platform will reach 200K users by March 2024",
                                    probability: 76,
                                    preparation: "Scale moderation team and infrastructure"
                                  },
                                  {
                                    prediction: "Support Quality Maintenance",
                                    forecast: "Current support quality sustainable with 15% growth rate",
                                    probability: 83,
                                    preparation: "Maintain mentor recruitment pace"
                                  }
                                ].map((prediction, index) => (
                                  <div key={index} className="p-4 bg-green-50 rounded border border-green-200">
                                    <div className="flex justify-between items-start mb-2">
                                      <h5 className="font-bold text-black">{prediction.prediction}</h5>
                                      <Badge className="bg-green-100 text-green-700">{prediction.probability}% likely</Badge>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3">{prediction.forecast}</p>
                                    <div className="text-xs text-green-700 font-medium">🔮 {prediction.preparation}</div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="pt-6 border-t border-gray-200">
                              <h4 className="font-bold text-black mb-4">Recommended Actions</h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                  { action: "Expand Teen Support", priority: "High", impact: "Medium", timeline: "2 weeks" },
                                  { action: "Add Crisis Detection", priority: "Critical", impact: "High", timeline: "1 week" },
                                  { action: "Gamify Support System", priority: "Medium", impact: "High", timeline: "1 month" },
                                  { action: "Improve Mobile UX", priority: "Medium", impact: "Medium", timeline: "3 weeks" },
                                  { action: "Launch Therapy Integration", priority: "High", impact: "High", timeline: "6 weeks" },
                                  { action: "Create Wellness Tracker", priority: "Low", impact: "Medium", timeline: "2 months" }
                                ].map((action, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
                                    <h5 className="font-medium text-black mb-2">{action.action}</h5>
                                    <div className="space-y-1 text-xs">
                                      <div className="flex justify-between">
                                        <span className="text-gray-600">Priority:</span>
                                        <Badge className={`${action.priority === 'Critical' ? 'bg-red-100 text-red-700' : action.priority === 'High' ? 'bg-orange-100 text-orange-700' : action.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                                          {action.priority}
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-600">Impact:</span>
                                        <span className="text-black">{action.impact}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-600">Timeline:</span>
                                        <span className="text-black">{action.timeline}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>

                <Button 
                  className="bg-black text-white border-black"
                  onClick={() => setShowCreateModal(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Share Confession
                </Button>
              </div>
            </div>

            {/* Daily Wellness Check-in */}
            <Card className="mb-4 bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                    <h3 className="text-lg font-semibold text-black">Daily Style Wellness Check-in</h3>
                  </div>
                  <Button variant="outline" className="border-black text-black bg-white text-xs px-2 py-1">
                    <Calendar className="h-3 w-3 mr-1" />
                    Track Progress
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl mb-1">😊</div>
                    <div className="text-xs text-black">Mood Today</div>
                    <div className="text-black font-medium">Confident</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">✨</div>
                    <div className="text-xs text-black">Style Confidence</div>
                    <div className="text-black font-medium">{styleConfidenceLevel}%</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">🎯</div>
                    <div className="text-xs text-black">Daily Goal</div>
                    <div className="text-black font-medium">Self-Love</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">🏆</div>
                    <div className="text-xs text-black">Streak</div>
                    <div className="text-black font-medium">7 days</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-black">{realTimeStats.activeUsers.toLocaleString()} Active Supporters</span>
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{realTimeStats.supportGiven.toLocaleString()} Support Given Today</span>
                    </div>
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{realTimeStats.safetyScore.toFixed(1)}% Safety Score</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{realTimeStats.averageHelpfulness.toFixed(1)}/10 Helpfulness</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{realTimeStats.todayConfessions} New Today</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{realTimeStats.couragePoints.toLocaleString()} Courage Points</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-6xl grid-cols-8 bg-white border-2 border-black">
                <TabsTrigger value="latest" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Clock className="h-4 w-4 mr-2" />
                  Latest
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="support" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Heart className="h-4 w-4 mr-2" />
                  Need Support
                </TabsTrigger>
                <TabsTrigger value="inspiring" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Inspiring
                </TabsTrigger>
                <TabsTrigger value="expert" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Star className="h-4 w-4 mr-2" />
                  Expert Advice
                </TabsTrigger>
                <TabsTrigger value="wellness" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Wellness
                </TabsTrigger>
                <TabsTrigger value="bookmarked" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Saved
                </TabsTrigger>
                <TabsTrigger value="analytics" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Insights
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-black text-black bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-black">
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="compact">Compact</SelectItem>
                    <SelectItem value="grid">Grid</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black bg-white"
                  onClick={() => setShowFilterModal(true)}
                >
                  <Filter className="h-4 w-4" />
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black bg-white"
                  onClick={() => setShowVoiceModal(true)}
                >
                  <Mic className="h-4 w-4 mr-1" />
                  Voice
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black bg-white"
                  onClick={() => setShowSettingsModal(true)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Latest Tab */}
            <TabsContent value="latest" className="space-y-6">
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
                                : 'text-black border border-black/20'
                            }`}
                          >
                            <div className="flex items-center">
                              <span className="text-lg mr-2">{category.mood}</span>
                              <IconComponent className="h-4 w-4 mr-3" />
                              <span className="text-sm">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end">
                              <Badge variant="outline" className={`text-xs mb-1 ${
                                selectedCategory === category.id ? 'border-white text-white' : 'border-black text-black'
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
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Heart className="h-5 w-5 mr-2" />
                        Moods
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {moodFilters.slice(0, 6).map((mood) => (
                        <button
                          key={mood.id}
                          onClick={() => setSelectedMood(mood.id)}
                          className={`w-full flex items-center justify-between p-2 rounded-lg ${
                            selectedMood === mood.id
                              ? 'bg-black text-white'
                              : 'text-black border border-black/20'
                          }`}
                        >
                          <div className="flex items-center">
                            <span className="text-lg mr-2">{mood.emoji}</span>
                            <span className="text-sm">{mood.label}</span>
                          </div>
                          <Badge variant="outline" className={`text-xs ${
                            selectedMood === mood.id ? 'border-white text-white' : 'border-black text-black'
                          }`}>
                            {mood.count.toLocaleString()}
                          </Badge>
                        </button>
                      ))}
                    </CardContent>
                  </Card>

                  {/* AI Style Insights */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Lightbulb className="h-5 w-5 mr-2 text-black" />
                        AI Style Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 border border-black/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black text-sm">Your Style DNA</h4>
                          <Badge className="bg-black text-white text-xs">87% Match</Badge>
                        </div>
                        <p className="text-xs text-gray-600">Minimalist with bold accents</p>
                      </div>
                      <div className="p-3 border border-black/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black text-sm">Confidence Booster</h4>
                          <Badge className="bg-black text-white text-xs">Recommended</Badge>
                        </div>
                        <p className="text-xs text-gray-600">Try structured blazers this week</p>
                      </div>
                      <div className="p-3 border border-black/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-black text-sm">Trend Alert</h4>
                          <Badge className="bg-black text-white text-xs">Hot</Badge>
                        </div>
                        <p className="text-xs text-gray-600">Vintage denim making comeback</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Virtual Style Therapy */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Users className="h-5 w-5 mr-2 text-black" />
                        Virtual Style Therapy
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 border border-black/30 rounded-lg">
                        <h4 className="font-medium text-black text-sm mb-1">Live Support Circle</h4>
                        <p className="text-xs text-gray-600 mb-2">12 members • Starting in 15min</p>
                        <Button size="sm" className="bg-black text-white w-full">
                          Join Session
                        </Button>
                      </div>
                      <div className="p-3 border border-black/30 rounded-lg">
                        <h4 className="font-medium text-black text-sm mb-1">1-on-1 Style Coaching</h4>
                        <p className="text-xs text-gray-600 mb-2">Expert stylists available</p>
                        <Button size="sm" className="bg-black text-white w-full">
                          Book Session
                        </Button>
                      </div>
                      <div className="p-3 border border-black/30 rounded-lg">
                        <h4 className="font-medium text-black text-sm mb-1">Anonymous Chat</h4>
                        <p className="text-xs text-gray-600 mb-2">Safe space discussions</p>
                        <Button size="sm" className="bg-black text-white w-full">
                          Join Chat
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Daily Affirmations */}
                  <Card className="border-2 border-black bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <Sparkles className="h-5 w-5 mr-2 text-black" />
                        Daily Affirmation
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="p-4 border border-black/30 rounded-lg">
                        <div className="text-2xl mb-2">✨</div>
                        <p className="text-sm text-black italic">
                          "Your unique style is a reflection of your beautiful soul. Embrace what makes you feel confident and authentic."
                        </p>
                        <Button variant="outline" size="sm" className="mt-3 border-black text-black bg-white">
                          <RefreshCw className="h-3 w-3 mr-1" />
                          New Affirmation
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
                          className="pl-10 bg-white border-black text-black placeholder-gray-500"
                        />
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-48 border-black text-black bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-black">
                          <SelectItem value="newest">Newest First</SelectItem>
                          <SelectItem value="trending">Most Trending</SelectItem>
                          <SelectItem value="helpful">Most Helpful</SelectItem>
                          <SelectItem value="supported">Most Supported</SelectItem>
                          <SelectItem value="courage">Highest Courage</SelectItem>
                          <SelectItem value="empathy">Most Empathy</SelectItem>
                          <SelectItem value="ai-recommended">AI Recommended</SelectItem>
                          <SelectItem value="similar-journey">Similar Journey</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <Button variant="outline" className="border-black text-black bg-white">
                        <Mic className="h-4 w-4 mr-2" />
                        Voice Search
                      </Button>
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
                              : 'border-black text-black bg-white'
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
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Show Trigger Warnings</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={safeMode} 
                            onCheckedChange={setSafeMode}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Safe Mode</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showAIInsights} 
                            onCheckedChange={setShowAIInsights}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">AI Recommendations</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showEmotionalJourney} 
                            onCheckedChange={setShowEmotionalJourney}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Emotional Journey</Label>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                          {enhancedConfessions.length.toLocaleString()} confessions found
                          {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                        </p>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className="border-black text-black bg-white">
                            <Save className="h-3 w-3 mr-1" />
                            Save Search
                          </Button>
                          <Button variant="outline" size="sm" className="border-black text-black bg-white">
                            <Bell className="h-3 w-3 mr-1" />
                            Notify
                          </Button>
                        </div>
                      </div>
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
                      <Button variant="outline" className="border-white text-white bg-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Confessions
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* New Wellness Tab */}
            <TabsContent value="wellness" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Emotional Journey Tracker */}
                <Card className="bg-black border-2 border-white">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Heart className="h-5 w-5 mr-2" />
                      Emotional Journey
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl mb-2">📈</div>
                      <h3 className="font-semibold text-white mb-2">Style Confidence Growth</h3>
                      <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                        <div className="bg-white h-2 rounded-full" style={{ width: `${styleConfidenceLevel}%` }}></div>
                      </div>
                      <p className="text-sm text-white/70">{styleConfidenceLevel}% confidence level</p>
                    </div>
                    <div className="space-y-2">
                      <Button className="w-full bg-white text-black">
                        <Calendar className="h-4 w-4 mr-2" />
                        Track Daily Mood
                      </Button>
                      <Button variant="outline" className="w-full border-white text-white bg-black">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Progress
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Style Therapist */}
                <Card className="bg-black border-2 border-white">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Lightbulb className="h-5 w-5 mr-2" />
                      AI Style Therapist
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 border border-white/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                          <span className="text-black text-sm">AI</span>
                        </div>
                        <span className="text-white text-sm font-medium">Sophia</span>
                      </div>
                      <p className="text-xs text-white/80">
                        "I notice you've been exploring vintage styles. This shows excellent taste for timeless elegance. How are you feeling about expressing this side of yourself?"
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Button className="w-full bg-white text-black">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Chat with Sophia
                      </Button>
                      <Button variant="outline" className="w-full border-white text-white bg-black">
                        <Star className="h-4 w-4 mr-2" />
                        Style Analysis
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Community Challenges */}
                <Card className="bg-black border-2 border-white">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Wellness Challenges
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 border border-white/30 rounded-lg">
                      <h4 className="font-medium text-white text-sm">30-Day Self-Love Challenge</h4>
                      <p className="text-xs text-white/70 mb-2">Daily affirmations & outfit appreciation</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white">Day 7/30</span>
                        <Badge className="bg-white text-black text-xs">Active</Badge>
                      </div>
                    </div>
                    <div className="p-3 border border-white/30 rounded-lg">
                      <h4 className="font-medium text-white text-sm">Confidence Building</h4>
                      <p className="text-xs text-white/70 mb-2">Step out of comfort zone daily</p>
                      <Button size="sm" className="bg-white text-black w-full">
                        Join Challenge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Wellness Resources */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-black border-2 border-white">
                  <CardHeader>
                    <CardTitle className="text-white">Mindfulness & Style</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-white/30 rounded-lg">
                        <div>
                          <h4 className="font-medium text-white text-sm">Morning Style Meditation</h4>
                          <p className="text-xs text-white/70">5-minute guided practice</p>
                        </div>
                        <Button size="sm" className="bg-white text-black">
                          <Play className="h-3 w-3 mr-1" />
                          Start
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-white/30 rounded-lg">
                        <div>
                          <h4 className="font-medium text-white text-sm">Body Positivity Affirmations</h4>
                          <p className="text-xs text-white/70">Audio affirmations</p>
                        </div>
                        <Button size="sm" className="bg-white text-black">
                          <Headphones className="h-3 w-3 mr-1" />
                          Listen
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border-2 border-white">
                  <CardHeader>
                    <CardTitle className="text-white">Expert Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-3 border border-white/30 rounded-lg">
                        <h4 className="font-medium text-white text-sm">Style Psychology Articles</h4>
                        <p className="text-xs text-white/70 mb-2">Expert insights on fashion & mental health</p>
                        <Button size="sm" variant="outline" className="border-white text-white bg-black">
                          <BookOpen className="h-3 w-3 mr-1" />
                          Read More
                        </Button>
                      </div>
                      <div className="p-3 border border-white/30 rounded-lg">
                        <h4 className="font-medium text-white text-sm">Professional Support</h4>
                        <p className="text-xs text-white/70 mb-2">Connect with qualified therapists</p>
                        <Button size="sm" variant="outline" className="border-white text-white bg-black">
                          <Users className="h-3 w-3 mr-1" />
                          Find Help
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Confession Detail Modal */}
          <Dialog open={showConfessionModal} onOpenChange={setShowConfessionModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-black text-white border-white">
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
                        <Badge variant="outline" className="border-white text-white">
                          Intensity {selectedConfession.intensity}/10
                        </Badge>
                      </div>
                      <h2 className="text-2xl font-bold mb-4">{selectedConfession.title}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedConfession.isAnonymous && (
                        <Badge variant="outline" className="border-white text-white">
                          <Shield className="w-3 h-3 mr-1" />
                          Anonymous
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="prose prose-invert max-w-none">
                    <p className="text-white/90 leading-relaxed text-lg">
                      {selectedConfession.confession}
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-white/30">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{selectedConfession.engagement.empathyScore.toFixed(1)}</div>
                      <div className="text-sm text-white/70">Empathy Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{selectedConfession.interactions.helpfulVotes.toLocaleString()}</div>
                      <div className="text-sm text-white/70">Helpful Votes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{selectedConfession.rewards.couragePoints}</div>
                      <div className="text-sm text-white/70">Courage Points</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{selectedConfession.engagement.viewCount.toLocaleString()}</div>
                      <div className="text-sm text-white/70">Views</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {selectedConfession.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="border-white text-white">
                        #{tag.toLowerCase().replace(/\s+/g, '')}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button 
                        className={`${userReactions[selectedConfession.id] === 'like' ? 'bg-white text-black' : 'bg-black border border-white text-white'}`}
                        onClick={() => handleConfessionAction(selectedConfession.id, 'like')}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${userReactions[selectedConfession.id] === 'like' ? 'fill-current' : ''}`} />
                        {selectedConfession.likes.toLocaleString()} Likes
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-white text-white bg-black"
                        onClick={() => handleConfessionAction(selectedConfession.id, 'support')}
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Send Support
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-white text-white bg-black"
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

          {/* Share Confession Modal */}
          <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Plus className="h-5 w-5 mr-2" />
                  Share Your Fashion Confession
                </DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="compose" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                  <TabsTrigger value="compose" className="text-black data-[state=active]:bg-white">Compose</TabsTrigger>
                  <TabsTrigger value="category" className="text-black data-[state=active]:bg-white">Category</TabsTrigger>
                  <TabsTrigger value="privacy" className="text-black data-[state=active]:bg-white">Privacy</TabsTrigger>
                  <TabsTrigger value="publish" className="text-black data-[state=active]:bg-white">Publish</TabsTrigger>
                </TabsList>

                <TabsContent value="compose" className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-black font-medium">Confession Title</Label>
                      <Input
                        placeholder="Give your confession a title..."
                        value={newConfession.title}
                        onChange={(e) => setNewConfession(prev => ({ ...prev, title: e.target.value }))}
                        className="bg-white border-gray-300 text-black"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-black font-medium">Your Fashion Confession</Label>
                      <Textarea
                        placeholder="Share your honest fashion story, mistake, or secret..."
                        value={newConfession.confession}
                        onChange={(e) => setNewConfession(prev => ({ ...prev, confession: e.target.value }))}
                        rows={6}
                        className="bg-white border-gray-300 text-black"
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        {newConfession.confession.length} characters • Estimated reading time: {Math.ceil(newConfession.confession.length / 200)} min
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-black font-medium">Emotional Intensity</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[newConfession.intensity]}
                            onValueChange={(value) => setNewConfession(prev => ({ ...prev, intensity: value[0] }))}
                            max={10}
                            min={1}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Mild (1)</span>
                            <span>Current: {newConfession.intensity}</span>
                            <span>Intense (10)</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label className="text-black font-medium">Current Mood</Label>
                        <Select value={newConfession.mood} onValueChange={(value) => setNewConfession(prev => ({ ...prev, mood: value }))}>
                          <SelectTrigger className="bg-white border-gray-300 text-black">
                            <SelectValue placeholder="Select your mood" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-black">
                            <SelectItem value="embarrassed">😳 Embarrassed</SelectItem>
                            <SelectItem value="regretful">😔 Regretful</SelectItem>
                            <SelectItem value="proud">😊 Proud</SelectItem>
                            <SelectItem value="shameless">😏 Shameless</SelectItem>
                            <SelectItem value="confused">🤔 Confused</SelectItem>
                            <SelectItem value="excited">🤩 Excited</SelectItem>
                            <SelectItem value="guilty">😰 Guilty</SelectItem>
                            <SelectItem value="hopeful">🥺 Hopeful</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label className="text-black font-medium">Tags (separate with commas)</Label>
                      <Input
                        placeholder="shopping addiction, designer obsession, fashion fail..."
                        value={newConfession.tags}
                        onChange={(e) => setNewConfession(prev => ({ ...prev, tags: e.target.value }))}
                        className="bg-white border-gray-300 text-black"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="category" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-black font-medium mb-3 block">Confession Category</Label>
                      <div className="space-y-2">
                        {[
                          { id: 'fashion-mistake', label: 'Fashion Mistake', icon: '🤦‍♀️' },
                          { id: 'shopping-addiction', label: 'Shopping Addiction', icon: '🛍️' },
                          { id: 'guilty-pleasure', label: 'Guilty Pleasure', icon: '😈' },
                          { id: 'style-regret', label: 'Style Regret', icon: '😭' },
                          { id: 'secret-obsession', label: 'Secret Obsession', icon: '🤫' },
                          { id: 'crush-confession', label: 'Crush Confession', icon: '💕' },
                          { id: 'brand-experience', label: 'Brand Experience', icon: '🏷️' },
                          { id: 'fashion-fail', label: 'Fashion Fail', icon: '💀' }
                        ].map((category) => (
                          <button
                            key={category.id}
                            onClick={() => setNewConfession(prev => ({ ...prev, category: category.id }))}
                            className={`w-full flex items-center p-3 rounded border text-left ${
                              newConfession.category === category.id
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-black border-gray-300'
                            }`}
                          >
                            <span className="text-lg mr-3">{category.icon}</span>
                            <span>{category.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="text-black font-medium mb-3 block">Additional Details</Label>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-black text-sm">Age Range</Label>
                          <Select value={newConfession.ageRange} onValueChange={(value) => setNewConfession(prev => ({ ...prev, ageRange: value }))}>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Select age range" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="16-20">16-20</SelectItem>
                              <SelectItem value="21-25">21-25</SelectItem>
                              <SelectItem value="26-30">26-30</SelectItem>
                              <SelectItem value="31-35">31-35</SelectItem>
                              <SelectItem value="36-40">36-40</SelectItem>
                              <SelectItem value="40+">40+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black text-sm">Budget Range</Label>
                          <Select value={newConfession.budgetRange} onValueChange={(value) => setNewConfession(prev => ({ ...prev, budgetRange: value }))}>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Monthly fashion budget" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="under-100">Under $100</SelectItem>
                              <SelectItem value="100-300">$100 - $300</SelectItem>
                              <SelectItem value="300-500">$300 - $500</SelectItem>
                              <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                              <SelectItem value="1000-3000">$1,000 - $3,000</SelectItem>
                              <SelectItem value="3000+">$3,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black text-sm">Fashion Style (select multiple)</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {['Minimalist', 'Maximalist', 'Vintage', 'Streetwear', 'Luxury', 'Boho', 'Preppy', 'Goth'].map((style) => (
                              <button
                                key={style}
                                onClick={() => {
                                  const currentStyles = newConfession.fashionStyle;
                                  const updatedStyles = currentStyles.includes(style)
                                    ? currentStyles.filter(s => s !== style)
                                    : [...currentStyles, style];
                                  setNewConfession(prev => ({ ...prev, fashionStyle: updatedStyles }));
                                }}
                                className={`p-2 text-xs rounded border ${
                                  newConfession.fashionStyle.includes(style)
                                    ? 'bg-black text-white border-black'
                                    : 'bg-white text-black border-gray-300'
                                }`}
                              >
                                {style}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="privacy" className="space-y-6">
                  <div className="space-y-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <Shield className="h-5 w-5 mr-2" />
                          Privacy & Safety Settings
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Post Anonymously</Label>
                            <p className="text-sm text-gray-600">Hide your identity from other users</p>
                          </div>
                          <Switch
                            checked={newConfession.isAnonymous}
                            onCheckedChange={(checked) => setNewConfession(prev => ({ ...prev, isAnonymous: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Allow Comments</Label>
                            <p className="text-sm text-gray-600">Let others respond to your confession</p>
                          </div>
                          <Switch
                            checked={newConfession.allowComments}
                            onCheckedChange={(checked) => setNewConfession(prev => ({ ...prev, allowComments: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Allow Sharing</Label>
                            <p className="text-sm text-gray-600">Enable others to share your story</p>
                          </div>
                          <Switch
                            checked={newConfession.allowSharing}
                            onCheckedChange={(checked) => setNewConfession(prev => ({ ...prev, allowSharing: checked }))}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Seeking Advice</Label>
                            <p className="text-sm text-gray-600">Mark this if you want specific guidance</p>
                          </div>
                          <Switch
                            checked={newConfession.seekAdvice}
                            onCheckedChange={(checked) => setNewConfession(prev => ({ ...prev, seekAdvice: checked }))}
                          />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black flex items-center">
                          <AlertTriangle className="h-5 w-5 mr-2" />
                          Content Warnings
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-2">
                          {['Financial Distress', 'Body Image Issues', 'Mental Health', 'Addiction', 'Eating Disorders', 'Self-Harm'].map((warning) => (
                            <button
                              key={warning}
                              onClick={() => {
                                const currentWarnings = newConfession.triggerWarnings;
                                const updatedWarnings = currentWarnings.includes(warning)
                                  ? currentWarnings.filter(w => w !== warning)
                                  : [...currentWarnings, warning];
                                setNewConfession(prev => ({ ...prev, triggerWarnings: updatedWarnings }));
                              }}
                              className={`p-2 text-xs rounded border ${
                                newConfession.triggerWarnings.includes(warning)
                                  ? 'bg-red-100 text-red-700 border-red-300'
                                  : 'bg-white text-black border-gray-300'
                              }`}
                            >
                              {warning}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="publish" className="space-y-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Confession Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 border border-gray-200 rounded bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-gray-600 text-white">{newConfession.category}</Badge>
                            <Badge className="bg-gray-100 text-gray-700">{newConfession.mood}</Badge>
                            <Badge className="bg-gray-100 text-gray-700">Intensity: {newConfession.intensity}/10</Badge>
                            {newConfession.isAnonymous && <Badge className="bg-green-100 text-green-700">Anonymous</Badge>}
                          </div>
                        </div>
                        <h3 className="font-bold text-black mb-2">{newConfession.title || 'Untitled Confession'}</h3>
                        <p className="text-black text-sm mb-3">{newConfession.confession || 'No content yet...'}</p>
                        {newConfession.triggerWarnings.length > 0 && (
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-orange-500" />
                            <span className="text-xs text-orange-600">
                              Content warnings: {newConfession.triggerWarnings.join(', ')}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          Your confession will be reviewed for community guidelines before publishing.
                        </div>
                        <div className="flex space-x-3">
                          <Button variant="outline" onClick={() => setShowCreateModal(false)} className="border-black text-black">
                            Cancel
                          </Button>
                          <Button 
                            className="bg-black text-white"
                            onClick={() => {
                              toast({ title: "Confession Shared", description: "Your confession has been posted anonymously." });
                              setShowCreateModal(false);
                              setNewConfession({
                                title: '', confession: '', category: '', mood: '', intensity: 5,
                                isAnonymous: true, ageRange: '', location: 'Anonymous', genderIdentity: '',
                                fashionStyle: [], budgetRange: '', tags: '', triggerWarnings: [],
                                allowComments: true, allowSharing: true, seekAdvice: false, isPrivate: false
                              });
                            }}
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Share Confession
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Filter Modal */}
          <Dialog open={showFilterModal} onOpenChange={setShowFilterModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white border border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Advanced Confession Filters
                </DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="basic" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                  <TabsTrigger value="basic" className="text-black data-[state=active]:bg-white">Basic Filters</TabsTrigger>
                  <TabsTrigger value="advanced" className="text-black data-[state=active]:bg-white">Advanced</TabsTrigger>
                  <TabsTrigger value="emotional" className="text-black data-[state=active]:bg-white">Emotional</TabsTrigger>
                  <TabsTrigger value="saved" className="text-black data-[state=active]:bg-white">Saved Filters</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Category & Type</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Confession Categories</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {[
                              'Fashion Mistake', 'Shopping Addiction', 'Guilty Pleasure', 'Style Regret',
                              'Secret Obsession', 'Crush Confession', 'Brand Experience', 'Fashion Fail'
                            ].map((category) => (
                              <button
                                key={category}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300 text-left"
                              >
                                {category}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Time Range</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Select time range" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="today">Today</SelectItem>
                              <SelectItem value="week">This Week</SelectItem>
                              <SelectItem value="month">This Month</SelectItem>
                              <SelectItem value="year">This Year</SelectItem>
                              <SelectItem value="all">All Time</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Sort By</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Sort confessions by" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="newest">Newest First</SelectItem>
                              <SelectItem value="oldest">Oldest First</SelectItem>
                              <SelectItem value="popular">Most Popular</SelectItem>
                              <SelectItem value="controversial">Most Controversial</SelectItem>
                              <SelectItem value="helpful">Most Helpful</SelectItem>
                              <SelectItem value="supported">Most Supported</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Engagement Metrics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Minimum Likes</Label>
                          <Slider
                            defaultValue={[0]}
                            max={1000}
                            min={0}
                            step={10}
                            className="w-full"
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Comment Count</Label>
                          <Slider
                            defaultValue={[0]}
                            max={500}
                            min={0}
                            step={5}
                            className="w-full"
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Support Level</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Support level" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="high">High Support (90%+)</SelectItem>
                              <SelectItem value="medium">Medium Support (70-89%)</SelectItem>
                              <SelectItem value="low">Low Support (50-69%)</SelectItem>
                              <SelectItem value="controversial">Controversial (<50%)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch />
                          <Label className="text-black text-sm">Has Photos/Videos</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch />
                          <Label className="text-black text-sm">Expert Responses</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch />
                          <Label className="text-black text-sm">Success Stories Only</Label>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Demographics & Style</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Age Range</Label>
                          <div className="grid grid-cols-3 gap-2 mt-2">
                            {['16-20', '21-25', '26-30', '31-35', '36-40', '40+'].map((age) => (
                              <button
                                key={age}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300"
                              >
                                {age}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Budget Range</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {['Under $100', '$100-$300', '$300-$500', '$500-$1K', '$1K-$3K', '$3K+'].map((budget) => (
                              <button
                                key={budget}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300"
                              >
                                {budget}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Fashion Styles</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {['Minimalist', 'Maximalist', 'Vintage', 'Streetwear', 'Luxury', 'Boho'].map((style) => (
                              <button
                                key={style}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300"
                              >
                                {style}
                              </button>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Content Analysis</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Content Length</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black">
                              <SelectValue placeholder="Confession length" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="short">Short (Under 100 words)</SelectItem>
                              <SelectItem value="medium">Medium (100-300 words)</SelectItem>
                              <SelectItem value="long">Long (300+ words)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Authenticity Score</Label>
                          <Slider
                            defaultValue={[50]}
                            max={100}
                            min={0}
                            step={5}
                            className="w-full"
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Sentiment Analysis</Label>
                          <div className="grid grid-cols-1 gap-2 mt-2">
                            {['Positive', 'Negative', 'Neutral', 'Mixed'].map((sentiment) => (
                              <button
                                key={sentiment}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300 text-left"
                              >
                                {sentiment}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch />
                          <Label className="text-black text-sm">Trigger Warnings Only</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch />
                          <Label className="text-black text-sm">Anonymous Posts Only</Label>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="emotional" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Emotional Filters</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Emotional State</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {[
                              { mood: 'Embarrassed', emoji: '😳' },
                              { mood: 'Regretful', emoji: '😔' },
                              { mood: 'Proud', emoji: '😊' },
                              { mood: 'Shameless', emoji: '😏' },
                              { mood: 'Confused', emoji: '🤔' },
                              { mood: 'Excited', emoji: '🤩' },
                              { mood: 'Guilty', emoji: '😰' },
                              { mood: 'Hopeful', emoji: '🥺' }
                            ].map((item) => (
                              <button
                                key={item.mood}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300 text-left"
                              >
                                {item.emoji} {item.mood}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Intensity Level</Label>
                          <Slider
                            defaultValue={[1, 10]}
                            max={10}
                            min={1}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>Mild (1)</span>
                            <span>Intense (10)</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Support Type</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Looking For</Label>
                          <div className="space-y-2 mt-2">
                            {[
                              'Emotional Support',
                              'Practical Advice',
                              'Similar Experiences',
                              'Professional Help',
                              'Community Solidarity',
                              'Humorous Relief'
                            ].map((supportType) => (
                              <div key={supportType} className="flex items-center space-x-2">
                                <input type="checkbox" className="rounded" />
                                <Label className="text-black text-sm">{supportType}</Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button variant="outline" onClick={() => setShowFilterModal(false)} className="border-black text-black">
                      Cancel
                    </Button>
                    <div className="flex space-x-3">
                      <Button variant="outline" className="border-black text-black">
                        Reset Filters
                      </Button>
                      <Button className="bg-black text-white">
                        Apply Filters
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="saved" className="space-y-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Saved Filter Presets</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { name: 'My Success Stories', description: 'Positive confessions with high support', count: 234 },
                        { name: 'Shopping Addiction Support', description: 'Shopping-related confessions seeking help', count: 156 },
                        { name: 'Body Image Discussions', description: 'Confessions about body confidence and fashion', count: 189 },
                        { name: 'Luxury Fashion Regrets', description: 'High-budget fashion mistakes and regrets', count: 78 },
                        { name: 'Style Evolution Stories', description: 'Confessions about fashion growth and change', count: 145 }
                      ].map((preset, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded border">
                          <div>
                            <h4 className="font-medium text-black">{preset.name}</h4>
                            <p className="text-sm text-gray-600">{preset.description}</p>
                            <p className="text-xs text-gray-500">{preset.count} confessions match</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-black text-white">Load</Button>
                            <Button size="sm" variant="outline" className="border-black text-black">Edit</Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Voice Modal */}
          <Dialog open={showVoiceModal} onOpenChange={setShowVoiceModal}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Mic className="h-5 w-5 mr-2" />
                  Voice Confession & Support
                </DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="record" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                  <TabsTrigger value="record" className="text-black data-[state=active]:bg-white">Voice Recording</TabsTrigger>
                  <TabsTrigger value="live" className="text-black data-[state=active]:bg-white">Live Support</TabsTrigger>
                  <TabsTrigger value="therapy" className="text-black data-[state=active]:bg-white">Voice Therapy</TabsTrigger>
                </TabsList>

                <TabsContent value="record" className="space-y-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Record Your Confession</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="text-center space-y-4">
                        <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center border-4 border-gray-300">
                          <Mic className="h-16 w-16 text-gray-500" />
                        </div>
                        <p className="text-black">Ready to record your voice confession?</p>
                        <Button className="bg-red-600 text-white">
                          <Play className="h-4 w-4 mr-2" />
                          Start Recording
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label className="text-black font-medium">Recording Settings</Label>
                          <div className="space-y-3 mt-2">
                            <div className="flex items-center space-x-2">
                              <Switch />
                              <Label className="text-black text-sm">Voice Disguise</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch />
                              <Label className="text-black text-sm">Auto-Transcription</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch />
                              <Label className="text-black text-sm">Background Music</Label>
                            </div>
                            <div>
                              <Label className="text-black text-sm">Maximum Length</Label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black mt-1">
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border-black">
                                  <SelectItem value="1min">1 minute</SelectItem>
                                  <SelectItem value="3min">3 minutes</SelectItem>
                                  <SelectItem value="5min">5 minutes</SelectItem>
                                  <SelectItem value="10min">10 minutes</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Privacy Options</Label>
                          <div className="space-y-3 mt-2">
                            <div className="flex items-center space-x-2">
                              <Switch defaultChecked />
                              <Label className="text-black text-sm">Anonymous Voice</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch />
                              <Label className="text-black text-sm">Download Copy</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch />
                              <Label className="text-black text-sm">Share with Therapists</Label>
                            </div>
                            <div>
                              <Label className="text-black text-sm">Audience</Label>
                              <Select>
                                <SelectTrigger className="bg-white border-gray-300 text-black mt-1">
                                  <SelectValue placeholder="Who can listen" />
                                </SelectTrigger>
                                <SelectContent className="bg-white border-black">
                                  <SelectItem value="public">Public Community</SelectItem>
                                  <SelectItem value="supporters">Supporters Only</SelectItem>
                                  <SelectItem value="therapists">Therapists Only</SelectItem>
                                  <SelectItem value="private">Private (Me Only)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="live" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Live Voice Support Rooms</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { room: 'Shopping Addiction Support', participants: 12, status: 'Active', host: 'Dr. Sarah' },
                          { room: 'Body Positive Fashion Chat', participants: 8, status: 'Starting Soon', host: 'Maya K.' },
                          { room: 'Style Confidence Circle', participants: 15, status: 'Active', host: 'Alex R.' },
                          { room: 'Fashion Anxiety Relief', participants: 6, status: 'Active', host: 'Jordan M.' }
                        ].map((room, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded border">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-black">{room.room}</h4>
                              <Badge className={`${room.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {room.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">Hosted by {room.host}</p>
                            <p className="text-sm text-gray-600">{room.participants} participants</p>
                            <Button size="sm" className="bg-black text-white mt-2 w-full">
                              <Mic className="h-4 w-4 mr-2" />
                              Join Room
                            </Button>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Voice Chat Guidelines</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 rounded border border-blue-200">
                            <h4 className="font-medium text-black mb-1">🎤 Speaking Guidelines</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Wait for your turn to speak</li>
                              <li>• Keep sharing to 2-3 minutes</li>
                              <li>• Respect others' stories</li>
                            </ul>
                          </div>
                          <div className="p-3 bg-green-50 rounded border border-green-200">
                            <h4 className="font-medium text-black mb-1">💚 Support Guidelines</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Listen actively and empathetically</li>
                              <li>• Offer support, not solutions</li>
                              <li>• Share similar experiences kindly</li>
                            </ul>
                          </div>
                          <div className="p-3 bg-red-50 rounded border border-red-200">
                            <h4 className="font-medium text-black mb-1">🚫 Safety Rules</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• No recording conversations</li>
                              <li>• Report inappropriate behavior</li>
                              <li>• Exit if you feel uncomfortable</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="therapy" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Voice Therapy Sessions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { therapist: 'Dr. Emma Thompson', specialty: 'Fashion Psychology', available: 'Now', rating: 4.9 },
                          { therapist: 'Dr. Michael Chen', specialty: 'Body Image Therapy', available: '15 min', rating: 4.8 },
                          { therapist: 'Dr. Sofia Rodriguez', specialty: 'Style Confidence', available: '30 min', rating: 4.9 },
                          { therapist: 'Dr. James Wilson', specialty: 'Shopping Addiction', available: 'Tomorrow', rating: 4.7 }
                        ].map((therapist, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded border">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-black">{therapist.therapist}</h4>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                <span className="text-sm text-black">{therapist.rating}</span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600">{therapist.specialty}</p>
                            <p className="text-sm text-gray-600">Available: {therapist.available}</p>
                            <Button size="sm" className="bg-black text-white mt-2 w-full">
                              <Phone className="h-4 w-4 mr-2" />
                              Book Voice Session
                            </Button>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Voice Journal</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-gray-600">
                          Record daily voice reflections about your fashion journey and emotional growth.
                        </p>

                        <div className="space-y-3">
                          {[
                            { date: 'Today', duration: '3:45', mood: 'Confident', topic: 'Outfit Success' },
                            { date: 'Yesterday', duration: '2:12', mood: 'Frustrated', topic: 'Shopping Regret' },
                            { date: '2 days ago', duration: '4:33', mood: 'Hopeful', topic: 'Style Goals' }
                          ].map((entry, index) => (
                            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <div>
                                <p className="text-sm font-medium text-black">{entry.topic}</p>
                                <p className="text-xs text-gray-600">{entry.date} • {entry.duration} • {entry.mood}</p>
                              </div>
                              <Button size="sm" variant="outline" className="border-black text-black">
                                <Play className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>

                        <Button className="bg-black text-white w-full">
                          <Mic className="h-4 w-4 mr-2" />
                          Record Today's Entry
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Settings Modal */}
          <Dialog open={showSettingsModal} onOpenChange={setShowSettingsModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white border border-black">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Fashion Confessions Settings
                </DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="privacy" className="space-y-6">
                <TabsList className="grid w-full grid-cols-5 bg-gray-100">
                  <TabsTrigger value="privacy" className="text-black data-[state=active]:bg-white">Privacy</TabsTrigger>
                  <TabsTrigger value="notifications" className="text-black data-[state=active]:bg-white">Notifications</TabsTrigger>
                  <TabsTrigger value="content" className="text-black data-[state=active]:bg-white">Content</TabsTrigger>
                  <TabsTrigger value="community" className="text-black data-[state=active]:bg-white">Community</TabsTrigger>
                  <TabsTrigger value="account" className="text-black data-[state=active]:bg-white">Account</TabsTrigger>
                </TabsList>

                <TabsContent value="privacy" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Profile Privacy</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Default Anonymous Mode</Label>
                            <p className="text-sm text-gray-600">Post confessions anonymously by default</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Hide Location</Label>
                            <p className="text-sm text-gray-600">Don't show your city/region</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Hide Demographics</Label>
                            <p className="text-sm text-gray-600">Keep age and other details private</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Block Direct Messages</Label>
                            <p className="text-sm text-gray-600">Prevent private messages from users</p>
                          </div>
                          <Switch />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Content Privacy</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Searchable Confessions</Label>
                            <p className="text-sm text-gray-600">Allow your posts to appear in search</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Archive Old Posts</Label>
                            <p className="text-sm text-gray-600">Auto-hide posts older than 6 months</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Download My Data</Label>
                            <p className="text-sm text-gray-600">Export all your confessions and data</p>
                          </div>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            Download
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Delete Account</Label>
                            <p className="text-sm text-gray-600">Permanently remove your account</p>
                          </div>
                          <Button size="sm" variant="outline" className="border-red-500 text-red-500">
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Push Notifications</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">New Comments</Label>
                            <p className="text-sm text-gray-600">When someone comments on your confession</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Support Reactions</Label>
                            <p className="text-sm text-gray-600">When someone supports your story</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Direct Messages</Label>
                            <p className="text-sm text-gray-600">Private messages from other users</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Daily Check-ins</Label>
                            <p className="text-sm text-gray-600">Reminders for wellness check-ins</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Email Notifications</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Weekly Summary</Label>
                            <p className="text-sm text-gray-600">Summary of community activity</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Therapy Reminders</Label>
                            <p className="text-sm text-gray-600">Upcoming therapy sessions</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Trending Topics</Label>
                            <p className="text-sm text-gray-600">Popular confession categories</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Success Stories</Label>
                            <p className="text-sm text-gray-600">Inspiring recovery stories</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="content" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Content Preferences</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Show Trigger Warnings</Label>
                            <p className="text-sm text-gray-600">Display content warnings before sensitive posts</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Filter Explicit Content</Label>
                            <p className="text-sm text-gray-600">Hide posts with mature themes</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Auto-play Media</Label>
                            <p className="text-sm text-gray-600">Automatically play videos and audio</p>
                          </div>
                          <Switch />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Default View Mode</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black mt-2">
                              <SelectValue placeholder="Select view mode" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="detailed">Detailed View</SelectItem>
                              <SelectItem value="compact">Compact View</SelectItem>
                              <SelectItem value="grid">Grid View</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Language & Accessibility</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Language</Label>
                          <Select>
                            <SelectTrigger className="bg-white border-gray-300 text-black mt-2">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-black">
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Español</SelectItem>
                              <SelectItem value="fr">Français</SelectItem>
                              <SelectItem value="de">Deutsch</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">High Contrast Mode</Label>
                            <p className="text-sm text-gray-600">Improve readability with high contrast</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Large Text</Label>
                            <p className="text-sm text-gray-600">Increase font size for better readability</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Screen Reader Support</Label>
                            <p className="text-sm text-gray-600">Enhanced accessibility features</p>
                          </div>
                          <Switch />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="community" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Interaction Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Allow Comments</Label>
                            <p className="text-sm text-gray-600">Let others comment on your confessions</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Allow Sharing</Label>
                            <p className="text-sm text-gray-600">Enable sharing of your posts</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Enable Mentorship</Label>
                            <p className="text-sm text-gray-600">Allow experienced users to mentor you</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Join Support Groups</Label>
                            <p className="text-sm text-gray-600">Participate in themed support groups</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Moderation Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Auto-Report Harassment</Label>
                            <p className="text-sm text-gray-600">Automatically report abusive content</p>
                          </div>
                          <Switch defaultChecked />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Require Comment Approval</Label>
                            <p className="text-sm text-gray-600">Review comments before they appear</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Block New Accounts</Label>
                            <p className="text-sm text-gray-600">Prevent interactions from accounts less than 30 days old</p>
                          </div>
                          <Switch />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black font-medium">Keywords Filter</Label>
                            <p className="text-sm text-gray-600">Block comments containing specific words</p>
                          </div>
                          <Button size="sm" variant="outline" className="border-black text-black">
                            Manage
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="account" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Account Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black font-medium">Display Name</Label>
                          <Input
                            placeholder="Your display name"
                            className="bg-white border-gray-300 text-black mt-1"
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Bio</Label>
                          <Textarea
                            placeholder="Tell the community about yourself..."
                            className="bg-white border-gray-300 text-black mt-1"
                            rows={3}
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Location</Label>
                          <Input
                            placeholder="City, Country"
                            className="bg-white border-gray-300 text-black mt-1"
                          />
                        </div>

                        <div>
                          <Label className="text-black font-medium">Fashion Style</Label>
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {['Minimalist', 'Maximalist', 'Vintage', 'Streetwear', 'Luxury', 'Boho'].map((style) => (
                              <button
                                key={style}
                                className="p-2 text-xs rounded border bg-white text-black border-gray-300"
                              >
                                {style}
                              </button>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Account Statistics</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-gray-50 rounded">
                            <div className="text-2xl font-bold text-black">23</div>
                            <div className="text-xs text-gray-600">Confessions Shared</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded">
                            <div className="text-2xl font-bold text-black">156</div>
                            <div className="text-xs text-gray-600">Support Given</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded">
                            <div className="text-2xl font-bold text-black">4.8</div>
                            <div className="text-xs text-gray-600">Helpfulness Score</div>
                          </div>
                          <div className="text-center p-3 bg-gray-50 rounded">
                            <div className="text-2xl font-bold text-black">67</div>
                            <div className="text-xs text-gray-600">Days Active</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-black text-sm">Community Level</span>
                            <span className="text-black font-medium">Supporter</span>
                          </div>
                          <Progress value={78} className="h-2" />
                          <p className="text-xs text-gray-600">78% to next level (Mentor)</p>
                        </div>

                        <div>
                          <Label className="text-black font-medium">Badges Earned</Label>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge className="bg-blue-100 text-blue-700">First Confession</Badge>
                            <Badge className="bg-green-100 text-green-700">Supportive Friend</Badge>
                            <Badge className="bg-purple-100 text-purple-700">Courage Builder</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button variant="outline" onClick={() => setShowSettingsModal(false)} className="border-black text-black">
                      Cancel
                    </Button>
                    <Button className="bg-black text-white">
                      Save Settings
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}