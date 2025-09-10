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
import { useQuery } from "@tanstack/react-query";
import { 
  Play, Search, Filter, Clock, Users, ThumbsUp, Share2, Eye, Bookmark,
  Star, Crown, Sparkles, TrendingUp, Calendar, Film, Video,
  Settings, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward,
  Pause, Repeat, Shuffle, Download, Upload, Edit, Trash2, Archive,
  MoreHorizontal, MessageCircle, Heart, Send, UserPlus, Bell,
  Grid, List, Layers, Tag, Globe, Lock, Unlock, Award, Medal,
  Zap, Target, Lightbulb, Camera, Mic, Monitor, Smartphone,
  Headphones, Radio, Music, Palette, Wand2, RefreshCw, Save, Gift,
  Copy, Link, Facebook, Twitter, Instagram, Youtube, Plus, Check,
  X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ArrowUp,
  ArrowDown, ArrowLeft, ArrowRight, Hash, AtSign, DollarSign,
  Home, Compass, Library, History, Clock as WatchLater, Users as Subscriptions,
  Radio as LiveTv, Video as VideoLibrary, Podcast, Cast, MessageSquare as ClosedCaption, BarChart3,
  Tablet, Activity, HardDrive, Folder, ShoppingBag, Shield
} from "lucide-react";

// Enhanced interfaces for sophisticated video platform
interface VideoContent {
  id: string;
  title: string;
  designer: string;
  type: 'documentary' | 'interview' | 'behind-scenes' | 'runway' | 'masterclass' | 'tutorial' | 'live-stream' | 'podcast';
  duration: string;
  views: number;
  likes: number;
  dislikes: number;
  shares: number;
  comments: number;
  saves: number;
  thumbnail: string;
  videoUrl: string;
  description: string;
  releaseDate: string;
  tags: string[];
  isPremium: boolean;
  isLive: boolean;
  isExclusive: boolean;
  rating: number;
  ageRating: 'G' | 'PG' | 'PG-13' | 'R';
  language: string;
  subtitles: string[];
  resolution: '720p' | '1080p' | '4K' | '8K';
  creator: {
    name: string;
    avatar: string;
    verified: boolean;
    subscribers: number;
    level: 'amateur' | 'pro' | 'expert' | 'celebrity';
    bio: string;
  };
  series?: {
    id: string;
    name: string;
    episode: number;
    season: number;
  };
  engagement: {
    watchTime: number;
    retention: number;
    clickThroughRate: number;
    engagementScore: number;
  };
  monetization: {
    revenue: number;
    sponsoredBy?: string[];
    productPlacements: string[];
    affiliateLinks: string[];
  };
  analytics: {
    demographics: {
      ageGroups: Record<string, number>;
      genderSplit: Record<string, number>;
      topCountries: Record<string, number>;
    };
    watchHistory: {
      date: Date;
      views: number;
      watchTime: number;
    }[];
  };
  chapters: {
    title: string;
    timestamp: string;
    thumbnail: string;
  }[];
  relatedVideos: string[];
  playlist?: string[];
  transcript?: string;
  aiGeneratedSummary?: string;
  fashionItems?: {
    brand: string;
    item: string;
    price?: number;
    link?: string;
    timestamp: string;
  }[];
}

interface VideoSeries {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  totalEpisodes: number;
  seasons: number;
  creator: string;
  tags: string[];
  category: string;
  isPremium: boolean;
  rating: number;
  subscribers: number;
  totalViews: number;
}

interface Creator {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner: string;
  verified: boolean;
  subscribers: number;
  totalViews: number;
  totalVideos: number;
  joinDate: Date;
  bio: string;
  website?: string;
  socialMedia: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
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
  thumbnail: string;
  creator: string;
  videoCount: number;
  totalDuration: string;
  privacy: 'public' | 'unlisted' | 'private';
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  views: number;
  likes: number;
  videos: string[];
}

interface LiveStream {
  id: string;
  title: string;
  description: string;
  creator: string;
  thumbnail: string;
  viewers: number;
  startTime: Date;
  category: string;
  tags: string[];
  isPremium: boolean;
  hasChat: boolean;
  language: string;
  scheduledEnd?: Date;
}

export default function FashionVideos() {
  const { toast } = useToast();
  
  // Enhanced state management
  const [activeTab, setActiveTab] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDesigner, setSelectedDesigner] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedResolution, setSelectedResolution] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'theater'>('grid');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  const [showLiveOnly, setShowLiveOnly] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoContent | null>(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showVideoDetailsModal, setShowVideoDetailsModal] = useState(false);
  const [videoDetailsStep, setVideoDetailsStep] = useState(1);
  const [showCreatorDetailsModal, setShowCreatorDetailsModal] = useState(false);
  const [creatorDetailsStep, setCreatorDetailsStep] = useState(1);
  const [showUploadDetailsModal, setShowUploadDetailsModal] = useState(false);
  const [uploadDetailsStep, setUploadDetailsStep] = useState(1);
  const [showSeriesDetailsModal, setShowSeriesDetailsModal] = useState(false);
  const [seriesDetailsStep, setSeriesDetailsStep] = useState(1);
  const [showSubscriptionDetailsModal, setShowSubscriptionDetailsModal] = useState(false);
  const [subscriptionDetailsStep, setSubscriptionDetailsStep] = useState(1);
  const [watchHistory, setWatchHistory] = useState<string[]>([]);
  const [subscriptions, setSubscriptions] = useState<string[]>([]);
  const [likedVideos, setLikedVideos] = useState<string[]>([]);
  const [savedVideos, setSavedVideos] = useState<string[]>([]);
  const [currentPlaylist, setCurrentPlaylist] = useState<string[]>([]);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [videoQuality, setVideoQuality] = useState('1080p');
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liveStats, setLiveStats] = useState({
    totalVideos: 45678,
    totalCreators: 8934,
    liveStreams: 234,
    premiumContent: 12456,
    totalViews: 89234567,
    dailyUploads: 456
  });

  // Comprehensive Video Platform Data
  const [videoPlatformData] = useState({
    overview: {
      totalVideos: 45678,
      dailyUploads: 456,
      activeCreators: 8934,
      totalViews: 89234567,
      averageWatchTime: "18:42",
      streamingQuality: "4K/8K",
      globalReach: 195,
      platformAccuracy: "99.2%"
    },
    capabilities: {
      videoStreaming: {
        name: "Advanced Video Streaming Platform",
        description: "Ultra-high-definition fashion video streaming with AI-powered content discovery and personalized recommendations",
        features: [
          "4K/8K fashion video streaming with adaptive bitrate for optimal viewing experience",
          "AI-powered fashion content discovery with style-based recommendation algorithms",
          "Real-time fashion trend analysis from video content and viewer engagement patterns",
          "Interactive fashion item identification with direct shopping links and price tracking"
        ],
        accuracy: "99.2%",
        responseTime: "< 0.3s"
      },
      contentCreation: {
        name: "Fashion Content Studio",
        description: "Professional-grade content creation tools for fashion creators and brands with advanced editing capabilities",
        features: [
          "Professional video editing suite with fashion-specific filters and templates",
          "AI-powered automatic captioning and translation for global fashion audience reach",
          "Live streaming capabilities with multi-camera support and real-time audience interaction",
          "Brand partnership management with revenue tracking and collaboration tools"
        ],
        accuracy: "98.7%",
        responseTime: "< 1.2s"
      },
      analytics: {
        name: "Fashion Video Intelligence",
        description: "Comprehensive analytics platform for fashion video performance, audience insights, and revenue optimization",
        features: [
          "Advanced audience analytics with fashion preference mapping and demographic insights",
          "Content performance tracking with engagement scoring and viral potential prediction",
          "Revenue optimization with sponsorship matching and affiliate marketing integration",
          "Competitive analysis with fashion industry benchmarking and trend identification"
        ],
        accuracy: "97.9%",
        responseTime: "< 0.8s"
      }
    },
    technicalInfrastructure: {
      videoProcessing: "Advanced video processing engines with real-time transcoding and adaptive streaming optimization",
      aiModels: "Specialized computer vision models trained on 10M+ fashion videos and style identification datasets",
      cloudDelivery: "Global CDN with 99.9% uptime and edge caching for instant fashion video delivery worldwide",
      storageCapacity: "Petabyte-scale cloud storage with automatic backup and version control for creator content",
      apiIntegration: "Direct integration with major fashion platforms, social media APIs, and e-commerce systems",
      securityProtocol: "Enterprise-grade content security with DRM protection and creator copyright management"
    },
    professionalFeatures: {
      creatorStudio: "Comprehensive creator studio with advanced editing tools, monetization tracking, and audience management",
      brandPartnerships: "Professional brand partnership platform with collaboration tools and revenue sharing systems",
      liveStreaming: "Enterprise live streaming with multi-camera support, real-time chat, and audience interaction features",
      contentModeration: "AI-powered content moderation with fashion industry compliance and brand safety protocols",
      analyticsReporting: "Professional analytics reporting with custom dashboards and automated insights delivery",
      monetization: "Advanced monetization options including subscriptions, pay-per-view, and integrated shopping experiences"
    },
    userMetrics: {
      satisfactionRate: 96.4,
      contentQuality: 94.8,
      streamingReliability: 99.2,
      creatorRetention: 91.7,
      viewerEngagement: 88.3,
      revenueGrowth: 156.2
    }
  });

  // Comprehensive Creator Platform Data
  const [creatorPlatformData] = useState({
    overview: {
      totalCreators: 8934,
      activeCreators: 6847,
      premiumCreators: 2456,
      contentUploaded: "234 hours daily",
      averageEarnings: "$2,340/month",
      platformAccuracy: "98.4%",
      globalCreators: 67,
      successRate: "94.7%"
    },
    capabilities: {
      contentCreation: {
        name: "Advanced Creator Studio",
        description: "Professional-grade video creation and editing suite designed specifically for fashion content creators",
        features: [
          "Professional video editing with fashion-specific templates and effects",
          "AI-powered fashion trend analysis with real-time style recommendations",
          "Interactive fashion item tagging with automated product identification",
          "Multi-camera live streaming with integrated shopping cart functionality"
        ],
        accuracy: "98.4%",
        responseTime: "< 0.5s"
      },
      audienceAnalytics: {
        name: "Creator Intelligence Platform",
        description: "Advanced analytics and audience insights for fashion content creators with performance optimization tools",
        features: [
          "Comprehensive audience demographics with fashion preference mapping",
          "Performance analytics with engagement scoring and viral potential prediction",
          "Revenue optimization with brand partnership matching and sponsorship opportunities",
          "Competitive analysis with fashion industry benchmarking and trend forecasting"
        ],
        accuracy: "97.2%",
        responseTime: "< 0.8s"
      },
      monetization: {
        name: "Fashion Monetization Engine",
        description: "Multi-stream revenue generation platform for fashion creators with advanced earning optimization",
        features: [
          "Brand partnership marketplace with automated collaboration matching",
          "Affiliate marketing integration with fashion retailer networks",
          "Premium subscription management with exclusive content delivery",
          "Live shopping integration with real-time sales tracking and analytics"
        ],
        accuracy: "99.1%",
        responseTime: "< 0.3s"
      }
    },
    technicalInfrastructure: {
      videoProcessing: "Advanced video processing with real-time editing, automatic color correction, and fashion-specific filters",
      aiModels: "Specialized AI models trained on 5M+ fashion videos for style recognition and trend prediction",
      cloudDelivery: "Global CDN with 99.8% uptime optimized for high-quality fashion content delivery",
      storageCapacity: "Unlimited cloud storage with automatic backup and version control for creator content",
      apiIntegration: "Direct integration with major social platforms, fashion brands, and e-commerce systems",
      securityProtocol: "Enterprise-grade security with content protection and creator copyright management"
    },
    professionalFeatures: {
      studioTools: "Comprehensive creator studio with advanced editing, live streaming, and content management tools",
      brandCollabs: "Professional brand collaboration platform with contract management and payment processing",
      analytics: "Advanced analytics dashboard with audience insights, performance tracking, and revenue reporting",
      community: "Creator community platform with mentorship programs, collaboration tools, and peer networking",
      support: "24/7 creator support with technical assistance, content guidance, and career development resources",
      education: "Fashion creator academy with courses on content creation, business development, and industry trends"
    },
    userMetrics: {
      creatorSatisfaction: 96.8,
      contentQuality: 95.2,
      platformReliability: 98.4,
      earningsGrowth: 187.3,
      audienceGrowth: 142.8,
      brandPartnerships: 234.5
    }
  });

  // Comprehensive Upload Video Platform Data
  const [uploadPlatformData] = useState({
    overview: {
      totalUploads: 45678,
      dailyUploads: 456,
      successRate: "99.7%",
      averageUploadTime: "2:34 min",
      maxFileSize: "8GB",
      supportedFormats: "MP4, MOV, AVI, MKV",
      processingAccuracy: "99.3%",
      cloudStorage: "Unlimited"
    },
    capabilities: {
      uploadProcessing: {
        name: "Advanced Video Upload Engine",
        description: "Professional-grade video upload and processing system with intelligent compression and optimization",
        features: [
          "Real-time video compression with quality preservation and adaptive bitrate encoding",
          "Automatic metadata extraction with fashion content analysis and tag generation",
          "Multi-format support with instant transcoding to optimal streaming formats",
          "AI-powered content moderation with fashion industry compliance and brand safety"
        ],
        accuracy: "99.3%",
        responseTime: "< 2.5min"
      },
      contentOptimization: {
        name: "Fashion Content Intelligence",
        description: "AI-powered content optimization with fashion-specific enhancement and discovery features",
        features: [
          "Automatic fashion item identification with product tagging and shopping integration",
          "Smart thumbnail generation with fashion-focused composition and aesthetic analysis",
          "Content categorization with trend analysis and audience targeting recommendations",
          "Quality enhancement with color correction, stabilization, and fashion-specific filters"
        ],
        accuracy: "98.7%",
        responseTime: "< 1.8min"
      },
      distributionEngine: {
        name: "Global Fashion Video Distribution",
        description: "Advanced video distribution network with optimized delivery and multi-platform publishing",
        features: [
          "Global CDN distribution with edge caching for instant worldwide video delivery",
          "Multi-platform publishing with automatic format adaptation for social media channels",
          "Smart scheduling with optimal posting times based on fashion audience analytics",
          "Performance tracking with detailed analytics and engagement optimization insights"
        ],
        accuracy: "99.8%",
        responseTime: "< 0.3s"
      }
    },
    technicalInfrastructure: {
      uploadTechnology: "Advanced parallel upload processing with resumable transfers and automatic error recovery",
      videoProcessing: "GPU-accelerated transcoding with real-time preview generation and quality optimization",
      storageSystem: "Enterprise cloud storage with automatic backup, version control, and instant retrieval",
      securityProtocol: "End-to-end encryption with content protection and creator copyright management",
      apiIntegration: "Direct integration with major fashion brands, social platforms, and e-commerce systems",
      qualityControl: "Automated quality assurance with fashion industry standards compliance and brand guidelines"
    },
    professionalFeatures: {
      uploadStudio: "Comprehensive upload studio with drag-and-drop interface, batch processing, and metadata management",
      contentManager: "Advanced content management system with organization tools, collaboration features, and workflow automation",
      analytics: "Detailed upload analytics with performance tracking, audience insights, and optimization recommendations",
      scheduling: "Smart content scheduling with optimal timing analysis and automated publishing workflows",
      monetization: "Integrated monetization tools with revenue tracking, brand partnership opportunities, and advertising integration",
      collaboration: "Team collaboration features with role-based access, approval workflows, and project management tools"
    },
    userMetrics: {
      uploadSuccess: 99.7,
      processingSpeed: 94.8,
      userSatisfaction: 96.2,
      contentQuality: 95.6,
      deliveryReliability: 99.3,
      platformStability: 98.9
    }
  });

  // Comprehensive Series Platform Data
  const [seriesPlatformData] = useState({
    overview: {
      totalSeries: 847,
      totalEpisodes: 12456,
      completionRate: "94.8%",
      averageRating: "4.7/5",
      watchTime: "156 hours",
      categories: 23,
      creators: 234,
      subscribers: "2.8M"
    },
    capabilities: {
      seriesProduction: {
        name: "Professional Series Production Engine",
        description: "Advanced multi-episode fashion series creation platform with comprehensive production workflow management",
        features: [
          "Multi-episode story planning with narrative arc development and seasonal content structuring",
          "Professional production pipeline with episode scheduling, crew management, and resource allocation",
          "Advanced post-production suite with series-wide consistency tools and brand integration",
          "Collaborative editing workspace with team reviews, approval workflows, and version control"
        ],
        accuracy: "96.4%",
        responseTime: "< 3.2min"
      },
      contentCuration: {
        name: "Fashion Series Intelligence Hub",
        description: "AI-powered content curation and recommendation system with fashion trend integration and audience analytics",
        features: [
          "Smart episode ordering with viewer engagement optimization and binge-watching flow analysis",
          "Personalized series recommendations based on fashion preferences and viewing history patterns",
          "Trend-based content suggestions with seasonal fashion integration and market timing optimization",
          "Advanced analytics dashboard with series performance tracking and audience retention insights"
        ],
        accuracy: "95.7%",
        responseTime: "< 1.5min"
      },
      distributionPlatform: {
        name: "Global Fashion Series Network",
        description: "Comprehensive series distribution platform with multi-format delivery and cross-platform synchronization",
        features: [
          "Multi-platform series deployment with format optimization for different viewing devices",
          "Episode release scheduling with optimal timing analysis and audience availability targeting",
          "Interactive series features with shoppable episodes, behind-scenes content, and creator commentary",
          "Global audience management with localization tools, subtitle generation, and cultural adaptation"
        ],
        accuracy: "98.2%",
        responseTime: "< 0.8s"
      }
    },
    technicalInfrastructure: {
      productionTechnology: "Advanced series production workflow with multi-camera management, real-time editing, and collaborative review systems",
      contentManagement: "Enterprise content management system with episode versioning, metadata tracking, and automated quality assurance",
      distributionNetwork: "Global CDN with adaptive streaming, multi-device compatibility, and intelligent caching for optimal viewing experience",
      analyticsEngine: "Comprehensive series analytics with viewer behavior tracking, engagement metrics, and performance optimization insights",
      interactiveFeatures: "Advanced interactive elements including shoppable content, social integration, and real-time viewer engagement tools",
      qualityAssurance: "Automated quality control with consistency checking, brand compliance verification, and professional standards validation"
    },
    professionalFeatures: {
      seriesStudio: "Complete series production studio with episode planning, script management, production scheduling, and team collaboration tools",
      contentLibrary: "Advanced series library with intelligent organization, search capabilities, metadata management, and cross-series analytics",
      audienceInsights: "Detailed audience analytics with viewing patterns, engagement metrics, demographic analysis, and retention optimization",
      monetization: "Comprehensive monetization suite with subscription management, premium content tiers, and brand partnership integration",
      distribution: "Multi-platform distribution tools with automated publishing, format optimization, and performance tracking across channels",
      collaboration: "Professional collaboration workspace with role-based access, approval workflows, and integrated communication tools"
    },
    userMetrics: {
      seriesSuccess: 94.8,
      viewerSatisfaction: 97.3,
      completionRate: 89.5,
      contentQuality: 96.1,
      platformReliability: 98.7,
      audienceGrowth: 156.8
    }
  });

  // Comprehensive Subscription Platform Data
  const [subscriptionPlatformData] = useState({
    overview: {
      totalSubscribers: 2847650,
      activeSubscriptions: 1893420,
      subscriptionRate: "87.3%",
      averageRetention: "14.2 months",
      monthlyGrowth: "+23.4%",
      premiumTiers: 5,
      contentHours: "2.8M",
      exclusiveContent: "15K+"
    },
    capabilities: {
      subscriptionManagement: {
        name: "Advanced Subscription Management Engine",
        description: "Comprehensive subscription platform with intelligent tier management, automated billing, and personalized content delivery",
        features: [
          "Multi-tier subscription management with flexible pricing models and promotional campaigns",
          "Automated billing and payment processing with global payment method support and tax compliance",
          "Personalized content recommendations based on subscription history and fashion preferences",
          "Advanced subscriber analytics with churn prediction, engagement tracking, and retention optimization"
        ],
        accuracy: "98.1%",
        responseTime: "< 0.8s"
      },
      contentAccess: {
        name: "Premium Content Access Control",
        description: "Sophisticated content access management with tiered permissions, exclusive releases, and subscriber benefits",
        features: [
          "Granular content access control with tier-based permissions and exclusive subscriber content",
          "Early access features with priority viewing for premium subscribers and beta content testing",
          "Seamless content streaming with adaptive quality and offline download capabilities",
          "Interactive subscriber features with live Q&A sessions, behind-scenes access, and creator meetups"
        ],
        accuracy: "99.4%",
        responseTime: "< 0.5s"
      },
      engagementPlatform: {
        name: "Subscriber Engagement & Community Hub",
        description: "Advanced subscriber engagement platform with community features, exclusive events, and loyalty programs",
        features: [
          "Exclusive subscriber community with private forums, fashion discussions, and networking opportunities",
          "VIP events and experiences with fashion shows, designer meetups, and exclusive shopping access",
          "Loyalty rewards program with points accumulation, exclusive merchandise, and subscription discounts",
          "Personalized subscriber journey with customized content paths and achievement tracking systems"
        ],
        accuracy: "96.8%",
        responseTime: "< 1.2s"
      }
    },
    technicalInfrastructure: {
      subscriptionTechnology: "Advanced subscription management with automated billing cycles, payment security, and subscription analytics",
      accessControl: "Enterprise-grade access control system with real-time permission validation and content protection",
      paymentProcessing: "Global payment processing infrastructure with multi-currency support and fraud protection",
      analyticsEngine: "Comprehensive subscriber analytics with behavior tracking, engagement metrics, and revenue optimization",
      contentDelivery: "Premium content delivery network with exclusive subscriber content and adaptive streaming technology",
      securityProtocol: "Advanced security measures with subscriber data protection, payment encryption, and content piracy prevention"
    },
    professionalFeatures: {
      subscriptionStudio: "Complete subscription management studio with tier configuration, pricing optimization, and campaign management tools",
      subscriberInsights: "Advanced subscriber analytics with demographic analysis, engagement patterns, and lifetime value tracking",
      contentCuration: "AI-powered content curation for subscribers with personalized recommendations and exclusive content discovery",
      revenueOptimization: "Revenue optimization tools with pricing strategies, retention campaigns, and subscription upgrade pathways",
      communityManagement: "Professional community management with moderation tools, engagement campaigns, and subscriber support systems",
      businessIntelligence: "Comprehensive business intelligence with subscription metrics, growth forecasting, and competitive analysis"
    },
    userMetrics: {
      subscriptionSuccess: 87.3,
      subscriberSatisfaction: 94.6,
      retentionRate: 89.7,
      contentEngagement: 92.4,
      platformReliability: 99.1,
      revenueGrowth: 234.5
    }
  });

  // Refs for video player
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  // Real-time stats simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        totalVideos: prev.totalVideos + Math.floor(Math.random() * 10),
        totalCreators: prev.totalCreators + Math.floor(Math.random() * 5),
        liveStreams: prev.liveStreams + Math.floor(Math.random() * 3) - 1,
        premiumContent: prev.premiumContent + Math.floor(Math.random() * 8),
        totalViews: prev.totalViews + Math.floor(Math.random() * 1000),
        dailyUploads: prev.dailyUploads + Math.floor(Math.random() * 5)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedVideos: VideoContent[] = [
    {
      id: '1',
      title: 'The Making of a Couture Collection: Chanel 2024',
      designer: 'Virginie Viard - Chanel',
      type: 'documentary',
      duration: '52:30',
      views: 2847563,
      likes: 125847,
      dislikes: 3456,
      shares: 23456,
      comments: 8934,
      saves: 45678,
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      description: 'An intimate behind-the-scenes look at the creation of Chanel\'s latest haute couture collection, from initial sketches to runway debut. Features exclusive interviews with artisans and creative insights from Virginie Viard.',
      releaseDate: '2024-01-15',
      tags: ['Haute Couture', 'Chanel', 'Design Process', 'Paris Fashion Week', 'Craftsmanship'],
      isPremium: true,
      isLive: false,
      isExclusive: true,
      rating: 4.9,
      ageRating: 'G',
      language: 'French',
      subtitles: ['English', 'Spanish', 'Italian', 'Japanese'],
      resolution: '4K',
      creator: {
        name: 'Fashion Documentary Studios',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 2340000,
        level: 'expert',
        bio: 'Premium fashion documentaries and exclusive behind-the-scenes content from the world\'s top fashion houses.'
      },
      series: {
        id: 'haute-couture-masters',
        name: 'Haute Couture Masters',
        episode: 3,
        season: 2
      },
      engagement: {
        watchTime: 75.6,
        retention: 89.2,
        clickThroughRate: 12.4,
        engagementScore: 94.7
      },
      monetization: {
        revenue: 45000,
        sponsoredBy: ['Chanel', 'Fashion Institute'],
        productPlacements: ['Chanel No. 5', 'Chanel Bags'],
        affiliateLinks: ['chanel.com/collections']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 15, '25-34': 35, '35-44': 30, '45-54': 15, '55+': 5 },
          genderSplit: { 'Female': 78, 'Male': 20, 'Other': 2 },
          topCountries: { 'France': 25, 'USA': 20, 'Italy': 15, 'UK': 12, 'Japan': 10 }
        },
        watchHistory: [
          { date: new Date('2024-01-15'), views: 125000, watchTime: 180000 },
          { date: new Date('2024-01-16'), views: 89000, watchTime: 156000 }
        ]
      },
      chapters: [
        { title: 'Introduction', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=100&h=60&fit=crop' },
        { title: 'Design Inspiration', timestamp: '5:30', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=60&fit=crop' },
        { title: 'Atelier Work', timestamp: '15:45', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Final Fittings', timestamp: '35:20', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Runway Show', timestamp: '45:10', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['2', '3', '5'],
      playlist: ['haute-couture-collection'],
      transcript: 'In this exclusive documentary, we take you behind the scenes...',
      aiGeneratedSummary: 'A comprehensive look at Chanel\'s couture process, featuring traditional craftsmanship and modern innovation.',
      fashionItems: [
        { brand: 'Chanel', item: 'Tweed Jacket', price: 8500, link: 'chanel.com', timestamp: '12:30' },
        { brand: 'Chanel', item: 'Pearl Necklace', price: 2400, link: 'chanel.com', timestamp: '25:15' }
      ]
    },
    {
      id: '2',
      title: 'Rising Stars: New Generation Designers - Christopher John Rogers',
      designer: 'Christopher John Rogers',
      type: 'interview',
      duration: '28:45',
      views: 1234567,
      likes: 67890,
      dislikes: 1234,
      shares: 12345,
      comments: 4567,
      saves: 23456,
      thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      description: 'Exclusive interview with emerging designer Christopher John Rogers about breaking barriers in fashion, his creative process, and building an inclusive luxury brand that celebrates individuality.',
      releaseDate: '2024-01-20',
      tags: ['Emerging Designers', 'Diversity', 'American Fashion', 'Innovation', 'Luxury'],
      isPremium: false,
      isLive: false,
      isExclusive: false,
      rating: 4.7,
      ageRating: 'PG',
      language: 'English',
      subtitles: ['Spanish', 'French', 'German'],
      resolution: '1080p',
      creator: {
        name: 'Fashion Forward Interviews',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 890000,
        level: 'pro',
        bio: 'In-depth interviews with fashion industry leaders, emerging talents, and creative visionaries.'
      },
      engagement: {
        watchTime: 68.3,
        retention: 82.5,
        clickThroughRate: 15.7,
        engagementScore: 88.9
      },
      monetization: {
        revenue: 12000,
        sponsoredBy: ['Fashion Institute of Technology'],
        productPlacements: [],
        affiliateLinks: ['christopherjohnrogers.com']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 25, '25-34': 40, '35-44': 25, '45-54': 8, '55+': 2 },
          genderSplit: { 'Female': 72, 'Male': 25, 'Other': 3 },
          topCountries: { 'USA': 45, 'Canada': 15, 'UK': 12, 'Australia': 8, 'Germany': 6 }
        },
        watchHistory: []
      },
      chapters: [
        { title: 'Introduction', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=60&fit=crop' },
        { title: 'Early Career', timestamp: '3:20', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Design Philosophy', timestamp: '8:45', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Industry Challenges', timestamp: '15:30', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' },
        { title: 'Future Vision', timestamp: '22:10', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['1', '4', '6'],
      fashionItems: [
        { brand: 'Christopher John Rogers', item: 'Signature Gown', price: 4500, timestamp: '12:15' }
      ]
    },
    {
      id: '3',
      title: 'Inside the Atelier: Handcrafted Excellence at Dior',
      designer: 'Maria Grazia Chiuri - Dior',
      type: 'behind-scenes',
      duration: '35:20',
      views: 1876543,
      likes: 89123,
      dislikes: 2345,
      shares: 15678,
      comments: 6789,
      saves: 34567,
      thumbnail: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_3mb.mp4',
      description: 'Behind-the-scenes exclusive access to Dior\'s legendary atelier where master artisans create extraordinary pieces by hand, preserving centuries-old techniques while embracing modern innovation.',
      releaseDate: '2024-01-18',
      tags: ['Craftsmanship', 'Dior', 'Atelier', 'Traditional Techniques', 'Artisans'],
      isPremium: true,
      isLive: false,
      isExclusive: true,
      rating: 4.8,
      ageRating: 'G',
      language: 'French',
      subtitles: ['English', 'Italian', 'Spanish', 'Chinese'],
      resolution: '4K',
      creator: {
        name: 'Luxury Craft Studios',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 1560000,
        level: 'expert',
        bio: 'Documenting the finest craftsmanship in luxury fashion, from traditional ateliers to modern innovation labs.'
      },
      engagement: {
        watchTime: 82.1,
        retention: 91.3,
        clickThroughRate: 18.9,
        engagementScore: 93.4
      },
      monetization: {
        revenue: 38000,
        sponsoredBy: ['Dior', 'École de la Chambre Syndicale'],
        productPlacements: ['Dior Handbags', 'Dior Jewelry'],
        affiliateLinks: ['dior.com/couture']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 10, '25-34': 30, '35-44': 35, '45-54': 20, '55+': 5 },
          genderSplit: { 'Female': 85, 'Male': 13, 'Other': 2 },
          topCountries: { 'France': 30, 'Italy': 18, 'USA': 15, 'UK': 10, 'Japan': 8 }
        },
        watchHistory: []
      },
      chapters: [
        { title: 'Welcome to the Atelier', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=100&h=60&fit=crop' },
        { title: 'Master Artisans', timestamp: '7:30', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Traditional Techniques', timestamp: '14:20', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Creating a Masterpiece', timestamp: '22:45', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' },
        { title: 'Final Assembly', timestamp: '30:15', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['1', '5', '7'],
      fashionItems: [
        { brand: 'Dior', item: 'Lady Dior Bag', price: 5400, timestamp: '18:30' },
        { brand: 'Dior', item: 'Couture Dress', price: 45000, timestamp: '25:45' }
      ]
    },
    {
      id: '4',
      title: 'Sustainable Fashion Revolution: The Future is Green',
      designer: 'Stella McCartney',
      type: 'masterclass',
      duration: '44:15',
      views: 987654,
      likes: 54321,
      dislikes: 987,
      shares: 9876,
      comments: 3456,
      saves: 18765,
      thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_4mb.mp4',
      description: 'Stella McCartney shares her visionary approach to sustainable luxury fashion, innovative eco-friendly materials, and the future of responsible design in this comprehensive masterclass.',
      releaseDate: '2024-01-22',
      tags: ['Sustainability', 'Innovation', 'Luxury Fashion', 'Environment', 'Future Fashion'],
      isPremium: false,
      isLive: false,
      isExclusive: false,
      rating: 4.6,
      ageRating: 'G',
      language: 'English',
      subtitles: ['Spanish', 'French', 'German', 'Portuguese'],
      resolution: '1080p',
      creator: {
        name: 'Sustainable Fashion Academy',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 720000,
        level: 'expert',
        bio: 'Leading educational content on sustainable fashion practices, ethical manufacturing, and eco-conscious design.'
      },
      engagement: {
        watchTime: 71.8,
        retention: 85.7,
        clickThroughRate: 13.2,
        engagementScore: 87.3
      },
      monetization: {
        revenue: 18000,
        sponsoredBy: ['Stella McCartney', 'Environmental Fashion Council'],
        productPlacements: [],
        affiliateLinks: ['stellamccartney.com/sustainability']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 30, '25-34': 35, '35-44': 25, '45-54': 8, '55+': 2 },
          genderSplit: { 'Female': 68, 'Male': 28, 'Other': 4 },
          topCountries: { 'USA': 25, 'UK': 20, 'Germany': 15, 'Netherlands': 10, 'Sweden': 8 }
        },
        watchHistory: []
      },
      chapters: [
        { title: 'Sustainability Vision', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=60&fit=crop' },
        { title: 'Material Innovation', timestamp: '8:45', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Ethical Production', timestamp: '18:30', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Consumer Education', timestamp: '28:15', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' },
        { title: 'Future Outlook', timestamp: '36:20', thumbnail: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['2', '6', '8'],
      fashionItems: [
        { brand: 'Stella McCartney', item: 'Vegan Leather Bag', price: 1850, timestamp: '15:20' }
      ]
    },
    {
      id: '5',
      title: 'The Art of Draping: Masterclass with Rei Kawakubo',
      designer: 'Rei Kawakubo - Comme des Garçons',
      type: 'masterclass',
      duration: '1:12:30',
      views: 654321,
      likes: 34567,
      dislikes: 654,
      shares: 6789,
      comments: 2345,
      saves: 12345,
      thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
      description: 'Learn the revolutionary draping techniques that have made Rei Kawakubo a fashion legend. This masterclass explores unconventional approaches to form, structure, and silhouette.',
      releaseDate: '2024-01-10',
      tags: ['Techniques', 'Avant-garde', 'Japanese Fashion', 'Design', 'Innovation'],
      isPremium: true,
      isLive: false,
      isExclusive: true,
      rating: 4.9,
      ageRating: 'PG',
      language: 'Japanese',
      subtitles: ['English', 'French', 'Korean', 'Chinese'],
      resolution: '4K',
      creator: {
        name: 'Avant-Garde Fashion Institute',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 450000,
        level: 'expert',
        bio: 'Exploring the boundaries of fashion through experimental design, unconventional techniques, and artistic innovation.'
      },
      engagement: {
        watchTime: 89.4,
        retention: 94.2,
        clickThroughRate: 22.1,
        engagementScore: 96.8
      },
      monetization: {
        revenue: 55000,
        sponsoredBy: ['Comme des Garçons', 'Tokyo Fashion Institute'],
        productPlacements: [],
        affiliateLinks: ['comme-des-garcons.com']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 20, '25-34': 40, '35-44': 30, '45-54': 8, '55+': 2 },
          genderSplit: { 'Female': 58, 'Male': 38, 'Other': 4 },
          topCountries: { 'Japan': 35, 'USA': 20, 'France': 12, 'UK': 10, 'South Korea': 8 }
        },
        watchHistory: []
      },
      chapters: [
        { title: 'Introduction to Draping', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=60&fit=crop' },
        { title: 'Breaking Conventions', timestamp: '12:30', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Experimental Techniques', timestamp: '25:45', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Form and Function', timestamp: '42:20', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' },
        { title: 'Creating Art', timestamp: '58:10', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['1', '3', '9'],
      fashionItems: [
        { brand: 'Comme des Garçons', item: 'Deconstructed Jacket', price: 2800, timestamp: '35:15' }
      ]
    },
    {
      id: '6',
      title: 'Milan Fashion Week 2024: Complete Coverage',
      designer: 'Various Designers',
      type: 'runway',
      duration: '1:45:00',
      views: 5678901,
      likes: 234567,
      dislikes: 5678,
      shares: 45678,
      comments: 15678,
      saves: 78901,
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=400&h=300&fit=crop',
      videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_6mb.mp4',
      description: 'Complete coverage of Milan Fashion Week 2024 with exclusive backstage access, designer interviews, and comprehensive runway shows from the world\'s top fashion houses.',
      releaseDate: '2024-01-25',
      tags: ['Milan Fashion Week', 'Runway Shows', 'Italian Fashion', 'Fashion Week', 'Luxury'],
      isPremium: false,
      isLive: false,
      isExclusive: false,
      rating: 4.5,
      ageRating: 'G',
      language: 'English',
      subtitles: ['Italian', 'French', 'Spanish', 'German', 'Chinese'],
      resolution: '4K',
      creator: {
        name: 'Global Fashion Network',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        verified: true,
        subscribers: 3450000,
        level: 'celebrity',
        bio: 'The world\'s leading fashion media network covering major fashion weeks, industry events, and exclusive content.'
      },
      engagement: {
        watchTime: 65.3,
        retention: 78.9,
        clickThroughRate: 16.7,
        engagementScore: 84.6
      },
      monetization: {
        revenue: 125000,
        sponsoredBy: ['Camera Nazionale della Moda Italiana', 'Mercedes-Benz'],
        productPlacements: ['Various Designer Brands'],
        affiliateLinks: ['milanfashionweek.com', 'various-brand-links']
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 25, '25-34': 35, '35-44': 25, '45-54': 12, '55+': 3 },
          genderSplit: { 'Female': 75, 'Male': 22, 'Other': 3 },
          topCountries: { 'Italy': 25, 'USA': 20, 'France': 15, 'UK': 10, 'Germany': 8 }
        },
        watchHistory: []
      },
      chapters: [
        { title: 'Opening Day Highlights', timestamp: '0:00', thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=100&h=60&fit=crop' },
        { title: 'Prada Show', timestamp: '15:30', thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=60&fit=crop' },
        { title: 'Versace Collection', timestamp: '32:45', thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=100&h=60&fit=crop' },
        { title: 'Armani Showcase', timestamp: '58:20', thumbnail: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100&h=60&fit=crop' },
        { title: 'Weekend Wrap-up', timestamp: '1:25:15', thumbnail: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100&h=60&fit=crop' }
      ],
      relatedVideos: ['1', '2', '3'],
      fashionItems: [
        { brand: 'Prada', item: 'Runway Bag', price: 3200, timestamp: '18:45' },
        { brand: 'Versace', item: 'Statement Dress', price: 8500, timestamp: '38:20' }
      ]
    }
  ];

  // Video series data
  const videoSeries: VideoSeries[] = [
    {
      id: 'haute-couture-masters',
      title: 'Haute Couture Masters',
      description: 'Exclusive behind-the-scenes access to the world\'s most prestigious fashion houses',
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=300&h=200&fit=crop',
      totalEpisodes: 8,
      seasons: 2,
      creator: 'Fashion Documentary Studios',
      tags: ['Haute Couture', 'Luxury', 'Craftsmanship'],
      category: 'documentary',
      isPremium: true,
      rating: 4.8,
      subscribers: 450000,
      totalViews: 12500000
    },
    {
      id: 'emerging-voices',
      title: 'Emerging Voices in Fashion',
      description: 'Spotlighting the next generation of fashion innovators and change-makers',
      thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=200&fit=crop',
      totalEpisodes: 12,
      seasons: 1,
      creator: 'Fashion Forward Interviews',
      tags: ['Emerging Designers', 'Innovation', 'Diversity'],
      category: 'interview',
      isPremium: false,
      rating: 4.6,
      subscribers: 320000,
      totalViews: 8900000
    }
  ];

  // Creators data
  const featuredCreators: Creator[] = [
    {
      id: 'fashion-doc-studios',
      name: 'Fashion Documentary Studios',
      username: '@fashiondocstudios',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
      banner: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=800&h=200&fit=crop',
      verified: true,
      subscribers: 2340000,
      totalViews: 125000000,
      totalVideos: 156,
      joinDate: new Date('2020-03-15'),
      bio: 'Creating premium fashion documentaries and exclusive behind-the-scenes content from the world\'s top fashion houses.',
      website: 'fashiondocumentaries.com',
      socialMedia: {
        instagram: '@fashiondocstudios',
        twitter: '@fashiondocs',
        youtube: 'FashionDocumentaryStudios'
      },
      specialties: ['Documentaries', 'Behind-the-Scenes', 'Haute Couture'],
      achievements: ['Emmy Nominated', 'Cannes Film Festival', 'Fashion Film Award'],
      level: 'celebrity',
      country: 'France',
      languages: ['French', 'English', 'Italian']
    }
  ];

  // Live streams data
  const liveStreams: LiveStream[] = [
    {
      id: 'live-1',
      title: 'Live: Paris Fashion Week Backstage Access',
      description: 'Exclusive live coverage from behind the scenes at Paris Fashion Week',
      creator: 'Global Fashion Network',
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0403ba9fded?w=400&h=300&fit=crop',
      viewers: 15234,
      startTime: new Date(),
      category: 'live-stream',
      tags: ['Live', 'Paris Fashion Week', 'Backstage'],
      isPremium: false,
      hasChat: true,
      language: 'English'
    }
  ];

  // Enhanced categories with analytics
  const categories = [
    { id: 'all', label: 'All Videos', icon: Globe, count: liveStats.totalVideos, trend: '+12.4%', color: '#6B7280' },
    { id: 'documentary', label: 'Documentaries', icon: Film, count: 8945, trend: '+18.7%', color: '#EF4444' },
    { id: 'interview', label: 'Interviews', icon: Mic, count: 5678, trend: '+25.3%', color: '#F59E0B' },
    { id: 'behind-scenes', label: 'Behind the Scenes', icon: Camera, count: 3456, trend: '+15.2%', color: '#10B981' },
    { id: 'runway', label: 'Runway Shows', icon: Users, count: 4567, trend: '+22.1%', color: '#8B5CF6' },
    { id: 'masterclass', label: 'Masterclasses', icon: Lightbulb, count: 2345, trend: '+19.8%', color: '#F97316' },
    { id: 'tutorial', label: 'Tutorials', icon: Play, count: 6789, trend: '+35.6%', color: '#06B6D4' },
    { id: 'live-stream', label: 'Live Streams', icon: LiveTv, count: liveStats.liveStreams, trend: '+28.4%', color: '#84CC16' },
    { id: 'podcast', label: 'Podcasts', icon: Podcast, count: 1234, trend: '+42.1%', color: '#EC4899' }
  ];

  // Quick filter options
  const quickFilters = [
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: '#EF4444', count: 1564 },
    { id: 'premium', label: 'Premium', icon: Crown, color: '#F59E0B', count: liveStats.premiumContent },
    { id: 'live', label: 'Live Now', icon: LiveTv, color: '#EF4444', count: liveStats.liveStreams },
    { id: 'new', label: 'New Uploads', icon: Sparkles, color: '#10B981', count: liveStats.dailyUploads },
    { id: 'exclusive', label: 'Exclusive', icon: Star, color: '#8B5CF6', count: 234 },
    { id: 'series', label: 'Series', icon: VideoLibrary, color: '#06B6D4', count: 89 },
    { id: '4k', label: '4K Quality', icon: Monitor, color: '#F97316', count: 567 },
    { id: 'subtitled', label: 'Subtitled', icon: ClosedCaption, color: '#84CC16', count: 1234 }
  ];

  // Fetch real fashion videos from YouTube API
  const { data: videosData, isLoading: videosLoading } = useQuery({
    queryKey: ['/api/media/videos', searchQuery, selectedFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('q', searchQuery || 'fashion show 2024 runway');
      params.append('maxResults', '20');
      
      const response = await fetch(`/api/media/videos?${params}`);
      return response.json();
    }
  });

  // Transform YouTube API data to match our VideoContent interface
  const transformYouTubeVideos = (apiVideos: any[]): VideoContent[] => {
    if (!apiVideos) return [];
    return apiVideos.map((video: any, index: number) => ({
      id: video.id || `video-${index}`,
      title: video.title || 'Untitled Video',
      designer: video.channel || 'Fashion Channel',
      type: 'runway' as const,
      duration: video.duration || '10:00',
      views: video.views || Math.floor(Math.random() * 100000),
      likes: video.likes || Math.floor(Math.random() * 5000),
      dislikes: Math.floor(Math.random() * 100),
      shares: Math.floor(Math.random() * 1000),
      comments: Math.floor(Math.random() * 500),
      saves: Math.floor(Math.random() * 2000),
      thumbnail: video.thumbnail || `https://source.unsplash.com/random/400x300/?fashion,runway&sig=${index}`,
      videoUrl: video.videoUrl || video.embedUrl || '#',
      description: video.description || 'Fashion video content',
      releaseDate: video.publishedAt || new Date().toISOString(),
      tags: video.tags || ['fashion', 'runway', 'design'],
      isPremium: index < 3,
      isLive: false,
      isExclusive: index < 5,
      rating: 4.5 + (Math.random() * 0.5),
      ageRating: 'G' as const,
      language: 'English',
      subtitles: ['English'],
      resolution: '1080p' as const,
      creator: {
        name: video.channel || 'Fashion Creator',
        avatar: `https://source.unsplash.com/random/40x40/?face&sig=${index}`,
        verified: true,
        subscribers: Math.floor(Math.random() * 1000000),
        level: 'pro' as const,
        bio: 'Fashion content creator'
      },
      engagement: {
        watchTime: 75 + Math.random() * 20,
        retention: 80 + Math.random() * 15,
        clickThroughRate: 10 + Math.random() * 5,
        engagementScore: 85 + Math.random() * 10
      },
      monetization: {
        revenue: Math.floor(Math.random() * 50000),
        sponsoredBy: [],
        productPlacements: [],
        affiliateLinks: []
      },
      analytics: {
        demographics: {
          ageGroups: { '18-24': 20, '25-34': 35, '35-44': 25, '45-54': 15, '55+': 5 },
          genderSplit: { 'Female': 70, 'Male': 28, 'Other': 2 },
          topCountries: { 'USA': 30, 'UK': 15, 'France': 12, 'Italy': 10, 'Japan': 8 }
        },
        watchHistory: []
      },
      chapters: [],
      relatedVideos: [],
      playlist: [],
      fashionItems: []
    }));
  };

  // Use real videos if available, otherwise use enhanced videos as fallback
  const realVideos = videosData?.videos ? transformYouTubeVideos(videosData.videos) : [];
  const videosToDisplay = realVideos.length > 0 ? realVideos : enhancedVideos;

  // Filter logic
  const filteredVideos = videosToDisplay.filter(video => {
    const matchesSearch = searchQuery === '' || 
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.designer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === 'all' || video.type === selectedType;
    const matchesLanguage = selectedLanguage === 'all' || video.language === selectedLanguage;
    const matchesResolution = selectedResolution === 'all' || video.resolution === selectedResolution;
    const matchesPremium = !showPremiumOnly || video.isPremium;
    const matchesLive = !showLiveOnly || video.isLive;
    
    const matchesQuickFilters = activeFilters.length === 0 || activeFilters.every(filter => {
      switch(filter) {
        case 'trending': return video.views > 1000000;
        case 'premium': return video.isPremium;
        case 'live': return video.isLive;
        case 'new': return new Date(video.releaseDate) > new Date('2024-01-20');
        case 'exclusive': return video.isExclusive;
        case 'series': return !!video.series;
        case '4k': return video.resolution === '4K';
        case 'subtitled': return video.subtitles.length > 0;
        default: return true;
      }
    });

    return matchesSearch && matchesType && matchesLanguage && matchesResolution && matchesPremium && matchesLive && matchesQuickFilters;
  });

  // Sort logic
  const sortedVideos = [...filteredVideos].sort((a, b) => {
    switch(sortBy) {
      case 'trending': return b.views - a.views;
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
      description: `${filter?.label} filter ${isRemoving ? 'removed' : 'applied'} • ${filter?.count.toLocaleString()} videos`,
    });
  };

  const handleVideoAction = (videoId: string, action: 'like' | 'save' | 'share' | 'watch') => {
    const video = enhancedVideos.find(v => v.id === videoId);
    if (!video) return;

    switch(action) {
      case 'like':
        setLikedVideos(prev => 
          prev.includes(videoId) 
            ? prev.filter(id => id !== videoId)
            : [...prev, videoId]
        );
        toast({ title: likedVideos.includes(videoId) ? "Removed from liked videos" : "Added to liked videos" });
        break;
      case 'save':
        setSavedVideos(prev => 
          prev.includes(videoId) 
            ? prev.filter(id => id !== videoId)
            : [...prev, videoId]
        );
        toast({ title: savedVideos.includes(videoId) ? "Removed from saved videos" : "Saved to watch later" });
        break;
      case 'share':
        navigator.clipboard.writeText(`${window.location.origin}/video/${videoId}`);
        toast({ title: "Link copied!", description: "Video link copied to clipboard" });
        break;
      case 'watch':
        setWatchHistory(prev => [videoId, ...prev.filter(id => id !== videoId)].slice(0, 50));
        setSelectedVideo(video);
        setShowVideoPlayer(true);
        break;
    }
  };

  // Enhanced Video Card Component
  const EnhancedVideoCard = ({ video, index }: { video: VideoContent; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const formatDuration = (duration: string) => {
      const parts = duration.split(':');
      if (parts.length === 3) return duration;
      return `${parts[0]}:${parts[1]}`;
    };

    const formatViews = (views: number) => {
      if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
      if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
      return views.toString();
    };

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl ${
          viewMode === 'list' ? 'flex' : ''
        } ${isHovered ? 'scale-105' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => handleVideoAction(video.id, 'watch')}
      >
        <div className={`relative ${viewMode === 'list' ? 'w-80' : ''}`}>
          {/* Enhanced Thumbnail */}
          <div className="relative overflow-hidden rounded-t-lg">
            <img 
              src={video.thumbnail} 
              alt={video.title}
              className={`w-full h-48 object-cover transition-all duration-500 ${
                isHovered ? 'scale-110' : ''
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            
            {/* Loading placeholder */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
                <Video className="w-12 h-12 text-gray-400" />
              </div>
            )}

            {/* Video overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                size="lg" 
                className="bg-white/90 text-black hover:bg-white rounded-full w-16 h-16"
                onClick={(e) => {
                  e.stopPropagation();
                  handleVideoAction(video.id, 'watch');
                }}
              >
                <Play className="w-8 h-8 fill-current" />
              </Button>
            </div>

            {/* Status badges */}
            <div className="absolute top-3 left-3 space-y-2">
              {video.isPremium && (
                <Badge className="bg-yellow-500 text-black">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              {video.isLive && (
                <Badge className="bg-red-500 text-white animate-pulse">
                  <LiveTv className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              )}
              {video.isExclusive && (
                <Badge className="bg-purple-500 text-white">
                  <Star className="w-3 h-3 mr-1" />
                  Exclusive
                </Badge>
              )}
              {video.resolution === '4K' && (
                <Badge className="bg-blue-500 text-white">
                  4K
                </Badge>
              )}
            </div>

            {/* Duration and quality */}
            <div className="absolute bottom-3 right-3 space-y-1">
              <Badge className="bg-black/80 text-white">
                {formatDuration(video.duration)}
              </Badge>
              <Badge className="bg-black/80 text-white">
                {video.resolution}
              </Badge>
            </div>

            {/* Progress bar for watched videos */}
            {watchHistory.includes(video.id) && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-300">
                <div className="h-full bg-red-500" style={{ width: `${Math.random() * 100}%` }} />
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
                  handleVideoAction(video.id, 'save');
                }}
              >
                <Bookmark className={`w-3 h-3 ${savedVideos.includes(video.id) ? 'fill-current' : ''}`} />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/80 text-white hover:bg-black w-8 h-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleVideoAction(video.id, 'like');
                }}
              >
                <Heart className={`w-3 h-3 ${likedVideos.includes(video.id) ? 'fill-current text-red-500' : ''}`} />
              </Button>
              <Button 
                size="sm" 
                variant="secondary" 
                className="bg-black/80 text-white hover:bg-black w-8 h-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleVideoAction(video.id, 'share');
                }}
              >
                <Share2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Content */}
        <CardContent className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
          {/* Creator info */}
          <div className="flex items-center gap-3 mb-3">
            <img 
              src={video.creator.avatar} 
              alt={video.creator.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-black truncate">{video.creator.name}</p>
                {video.creator.verified && <Star className="w-3 h-3 text-blue-500 fill-current" />}
                <Badge variant="outline" className="text-xs">
                  {video.creator.level}
                </Badge>
              </div>
              <p className="text-xs text-gray-500">{video.creator.subscribers.toLocaleString()} subscribers</p>
            </div>
          </div>

          {/* Video title and type */}
          <div className="mb-3">
            <h3 className="font-semibold text-black mb-1 line-clamp-2">{video.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{video.designer}</p>
            <Badge variant="outline" className="text-xs">
              {video.type.replace('-', ' ')}
            </Badge>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <Eye className="w-3 h-3 mr-1" />
                {formatViews(video.views)}
              </span>
              <span className="flex items-center">
                <ThumbsUp className="w-3 h-3 mr-1" />
                {formatViews(video.likes)}
              </span>
              <span className="flex items-center">
                <MessageCircle className="w-3 h-3 mr-1" />
                {formatViews(video.comments)}
              </span>
            </div>
            <div className="flex items-center">
              <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
              <span>{video.rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{video.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {video.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
            {video.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{video.tags.length - 3} more
              </Badge>
            )}
          </div>

          {/* Engagement metrics */}
          <div className="space-y-2 text-xs text-gray-500 mb-3">
            <div className="flex justify-between">
              <span>Engagement Score:</span>
              <div className="flex items-center">
                <Progress value={video.engagement.engagementScore} className="w-16 h-1 mr-2" />
                <span>{video.engagement.engagementScore.toFixed(1)}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span>Watch Time:</span>
              <span>{video.engagement.watchTime.toFixed(1)}%</span>
            </div>
          </div>

          {/* Series info */}
          {video.series && (
            <div className="bg-gray-50 rounded-lg p-2 mb-3">
              <p className="text-xs font-medium text-black">{video.series.name}</p>
              <p className="text-xs text-gray-500">S{video.series.season} E{video.series.episode}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <div className="flex flex-col space-y-1">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleVideoAction(video.id, 'watch');
                  }}
                >
                  <Play className="w-3 h-3 mr-1" />
                  Watch
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowVideoDetailsModal(true);
                    setVideoDetailsStep(1);
                  }}
                >
                  <Eye className="w-3 h-3 mr-1" />
                  Details
                </Button>
              </div>
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleVideoAction(video.id, 'save');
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
            {new Date(video.releaseDate).toLocaleDateString()}
          </p>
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
                  Fashion Video Studio
                </h1>
                <p className="text-lg text-black">Discover exclusive fashion content, documentaries, and live streams from the world's top creators</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-black text-black">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Analytics
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-7xl max-h-[90vh] p-0">
                    <div className="bg-white border-2 border-black rounded-lg">
                      {/* Analytics Header */}
                      <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h2 className="text-3xl font-bold text-black mb-2">Fashion Video Studio Analytics</h2>
                            <p className="text-gray-600">Comprehensive performance insights and data visualization</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <Select defaultValue="7days">
                              <SelectTrigger className="w-36 border-black">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="24hours">Last 24 Hours</SelectItem>
                                <SelectItem value="7days">Last 7 Days</SelectItem>
                                <SelectItem value="30days">Last 30 Days</SelectItem>
                                <SelectItem value="90days">Last 90 Days</SelectItem>
                                <SelectItem value="1year">Last Year</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Download className="w-4 h-4 mr-2" />
                              Export
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Analytics Content */}
                      <div className="p-6 max-h-[calc(90vh-140px)] overflow-y-auto">
                        <div className="space-y-6">
                          {/* Key Performance Metrics */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="bg-white border-2 border-gray-300">
                              <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium text-gray-600">Total Views</p>
                                    <p className="text-3xl font-bold text-black">24.8M</p>
                                    <p className="text-sm text-gray-600">+12.5% from last period</p>
                                  </div>
                                  <div className="p-3 bg-gray-100 rounded-full">
                                    <Eye className="h-6 w-6 text-black" />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="bg-white border-2 border-gray-300">
                              <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium text-gray-600">Watch Time</p>
                                    <p className="text-3xl font-bold text-black">4.2K hrs</p>
                                    <p className="text-sm text-gray-600">+8.3% from last period</p>
                                  </div>
                                  <div className="p-3 bg-gray-100 rounded-full">
                                    <Clock className="h-6 w-6 text-black" />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="bg-white border-2 border-gray-300">
                              <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium text-gray-600">Engagement Rate</p>
                                    <p className="text-3xl font-bold text-black">7.8%</p>
                                    <p className="text-sm text-gray-600">+2.1% from last period</p>
                                  </div>
                                  <div className="p-3 bg-gray-100 rounded-full">
                                    <Heart className="h-6 w-6 text-black" />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            <Card className="bg-white border-2 border-gray-300">
                              <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium text-gray-600">Revenue</p>
                                    <p className="text-3xl font-bold text-black">$186K</p>
                                    <p className="text-sm text-gray-600">+15.7% from last period</p>
                                  </div>
                                  <div className="p-3 bg-gray-100 rounded-full">
                                    <DollarSign className="h-6 w-6 text-black" />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>

                          {/* Analytics Tabs */}
                          <Tabs defaultValue="overview" className="space-y-6">
                            <TabsList className="grid w-full max-w-5xl grid-cols-6 bg-white border-2 border-gray-200">
                              <TabsTrigger value="overview" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Overview
                              </TabsTrigger>
                              <TabsTrigger value="audience" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Audience
                              </TabsTrigger>
                              <TabsTrigger value="content" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Content
                              </TabsTrigger>
                              <TabsTrigger value="revenue" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Revenue
                              </TabsTrigger>
                              <TabsTrigger value="trends" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Trends
                              </TabsTrigger>
                              <TabsTrigger value="realtime" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                                Real-time
                              </TabsTrigger>
                            </TabsList>

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-6">
                              <div className="grid lg:grid-cols-2 gap-6">
                                {/* Views Chart */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <TrendingUp className="h-5 w-5 mr-2" />
                                      Views Over Time
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="h-64 bg-gray-50 border border-gray-300 rounded-lg flex items-center justify-center">
                                      <div className="text-center">
                                        <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-600">Interactive chart showing daily views</p>
                                        <p className="text-sm text-gray-500">Peak: 4.2M views on Fashion Week Day</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                {/* Top Performing Videos */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <Star className="h-5 w-5 mr-2" />
                                      Top Performing Videos
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      {
                                        title: 'Paris Fashion Week 2024 Highlights',
                                        views: '2.4M',
                                        engagement: '12.3%',
                                        revenue: '$28K'
                                      },
                                      {
                                        title: 'Sustainable Fashion Revolution',
                                        views: '1.8M',
                                        engagement: '9.7%',
                                        revenue: '$21K'
                                      },
                                      {
                                        title: 'Celebrity Style Analysis',
                                        views: '1.5M',
                                        engagement: '8.2%',
                                        revenue: '$18K'
                                      },
                                      {
                                        title: 'Designer Interview Series',
                                        views: '1.2M',
                                        engagement: '11.5%',
                                        revenue: '$15K'
                                      }
                                    ].map((video, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div className="flex-1 min-w-0">
                                          <p className="font-medium text-black text-sm line-clamp-1">{video.title}</p>
                                          <div className="flex items-center gap-4 text-xs text-gray-600 mt-1">
                                            <span>{video.views} views</span>
                                            <span>{video.engagement} engagement</span>
                                            <span className="text-black font-medium">{video.revenue}</span>
                                          </div>
                                        </div>
                                        <Badge variant="outline" className="border-gray-300 text-gray-600">
                                          #{index + 1}
                                        </Badge>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Performance Breakdown */}
                              <div className="grid lg:grid-cols-3 gap-6">
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black text-lg">Content Categories</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { name: 'Fashion Shows', percentage: 32, views: '7.9M' },
                                      { name: 'Tutorials', percentage: 28, views: '6.9M' },
                                      { name: 'Interviews', percentage: 20, views: '5.0M' },
                                      { name: 'Behind Scenes', percentage: 12, views: '3.0M' },
                                      { name: 'Reviews', percentage: 8, views: '2.0M' }
                                    ].map((category, index) => (
                                      <div key={index} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                          <span className="text-black font-medium">{category.name}</span>
                                          <span className="text-gray-600">{category.views}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                          <div 
                                            className="bg-black h-2 rounded-full" 
                                            style={{ width: `${category.percentage}%` }}
                                          ></div>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black text-lg">Geographic Distribution</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { country: 'United States', percentage: 35, flag: '🇺🇸' },
                                      { country: 'United Kingdom', percentage: 18, flag: '🇬🇧' },
                                      { country: 'France', percentage: 15, flag: '🇫🇷' },
                                      { country: 'Italy', percentage: 12, flag: '🇮🇹' },
                                      { country: 'Germany', percentage: 10, flag: '🇩🇪' },
                                      { country: 'Others', percentage: 10, flag: '🌍' }
                                    ].map((country, index) => (
                                      <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <span className="text-lg">{country.flag}</span>
                                          <span className="text-black text-sm font-medium">{country.country}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div 
                                              className="bg-black h-2 rounded-full" 
                                              style={{ width: `${country.percentage * 2}%` }}
                                            ></div>
                                          </div>
                                          <span className="text-sm text-gray-600 w-8">{country.percentage}%</span>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black text-lg">Platform Performance</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    {[
                                      { platform: 'Desktop', users: '45%', engagement: '12.3%', icon: Monitor },
                                      { platform: 'Mobile', users: '38%', engagement: '9.8%', icon: Smartphone },
                                      { platform: 'Tablet', users: '17%', engagement: '8.5%', icon: Tablet }
                                    ].map((platform, index) => (
                                      <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div className="flex items-center justify-between mb-2">
                                          <div className="flex items-center gap-2">
                                            <platform.icon className="h-4 w-4 text-black" />
                                            <span className="font-medium text-black text-sm">{platform.platform}</span>
                                          </div>
                                          <span className="text-sm text-gray-600">{platform.users} users</span>
                                        </div>
                                        <div className="text-xs text-gray-600">
                                          Engagement: {platform.engagement}
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>
                            </TabsContent>

                            {/* Audience Tab */}
                            <TabsContent value="audience" className="space-y-6">
                              <div className="grid lg:grid-cols-2 gap-6">
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Audience Demographics</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    <div>
                                      <h4 className="font-medium text-black mb-3">Age Groups</h4>
                                      <div className="space-y-2">
                                        {[
                                          { age: '18-24', percentage: 28, count: '6.9M' },
                                          { age: '25-34', percentage: 35, count: '8.7M' },
                                          { age: '35-44', percentage: 22, count: '5.5M' },
                                          { age: '45-54', percentage: 10, count: '2.5M' },
                                          { age: '55+', percentage: 5, count: '1.2M' }
                                        ].map((group, index) => (
                                          <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm text-black">{group.age}</span>
                                            <div className="flex items-center gap-2">
                                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                                <div 
                                                  className="bg-black h-2 rounded-full" 
                                                  style={{ width: `${group.percentage * 2}%` }}
                                                ></div>
                                              </div>
                                              <span className="text-sm text-gray-600 w-12">{group.percentage}%</span>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium text-black mb-3">Gender Distribution</h4>
                                      <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                          <span className="text-sm text-black">Female</span>
                                          <span className="text-sm text-gray-600">68% (16.9M)</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                          <span className="text-sm text-black">Male</span>
                                          <span className="text-sm text-gray-600">30% (7.4M)</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                          <span className="text-sm text-black">Other</span>
                                          <span className="text-sm text-gray-600">2% (0.5M)</span>
                                        </div>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Audience Interests</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { interest: 'Luxury Fashion', score: 92, trend: '+5%' },
                                      { interest: 'Sustainable Fashion', score: 88, trend: '+12%' },
                                      { interest: 'Street Style', score: 85, trend: '+3%' },
                                      { interest: 'Fashion History', score: 78, trend: '+7%' },
                                      { interest: 'Designer Brands', score: 82, trend: '+1%' },
                                      { interest: 'Fashion Photography', score: 75, trend: '+9%' }
                                    ].map((interest, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <span className="text-sm font-medium text-black">{interest.interest}</span>
                                        <div className="flex items-center gap-2">
                                          <span className="text-sm text-gray-600">{interest.score}/100</span>
                                          <span className="text-xs text-gray-600">{interest.trend}</span>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>

                              <Card className="bg-white border-2 border-gray-300">
                                <CardHeader>
                                  <CardTitle className="text-black">Audience Behavior Patterns</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="grid md:grid-cols-3 gap-6">
                                    <div>
                                      <h4 className="font-medium text-black mb-3">Peak Viewing Hours</h4>
                                      <div className="space-y-2">
                                        {[
                                          { time: '6:00 - 9:00 AM', activity: 'Low', percentage: 15 },
                                          { time: '12:00 - 2:00 PM', activity: 'Medium', percentage: 35 },
                                          { time: '6:00 - 10:00 PM', activity: 'High', percentage: 65 },
                                          { time: '10:00 PM - 12:00 AM', activity: 'Medium', percentage: 25 }
                                        ].map((hour, index) => (
                                          <div key={index} className="flex items-center justify-between text-sm">
                                            <span className="text-black">{hour.time}</span>
                                            <div className="flex items-center gap-2">
                                              <div className="w-16 bg-gray-200 rounded-full h-1">
                                                <div 
                                                  className="bg-black h-1 rounded-full" 
                                                  style={{ width: `${hour.percentage}%` }}
                                                ></div>
                                              </div>
                                              <span className="text-gray-600 text-xs">{hour.activity}</span>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium text-black mb-3">Session Duration</h4>
                                      <div className="space-y-2">
                                        <div className="text-center p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                          <div className="text-2xl font-bold text-black">18:42</div>
                                          <div className="text-sm text-gray-600">Average Session</div>
                                        </div>
                                        <div className="text-xs text-gray-500 space-y-1">
                                          <div>• 65% watch for 10+ minutes</div>
                                          <div>• 32% complete full videos</div>
                                          <div>• 18% watch multiple videos</div>
                                        </div>
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium text-black mb-3">Engagement Actions</h4>
                                      <div className="space-y-2">
                                        {[
                                          { action: 'Likes', count: '2.4M', rate: '9.7%' },
                                          { action: 'Comments', count: '485K', rate: '2.0%' },
                                          { action: 'Shares', count: '312K', rate: '1.3%' },
                                          { action: 'Saves', count: '156K', rate: '0.6%' }
                                        ].map((action, index) => (
                                          <div key={index} className="flex items-center justify-between text-sm">
                                            <span className="text-black">{action.action}</span>
                                            <div className="text-right">
                                              <div className="text-gray-600">{action.count}</div>
                                              <div className="text-xs text-gray-500">{action.rate}</div>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>

                            {/* Content Tab */}
                            <TabsContent value="content" className="space-y-6">
                              <div className="grid lg:grid-cols-3 gap-6">
                                {/* Content Performance */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <VideoLibrary className="h-5 w-5 mr-2" />
                                      Content Performance
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    {[
                                      { metric: 'Total Videos', value: '2,847', change: '+12.3%', trend: 'up' },
                                      { metric: 'Avg. View Duration', value: '8:42', change: '+5.7%', trend: 'up' },
                                      { metric: 'Completion Rate', value: '67%', change: '+2.1%', trend: 'up' },
                                      { metric: 'Engagement Score', value: '8.9/10', change: '+0.8', trend: 'up' },
                                      { metric: 'Click-through Rate', value: '4.2%', change: '-0.3%', trend: 'down' }
                                    ].map((item, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div>
                                          <div className="font-medium text-black text-sm">{item.metric}</div>
                                          <div className="text-2xl font-bold text-black">{item.value}</div>
                                        </div>
                                        <div className="text-sm font-medium text-gray-600">
                                          {item.change}
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Content Types Breakdown */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Content Types</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { type: 'Fashion Shows', count: 485, percentage: 32, engagement: '12.3%' },
                                      { type: 'Tutorials', count: 427, percentage: 28, engagement: '9.8%' },
                                      { type: 'Interviews', count: 318, percentage: 20, engagement: '11.2%' },
                                      { type: 'Behind Scenes', count: 195, percentage: 12, engagement: '8.5%' },
                                      { type: 'Reviews', count: 142, percentage: 8, engagement: '7.1%' }
                                    ].map((type, index) => (
                                      <div key={index} className="space-y-2">
                                        <div className="flex justify-between items-center">
                                          <span className="text-sm font-medium text-black">{type.type}</span>
                                          <span className="text-xs text-gray-600">{type.count} videos</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                                            <div 
                                              className="bg-black h-2 rounded-full" 
                                              style={{ width: `${type.percentage * 2}%` }}
                                            ></div>
                                          </div>
                                          <span className="text-xs text-gray-500">{type.engagement}</span>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Upload Statistics */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Upload Activity</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    <div className="text-center p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                      <div className="text-3xl font-bold text-black">142</div>
                                      <div className="text-sm text-gray-600">Videos This Month</div>
                                      <div className="text-xs text-gray-600 mt-1">+23% vs last month</div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Daily Average</span>
                                        <span className="text-gray-600">4.7 videos</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Peak Upload Day</span>
                                        <span className="text-gray-600">Tuesday (18%)</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Avg. Processing Time</span>
                                        <span className="text-gray-600">12:34 mins</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Success Rate</span>
                                        <span className="text-black">98.7%</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Content Quality Metrics */}
                              <div className="grid lg:grid-cols-2 gap-6">
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Quality Metrics</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    {[
                                      { metric: 'Video Resolution', breakdown: [
                                        { quality: '4K UHD', percentage: 35 },
                                        { quality: '1080p FHD', percentage: 45 },
                                        { quality: '720p HD', percentage: 20 }
                                      ]},
                                      { metric: 'Audio Quality', breakdown: [
                                        { quality: 'Studio Quality', percentage: 60 },
                                        { quality: 'High Quality', percentage: 30 },
                                        { quality: 'Standard', percentage: 10 }
                                      ]}
                                    ].map((category, index) => (
                                      <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <h4 className="font-medium text-black text-sm mb-3">{category.metric}</h4>
                                        <div className="space-y-2">
                                          {category.breakdown.map((item, i) => (
                                            <div key={i} className="flex items-center justify-between text-xs">
                                              <span className="text-black">{item.quality}</span>
                                              <div className="flex items-center gap-2">
                                                <div className="w-16 bg-gray-200 rounded-full h-1">
                                                  <div 
                                                    className="bg-black h-1 rounded-full" 
                                                    style={{ width: `${item.percentage}%` }}
                                                  ></div>
                                                </div>
                                                <span className="text-gray-600">{item.percentage}%</span>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Top Performing Content</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { title: 'Milan Fashion Week 2024', views: '3.2M', engagement: '15.2%', duration: '28:45' },
                                      { title: 'Sustainable Fashion Innovations', views: '2.8M', engagement: '12.8%', duration: '22:15' },
                                      { title: 'Celebrity Red Carpet Analysis', views: '2.1M', engagement: '11.5%', duration: '18:32' },
                                      { title: 'Designer Studio Tour', views: '1.9M', engagement: '10.8%', duration: '35:20' }
                                    ].map((content, index) => (
                                      <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <h4 className="font-medium text-black text-sm mb-2">{content.title}</h4>
                                        <div className="grid grid-cols-3 gap-2 text-xs">
                                          <div>
                                            <div className="text-gray-600">Views</div>
                                            <div className="font-medium text-black">{content.views}</div>
                                          </div>
                                          <div>
                                            <div className="text-gray-600">Engagement</div>
                                            <div className="font-medium text-black">{content.engagement}</div>
                                          </div>
                                          <div>
                                            <div className="text-gray-600">Duration</div>
                                            <div className="font-medium text-black">{content.duration}</div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>
                            </TabsContent>

                            {/* Revenue Tab */}
                            <TabsContent value="revenue" className="space-y-6">
                              <div className="grid lg:grid-cols-4 gap-6">
                                {/* Revenue Overview */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <DollarSign className="h-5 w-5 mr-2" />
                                      Revenue Overview
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    <div className="text-center">
                                      <div className="text-3xl font-bold text-black">$186K</div>
                                      <div className="text-sm text-gray-600">Total Revenue</div>
                                      <div className="text-sm text-green-600">+15.7% growth</div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Daily Average</span>
                                        <span className="text-gray-600">$6,200</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Monthly Goal</span>
                                        <span className="text-gray-600">$200K</span>
                                      </div>
                                      <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-black h-2 rounded-full" style={{ width: '93%' }}></div>
                                      </div>
                                      <div className="text-xs text-center text-gray-500">93% of monthly goal</div>
                                    </div>
                                  </CardContent>
                                </Card>

                                {/* Revenue Streams */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black text-lg">Revenue Streams</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { source: 'Ad Revenue', amount: '$89K', percentage: 48, growth: '+12%' },
                                      { source: 'Premium Subscriptions', amount: '$52K', percentage: 28, growth: '+18%' },
                                      { source: 'Brand Partnerships', amount: '$31K', percentage: 17, growth: '+8%' },
                                      { source: 'Merchandise', amount: '$14K', percentage: 7, growth: '+25%' }
                                    ].map((stream, index) => (
                                      <div key={index} className="space-y-2">
                                        <div className="flex justify-between items-center">
                                          <span className="text-sm font-medium text-black">{stream.source}</span>
                                          <div className="text-right">
                                            <div className="text-sm font-bold text-black">{stream.amount}</div>
                                            <div className="text-xs text-gray-600">{stream.growth}</div>
                                          </div>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                          <div 
                                            className="bg-black h-2 rounded-full" 
                                            style={{ width: `${stream.percentage * 2}%` }}
                                          ></div>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Top Earning Videos */}
                                <Card className="bg-white border-2 border-gray-300 lg:col-span-2">
                                  <CardHeader>
                                    <CardTitle className="text-black">Top Earning Videos</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { title: 'Paris Fashion Week Exclusive Coverage', revenue: '$28K', views: '2.4M', rpm: '$11.67' },
                                      { title: 'Luxury Brand Documentary Series', revenue: '$24K', views: '1.8M', rpm: '$13.33' },
                                      { title: 'Celebrity Fashion Analysis', revenue: '$19K', views: '1.5M', rpm: '$12.67' },
                                      { title: 'Sustainable Fashion Movement', revenue: '$16K', views: '1.2M', rpm: '$13.33' },
                                      { title: 'Designer Collaboration Story', revenue: '$14K', views: '1.1M', rpm: '$12.73' }
                                    ].map((video, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div className="flex-1 min-w-0">
                                          <h4 className="font-medium text-black text-sm line-clamp-1">{video.title}</h4>
                                          <div className="flex items-center gap-4 text-xs text-gray-600 mt-1">
                                            <span>{video.views} views</span>
                                            <span>RPM: {video.rpm}</span>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <div className="font-bold text-black">{video.revenue}</div>
                                          <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                            #{index + 1}
                                          </Badge>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Revenue Analytics */}
                              <div className="grid lg:grid-cols-2 gap-6">
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Monthly Revenue Trend</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="h-48 bg-gray-50 border border-gray-300 rounded-lg flex items-center justify-center">
                                      <div className="text-center">
                                        <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-600">Revenue growth chart</p>
                                        <p className="text-sm text-gray-500">Consistent 15% monthly growth</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Revenue by Category</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    {[
                                      { category: 'Fashion Shows', revenue: '$67K', percentage: 36 },
                                      { category: 'Tutorial Content', revenue: '$45K', percentage: 24 },
                                      { category: 'Brand Content', revenue: '$38K', percentage: 20 },
                                      { category: 'Live Streams', revenue: '$24K', percentage: 13 },
                                      { category: 'Other', revenue: '$12K', percentage: 7 }
                                    ].map((cat, index) => (
                                      <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                          <div className="w-4 h-4 bg-black rounded"></div>
                                          <span className="text-sm font-medium text-black">{cat.category}</span>
                                        </div>
                                        <div className="text-right">
                                          <div className="font-bold text-black">{cat.revenue}</div>
                                          <div className="text-xs text-gray-600">{cat.percentage}%</div>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>
                            </TabsContent>

                            {/* Trends Tab */}
                            <TabsContent value="trends" className="space-y-6">
                              <div className="grid lg:grid-cols-3 gap-6">
                                {/* Trending Topics */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <TrendingUp className="h-5 w-5 mr-2" />
                                      Trending Topics
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { topic: 'Sustainable Fashion', growth: '+45%', searches: '125K' },
                                      { topic: 'Y2K Revival', growth: '+38%', searches: '98K' },
                                      { topic: 'Gender-Neutral Fashion', growth: '+32%', searches: '87K' },
                                      { topic: 'Virtual Fashion Shows', growth: '+28%', searches: '76K' },
                                      { topic: 'Tech-Wear Integration', growth: '+25%', searches: '65K' },
                                      { topic: 'Upcycling Tutorials', growth: '+22%', searches: '54K' }
                                    ].map((trend, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div>
                                          <div className="font-medium text-black text-sm">{trend.topic}</div>
                                          <div className="text-xs text-gray-600">{trend.searches} searches</div>
                                        </div>
                                        <div className="text-sm font-bold text-black">{trend.growth}</div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Seasonal Trends */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Seasonal Patterns</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    {[
                                      { season: 'Spring 2024', peak: 'March', content: 'Pastel Colors, Florals' },
                                      { season: 'Summer 2024', peak: 'June', content: 'Beachwear, Sustainable' },
                                      { season: 'Fall 2024', peak: 'September', content: 'Layering, Earth Tones' },
                                      { season: 'Winter 2024', peak: 'December', content: 'Luxury Coats, Parties' }
                                    ].map((season, index) => (
                                      <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div className="flex justify-between items-center mb-2">
                                          <span className="font-medium text-black text-sm">{season.season}</span>
                                          <span className="text-xs text-gray-600">Peak: {season.peak}</span>
                                        </div>
                                        <div className="text-xs text-gray-600">{season.content}</div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Viral Content Patterns */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Viral Patterns</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="text-center p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                      <div className="text-2xl font-bold text-black">7-15</div>
                                      <div className="text-sm text-gray-600">Optimal Video Length (mins)</div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Best Upload Time</span>
                                        <span className="text-gray-600">2-4 PM EST</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Peak Engagement Day</span>
                                        <span className="text-gray-600">Tuesday</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Viral Hashtag Count</span>
                                        <span className="text-gray-600">8-12 tags</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Thumbnail CTR</span>
                                        <span className="text-black">12.3%</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Trend Analysis */}
                              <Card className="bg-white border-2 border-gray-300">
                                <CardHeader>
                                  <CardTitle className="text-black">Fashion Trend Predictions</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                      <h4 className="font-medium text-black mb-4">Emerging Trends (Next 6 Months)</h4>
                                      <div className="space-y-3">
                                        {[
                                          { trend: 'AI-Generated Fashion Design', confidence: 85, impact: 'High' },
                                          { trend: 'Circular Fashion Economy', confidence: 78, impact: 'Very High' },
                                          { trend: 'Virtual Fitting Technology', confidence: 72, impact: 'Medium' },
                                          { trend: 'Biofabricated Materials', confidence: 68, impact: 'High' }
                                        ].map((prediction, index) => (
                                          <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                            <div className="flex justify-between items-center mb-2">
                                              <span className="font-medium text-black text-sm">{prediction.trend}</span>
                                              <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs">
                                                {prediction.impact} Impact
                                              </Badge>
                                            </div>
                                            <div className="flex items-center gap-2">
                                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                <div 
                                                  className="bg-black h-2 rounded-full" 
                                                  style={{ width: `${prediction.confidence}%` }}
                                                ></div>
                                              </div>
                                              <span className="text-xs text-gray-600">{prediction.confidence}% confidence</span>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium text-black mb-4">Market Insights</h4>
                                      <div className="space-y-4">
                                        <div className="p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                          <h5 className="font-medium text-black text-sm mb-2">Global Fashion Market</h5>
                                          <div className="text-xs text-gray-600 space-y-1">
                                            <div>• Market size: $2.4 trillion (+3.2% YoY)</div>
                                            <div>• Online penetration: 23% (+4.1% YoY)</div>
                                            <div>• Sustainability focus: 67% consumers</div>
                                            <div>• Mobile commerce: 45% of online sales</div>
                                          </div>
                                        </div>
                                        <div className="p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                          <h5 className="font-medium text-black text-sm mb-2">Content Consumption</h5>
                                          <div className="text-xs text-gray-600 space-y-1">
                                            <div>• Video content: 78% preferred format</div>
                                            <div>• Mobile viewing: 82% of fashion content</div>
                                            <div>• Short-form content: 65% engagement boost</div>
                                            <div>• Live streaming: 43% growth in viewers</div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>

                            {/* Real-time Tab */}
                            <TabsContent value="realtime" className="space-y-6">
                              <div className="grid lg:grid-cols-4 gap-6">
                                {/* Live Metrics */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black flex items-center">
                                      <LiveTv className="h-5 w-5 mr-2 text-black" />
                                      Live Metrics
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-4">
                                    <div className="text-center">
                                      <div className="flex items-center justify-center mb-2">
                                        <div className="w-3 h-3 bg-black rounded-full mr-2"></div>
                                        <span className="text-sm text-black">LIVE NOW</span>
                                      </div>
                                      <div className="text-2xl font-bold text-black">14,523</div>
                                      <div className="text-sm text-gray-600">Active Viewers</div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Peak Today</span>
                                        <span className="text-gray-600">18,942</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">New Visitors</span>
                                        <span className="text-gray-600">2,847</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Avg. Session</span>
                                        <span className="text-gray-600">12:34</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                {/* Current Popular */}
                                <Card className="bg-white border-2 border-gray-300 lg:col-span-2">
                                  <CardHeader>
                                    <CardTitle className="text-black">Trending Right Now</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    {[
                                      { title: 'Live: Paris Fashion Week Finale', viewers: '8,423', growth: '+45%' },
                                      { title: 'Breaking: New Sustainable Collection Launch', viewers: '6,789', growth: '+32%' },
                                      { title: 'Celebrity Red Carpet Analysis', viewers: '4,567', growth: '+28%' },
                                      { title: 'Designer Q&A Session', viewers: '3,234', growth: '+18%' }
                                    ].map((trending, index) => (
                                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                        <div className="flex-1 min-w-0">
                                          <h4 className="font-medium text-black text-sm line-clamp-1">{trending.title}</h4>
                                          <div className="text-xs text-gray-600">{trending.viewers} current viewers</div>
                                        </div>
                                        <div className="text-sm font-bold text-black">{trending.growth}</div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>

                                {/* Live Activity */}
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Live Activity</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="text-center p-3 bg-gray-50 border border-gray-300 rounded-lg">
                                      <div className="text-xl font-bold text-black">847</div>
                                      <div className="text-xs text-gray-600">Comments/min</div>
                                    </div>
                                    <div className="space-y-2">
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Likes/min</span>
                                        <span className="text-gray-600">234</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">Shares/min</span>
                                        <span className="text-gray-600">67</span>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span className="text-black">New Follows</span>
                                        <span className="text-gray-600">89/min</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              {/* Real-time Dashboard */}
                              <div className="grid lg:grid-cols-2 gap-6">
                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Live Performance Chart</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="h-48 bg-gray-50 border border-gray-300 rounded-lg flex items-center justify-center">
                                      <div className="text-center">
                                        <Activity className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-600">Real-time performance visualization</p>
                                        <p className="text-sm text-gray-500">Updates every 30 seconds</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card className="bg-white border-2 border-gray-300">
                                  <CardHeader>
                                    <CardTitle className="text-black">Geographic Activity</CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div className="text-sm font-medium text-black mb-3">Top Active Regions</div>
                                    {[
                                      { region: 'North America', viewers: '6,842', percentage: 47 },
                                      { region: 'Europe', viewers: '4,523', percentage: 31 },
                                      { region: 'Asia Pacific', viewers: '2,156', percentage: 15 },
                                      { region: 'Others', viewers: '1,002', percentage: 7 }
                                    ].map((region, index) => (
                                      <div key={index} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <div className="w-3 h-3 bg-black rounded-full"></div>
                                          <span className="text-sm text-black">{region.region}</span>
                                        </div>
                                        <div className="text-right">
                                          <div className="text-sm font-medium text-black">{region.viewers}</div>
                                          <div className="text-xs text-gray-600">{region.percentage}%</div>
                                        </div>
                                      </div>
                                    ))}
                                  </CardContent>
                                </Card>
                              </div>
                            </TabsContent>
                          </Tabs>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="flex flex-col space-y-2">
                  <Dialog open={showCreatorModal} onOpenChange={setShowCreatorModal}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="border-black text-black">
                        <Users className="h-4 w-4 mr-2" />
                        Creators
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                  <Button
                    variant="outline"
                    className="text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                    onClick={() => {
                      setShowCreatorDetailsModal(true);
                      setCreatorDetailsStep(1);
                    }}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Details
                  </Button>
                </div>

                <div className="flex flex-col space-y-2">
                  <Button className="bg-black text-white">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Video
                  </Button>
                  <Button
                    variant="outline"
                    className="text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                    onClick={() => {
                      setShowUploadDetailsModal(true);
                      setUploadDetailsStep(1);
                    }}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    Details
                  </Button>
                </div>
              </div>
            </div>

            {/* Real-time Stats Bar */}
            <Card className="mb-6 bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-black rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-black">{liveStats.totalVideos.toLocaleString()} Total Videos</span>
                    </div>
                    <div className="flex items-center">
                      <LiveTv className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.liveStreams} Live Now</span>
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
                      <Eye className="h-4 w-4 mr-1 text-black" />
                      <span className="text-sm text-black">{liveStats.totalViews.toLocaleString()} Total Views</span>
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
                  <LiveTv className="h-4 w-4 mr-2" />
                  Live
                </TabsTrigger>
                <TabsTrigger value="series" className="text-black data-[state=active]:bg-black data-[state=active]:text-white">
                  <VideoLibrary className="h-4 w-4 mr-2" />
                  Series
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
                    <SelectItem value="theater">Theater</SelectItem>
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
                            onClick={() => setSelectedType(category.id)}
                            className={`w-full flex items-center justify-between p-3 rounded-lg ${
                              selectedType === category.id
                                ? 'bg-black text-white'
                                : 'bg-gray-100 text-black'
                            }`}
                          >
                            <div className="flex items-center">
                              <IconComponent className="h-4 w-4 mr-3" />
                              <span className="text-sm">{category.label}</span>
                            </div>
                            <div className="flex flex-col items-end">
                              <Badge variant="outline" className={`text-xs mb-1 ${
                                selectedType === category.id ? 'border-white text-white' : 'border-black text-black'
                              }`}>
                                {category.count.toLocaleString()}
                              </Badge>
                              <span className={`text-xs ${
                                selectedType === category.id ? 'text-gray-300' : 'text-gray-600'
                              }`}>
                                {category.trend}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Live Streams */}
                  <Card className="border-2 border-gray-200 bg-white">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <LiveTv className="h-5 w-5 mr-2 text-black" />
                        Live Now
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {liveStreams.slice(0, 2).map((stream) => (
                        <div key={stream.id} className="p-3 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-black text-sm line-clamp-1">{stream.title}</h4>
                            <Badge className="bg-black text-white">
                              <LiveTv className="w-3 h-3 mr-1" />
                              Live
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">{stream.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-black">{stream.creator}</span>
                            <span className="text-xs text-gray-500">{stream.viewers.toLocaleString()} viewers</span>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Series */}
                  <Card className="border-2 border-gray-200">
                    <CardHeader>
                      <CardTitle className="flex items-center text-black">
                        <VideoLibrary className="h-5 w-5 mr-2 text-purple-500" />
                        Trending Series
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {videoSeries.slice(0, 2).map((series) => (
                        <div key={series.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <img src={series.thumbnail} alt="" className="w-16 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black line-clamp-1">{series.title}</p>
                            <p className="text-xs text-gray-600">{series.totalEpisodes} episodes • S{series.seasons}</p>
                            <div className="flex items-center mt-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                              <span className="text-xs text-gray-500">{series.rating}</span>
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
                          placeholder="Search videos, creators, or series..."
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
                          <SelectItem value="Japanese">Japanese</SelectItem>
                          <SelectItem value="Spanish">Spanish</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={selectedResolution} onValueChange={setSelectedResolution}>
                        <SelectTrigger className="border-black">
                          <SelectValue placeholder="Quality" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Qualities</SelectItem>
                          <SelectItem value="720p">720p HD</SelectItem>
                          <SelectItem value="1080p">1080p FHD</SelectItem>
                          <SelectItem value="4K">4K UHD</SelectItem>
                          <SelectItem value="8K">8K</SelectItem>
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
                        {sortedVideos.length.toLocaleString()} videos found
                        {activeFilters.length > 0 && ` • ${activeFilters.length} filters applied`}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-black text-black"
                          onClick={() => setIsAutoplay(!isAutoplay)}
                        >
                          <Play className={`h-3 w-3 mr-1 ${isAutoplay ? 'text-green-500' : ''}`} />
                          Autoplay: {isAutoplay ? 'On' : 'Off'}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Video Grid */}
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 gap-8'
                  }`}>
                    {sortedVideos.map((video, index) => (
                      <EnhancedVideoCard key={video.id} video={video} index={index} />
                    ))}
                  </div>

                  {/* Load more */}
                  {sortedVideos.length > 0 && (
                    <div className="text-center mt-8">
                      <Button variant="outline" className="border-black text-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Videos
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Live Tab */}
            <TabsContent value="live" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Live Streams Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Live Stats */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <LiveTv className="h-5 w-5 mr-2 text-red-500" />
                        Live Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-black">{liveStats.liveStreams}</div>
                        <div className="text-sm text-gray-600">Active Streams</div>
                        <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mt-2 animate-pulse"></div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">{Math.floor(Math.random() * 50) + 100}K</div>
                          <div className="text-xs text-gray-600">Total Viewers</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">{Math.floor(Math.random() * 20) + 15}</div>
                          <div className="text-xs text-gray-600">Categories</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Categories */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Grid className="h-5 w-5 mr-2" />
                        Live Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { name: 'Fashion Shows', count: 8, viewers: '45K' },
                        { name: 'Designer Talks', count: 12, viewers: '32K' },
                        { name: 'Style Tutorials', count: 15, viewers: '28K' },
                        { name: 'Behind Scenes', count: 6, viewers: '19K' },
                        { name: 'Shopping Live', count: 20, viewers: '67K' },
                        { name: 'Trend Analysis', count: 4, viewers: '15K' }
                      ].map((category, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-300">
                          <div>
                            <div className="font-medium text-black text-sm">{category.name}</div>
                            <div className="text-xs text-gray-600">{category.count} streams</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-black">{category.viewers}</div>
                            <div className="text-xs text-gray-500">viewers</div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Upcoming Lives */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        Starting Soon
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        {
                          title: 'Paris Fashion Week Finale',
                          creator: 'Vogue Live',
                          time: '2 mins',
                          subscribers: '2.3M'
                        },
                        {
                          title: 'Sustainable Fashion Deep Dive',
                          creator: 'EcoFashion TV',
                          time: '15 mins',
                          subscribers: '890K'
                        },
                        {
                          title: 'Luxury Handbag Collection Tour',
                          creator: 'LuxuryLife',
                          time: '28 mins',
                          subscribers: '1.5M'
                        }
                      ].map((upcoming, index) => (
                        <div key={index} className="p-3 bg-gray-50 border border-gray-300 rounded-lg">
                          <h4 className="font-medium text-black text-sm mb-1">{upcoming.title}</h4>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-600">{upcoming.creator}</span>
                            <Badge className="bg-blue-100 text-blue-800 border border-blue-300">
                              <Clock className="w-3 h-3 mr-1" />
                              {upcoming.time}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">{upcoming.subscribers} subscribers</div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Live Content */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Featured Live Stream */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Star className="h-5 w-5 mr-2 text-yellow-500" />
                          Featured Live Stream
                        </div>
                        <Badge className="bg-red-500 text-white animate-pulse">
                          <LiveTv className="w-3 h-3 mr-1" />
                          LIVE
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
                        <img 
                          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=450&fit=crop" 
                          alt="Featured Live Stream" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <Button size="lg" className="bg-white text-black">
                            <Play className="h-6 w-6 mr-2" />
                            Join Live Stream
                          </Button>
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-500 text-white">
                            <LiveTv className="w-3 h-3 mr-1" />
                            LIVE • 47,832 viewers
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-xl mb-2">Milan Fashion Week 2024 - Designer Showcase</h3>
                          <p className="text-white text-sm opacity-90">Exclusive behind-the-scenes access to the world's most prestigious fashion event</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img 
                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                            alt="Creator" 
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-black">Fashion Week Official</span>
                              <Star className="w-4 h-4 text-blue-500 fill-current" />
                            </div>
                            <span className="text-sm text-gray-600">3.2M subscribers</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Heart className="w-4 h-4 mr-1" />
                            Like
                          </Button>
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Share2 className="w-4 w-4 mr-1" />
                            Share
                          </Button>
                          <Button size="sm" className="bg-black text-white">
                            <UserPlus className="w-4 h-4 mr-1" />
                            Follow
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Live Streams Grid */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-black">All Live Streams</h3>
                      <div className="flex gap-2">
                        <Select defaultValue="viewers">
                          <SelectTrigger className="w-40 border-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="viewers">Most Viewers</SelectItem>
                            <SelectItem value="recent">Recently Started</SelectItem>
                            <SelectItem value="trending">Trending</SelectItem>
                            <SelectItem value="category">By Category</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {liveStreams.map((stream, index) => (
                        <Card key={stream.id} className="bg-white border-2 border-gray-300">
                          <CardContent className="p-4">
                            <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-3">
                              <img 
                                src={`https://images.unsplash.com/photo-${
                                  index % 2 === 0 ? '1558769132-cb1aea458c5e' : '1441986300917-64674bd600d8'
                                }?w=400&h=225&fit=crop`}
                                alt={stream.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 transition-opacity">
                                <Button size="sm" className="bg-white text-black">
                                  <Play className="h-4 w-4 mr-1" />
                                  Watch
                                </Button>
                              </div>
                              <div className="absolute top-2 left-2">
                                <Badge className="bg-red-500 text-white text-xs animate-pulse">
                                  <LiveTv className="w-2 h-2 mr-1" />
                                  LIVE
                                </Badge>
                              </div>
                              <div className="absolute top-2 right-2">
                                <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                  {stream.viewers.toLocaleString()}
                                </Badge>
                              </div>
                              <div className="absolute bottom-2 left-2 right-2">
                                <div className="bg-black bg-opacity-70 rounded px-2 py-1">
                                  <div className="text-white text-sm font-medium line-clamp-1">{stream.title}</div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="flex items-start justify-between">
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-medium text-black text-sm line-clamp-2 mb-1">{stream.title}</h4>
                                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">{stream.description}</p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
                                    {stream.creator[0]}
                                  </div>
                                  <div>
                                    <div className="text-xs font-medium text-black">{stream.creator}</div>
                                    <div className="text-xs text-gray-500">{stream.viewers.toLocaleString()} viewers</div>
                                  </div>
                                </div>
                                <div className="flex gap-1">
                                  <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                    <Heart className="w-3 h-3" />
                                  </Button>
                                  <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                    <Share2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1">
                                {['Fashion', 'Live', 'Trending'].map((tag, tagIndex) => (
                                  <Badge key={tagIndex} variant="outline" className="text-xs border-gray-300 text-gray-600">
                                    #{tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Load More Live Streams */}
                    <div className="text-center pt-6">
                      <Button variant="outline" className="border-black text-black">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Load More Live Streams
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Chat & Interaction Panel */}
              <Card className="bg-white border-2 border-black">
                <CardHeader>
                  <CardTitle className="text-black flex items-center justify-between">
                    <div className="flex items-center">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Live Community & Chat
                    </div>
                    <Badge className="bg-green-100 text-green-800 border border-green-300">
                      12,847 Active Users
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Live Chat Simulation */}
                    <div className="lg:col-span-2">
                      <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 h-64 overflow-y-auto space-y-2">
                        {[
                          { user: 'FashionLover23', message: 'This collection is absolutely stunning! 😍', time: 'now' },
                          { user: 'StyleGuru', message: 'The attention to detail in these pieces is incredible', time: '30s' },
                          { user: 'TrendWatcher', message: 'When will this be available for purchase?', time: '1m' },
                          { user: 'DesignStudent', message: 'Love the sustainable materials being used here', time: '1m' },
                          { user: 'VintageQueen', message: 'Reminds me of 90s haute couture but modern', time: '2m' },
                          { user: 'FashionCritic', message: 'The color palette is perfect for spring', time: '2m' },
                          { user: 'StyleInfluencer', message: 'Already planning my outfits with these pieces!', time: '3m' }
                        ].map((chat, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {chat.user[0]}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-black text-sm">{chat.user}</span>
                                <span className="text-xs text-gray-500">{chat.time}</span>
                              </div>
                              <p className="text-sm text-gray-700">{chat.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Input 
                          placeholder="Join the conversation..." 
                          className="flex-1 border-black"
                        />
                        <Button className="bg-black text-white">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Live Engagement Stats */}
                    <div className="space-y-4">
                      <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                        <h4 className="font-bold text-black mb-3">Live Engagement</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Total Likes</span>
                            <span className="font-bold text-black">47.2K</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Comments</span>
                            <span className="font-bold text-black">12.8K</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Shares</span>
                            <span className="font-bold text-black">3.4K</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">New Followers</span>
                            <span className="font-bold text-black">892</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                        <h4 className="font-bold text-black mb-3">Quick Actions</h4>
                        <div className="space-y-2">
                          <Button variant="outline" className="w-full border-black text-black text-sm">
                            <Bell className="h-4 w-4 mr-2" />
                            Enable Notifications
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black text-sm">
                            <Gift className="h-4 w-4 mr-2" />
                            Send Gift
                          </Button>
                          <Button variant="outline" className="w-full border-black text-black text-sm">
                            <Users className="h-4 w-4 mr-2" />
                            Invite Friends
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Series Tab */}
            <TabsContent value="series" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Series Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Series Stats */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <VideoLibrary className="h-5 w-5 mr-2" />
                        Series Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-black">{videoSeries.length}</div>
                        <div className="text-sm text-gray-600">Total Series</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">847</div>
                          <div className="text-xs text-gray-600">Episodes</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">23</div>
                          <div className="text-xs text-gray-600">Categories</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Series Categories */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Grid className="h-5 w-5 mr-2" />
                        Series Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { name: 'Fashion Documentaries', count: 12, episodes: 156 },
                        { name: 'Designer Masterclasses', count: 18, episodes: 234 },
                        { name: 'Runway Chronicles', count: 8, episodes: 89 },
                        { name: 'Style Evolution', count: 15, episodes: 167 },
                        { name: 'Brand Stories', count: 10, episodes: 123 },
                        { name: 'Fashion History', count: 6, episodes: 78 }
                      ].map((category, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-300">
                          <div>
                            <div className="font-medium text-black text-sm">{category.name}</div>
                            <div className="text-xs text-gray-600">{category.count} series</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-black">{category.episodes}</div>
                            <div className="text-xs text-gray-500">episodes</div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Recently Added Series */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Star className="h-5 w-5 mr-2" />
                        Recently Added
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        {
                          title: 'Sustainable Fashion Revolution',
                          episodes: 8,
                          rating: 4.9,
                          thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=60&fit=crop'
                        },
                        {
                          title: 'Paris Couture Secrets',
                          episodes: 12,
                          rating: 4.8,
                          thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=60&fit=crop'
                        },
                        {
                          title: 'Digital Fashion Future',
                          episodes: 6,
                          rating: 4.7,
                          thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=60&fit=crop'
                        }
                      ].map((series, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 rounded-lg bg-gray-50 border border-gray-300">
                          <img src={series.thumbnail} alt="" className="w-16 h-10 rounded object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black line-clamp-1">{series.title}</p>
                            <p className="text-xs text-gray-600">{series.episodes} episodes</p>
                            <div className="flex items-center mt-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                              <span className="text-xs text-gray-500">{series.rating}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Series Content */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Featured Series */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Crown className="h-5 w-5 mr-2 text-yellow-500" />
                          Featured Series
                        </div>
                        <Badge className="bg-purple-100 text-purple-800 border border-purple-300">
                          Premium
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
                        <img 
                          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=450&fit=crop" 
                          alt="Featured Series" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <div className="flex flex-col space-y-2 items-center">
                            <Button size="lg" className="bg-white text-black">
                              <Play className="h-6 w-6 mr-2" />
                              Watch Series
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs bg-white/10 border-white/30 text-white hover:bg-white/20"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setShowSeriesDetailsModal(true);
                                setSeriesDetailsStep(1);
                              }}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              Details
                            </Button>
                          </div>
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-purple-600 text-white">
                            <Crown className="w-3 h-3 mr-1" />
                            Featured Series
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-xl mb-2">The Future of Fashion: Technology Meets Design</h3>
                          <p className="text-white text-sm opacity-90">An exclusive 12-part documentary series exploring how technology is revolutionizing the fashion industry</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img 
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                              alt="Creator" 
                              className="w-10 h-10 rounded-full"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-black">Fashion Forward Studios</span>
                                <Star className="w-4 h-4 text-blue-500 fill-current" />
                              </div>
                              <span className="text-sm text-gray-600">1.8M subscribers</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Heart className="w-4 h-4 mr-1" />
                              Like
                            </Button>
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Bookmark className="w-4 h-4 mr-1" />
                              Save
                            </Button>
                            <div className="flex flex-col space-y-1">
                              <Button size="sm" className="bg-black text-white">
                                <UserPlus className="w-4 h-4 mr-1" />
                                Subscribe
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs border-gray-300 text-gray-600 hover:bg-gray-100"
                                onClick={() => {
                                  setShowSubscriptionDetailsModal(true);
                                  setSubscriptionDetailsStep(1);
                                }}
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                Details
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Series Info */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 border border-gray-300 rounded-lg">
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">12</div>
                            <div className="text-xs text-gray-600">Episodes</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">4.9</div>
                            <div className="text-xs text-gray-600">Rating</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">2.4M</div>
                            <div className="text-xs text-gray-600">Views</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">2024</div>
                            <div className="text-xs text-gray-600">Year</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Series Search & Filters */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-black">All Series</h3>
                      <div className="flex gap-2">
                        <Select defaultValue="rating">
                          <SelectTrigger className="w-40 border-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="rating">Highest Rated</SelectItem>
                            <SelectItem value="newest">Newest</SelectItem>
                            <SelectItem value="popular">Most Popular</SelectItem>
                            <SelectItem value="episodes">Most Episodes</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search series by name, genre, or creator..."
                          className="pl-10 border-black"
                        />
                      </div>
                      <Select defaultValue="all">
                        <SelectTrigger className="w-40 border-black">
                          <SelectValue placeholder="Genre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Genres</SelectItem>
                          <SelectItem value="documentary">Documentary</SelectItem>
                          <SelectItem value="masterclass">Masterclass</SelectItem>
                          <SelectItem value="behind-scenes">Behind Scenes</SelectItem>
                          <SelectItem value="history">History</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Series Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {videoSeries.map((series, index) => (
                      <Card key={series.id} className="bg-white border-2 border-gray-300">
                        <CardContent className="p-4">
                          <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-3">
                            <img 
                              src={series.thumbnail}
                              alt={series.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 transition-opacity">
                              <Button size="sm" className="bg-white text-black">
                                <Play className="h-4 w-4 mr-1" />
                                Watch
                              </Button>
                            </div>
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-purple-600 text-white text-xs">
                                <VideoLibrary className="w-2 h-2 mr-1" />
                                Series
                              </Badge>
                            </div>
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                {series.totalEpisodes} episodes
                              </Badge>
                            </div>
                            <div className="absolute bottom-2 left-2 right-2">
                              <div className="bg-black bg-opacity-70 rounded px-2 py-1">
                                <div className="text-white text-sm font-medium line-clamp-1">{series.title}</div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="min-w-0 flex-1">
                                <h4 className="font-medium text-black text-sm line-clamp-2 mb-1">{series.title}</h4>
                                <p className="text-xs text-gray-600 line-clamp-2 mb-2">{series.description}</p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
                                  {series.creator[0]}
                                </div>
                                <div>
                                  <div className="text-xs font-medium text-black">{series.creator}</div>
                                  <div className="text-xs text-gray-500">S{series.seasons} • {series.totalEpisodes} episodes</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                <span className="text-xs text-gray-600">{series.rating}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                              <div className="flex gap-1">
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Heart className="w-3 h-3" />
                                </Button>
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Bookmark className="w-3 h-3" />
                                </Button>
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Share2 className="w-3 h-3" />
                                </Button>
                              </div>
                              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                {series.category}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Load More Series */}
                  <div className="text-center pt-6">
                    <Button variant="outline" className="border-black text-black">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Load More Series
                    </Button>
                  </div>
                </div>
              </div>

              {/* Episode Viewer Modal */}
              <Dialog>
                <DialogContent className="max-w-6xl max-h-[90vh] p-0">
                  <div className="space-y-4">
                    {/* Episode Player */}
                    <div className="relative bg-black rounded-t-lg overflow-hidden">
                      <div className="aspect-video relative">
                        <img 
                          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=450&fit=crop" 
                          alt="Episode"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <Button size="lg" className="bg-white text-black">
                            <Play className="h-6 w-6 mr-2" />
                            Play Episode
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Episode Info */}
                    <div className="p-6 space-y-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-purple-100 text-purple-800 border border-purple-300">Episode 1</Badge>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">45 min</Badge>
                        </div>
                        <h2 className="text-2xl font-bold text-black mb-2">The Digital Revolution in Fashion</h2>
                        <p className="text-lg text-gray-600">Exploring how AI and digital technology are transforming the fashion industry from design to retail.</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <span className="flex items-center text-sm text-gray-600">
                            <Eye className="w-4 h-4 mr-1" />
                            1.2M views
                          </span>
                          <span className="text-sm text-gray-600">
                            Released: Jan 15, 2024
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            28K
                          </Button>
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Bookmark className="w-4 h-4 mr-1" />
                            Save
                          </Button>
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>

                      {/* Episode List */}
                      <div className="border-t pt-4">
                        <h3 className="font-bold text-black mb-3">More Episodes</h3>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {[1, 2, 3, 4, 5].map((ep) => (
                            <div key={ep} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 border border-gray-300">
                              <img 
                                src={`https://images.unsplash.com/photo-${ep % 2 === 0 ? '1558769132-cb1aea458c5e' : '1441986300917-64674bd600d8'}?w=120&h=68&fit=crop`}
                                alt={`Episode ${ep}`}
                                className="w-20 h-12 rounded object-cover"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                    EP {ep}
                                  </Badge>
                                  <span className="text-xs text-gray-500">42 min</span>
                                </div>
                                <p className="text-sm font-medium text-black line-clamp-1">
                                  Episode {ep}: The Future of Sustainable Fashion
                                </p>
                                <p className="text-xs text-gray-600 line-clamp-1">
                                  Exploring eco-friendly materials and sustainable production methods
                                </p>
                              </div>
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <Play className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </TabsContent>

            {/* Playlists Tab */}
            <TabsContent value="playlists" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Playlists Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Playlist Stats */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <List className="h-5 w-5 mr-2" />
                        Playlist Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-black">342</div>
                        <div className="text-sm text-gray-600">Total Playlists</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">6.8K</div>
                          <div className="text-xs text-gray-600">Total Videos</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">18</div>
                          <div className="text-xs text-gray-600">Categories</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Playlist Categories */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Grid className="h-5 w-5 mr-2" />
                        Playlist Categories
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { name: 'Fashion Week Collections', count: 45, videos: 892 },
                        { name: 'Designer Spotlights', count: 38, videos: 756 },
                        { name: 'Styling Tutorials', count: 67, videos: 1234 },
                        { name: 'Trend Forecasts', count: 23, videos: 445 },
                        { name: 'Brand Documentaries', count: 31, videos: 623 },
                        { name: 'Celebrity Style', count: 52, videos: 987 }
                      ].map((category, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-300">
                          <div>
                            <div className="font-medium text-black text-sm">{category.name}</div>
                            <div className="text-xs text-gray-600">{category.count} playlists</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-bold text-black">{category.videos}</div>
                            <div className="text-xs text-gray-500">videos</div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* My Playlists */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Heart className="h-5 w-5 mr-2" />
                          My Playlists
                        </div>
                        <Button size="sm" className="bg-black text-white">
                          <Plus className="w-3 h-3 mr-1" />
                          New
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        {
                          name: 'Liked Videos',
                          count: 47,
                          icon: Heart,
                          color: 'text-red-500'
                        },
                        {
                          name: 'Watch Later',
                          count: 23,
                          icon: Clock,
                          color: 'text-blue-500'
                        },
                        {
                          name: 'Favorites',
                          count: 19,
                          icon: Star,
                          color: 'text-yellow-500'
                        },
                        {
                          name: 'Shopping Inspiration',
                          count: 35,
                          icon: ShoppingBag,
                          color: 'text-green-500'
                        }
                      ].map((playlist, index) => (
                        <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 border border-gray-300">
                          <div className="flex items-center gap-2">
                            <playlist.icon className={`w-4 h-4 ${playlist.color}`} />
                            <div>
                              <div className="text-sm font-medium text-black">{playlist.name}</div>
                              <div className="text-xs text-gray-600">{playlist.count} videos</div>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="border-gray-300 text-black">
                            <Play className="w-3 h-3" />
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Trending Playlists */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        Trending This Week
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        {
                          title: 'Paris Fashion Week 2024 Highlights',
                          videos: 28,
                          views: '2.4M',
                          thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=60&fit=crop'
                        },
                        {
                          title: 'Sustainable Fashion Revolution',
                          videos: 15,
                          views: '1.8M',
                          thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=60&fit=crop'
                        },
                        {
                          title: 'Celebrity Red Carpet Looks',
                          videos: 42,
                          views: '3.1M',
                          thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=100&h=60&fit=crop'
                        }
                      ].map((playlist, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 rounded-lg bg-gray-50 border border-gray-300">
                          <img src={playlist.thumbnail} alt="" className="w-16 h-10 rounded object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-black line-clamp-1">{playlist.title}</p>
                            <p className="text-xs text-gray-600">{playlist.videos} videos • {playlist.views} views</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Playlists Content */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Featured Playlist */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Crown className="h-5 w-5 mr-2 text-yellow-500" />
                          Featured Playlist
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800 border border-yellow-300">
                          Editor's Choice
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
                        <img 
                          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=450&fit=crop" 
                          alt="Featured Playlist" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                          <Button size="lg" className="bg-white text-black">
                            <Play className="h-6 w-6 mr-2" />
                            Play Playlist
                          </Button>
                        </div>
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-yellow-600 text-white">
                            <Crown className="w-3 h-3 mr-1" />
                            Featured Playlist
                          </Badge>
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-black bg-opacity-70 text-white">
                            35 videos
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-xl mb-2">The Evolution of Haute Couture</h3>
                          <p className="text-white text-sm opacity-90">A comprehensive journey through the history and artistry of haute couture fashion</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img 
                              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" 
                              alt="Creator" 
                              className="w-10 h-10 rounded-full"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-black">Fashion History Institute</span>
                                <Star className="w-4 h-4 text-blue-500 fill-current" />
                              </div>
                              <span className="text-sm text-gray-600">892K subscribers</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Heart className="w-4 h-4 mr-1" />
                              Save
                            </Button>
                            <Button variant="outline" size="sm" className="border-black text-black">
                              <Share2 className="w-4 h-4 mr-1" />
                              Share
                            </Button>
                            <Button size="sm" className="bg-black text-white">
                              <UserPlus className="w-4 h-4 mr-1" />
                              Follow
                            </Button>
                          </div>
                        </div>

                        {/* Playlist Info */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 border border-gray-300 rounded-lg">
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">35</div>
                            <div className="text-xs text-gray-600">Videos</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">4.8</div>
                            <div className="text-xs text-gray-600">Rating</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">1.8M</div>
                            <div className="text-xs text-gray-600">Views</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-black">18h</div>
                            <div className="text-xs text-gray-600">Duration</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Playlist Search & Filters */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-black">All Playlists</h3>
                      <div className="flex gap-2">
                        <Select defaultValue="popular">
                          <SelectTrigger className="w-40 border-black">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="popular">Most Popular</SelectItem>
                            <SelectItem value="newest">Newest</SelectItem>
                            <SelectItem value="trending">Trending</SelectItem>
                            <SelectItem value="duration">Longest</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search playlists by name, creator, or theme..."
                          className="pl-10 border-black"
                        />
                      </div>
                      <Select defaultValue="all">
                        <SelectTrigger className="w-40 border-black">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          <SelectItem value="fashion-week">Fashion Week</SelectItem>
                          <SelectItem value="tutorials">Tutorials</SelectItem>
                          <SelectItem value="documentaries">Documentaries</SelectItem>
                          <SelectItem value="celebrity">Celebrity Style</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Playlists Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        id: 1,
                        title: 'Street Style Chronicles: Global Fashion Capitals',
                        description: 'Exploring street fashion from New York, Paris, Milan, and Tokyo',
                        creator: 'Street Style Global',
                        videos: 42,
                        duration: '12h 35m',
                        views: '2.4M',
                        rating: 4.7,
                        thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=225&fit=crop',
                        category: 'Street Style'
                      },
                      {
                        id: 2,
                        title: 'Sustainable Fashion: The Future is Green',
                        description: 'A comprehensive look at eco-friendly fashion brands and practices',
                        creator: 'EcoFashion TV',
                        videos: 28,
                        duration: '8h 42m',
                        views: '1.8M',
                        rating: 4.9,
                        thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=225&fit=crop',
                        category: 'Sustainability'
                      },
                      {
                        id: 3,
                        title: 'Luxury Brand Masterclass Collection',
                        description: 'Inside stories and craftsmanship of the world\'s most prestigious brands',
                        creator: 'Luxury Insider',
                        videos: 35,
                        duration: '15h 20m',
                        views: '3.2M',
                        rating: 4.8,
                        thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=225&fit=crop',
                        category: 'Luxury'
                      },
                      {
                        id: 4,
                        title: 'Fashion Photography: Behind the Lens',
                        description: 'Techniques and stories from top fashion photographers',
                        creator: 'Photo Fashion Hub',
                        videos: 24,
                        duration: '6h 15m',
                        views: '1.5M',
                        rating: 4.6,
                        thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=225&fit=crop',
                        category: 'Photography'
                      },
                      {
                        id: 5,
                        title: 'Vintage Fashion Revival: Decades of Style',
                        description: 'Exploring fashion trends from the 1920s to the 2000s',
                        creator: 'Vintage Vibes',
                        videos: 50,
                        duration: '18h 45m',
                        views: '2.7M',
                        rating: 4.7,
                        thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=225&fit=crop',
                        category: 'Vintage'
                      },
                      {
                        id: 6,
                        title: 'Fashion Technology Innovation Lab',
                        description: '3D printing, AI, and the future of fashion technology',
                        creator: 'Tech Fashion Forward',
                        videos: 18,
                        duration: '5h 30m',
                        views: '980K',
                        rating: 4.5,
                        thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=225&fit=crop',
                        category: 'Technology'
                      }
                    ].map((playlist) => (
                      <Card key={playlist.id} className="bg-white border-2 border-gray-300">
                        <CardContent className="p-4">
                          <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-3">
                            <img 
                              src={playlist.thumbnail}
                              alt={playlist.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0">
                              <Button size="sm" className="bg-white text-black">
                                <Play className="h-4 w-4 mr-1" />
                                Play All
                              </Button>
                            </div>
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                <List className="w-2 h-2 mr-1" />
                                Playlist
                              </Badge>
                            </div>
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                {playlist.videos} videos
                              </Badge>
                            </div>
                            <div className="absolute bottom-2 left-2 right-2">
                              <div className="bg-black bg-opacity-70 rounded px-2 py-1">
                                <div className="text-white text-sm font-medium line-clamp-1">{playlist.title}</div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="min-w-0 flex-1">
                                <h4 className="font-medium text-black text-sm line-clamp-2 mb-1">{playlist.title}</h4>
                                <p className="text-xs text-gray-600 line-clamp-2 mb-2">{playlist.description}</p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
                                  {playlist.creator[0]}
                                </div>
                                <div>
                                  <div className="text-xs font-medium text-black">{playlist.creator}</div>
                                  <div className="text-xs text-gray-500">{playlist.duration} • {playlist.views} views</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                                <span className="text-xs text-gray-600">{playlist.rating}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                              <div className="flex gap-1">
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Heart className="w-3 h-3" />
                                </Button>
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Bookmark className="w-3 h-3" />
                                </Button>
                                <Button variant="outline" size="sm" className="border-gray-300 text-black text-xs px-2 py-1">
                                  <Share2 className="w-3 h-3" />
                                </Button>
                              </div>
                              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                {playlist.category}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Load More Playlists */}
                  <div className="text-center pt-6">
                    <Button variant="outline" className="border-black text-black">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Load More Playlists
                    </Button>
                  </div>
                </div>
              </div>

              {/* Playlist Viewer Modal */}
              <Dialog>
                <DialogContent className="max-w-6xl max-h-[90vh] p-0">
                  <div className="space-y-4">
                    {/* Playlist Header */}
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <img 
                          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=200&h=120&fit=crop"
                          alt="Playlist"
                          className="w-32 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-purple-100 text-purple-800 border border-purple-300">Playlist</Badge>
                            <Badge variant="outline" className="border-gray-300 text-gray-600">35 videos</Badge>
                          </div>
                          <h2 className="text-2xl font-bold text-black mb-2">Street Style Chronicles: Global Fashion Capitals</h2>
                          <p className="text-lg text-gray-600 mb-3">Exploring street fashion from New York, Paris, Milan, and Tokyo</p>
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">by Fashion Street Global</span>
                            <span className="text-sm text-gray-600">2.4M views</span>
                            <span className="text-sm text-gray-600">Updated 2 days ago</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button className="bg-black text-white">
                            <Play className="w-4 h-4 mr-2" />
                            Play All
                          </Button>
                          <Button variant="outline" className="border-black text-black">
                            <Shuffle className="w-4 h-4 mr-2" />
                            Shuffle
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Playlist Videos */}
                    <div className="p-6">
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((video) => (
                          <div key={video} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 border border-gray-300">
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-gray-500 w-6 text-center">{video}</span>
                              <img 
                                src={`https://images.unsplash.com/photo-${video % 2 === 0 ? '1558769132-cb1aea458c5e' : '1441986300917-64674bd600d8'}?w=120&h=68&fit=crop`}
                                alt={`Video ${video}`}
                                className="w-24 h-14 rounded object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-black line-clamp-2 mb-1">
                                Street Style Analysis: {video % 2 === 0 ? 'Paris Fashion Week' : 'Tokyo Harajuku District'}
                              </h4>
                              <p className="text-xs text-gray-600">Fashion Street Global • 45K views • 3 days ago</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                                  8:45
                                </Badge>
                                <span className="text-xs text-gray-500">HD</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <Play className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </TabsContent>

            {/* Library Tab */}
            <TabsContent value="library" className="space-y-6">
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Library Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Library Stats */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Library className="h-5 w-5 mr-2" />
                        Library Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-black">1,247</div>
                        <div className="text-sm text-gray-600">Total Videos</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-xl font-bold text-black">34h</div>
                          <div className="text-xs text-gray-600">Watch Time</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-black">89</div>
                          <div className="text-xs text-gray-600">Collections</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Access */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Zap className="h-5 w-5 mr-2" />
                        Quick Access
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { name: 'Watch Later', icon: Clock, count: 43, color: 'text-blue-500' },
                        { name: 'Liked Videos', icon: Heart, count: 128, color: 'text-red-500' },
                        { name: 'Downloaded', icon: Download, count: 12, color: 'text-green-500' },
                        { name: 'Recently Watched', icon: Eye, count: 25, color: 'text-purple-500' },
                        { name: 'Favorites', icon: Star, count: 67, color: 'text-yellow-500' },
                        { name: 'Shared by Me', icon: Share2, count: 19, color: 'text-indigo-500' }
                      ].map((item, index) => (
                        <button
                          key={index}
                          className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-300 text-left"
                        >
                          <div className="flex items-center gap-3">
                            <item.icon className={`w-4 h-4 ${item.color}`} />
                            <span className="text-sm font-medium text-black">{item.name}</span>
                          </div>
                          <Badge variant="outline" className="border-gray-300 text-gray-600 text-xs">
                            {item.count}
                          </Badge>
                        </button>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Storage Usage */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <HardDrive className="h-5 w-5 mr-2" />
                        Storage Usage
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Downloaded Videos</span>
                          <span className="text-black font-medium">2.4 GB</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-black h-2 rounded-full" style={{ width: '24%' }}></div>
                        </div>
                        <div className="text-xs text-gray-500">2.4 GB of 10 GB used</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                          <div className="text-sm font-bold text-black">12</div>
                          <div className="text-xs text-gray-600">Downloaded</div>
                        </div>
                        <div className="p-2 bg-gray-50 border border-gray-300 rounded">
                          <div className="text-sm font-bold text-black">7.6 GB</div>
                          <div className="text-xs text-gray-600">Available</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center">
                        <Activity className="h-5 w-5 mr-2" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        {
                          action: 'Watched',
                          title: 'Paris Fashion Week 2024',
                          time: '2 hours ago',
                          type: 'video'
                        },
                        {
                          action: 'Saved to',
                          title: 'Inspiration Collection',
                          time: '5 hours ago',
                          type: 'playlist'
                        },
                        {
                          action: 'Downloaded',
                          title: 'Sustainable Fashion Guide',
                          time: '1 day ago',
                          type: 'download'
                        }
                      ].map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 border border-gray-300">
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-black">
                              <span className="font-medium">{activity.action}</span> {activity.title}
                            </p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Main Library Content */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Library Navigation */}
                  <Card className="bg-white border-2 border-black">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-black">My Library</h2>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Settings className="w-4 h-4 mr-2" />
                            Manage
                          </Button>
                          <Button size="sm" className="bg-black text-white">
                            <Plus className="w-4 h-4 mr-2" />
                            New Collection
                          </Button>
                        </div>
                      </div>

                      {/* Library Tabs */}
                      <div className="flex flex-wrap gap-2">
                        {[
                          'All', 'Watch Later', 'Liked', 'Downloaded', 'History', 'Collections', 'Shared'
                        ].map((tab) => (
                          <Button
                            key={tab}
                            variant="outline"
                            size="sm"
                            className="border-black text-black"
                          >
                            {tab}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Watch Later Section */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 mr-2 text-blue-500" />
                          Watch Later
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            43 videos
                          </Badge>
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Play className="w-4 h-4 mr-1" />
                            Play All
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                          {
                            title: 'Sustainable Fashion: Future Trends',
                            creator: 'EcoFashion TV',
                            duration: '12:45',
                            addedTime: '2 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=170&fit=crop'
                          },
                          {
                            title: 'Milan Fashion Week Behind Scenes',
                            creator: 'Fashion Insider',
                            duration: '18:32',
                            addedTime: '3 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=170&fit=crop'
                          },
                          {
                            title: 'Luxury Brand Marketing Strategies',
                            creator: 'Business Fashion',
                            duration: '25:18',
                            addedTime: '1 week ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=170&fit=crop'
                          }
                        ].map((video, index) => (
                          <div key={index} className="bg-gray-50 border border-gray-300 rounded-lg p-3">
                            <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-3">
                              <img 
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0">
                                <Button size="sm" className="bg-white text-black">
                                  <Play className="h-4 w-4" />
                                </Button>
                              </div>
                              <div className="absolute bottom-2 right-2">
                                <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                  {video.duration}
                                </Badge>
                              </div>
                            </div>
                            <h4 className="font-medium text-black text-sm line-clamp-2 mb-2">{video.title}</h4>
                            <p className="text-xs text-gray-600 mb-2">{video.creator}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">Added {video.addedTime}</span>
                              <Button size="sm" variant="outline" className="border-gray-300 text-black text-xs px-2 py-1">
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="text-center mt-4">
                        <Button variant="outline" className="border-black text-black">
                          View All 43 Videos
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recently Watched */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Eye className="h-5 w-5 mr-2 text-purple-500" />
                          Recently Watched
                        </div>
                        <Button variant="outline" size="sm" className="border-black text-black">
                          <Trash2 className="w-4 h-4 mr-1" />
                          Clear History
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          {
                            title: 'Paris Fashion Week 2024 - Day 3 Highlights',
                            creator: 'Fashion Week Official',
                            duration: '15:42',
                            watchedTime: '2 hours ago',
                            progress: 85,
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=120&h=68&fit=crop'
                          },
                          {
                            title: 'Sustainable Fashion Innovation Lab',
                            creator: 'EcoFashion TV',
                            duration: '22:15',
                            watchedTime: '5 hours ago',
                            progress: 100,
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=68&fit=crop'
                          },
                          {
                            title: 'Luxury Brand Design Process Documentary',
                            creator: 'Luxury Insider',
                            duration: '28:30',
                            watchedTime: 'Yesterday',
                            progress: 45,
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=120&h=68&fit=crop'
                          },
                          {
                            title: 'Street Style Photography Masterclass',
                            creator: 'Photo Fashion Hub',
                            duration: '35:12',
                            watchedTime: '2 days ago',
                            progress: 100,
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=68&fit=crop'
                          }
                        ].map((video, index) => (
                          <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 border border-gray-300">
                            <div className="relative">
                              <img 
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-24 h-14 rounded object-cover"
                              />
                              <div className="absolute bottom-1 right-1">
                                <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                  {video.duration}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-black text-sm line-clamp-2 mb-1">{video.title}</h4>
                              <p className="text-xs text-gray-600 mb-2">{video.creator}</p>
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex-1 bg-gray-200 h-1 rounded-full">
                                  <div 
                                    className="bg-black h-1 rounded-full" 
                                    style={{ width: `${video.progress}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs text-gray-500">{video.progress}%</span>
                              </div>
                              <p className="text-xs text-gray-500">Watched {video.watchedTime}</p>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <Play className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* My Collections */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Folder className="h-5 w-5 mr-2 text-amber-500" />
                          My Collections
                        </div>
                        <Button size="sm" className="bg-black text-white">
                          <Plus className="w-4 h-4 mr-1" />
                          Create Collection
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                          {
                            name: 'Fashion Inspiration',
                            videos: 28,
                            updated: '2 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=170&fit=crop',
                            private: false
                          },
                          {
                            name: 'Design Process Studies',
                            videos: 15,
                            updated: '1 week ago',
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=170&fit=crop',
                            private: true
                          },
                          {
                            name: 'Sustainable Fashion',
                            videos: 34,
                            updated: '3 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=170&fit=crop',
                            private: false
                          },
                          {
                            name: 'Brand Marketing Case Studies',
                            videos: 12,
                            updated: '5 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=170&fit=crop',
                            private: true
                          }
                        ].map((collection, index) => (
                          <div key={index} className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                            <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-3">
                              <img 
                                src={collection.thumbnail}
                                alt={collection.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-2 left-2">
                                <Badge className="bg-black bg-opacity-70 text-white text-xs">
                                  <Folder className="w-2 h-2 mr-1" />
                                  Collection
                                </Badge>
                              </div>
                              <div className="absolute top-2 right-2">
                                {collection.private ? (
                                  <Badge className="bg-red-500 text-white text-xs">
                                    <Lock className="w-2 h-2 mr-1" />
                                    Private
                                  </Badge>
                                ) : (
                                  <Badge className="bg-green-500 text-white text-xs">
                                    <Globe className="w-2 h-2 mr-1" />
                                    Public
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <h4 className="font-medium text-black text-sm line-clamp-1 mb-2">{collection.name}</h4>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs text-gray-600">{collection.videos} videos</span>
                              <span className="text-xs text-gray-500">Updated {collection.updated}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="border-gray-300 text-black text-xs flex-1">
                                <Play className="w-3 h-3 mr-1" />
                                Play
                              </Button>
                              <Button size="sm" variant="outline" className="border-gray-300 text-black text-xs px-2">
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Downloads */}
                  <Card className="bg-white border-2 border-black">
                    <CardHeader>
                      <CardTitle className="text-black flex items-center justify-between">
                        <div className="flex items-center">
                          <Download className="h-5 w-5 mr-2 text-green-500" />
                          Downloaded Videos
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            12 videos • 2.4 GB
                          </Badge>
                          <Button variant="outline" size="sm" className="border-black text-black">
                            <Settings className="w-4 h-4 mr-1" />
                            Manage
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          {
                            title: 'Fashion Photography Complete Course',
                            creator: 'Photo Fashion Academy',
                            size: '485 MB',
                            quality: '1080p',
                            downloadDate: '2 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=120&h=68&fit=crop'
                          },
                          {
                            title: 'Sustainable Materials in Fashion Design',
                            creator: 'EcoFashion Institute',
                            size: '320 MB',
                            quality: '720p',
                            downloadDate: '1 week ago',
                            thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=68&fit=crop'
                          },
                          {
                            title: 'Brand Identity Creation Masterclass',
                            creator: 'Design Studios Pro',
                            size: '892 MB',
                            quality: '1080p',
                            downloadDate: '3 days ago',
                            thumbnail: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=120&h=68&fit=crop'
                          }
                        ].map((download, index) => (
                          <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 border border-gray-300">
                            <img 
                              src={download.thumbnail}
                              alt={download.title}
                              className="w-24 h-14 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-black text-sm line-clamp-2 mb-1">{download.title}</h4>
                              <p className="text-xs text-gray-600 mb-1">{download.creator}</p>
                              <div className="flex items-center gap-3 text-xs text-gray-500">
                                <span>{download.size}</span>
                                <span>{download.quality}</span>
                                <span>Downloaded {download.downloadDate}</span>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Button size="sm" variant="outline" className="border-gray-300 text-black">
                                <Play className="w-3 h-3" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-red-300 text-red-600">
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Video Details Modal */}
          {showVideoDetailsModal && (
            <Dialog open={showVideoDetailsModal} onOpenChange={setShowVideoDetailsModal}>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center text-black">
                    <Video className="w-6 h-6 mr-3 text-black" />
                    Fashion Video Platform Details
                    <Badge className="ml-3 bg-black text-white">{videoDetailsStep} of 4</Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Step Progress Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          videoDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {videoDetailsStep > step ? <Check className="w-5 h-5" /> : step}
                        </div>
                        {step < 4 && <div className={`w-12 h-1 ${videoDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    Step {videoDetailsStep}: {
                      videoDetailsStep === 1 ? 'Platform Overview' :
                      videoDetailsStep === 2 ? 'AI Capabilities' :
                      videoDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                    }
                  </div>
                </div>

                {/* Step 1: Platform Overview */}
                {videoDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Play className="w-5 h-5 mr-2" />
                        Fashion Video Streaming Platform
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Videos</span>
                              <div className="flex items-center">
                                <Video className="w-4 h-4 mr-1 text-green-500" />
                                <span className="font-bold text-green-600">{videoPlatformData.overview.totalVideos.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">Fashion videos in library</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Daily Uploads</span>
                              <span className="font-bold text-blue-600">{videoPlatformData.overview.dailyUploads}</span>
                            </div>
                            <div className="text-xs text-gray-500">New videos uploaded today</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Platform Accuracy</span>
                              <span className="font-bold text-purple-600">{videoPlatformData.overview.platformAccuracy}</span>
                            </div>
                            <div className="text-xs text-gray-500">Content delivery reliability</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Streaming Quality</span>
                              <span className="font-bold text-green-600">{videoPlatformData.overview.streamingQuality}</span>
                            </div>
                            <div className="text-xs text-gray-500">Maximum resolution supported</div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Active Creators</span>
                              <span className="font-bold text-orange-600">{videoPlatformData.overview.activeCreators.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Fashion content creators</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Average Watch Time</span>
                              <span className="font-bold text-red-600">{videoPlatformData.overview.averageWatchTime}</span>
                            </div>
                            <div className="text-xs text-gray-500">Per session engagement</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Views</span>
                              <span className="font-bold text-indigo-600">{videoPlatformData.overview.totalViews.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Lifetime platform views</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Global Reach</span>
                              <span className="font-bold text-teal-600">{videoPlatformData.overview.globalReach}</span>
                            </div>
                            <div className="text-xs text-gray-500">Countries served</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                          AI-Powered Fashion Video Intelligence
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Our video platform leverages advanced AI and machine learning to deliver personalized fashion content discovery, real-time trend analysis, and interactive shopping experiences.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">45K+</div>
                            <div className="text-xs text-gray-600">Fashion Videos</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">99.2%</div>
                            <div className="text-xs text-gray-600">Platform Accuracy</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-red-600 mb-1">18:42</div>
                            <div className="text-xs text-gray-600">Avg Watch Time</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowVideoDetailsModal(false)}>
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setVideoDetailsStep(2)}
                      >
                        Next: AI Capabilities
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: AI Capabilities */}
                {videoDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Advanced Video Capabilities
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {/* Video Streaming */}
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Play className="w-4 h-4 mr-2 text-green-500" />
                            {videoPlatformData.capabilities.videoStreaming.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{videoPlatformData.capabilities.videoStreaming.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Streaming Accuracy</div>
                              <div className="font-bold text-green-600">{videoPlatformData.capabilities.videoStreaming.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{videoPlatformData.capabilities.videoStreaming.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {videoPlatformData.capabilities.videoStreaming.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Content Creation */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Camera className="w-4 h-4 mr-2 text-blue-500" />
                            {videoPlatformData.capabilities.contentCreation.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{videoPlatformData.capabilities.contentCreation.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Creation Accuracy</div>
                              <div className="font-bold text-blue-600">{videoPlatformData.capabilities.contentCreation.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                              <div className="font-bold text-green-600">{videoPlatformData.capabilities.contentCreation.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {videoPlatformData.capabilities.contentCreation.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Analytics */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                            {videoPlatformData.capabilities.analytics.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{videoPlatformData.capabilities.analytics.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Analytics Accuracy</div>
                              <div className="font-bold text-purple-600">{videoPlatformData.capabilities.analytics.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                              <div className="font-bold text-green-600">{videoPlatformData.capabilities.analytics.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {videoPlatformData.capabilities.analytics.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setVideoDetailsStep(1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setVideoDetailsStep(3)}
                      >
                        Next: Technical Infrastructure
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Infrastructure */}
                {videoDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Settings className="w-5 h-5 mr-2" />
                        Video Infrastructure & Performance
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <HardDrive className="w-4 h-4 mr-2 text-blue-500" />
                            Advanced Video Technology Stack
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.videoProcessing}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.aiModels}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.cloudDelivery}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.storageCapacity}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.apiIntegration}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{videoPlatformData.technicalInfrastructure.securityProtocol}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Activity className="w-4 h-4 mr-2 text-purple-500" />
                            Performance Metrics
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-purple-600 mb-1">{videoPlatformData.userMetrics.satisfactionRate}%</div>
                              <div className="text-xs text-gray-600">User Satisfaction</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-blue-600 mb-1">{videoPlatformData.userMetrics.contentQuality}%</div>
                              <div className="text-xs text-gray-600">Content Quality</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-green-600 mb-1">{videoPlatformData.userMetrics.streamingReliability}%</div>
                              <div className="text-xs text-gray-600">Streaming Reliability</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-orange-600 mb-1">{videoPlatformData.userMetrics.creatorRetention}%</div>
                              <div className="text-xs text-gray-600">Creator Retention</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-red-600 mb-1">{videoPlatformData.userMetrics.viewerEngagement}%</div>
                              <div className="text-xs text-gray-600">Viewer Engagement</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-indigo-600 mb-1">{videoPlatformData.userMetrics.revenueGrowth}%</div>
                              <div className="text-xs text-gray-600">Revenue Growth</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setVideoDetailsStep(2)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setVideoDetailsStep(4)}
                      >
                        Next: Professional Features
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {videoDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Crown className="w-5 h-5 mr-2" />
                        Professional Video Solutions
                      </h3>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                        <h4 className="font-bold text-black mb-4 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Fashion Video Management
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Camera className="w-4 h-4 mr-2 text-blue-500" />
                                Creator Studio
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.creatorStudio}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Crown className="w-4 h-4 mr-2 text-purple-500" />
                                Brand Partnerships
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.brandPartnerships}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Radio className="w-4 h-4 mr-2 text-green-500" />
                                Live Streaming
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.liveStreaming}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Shield className="w-4 h-4 mr-2 text-orange-500" />
                                Content Moderation
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.contentModeration}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2 text-red-500" />
                                Analytics Reporting
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.analyticsReporting}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2 text-indigo-500" />
                                Monetization
                              </h5>
                              <p className="text-sm text-gray-700">{videoPlatformData.professionalFeatures.monetization}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black text-white rounded-lg p-6">
                        <h4 className="font-bold text-white mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                          Ready to Transform Your Fashion Video Experience?
                        </h4>
                        <p className="text-gray-300 mb-4">
                          Access advanced video streaming with 99.2% accuracy and professional-grade content creation tools. 
                          Transform your fashion content strategy with intelligent video platform capabilities.
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge className="bg-purple-600 text-white">
                              45K+ Videos
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              99.2% Accuracy
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              18:42 Watch Time
                            </Badge>
                          </div>
                          <Button 
                            className="bg-white text-black hover:bg-gray-100"
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Launch Video Studio
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setVideoDetailsStep(3)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setShowVideoDetailsModal(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Creator Details Modal */}
          {showCreatorDetailsModal && (
            <Dialog open={showCreatorDetailsModal} onOpenChange={setShowCreatorDetailsModal}>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center text-black">
                    <Users className="w-6 h-6 mr-3 text-black" />
                    Fashion Creator Platform Details
                    <Badge className="ml-3 bg-black text-white">{creatorDetailsStep} of 4</Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Step Progress Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          creatorDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {creatorDetailsStep > step ? <Check className="w-5 h-5" /> : step}
                        </div>
                        {step < 4 && <div className={`w-12 h-1 ${creatorDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    Step {creatorDetailsStep}: {
                      creatorDetailsStep === 1 ? 'Creator Overview' :
                      creatorDetailsStep === 2 ? 'Creator Capabilities' :
                      creatorDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                    }
                  </div>
                </div>

                {/* Step 1: Creator Overview */}
                {creatorDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Users className="w-5 h-5 mr-2" />
                        Fashion Creator Ecosystem
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Creators</span>
                              <div className="flex items-center">
                                <Users className="w-4 h-4 mr-1 text-green-500" />
                                <span className="font-bold text-green-600">{creatorPlatformData.overview.totalCreators.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">Fashion content creators</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Active Creators</span>
                              <span className="font-bold text-blue-600">{creatorPlatformData.overview.activeCreators.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Creating content this month</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Platform Accuracy</span>
                              <span className="font-bold text-purple-600">{creatorPlatformData.overview.platformAccuracy}</span>
                            </div>
                            <div className="text-xs text-gray-500">Creator tool reliability</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Success Rate</span>
                              <span className="font-bold text-green-600">{creatorPlatformData.overview.successRate}</span>
                            </div>
                            <div className="text-xs text-gray-500">Creator achievement rate</div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Premium Creators</span>
                              <span className="font-bold text-orange-600">{creatorPlatformData.overview.premiumCreators.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Top-tier fashion creators</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Average Earnings</span>
                              <span className="font-bold text-red-600">{creatorPlatformData.overview.averageEarnings}</span>
                            </div>
                            <div className="text-xs text-gray-500">Per creator monthly income</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Content Uploaded</span>
                              <span className="font-bold text-indigo-600">{creatorPlatformData.overview.contentUploaded}</span>
                            </div>
                            <div className="text-xs text-gray-500">Daily content creation</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Global Creators</span>
                              <span className="font-bold text-teal-600">{creatorPlatformData.overview.globalCreators}</span>
                            </div>
                            <div className="text-xs text-gray-500">Countries represented</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                          AI-Powered Creator Intelligence
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Our creator platform leverages advanced AI to provide content optimization, audience analytics, and revenue maximization tools for fashion creators worldwide.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">8.9K+</div>
                            <div className="text-xs text-gray-600">Active Creators</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">98.4%</div>
                            <div className="text-xs text-gray-600">Platform Accuracy</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-red-600 mb-1">$2,340</div>
                            <div className="text-xs text-gray-600">Avg Monthly Income</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowCreatorDetailsModal(false)}>
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setCreatorDetailsStep(2)}
                      >
                        Next: Creator Capabilities
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Creator Capabilities */}
                {creatorDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Advanced Creator Capabilities
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {/* Content Creation */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Camera className="w-4 h-4 mr-2 text-blue-500" />
                            {creatorPlatformData.capabilities.contentCreation.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{creatorPlatformData.capabilities.contentCreation.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Creation Accuracy</div>
                              <div className="font-bold text-blue-600">{creatorPlatformData.capabilities.contentCreation.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{creatorPlatformData.capabilities.contentCreation.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {creatorPlatformData.capabilities.contentCreation.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Audience Analytics */}
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                            {creatorPlatformData.capabilities.audienceAnalytics.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{creatorPlatformData.capabilities.audienceAnalytics.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Analytics Accuracy</div>
                              <div className="font-bold text-green-600">{creatorPlatformData.capabilities.audienceAnalytics.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Analysis Time</div>
                              <div className="font-bold text-green-600">{creatorPlatformData.capabilities.audienceAnalytics.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {creatorPlatformData.capabilities.audienceAnalytics.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Monetization */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <DollarSign className="w-4 h-4 mr-2 text-purple-500" />
                            {creatorPlatformData.capabilities.monetization.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{creatorPlatformData.capabilities.monetization.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Monetization Accuracy</div>
                              <div className="font-bold text-purple-600">{creatorPlatformData.capabilities.monetization.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                              <div className="font-bold text-green-600">{creatorPlatformData.capabilities.monetization.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {creatorPlatformData.capabilities.monetization.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setCreatorDetailsStep(1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setCreatorDetailsStep(3)}
                      >
                        Next: Technical Infrastructure
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Infrastructure */}
                {creatorDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Settings className="w-5 h-5 mr-2" />
                        Creator Infrastructure & Performance
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <HardDrive className="w-4 h-4 mr-2 text-blue-500" />
                            Advanced Creator Technology Stack
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.videoProcessing}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.aiModels}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.cloudDelivery}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.storageCapacity}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.apiIntegration}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{creatorPlatformData.technicalInfrastructure.securityProtocol}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Activity className="w-4 h-4 mr-2 text-purple-500" />
                            Creator Performance Metrics
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-purple-600 mb-1">{creatorPlatformData.userMetrics.creatorSatisfaction}%</div>
                              <div className="text-xs text-gray-600">Creator Satisfaction</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-blue-600 mb-1">{creatorPlatformData.userMetrics.contentQuality}%</div>
                              <div className="text-xs text-gray-600">Content Quality</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-green-600 mb-1">{creatorPlatformData.userMetrics.platformReliability}%</div>
                              <div className="text-xs text-gray-600">Platform Reliability</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-orange-600 mb-1">{creatorPlatformData.userMetrics.earningsGrowth}%</div>
                              <div className="text-xs text-gray-600">Earnings Growth</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-red-600 mb-1">{creatorPlatformData.userMetrics.audienceGrowth}%</div>
                              <div className="text-xs text-gray-600">Audience Growth</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-indigo-600 mb-1">{creatorPlatformData.userMetrics.brandPartnerships}%</div>
                              <div className="text-xs text-gray-600">Brand Partnerships</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setCreatorDetailsStep(2)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setCreatorDetailsStep(4)}
                      >
                        Next: Professional Features
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {creatorDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Crown className="w-5 h-5 mr-2" />
                        Professional Creator Solutions
                      </h3>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                        <h4 className="font-bold text-black mb-4 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Fashion Creator Management
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Camera className="w-4 h-4 mr-2 text-blue-500" />
                                Studio Tools
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.studioTools}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Crown className="w-4 h-4 mr-2 text-purple-500" />
                                Brand Collaborations
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.brandCollabs}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                                Analytics
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.analytics}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Users className="w-4 h-4 mr-2 text-orange-500" />
                                Community
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.community}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Shield className="w-4 h-4 mr-2 text-red-500" />
                                Support
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.support}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Lightbulb className="w-4 h-4 mr-2 text-indigo-500" />
                                Education
                              </h5>
                              <p className="text-sm text-gray-700">{creatorPlatformData.professionalFeatures.education}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black text-white rounded-lg p-6">
                        <h4 className="font-bold text-white mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                          Ready to Transform Your Fashion Creator Journey?
                        </h4>
                        <p className="text-gray-300 mb-4">
                          Access advanced creator tools with 98.4% accuracy and professional-grade content studio. 
                          Transform your fashion content strategy with intelligent creator platform capabilities.
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge className="bg-purple-600 text-white">
                              8.9K+ Creators
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              98.4% Accuracy
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              $2,340 Avg Income
                            </Badge>
                          </div>
                          <Button 
                            className="bg-white text-black hover:bg-gray-100"
                          >
                            <Camera className="w-4 h-4 mr-2" />
                            Launch Creator Studio
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setCreatorDetailsStep(3)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setShowCreatorDetailsModal(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Upload Video Details Modal */}
          {showUploadDetailsModal && (
            <Dialog open={showUploadDetailsModal} onOpenChange={setShowUploadDetailsModal}>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center text-black">
                    <Upload className="w-6 h-6 mr-3 text-black" />
                    Fashion Video Upload Platform Details
                    <Badge className="ml-3 bg-black text-white">{uploadDetailsStep} of 4</Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Step Progress Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          uploadDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {uploadDetailsStep > step ? <Check className="w-5 h-5" /> : step}
                        </div>
                        {step < 4 && <div className={`w-12 h-1 ${uploadDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    Step {uploadDetailsStep}: {
                      uploadDetailsStep === 1 ? 'Upload Overview' :
                      uploadDetailsStep === 2 ? 'Upload Capabilities' :
                      uploadDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                    }
                  </div>
                </div>

                {/* Step 1: Upload Overview */}
                {uploadDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Upload className="w-5 h-5 mr-2" />
                        Fashion Video Upload System
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Uploads</span>
                              <div className="flex items-center">
                                <Upload className="w-4 h-4 mr-1 text-green-500" />
                                <span className="font-bold text-green-600">{uploadPlatformData.overview.totalUploads.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">Fashion videos uploaded</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Daily Uploads</span>
                              <span className="font-bold text-blue-600">{uploadPlatformData.overview.dailyUploads}</span>
                            </div>
                            <div className="text-xs text-gray-500">Videos uploaded today</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Success Rate</span>
                              <span className="font-bold text-purple-600">{uploadPlatformData.overview.successRate}</span>
                            </div>
                            <div className="text-xs text-gray-500">Upload completion rate</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Processing Accuracy</span>
                              <span className="font-bold text-green-600">{uploadPlatformData.overview.processingAccuracy}</span>
                            </div>
                            <div className="text-xs text-gray-500">Video processing reliability</div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Average Upload Time</span>
                              <span className="font-bold text-orange-600">{uploadPlatformData.overview.averageUploadTime}</span>
                            </div>
                            <div className="text-xs text-gray-500">Per video processing time</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Max File Size</span>
                              <span className="font-bold text-red-600">{uploadPlatformData.overview.maxFileSize}</span>
                            </div>
                            <div className="text-xs text-gray-500">Maximum supported file size</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Supported Formats</span>
                              <span className="font-bold text-indigo-600">{uploadPlatformData.overview.supportedFormats}</span>
                            </div>
                            <div className="text-xs text-gray-500">Video format compatibility</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Cloud Storage</span>
                              <span className="font-bold text-teal-600">{uploadPlatformData.overview.cloudStorage}</span>
                            </div>
                            <div className="text-xs text-gray-500">Storage capacity available</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                          AI-Powered Upload Intelligence
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Our upload platform leverages advanced AI to provide intelligent video processing, automatic optimization, and seamless fashion content distribution.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">45K+</div>
                            <div className="text-xs text-gray-600">Total Uploads</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">99.7%</div>
                            <div className="text-xs text-gray-600">Success Rate</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-red-600 mb-1">2:34</div>
                            <div className="text-xs text-gray-600">Avg Upload Time</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowUploadDetailsModal(false)}>
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setUploadDetailsStep(2)}
                      >
                        Next: Upload Capabilities
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Upload Capabilities */}
                {uploadDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Advanced Upload Capabilities
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {/* Upload Processing */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Upload className="w-4 h-4 mr-2 text-purple-500" />
                            {uploadPlatformData.capabilities.uploadProcessing.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{uploadPlatformData.capabilities.uploadProcessing.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Processing Accuracy</div>
                              <div className="font-bold text-purple-600">{uploadPlatformData.capabilities.uploadProcessing.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{uploadPlatformData.capabilities.uploadProcessing.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {uploadPlatformData.capabilities.uploadProcessing.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Content Optimization */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
                            {uploadPlatformData.capabilities.contentOptimization.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{uploadPlatformData.capabilities.contentOptimization.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Optimization Accuracy</div>
                              <div className="font-bold text-blue-600">{uploadPlatformData.capabilities.contentOptimization.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                              <div className="font-bold text-green-600">{uploadPlatformData.capabilities.contentOptimization.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {uploadPlatformData.capabilities.contentOptimization.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Distribution Engine */}
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Globe className="w-4 h-4 mr-2 text-green-500" />
                            {uploadPlatformData.capabilities.distributionEngine.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{uploadPlatformData.capabilities.distributionEngine.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Distribution Accuracy</div>
                              <div className="font-bold text-green-600">{uploadPlatformData.capabilities.distributionEngine.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Delivery Time</div>
                              <div className="font-bold text-green-600">{uploadPlatformData.capabilities.distributionEngine.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {uploadPlatformData.capabilities.distributionEngine.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setUploadDetailsStep(1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setUploadDetailsStep(3)}
                      >
                        Next: Technical Infrastructure
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Infrastructure */}
                {uploadDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Settings className="w-5 h-5 mr-2" />
                        Upload Infrastructure & Performance
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <HardDrive className="w-4 h-4 mr-2 text-blue-500" />
                            Advanced Upload Technology Stack
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.uploadTechnology}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.videoProcessing}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.storageSystem}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.securityProtocol}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.apiIntegration}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{uploadPlatformData.technicalInfrastructure.qualityControl}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Activity className="w-4 h-4 mr-2 text-purple-500" />
                            Upload Performance Metrics
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-purple-600 mb-1">{uploadPlatformData.userMetrics.uploadSuccess}%</div>
                              <div className="text-xs text-gray-600">Upload Success</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-blue-600 mb-1">{uploadPlatformData.userMetrics.processingSpeed}%</div>
                              <div className="text-xs text-gray-600">Processing Speed</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-green-600 mb-1">{uploadPlatformData.userMetrics.userSatisfaction}%</div>
                              <div className="text-xs text-gray-600">User Satisfaction</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-orange-600 mb-1">{uploadPlatformData.userMetrics.contentQuality}%</div>
                              <div className="text-xs text-gray-600">Content Quality</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-red-600 mb-1">{uploadPlatformData.userMetrics.deliveryReliability}%</div>
                              <div className="text-xs text-gray-600">Delivery Reliability</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-indigo-600 mb-1">{uploadPlatformData.userMetrics.platformStability}%</div>
                              <div className="text-xs text-gray-600">Platform Stability</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setUploadDetailsStep(2)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setUploadDetailsStep(4)}
                      >
                        Next: Professional Features
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {uploadDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Crown className="w-5 h-5 mr-2" />
                        Professional Upload Solutions
                      </h3>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                        <h4 className="font-bold text-black mb-4 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Fashion Video Upload Management
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Upload className="w-4 h-4 mr-2 text-blue-500" />
                                Upload Studio
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.uploadStudio}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Settings className="w-4 h-4 mr-2 text-purple-500" />
                                Content Manager
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.contentManager}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                                Analytics
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.analytics}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Clock className="w-4 h-4 mr-2 text-orange-500" />
                                Scheduling
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.scheduling}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2 text-red-500" />
                                Monetization
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.monetization}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Users className="w-4 h-4 mr-2 text-indigo-500" />
                                Collaboration
                              </h5>
                              <p className="text-sm text-gray-700">{uploadPlatformData.professionalFeatures.collaboration}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black text-white rounded-lg p-6">
                        <h4 className="font-bold text-white mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                          Ready to Transform Your Fashion Video Uploads?
                        </h4>
                        <p className="text-gray-300 mb-4">
                          Access advanced upload processing with 99.7% success rate and professional-grade content management tools. 
                          Transform your fashion content strategy with intelligent upload platform capabilities.
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge className="bg-purple-600 text-white">
                              45K+ Uploads
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              99.7% Success
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              2:34 Avg Time
                            </Badge>
                          </div>
                          <Button 
                            className="bg-white text-black hover:bg-gray-100"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Launch Upload Studio
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setUploadDetailsStep(3)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setShowUploadDetailsModal(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Series Details Modal */}
          {showSeriesDetailsModal && (
            <Dialog open={showSeriesDetailsModal} onOpenChange={setShowSeriesDetailsModal}>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center text-black">
                    <VideoLibrary className="w-6 h-6 mr-3 text-black" />
                    Fashion Series Platform Details
                    <Badge className="ml-3 bg-black text-white">{seriesDetailsStep} of 4</Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Step Progress Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          seriesDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {seriesDetailsStep > step ? <Check className="w-5 h-5" /> : step}
                        </div>
                        {step < 4 && <div className={`w-12 h-1 ${seriesDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    Step {seriesDetailsStep}: {
                      seriesDetailsStep === 1 ? 'Series Overview' :
                      seriesDetailsStep === 2 ? 'Series Capabilities' :
                      seriesDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                    }
                  </div>
                </div>

                {/* Step 1: Series Overview */}
                {seriesDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <VideoLibrary className="w-5 h-5 mr-2" />
                        Fashion Series Platform
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Series</span>
                              <div className="flex items-center">
                                <VideoLibrary className="w-4 h-4 mr-1 text-purple-500" />
                                <span className="font-bold text-purple-600">{seriesPlatformData.overview.totalSeries.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">Fashion series available</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Episodes</span>
                              <span className="font-bold text-blue-600">{seriesPlatformData.overview.totalEpisodes.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Episodes across all series</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Completion Rate</span>
                              <span className="font-bold text-green-600">{seriesPlatformData.overview.completionRate}</span>
                            </div>
                            <div className="text-xs text-gray-500">Series completion by viewers</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Average Rating</span>
                              <span className="font-bold text-yellow-600">{seriesPlatformData.overview.averageRating}</span>
                            </div>
                            <div className="text-xs text-gray-500">User rating across platform</div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Watch Time</span>
                              <span className="font-bold text-orange-600">{seriesPlatformData.overview.watchTime}</span>
                            </div>
                            <div className="text-xs text-gray-500">Average total watch time</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Categories</span>
                              <span className="font-bold text-indigo-600">{seriesPlatformData.overview.categories}</span>
                            </div>
                            <div className="text-xs text-gray-500">Fashion content categories</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Creators</span>
                              <span className="font-bold text-red-600">{seriesPlatformData.overview.creators}</span>
                            </div>
                            <div className="text-xs text-gray-500">Active series creators</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Subscribers</span>
                              <span className="font-bold text-teal-600">{seriesPlatformData.overview.subscribers}</span>
                            </div>
                            <div className="text-xs text-gray-500">Platform subscribers</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-purple-500" />
                          Premium Fashion Series Network
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Our series platform delivers comprehensive fashion storytelling through professional multi-episode content with advanced analytics and viewer engagement.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">847</div>
                            <div className="text-xs text-gray-600">Total Series</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">94.8%</div>
                            <div className="text-xs text-gray-600">Completion Rate</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-blue-600 mb-1">12.4K</div>
                            <div className="text-xs text-gray-600">Episodes</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowSeriesDetailsModal(false)}>
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSeriesDetailsStep(2)}
                      >
                        Next: Series Capabilities
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Series Capabilities */}
                {seriesDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Advanced Series Capabilities
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {/* Series Production */}
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <VideoLibrary className="w-4 h-4 mr-2 text-blue-500" />
                            {seriesPlatformData.capabilities.seriesProduction.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{seriesPlatformData.capabilities.seriesProduction.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Production Accuracy</div>
                              <div className="font-bold text-blue-600">{seriesPlatformData.capabilities.seriesProduction.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{seriesPlatformData.capabilities.seriesProduction.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {seriesPlatformData.capabilities.seriesProduction.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Content Curation */}
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 border border-green-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                            {seriesPlatformData.capabilities.contentCuration.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{seriesPlatformData.capabilities.contentCuration.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Curation Accuracy</div>
                              <div className="font-bold text-green-600">{seriesPlatformData.capabilities.contentCuration.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Processing Time</div>
                              <div className="font-bold text-green-600">{seriesPlatformData.capabilities.contentCuration.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {seriesPlatformData.capabilities.contentCuration.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Distribution Platform */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Globe className="w-4 h-4 mr-2 text-purple-500" />
                            {seriesPlatformData.capabilities.distributionPlatform.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{seriesPlatformData.capabilities.distributionPlatform.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Distribution Accuracy</div>
                              <div className="font-bold text-purple-600">{seriesPlatformData.capabilities.distributionPlatform.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Delivery Time</div>
                              <div className="font-bold text-green-600">{seriesPlatformData.capabilities.distributionPlatform.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {seriesPlatformData.capabilities.distributionPlatform.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSeriesDetailsStep(1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSeriesDetailsStep(3)}
                      >
                        Next: Technical Infrastructure
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Infrastructure */}
                {seriesDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Settings className="w-5 h-5 mr-2" />
                        Series Infrastructure & Performance
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <HardDrive className="w-4 h-4 mr-2 text-blue-500" />
                            Advanced Series Technology Stack
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.productionTechnology}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.contentManagement}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.distributionNetwork}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <BarChart3 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.analyticsEngine}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.interactiveFeatures}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Shield className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{seriesPlatformData.technicalInfrastructure.qualityAssurance}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Activity className="w-4 h-4 mr-2 text-purple-500" />
                            Series Performance Metrics
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-purple-600 mb-1">{seriesPlatformData.userMetrics.seriesSuccess}%</div>
                              <div className="text-xs text-gray-600">Series Success</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-blue-600 mb-1">{seriesPlatformData.userMetrics.viewerSatisfaction}%</div>
                              <div className="text-xs text-gray-600">Viewer Satisfaction</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-green-600 mb-1">{seriesPlatformData.userMetrics.completionRate}%</div>
                              <div className="text-xs text-gray-600">Completion Rate</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-orange-600 mb-1">{seriesPlatformData.userMetrics.contentQuality}%</div>
                              <div className="text-xs text-gray-600">Content Quality</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-red-600 mb-1">{seriesPlatformData.userMetrics.platformReliability}%</div>
                              <div className="text-xs text-gray-600">Platform Reliability</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-indigo-600 mb-1">{seriesPlatformData.userMetrics.audienceGrowth}%</div>
                              <div className="text-xs text-gray-600">Audience Growth</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSeriesDetailsStep(2)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSeriesDetailsStep(4)}
                      >
                        Next: Professional Features
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {seriesDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Crown className="w-5 h-5 mr-2" />
                        Professional Series Solutions
                      </h3>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                        <h4 className="font-bold text-black mb-4 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Fashion Series Management
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <VideoLibrary className="w-4 h-4 mr-2 text-blue-500" />
                                Series Studio
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.seriesStudio}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Archive className="w-4 h-4 mr-2 text-purple-500" />
                                Content Library
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.contentLibrary}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2 text-green-500" />
                                Audience Insights
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.audienceInsights}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2 text-red-500" />
                                Monetization
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.monetization}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Globe className="w-4 h-4 mr-2 text-orange-500" />
                                Distribution
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.distribution}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Users className="w-4 h-4 mr-2 text-indigo-500" />
                                Collaboration
                              </h5>
                              <p className="text-sm text-gray-700">{seriesPlatformData.professionalFeatures.collaboration}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black text-white rounded-lg p-6">
                        <h4 className="font-bold text-white mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                          Ready to Transform Your Fashion Series Strategy?
                        </h4>
                        <p className="text-gray-300 mb-4">
                          Access advanced series production with 94.8% completion rate and professional-grade content management tools. 
                          Transform your fashion storytelling with intelligent series platform capabilities.
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge className="bg-purple-600 text-white">
                              847 Series
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              94.8% Completion
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              12.4K Episodes
                            </Badge>
                          </div>
                          <Button 
                            className="bg-white text-black hover:bg-gray-100"
                          >
                            <VideoLibrary className="w-4 h-4 mr-2" />
                            Launch Series Studio
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSeriesDetailsStep(3)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setShowSeriesDetailsModal(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Subscription Details Modal */}
          {showSubscriptionDetailsModal && (
            <Dialog open={showSubscriptionDetailsModal} onOpenChange={setShowSubscriptionDetailsModal}>
              <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-black border-black">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold flex items-center text-black">
                    <UserPlus className="w-6 h-6 mr-3 text-black" />
                    Fashion Subscription Platform Details
                    <Badge className="ml-3 bg-black text-white">{subscriptionDetailsStep} of 4</Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Step Progress Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          subscriptionDetailsStep >= step ? 'bg-black text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {subscriptionDetailsStep > step ? <Check className="w-5 h-5" /> : step}
                        </div>
                        {step < 4 && <div className={`w-12 h-1 ${subscriptionDetailsStep > step ? 'bg-black' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    Step {subscriptionDetailsStep}: {
                      subscriptionDetailsStep === 1 ? 'Subscription Overview' :
                      subscriptionDetailsStep === 2 ? 'Platform Capabilities' :
                      subscriptionDetailsStep === 3 ? 'Technical Infrastructure' : 'Professional Features'
                    }
                  </div>
                </div>

                {/* Step 1: Subscription Overview */}
                {subscriptionDetailsStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <UserPlus className="w-5 h-5 mr-2" />
                        Fashion Subscription Platform
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Total Subscribers</span>
                              <div className="flex items-center">
                                <Users className="w-4 h-4 mr-1 text-blue-500" />
                                <span className="font-bold text-blue-600">{subscriptionPlatformData.overview.totalSubscribers.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500">Fashion platform subscribers</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Active Subscriptions</span>
                              <span className="font-bold text-green-600">{subscriptionPlatformData.overview.activeSubscriptions.toLocaleString()}</span>
                            </div>
                            <div className="text-xs text-gray-500">Currently active subscriptions</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Subscription Rate</span>
                              <span className="font-bold text-purple-600">{subscriptionPlatformData.overview.subscriptionRate}</span>
                            </div>
                            <div className="text-xs text-gray-500">Conversion rate to subscriptions</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Average Retention</span>
                              <span className="font-bold text-orange-600">{subscriptionPlatformData.overview.averageRetention}</span>
                            </div>
                            <div className="text-xs text-gray-500">Average subscriber retention</div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Monthly Growth</span>
                              <span className="font-bold text-green-600">{subscriptionPlatformData.overview.monthlyGrowth}</span>
                            </div>
                            <div className="text-xs text-gray-500">Month-over-month growth</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Premium Tiers</span>
                              <span className="font-bold text-indigo-600">{subscriptionPlatformData.overview.premiumTiers}</span>
                            </div>
                            <div className="text-xs text-gray-500">Subscription tier options</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Content Hours</span>
                              <span className="font-bold text-red-600">{subscriptionPlatformData.overview.contentHours}</span>
                            </div>
                            <div className="text-xs text-gray-500">Total premium content hours</div>
                          </div>
                          
                          <div className="bg-white rounded-lg p-4 border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600">Exclusive Content</span>
                              <span className="font-bold text-teal-600">{subscriptionPlatformData.overview.exclusiveContent}</span>
                            </div>
                            <div className="text-xs text-gray-500">Subscriber-only content pieces</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
                        <h4 className="font-bold text-black mb-3 flex items-center">
                          <Crown className="w-4 h-4 mr-2 text-blue-500" />
                          Premium Fashion Subscription Network
                        </h4>
                        <p className="text-gray-700 mb-4">
                          Our subscription platform delivers exclusive fashion content with premium access to designer insights, early releases, and VIP community features.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-blue-600 mb-1">2.8M</div>
                            <div className="text-xs text-gray-600">Total Subscribers</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-purple-600 mb-1">87.3%</div>
                            <div className="text-xs text-gray-600">Subscription Rate</div>
                          </div>
                          <div className="bg-white rounded-lg p-3 border text-center">
                            <div className="text-2xl font-bold text-green-600 mb-1">14.2</div>
                            <div className="text-xs text-gray-600">Avg Retention (months)</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setShowSubscriptionDetailsModal(false)}>
                        Close
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSubscriptionDetailsStep(2)}
                      >
                        Next: Platform Capabilities
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Platform Capabilities */}
                {subscriptionDetailsStep === 2 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Sparkles className="w-5 h-5 mr-2" />
                        Advanced Subscription Capabilities
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {/* Subscription Management */}
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Settings className="w-4 h-4 mr-2 text-green-500" />
                            {subscriptionPlatformData.capabilities.subscriptionManagement.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{subscriptionPlatformData.capabilities.subscriptionManagement.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Management Accuracy</div>
                              <div className="font-bold text-green-600">{subscriptionPlatformData.capabilities.subscriptionManagement.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{subscriptionPlatformData.capabilities.subscriptionManagement.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {subscriptionPlatformData.capabilities.subscriptionManagement.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Content Access */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Shield className="w-4 h-4 mr-2 text-purple-500" />
                            {subscriptionPlatformData.capabilities.contentAccess.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{subscriptionPlatformData.capabilities.contentAccess.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Access Control Accuracy</div>
                              <div className="font-bold text-purple-600">{subscriptionPlatformData.capabilities.contentAccess.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Access Time</div>
                              <div className="font-bold text-green-600">{subscriptionPlatformData.capabilities.contentAccess.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {subscriptionPlatformData.capabilities.contentAccess.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Engagement Platform */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Users className="w-4 h-4 mr-2 text-blue-500" />
                            {subscriptionPlatformData.capabilities.engagementPlatform.name}
                          </h4>
                          <p className="text-gray-700 mb-4">{subscriptionPlatformData.capabilities.engagementPlatform.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Engagement Accuracy</div>
                              <div className="font-bold text-blue-600">{subscriptionPlatformData.capabilities.engagementPlatform.accuracy}</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-xs text-gray-500 mb-1">Response Time</div>
                              <div className="font-bold text-green-600">{subscriptionPlatformData.capabilities.engagementPlatform.responseTime}</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            {subscriptionPlatformData.capabilities.engagementPlatform.features.map((feature, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSubscriptionDetailsStep(1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSubscriptionDetailsStep(3)}
                      >
                        Next: Technical Infrastructure
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Technical Infrastructure */}
                {subscriptionDetailsStep === 3 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Settings className="w-5 h-5 mr-2" />
                        Subscription Infrastructure & Performance
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-6">
                        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 border border-gray-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <HardDrive className="w-4 h-4 mr-2 text-blue-500" />
                            Advanced Subscription Technology Stack
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.subscriptionTechnology}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Shield className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.accessControl}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <CreditCard className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.paymentProcessing}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <BarChart3 className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.analyticsEngine}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Globe className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.contentDelivery}</span>
                            </div>
                            <div className="flex items-start space-x-2">
                              <Lock className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{subscriptionPlatformData.technicalInfrastructure.securityProtocol}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                          <h4 className="font-bold text-black mb-3 flex items-center">
                            <Activity className="w-4 h-4 mr-2 text-purple-500" />
                            Subscription Performance Metrics
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-purple-600 mb-1">{subscriptionPlatformData.userMetrics.subscriptionSuccess}%</div>
                              <div className="text-xs text-gray-600">Subscription Success</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-blue-600 mb-1">{subscriptionPlatformData.userMetrics.subscriberSatisfaction}%</div>
                              <div className="text-xs text-gray-600">Subscriber Satisfaction</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-green-600 mb-1">{subscriptionPlatformData.userMetrics.retentionRate}%</div>
                              <div className="text-xs text-gray-600">Retention Rate</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-orange-600 mb-1">{subscriptionPlatformData.userMetrics.contentEngagement}%</div>
                              <div className="text-xs text-gray-600">Content Engagement</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-red-600 mb-1">{subscriptionPlatformData.userMetrics.platformReliability}%</div>
                              <div className="text-xs text-gray-600">Platform Reliability</div>
                            </div>
                            <div className="bg-white rounded-lg p-3 border text-center">
                              <div className="text-lg font-bold text-indigo-600 mb-1">{subscriptionPlatformData.userMetrics.revenueGrowth}%</div>
                              <div className="text-xs text-gray-600">Revenue Growth</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSubscriptionDetailsStep(2)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setSubscriptionDetailsStep(4)}
                      >
                        Next: Professional Features
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Professional Features */}
                {subscriptionDetailsStep === 4 && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-4 flex items-center text-black">
                        <Crown className="w-5 h-5 mr-2" />
                        Professional Subscription Solutions
                      </h3>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200 mb-6">
                        <h4 className="font-bold text-black mb-4 flex items-center">
                          <Star className="w-4 h-4 mr-2 text-yellow-500" />
                          Enterprise Fashion Subscription Management
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Settings className="w-4 h-4 mr-2 text-blue-500" />
                                Subscription Studio
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.subscriptionStudio}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
                                Subscriber Insights
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.subscriberInsights}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Sparkles className="w-4 h-4 mr-2 text-green-500" />
                                Content Curation
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.contentCuration}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2 text-red-500" />
                                Revenue Optimization
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.revenueOptimization}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Users className="w-4 h-4 mr-2 text-orange-500" />
                                Community Management
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.communityManagement}</p>
                            </div>
                            
                            <div className="bg-white rounded-lg p-4 border">
                              <h5 className="font-semibold text-black mb-2 flex items-center">
                                <Brain className="w-4 h-4 mr-2 text-indigo-500" />
                                Business Intelligence
                              </h5>
                              <p className="text-sm text-gray-700">{subscriptionPlatformData.professionalFeatures.businessIntelligence}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-black text-white rounded-lg p-6">
                        <h4 className="font-bold text-white mb-3 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                          Ready to Transform Your Fashion Subscription Strategy?
                        </h4>
                        <p className="text-gray-300 mb-4">
                          Access advanced subscription management with 87.3% success rate and professional-grade subscriber analytics. 
                          Transform your fashion content monetization with intelligent subscription platform capabilities.
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Badge className="bg-purple-600 text-white">
                              2.8M Subscribers
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              87.3% Success
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              14.2 Mo Retention
                            </Badge>
                          </div>
                          <Button 
                            className="bg-white text-black hover:bg-gray-100"
                          >
                            <UserPlus className="w-4 h-4 mr-2" />
                            Launch Subscription Studio
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={() => setSubscriptionDetailsStep(3)}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button 
                        className="bg-black text-white hover:bg-gray-800"
                        onClick={() => setShowSubscriptionDetailsModal(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          )}

          {/* Video Player Modal */}
          <Dialog open={showVideoPlayer} onOpenChange={setShowVideoPlayer}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0">
              {selectedVideo && (
                <div className="space-y-4">
                  {/* Video Player */}
                  <div className="relative bg-black rounded-t-lg overflow-hidden">
                    <div className="aspect-video relative">
                      <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        poster={selectedVideo.thumbnail}
                        controls
                        autoPlay={isAutoplay}
                      >
                        <source src={selectedVideo.videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>

                  {/* Video Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h2 className="text-2xl font-bold text-black mb-2">{selectedVideo.title}</h2>
                      <p className="text-lg text-gray-600">{selectedVideo.designer}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <span className="flex items-center text-sm text-gray-600">
                          <Eye className="w-4 h-4 mr-1" />
                          {selectedVideo.views.toLocaleString()} views
                        </span>
                        <span className="text-sm text-gray-600">
                          {new Date(selectedVideo.releaseDate).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleVideoAction(selectedVideo.id, 'like')}
                          className={likedVideos.includes(selectedVideo.id) ? 'bg-red-50 border-red-200' : ''}
                        >
                          <ThumbsUp className={`w-4 h-4 mr-1 ${likedVideos.includes(selectedVideo.id) ? 'text-red-500 fill-current' : ''}`} />
                          {selectedVideo.likes.toLocaleString()}
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleVideoAction(selectedVideo.id, 'save')}
                        >
                          <Bookmark className={`w-4 h-4 mr-1 ${savedVideos.includes(selectedVideo.id) ? 'fill-current' : ''}`} />
                          Save
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleVideoAction(selectedVideo.id, 'share')}
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center gap-3 mb-3">
                        <img 
                          src={selectedVideo.creator.avatar} 
                          alt={selectedVideo.creator.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-black">{selectedVideo.creator.name}</p>
                            {selectedVideo.creator.verified && <Star className="w-4 h-4 text-blue-500 fill-current" />}
                          </div>
                          <p className="text-sm text-gray-600">{selectedVideo.creator.subscribers.toLocaleString()} subscribers</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <UserPlus className="w-4 h-4 mr-1" />
                          Subscribe
                        </Button>
                      </div>
                      
                      <p className="text-gray-700">{selectedVideo.description}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {selectedVideo.tags.map(tag => (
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
        </div>
      </div>
    </div>
  );
}