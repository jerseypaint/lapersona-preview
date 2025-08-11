import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, TrendingUp, Star, Crown, DollarSign, Users, Target, Zap, Award, Calendar, 
  Clock, ArrowUp, ArrowDown, Brain, Rocket, Globe, Shield, Trophy, Flame, Eye, 
  BarChart3, Coins, Timer, AlertTriangle, CheckCircle, XCircle, Activity, LineChart, 
  PieChart, Sparkles, Bot, Wallet, CreditCard, Gamepad2, Share2, MessageCircle, 
  ThumbsUp, Bookmark, RefreshCw, Filter, SortAsc, TrendingDown, Percent, Play, 
  Pause, Volume2, VolumeX, Maximize, Monitor, Smartphone, Radio, Hash,
  Gift, Gem, Lock, Unlock, Bell, Settings, MoreHorizontal, ChevronDown, ChevronUp,
  Plus, Minus, X, Check, Home, Library, Headphones, SkipBack, SkipForward,
  Shuffle, Repeat, Menu, Disc, Lightbulb, Flag, PhoneCall, Mail, ExternalLink,
  Wifi, Bluetooth, Battery, Signal, VolumeOff, AlarmClock, CalendarDays, History,
  Archive, Layers, Grid, List, Copy, Link, Save, Edit, Trash2, Upload, Download,
  Info, HelpCircle, Crosshair, Navigation, MapPin, Compass, Database, Server,
  Cloud, CloudRain, Sun, Moon, Sunrise, Sunset, Wind, Thermometer, Droplets,
  Snowflake, Umbrella, Gauge, Radar, Satellite, Telescope, Microscope, Atom,
  Dna, Fingerprint, Scan, QrCode, Barcode, CameraOff, MicOff, VideoOff,
  WifiOff, BluetoothOff, Airplay, Cast, PowerOff, Power, Cpu, HardDrive,
  Usb, Mouse, Keyboard, Printer, Webcam, Gamepad,
  Joystick, Headset, Speaker, Radio as RadioIcon,
  Tv, Monitor as MonitorIcon, Tablet, Watch, Smartphone as SmartphoneIcon,
  Camera, Video, Mic, MessageSquare, Heart, Send, Layers as StreamIcon, 
  TrendingUp as LiveIcon, Waves, Fullscreen, PictureInPicture
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat, FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaReddit, FaPinterest, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

// Enhanced interfaces for sophisticated live streaming platform
interface EnhancedLiveStream {
  id: string;
  title: string;
  description: string;
  extendedDescription: string;
  category: 'fashion-shows' | 'styling-sessions' | 'brand-reveals' | 'celebrity-talks' | 'tutorials' | 'behind-scenes' | 'shopping-live' | 'trend-discussions' | 'expert-panels' | 'challenges' | 'collaborations' | 'qa-sessions';
  subcategory: string;
  streamer: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
    followers: number;
    reputation: number;
    badges: string[];
    socialMedia: {
      instagram?: string;
      tiktok?: string;
      youtube?: string;
      twitter?: string;
    };
    specializations: string[];
    location: string;
    languages: string[];
  };
  viewers: {
    current: number;
    peak: number;
    total: number;
    engagement: number;
    demographics: {
      ageGroups: { range: string; percentage: number }[];
      genders: { type: string; percentage: number }[];
      locations: { country: string; percentage: number }[];
    };
  };
  status: 'live' | 'starting-soon' | 'ended' | 'scheduled' | 'replaying' | 'premium-only';
  startTime: Date;
  duration: number;
  estimatedEndTime: Date;
  thumbnail: string;
  quality: '720p' | '1080p' | '4K' | 'VR';
  features: {
    chat: boolean;
    donations: boolean;
    shopping: boolean;
    polls: boolean;
    qa: boolean;
    multiCamera: boolean;
    screenShare: boolean;
    guestMode: boolean;
    recording: boolean;
    highlights: boolean;
  };
  monetization: {
    subscriptions: boolean;
    donations: boolean;
    shopping: boolean;
    sponsorship: boolean;
    exclusiveContent: boolean;
    virtualGifts: boolean;
    tipGoals: { goal: number; current: number; description: string }[];
  };
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    reactions: { type: string; count: number; emoji: string }[];
    polls: { question: string; options: string[]; votes: number[] }[];
    trending: boolean;
    featured: boolean;
  };
  content: {
    products: { id: string; name: string; price: number; link: string; featured: boolean }[];
    brands: string[];
    collections: string[];
    trends: string[];
    hashtags: string[];
    mentions: string[];
  };
  technical: {
    streamUrl: string;
    chatUrl: string;
    quality: string[];
    languages: string[];
    subtitles: boolean;
    accessibility: string[];
    latency: 'low' | 'medium' | 'high';
    buffering: number;
    connectionQuality: number;
  };
  moderation: {
    moderators: string[];
    rules: string[];
    bannedWords: string[];
    slowMode: boolean;
    subscribersOnly: boolean;
    verified: boolean;
    aiModeration: boolean;
  };
  analytics: {
    impressions: number;
    clickThrough: number;
    conversionRate: number;
    revenue: number;
    avgWatchTime: number;
    retentionRate: number;
    peakMoments: { time: number; description: string; viewers: number }[];
    socialMentions: number;
    viralityScore: number;
  };
  collaboration: {
    guests: string[];
    brands: string[];
    sponsors: string[];
    partnerships: string[];
    crossPromotion: string[];
  };
  premium: {
    exclusive: boolean;
    membershipRequired: boolean;
    tierAccess: string[];
    specialPerks: string[];
    price: number;
  };
  recording: {
    available: boolean;
    highlights: string[];
    timestamps: { time: number; label: string; thumbnail: string }[];
    downloadable: boolean;
    socialClips: string[];
  };
  interactivity: {
    shoppableProducts: boolean;
    livePolls: boolean;
    qaSessions: boolean;
    giveaways: boolean;
    challenges: boolean;
    virtualTryOn: boolean;
    ar3dModels: boolean;
  };
}

interface StreamAnalytics {
  totalViewers: number;
  liveStreams: number;
  totalRevenue: number;
  avgEngagement: number;
  topCategories: string[];
  trendingStreams: string[];
  newStreamers: number;
  premiumSubscribers: number;
  dailyGrowth: number;
  globalViewers: { country: string; count: number }[];
}

interface UserProfile {
  userId: string;
  username: string;
  avatar: string;
  tier: 'viewer' | 'supporter' | 'vip' | 'moderator' | 'creator';
  subscriptions: string[];
  following: string[];
  watchHistory: string[];
  preferences: {
    categories: string[];
    languages: string[];
    notifications: boolean;
    autoPlay: boolean;
    quality: string;
    chatEnabled: boolean;
  };
  achievements: string[];
  totalWatchTime: number;
  donationsGiven: number;
  reputation: number;
}

interface LiveEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  startTime: Date;
  endTime: Date;
  hosts: string[];
  guests: string[];
  sponsors: string[];
  prizes: string[];
  participants: number;
  featured: boolean;
  premium: boolean;
  streamUrl: string;
  chatUrl: string;
}

export default function LiveStreams() {
  const { toast } = useToast();

  // Enhanced state management
  const [activeTab, setActiveTab] = useState("live-now");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedQuality, setSelectedQuality] = useState<string>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [sortBy, setSortBy] = useState("viewers");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "featured">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStream, setSelectedStream] = useState<EnhancedLiveStream | null>(null);
  const [showStreamModal, setShowStreamModal] = useState(false);
  const [showCreateStreamModal, setShowCreateStreamModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chatEnabled, setChatEnabled] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [followingOnly, setFollowingOnly] = useState(false);
  const [premiumOnly, setPremiumOnly] = useState(false);
  const [favoriteStreams, setFavoriteStreams] = useState<string[]>([]);
  const [subscribedStreams, setSubscribedStreams] = useState<string[]>([]);
  const [realTimeAnalytics, setRealTimeAnalytics] = useState<StreamAnalytics>({
    totalViewers: 847392,
    liveStreams: 2847,
    totalRevenue: 1847392,
    avgEngagement: 78.4,
    topCategories: ["fashion-shows", "styling-sessions", "brand-reveals"],
    trendingStreams: ["Fashion Week Live", "Celebrity Style Talk", "Designer Showcase"],
    newStreamers: 234,
    premiumSubscribers: 45829,
    dailyGrowth: 12.7,
    globalViewers: [
      { country: "United States", count: 234892 },
      { country: "United Kingdom", count: 189473 },
      { country: "France", count: 156382 },
      { country: "Italy", count: 134827 },
      { country: "Japan", count: 89473 }
    ]
  });
  const [userProfile, setUserProfile] = useState<UserProfile>({
    userId: "user123",
    username: "FashionEnthusiast",
    avatar: "👗",
    tier: "vip",
    subscriptions: ["fashion-oracle", "style-guru", "trend-master"],
    following: ["designer-streams", "celebrity-talks", "fashion-weeks"],
    watchHistory: ["stream1", "stream2", "stream3"],
    preferences: {
      categories: ["fashion-shows", "styling-sessions", "brand-reveals"],
      languages: ["English", "French", "Italian"],
      notifications: true,
      autoPlay: true,
      quality: "1080p",
      chatEnabled: true
    },
    achievements: ["Early Supporter", "Fashion Expert", "Community Leader", "Trendsetter"],
    totalWatchTime: 2847,
    donationsGiven: 1294,
    reputation: 87
  });
  const [liveEvents, setLiveEvents] = useState([
    {
      id: "event-1",
      title: "Paris Fashion Week Live Coverage",
      description: "Exclusive behind-the-scenes access to Paris Fashion Week with top designers and celebrities",
      category: "fashion-shows",
      startTime: "Today 4:30 PM EST",
      participants: 89473,
      featured: true,
      premium: true,
      streamUrl: "https://live.example.com/paris-fashion-week",
      icon: "🇫🇷"
    },
    {
      id: "event-2",
      title: "Celebrity Styling Masterclass",
      description: "Learn from Hollywood's top stylists as they reveal their secrets",
      category: "styling-sessions",
      startTime: "Tomorrow 2:00 PM EST",
      participants: 67384,
      featured: true,
      premium: false,
      streamUrl: "https://live.example.com/celebrity-styling",
      icon: "⭐"
    },
    {
      id: "event-3",
      title: "Luxury Brand Collaboration Reveal",
      description: "Witness the unveiling of the year's most anticipated fashion collaboration",
      category: "brand-reveals",
      startTime: "Today 8:00 PM EST",
      participants: 134827,
      featured: true,
      premium: true,
      streamUrl: "https://live.example.com/luxury-collab",
      icon: "💎"
    },
    {
      id: "event-4",
      title: "Sustainable Fashion Summit",
      description: "Industry leaders discuss the future of eco-conscious fashion",
      category: "expert-panels",
      startTime: "Thursday 10:00 AM EST",
      participants: 45729,
      featured: false,
      premium: false,
      streamUrl: "https://live.example.com/sustainable-fashion",
      icon: "🌱"
    }
  ]);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeAnalytics(prev => ({
        totalViewers: prev.totalViewers + Math.floor(Math.random() * 1000 - 500),
        liveStreams: prev.liveStreams + Math.floor(Math.random() * 10 - 5),
        totalRevenue: prev.totalRevenue + Math.floor(Math.random() * 50000),
        avgEngagement: Math.max(60, Math.min(95, prev.avgEngagement + (Math.random() - 0.5) * 2)),
        topCategories: prev.topCategories,
        trendingStreams: prev.trendingStreams,
        newStreamers: prev.newStreamers + Math.floor(Math.random() * 5),
        premiumSubscribers: prev.premiumSubscribers + Math.floor(Math.random() * 100),
        dailyGrowth: Math.max(5, Math.min(25, prev.dailyGrowth + (Math.random() - 0.5) * 1)),
        globalViewers: prev.globalViewers.map(viewer => ({
          ...viewer,
          count: viewer.count + Math.floor(Math.random() * 1000 - 500)
        }))
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Helper functions for enhanced functionality





  const [enhancedLiveStreams, setEnhancedLiveStreams] = useState<EnhancedLiveStream[]>([
    {
      id: "stream-1",
      title: "LIVE: Milan Fashion Week 2025 - Exclusive Designer Runway Shows",
      description: "Join us for live coverage of Milan Fashion Week featuring exclusive designer presentations",
      extendedDescription: "Experience the pinnacle of fashion as we bring you exclusive live coverage from Milan Fashion Week 2025. Get unprecedented behind-the-scenes access to the world's most prestigious runway shows, featuring collections from Versace, Prada, Armani, and emerging designers. Our expert commentators will provide real-time insights into trends, techniques, and the business of high fashion.",
      category: "fashion-shows",
      subcategory: "runway-coverage",
      streamer: {
        id: "fashionoracle",
        name: "Isabella Rossi",
        username: "@fashionoracle",
        avatar: "👑",
        verified: true,
        tier: "diamond",
        followers: 2847392,
        reputation: 98,
        badges: ["Fashion Week Expert", "Verified Insider", "Trend Prophet", "Industry Legend"],
        socialMedia: {
          instagram: "@fashionoracle",
          tiktok: "@fashionoracle",
          youtube: "FashionOracle",
          twitter: "@fashionoracle"
        },
        specializations: ["Runway Analysis", "Designer Interviews", "Fashion Business", "Trend Forecasting"],
        location: "Milan, Italy",
        languages: ["English", "Italian", "French", "Spanish"]
      },
      viewers: {
        current: 189473,
        peak: 234827,
        total: 1847392,
        engagement: 89.4,
        demographics: {
          ageGroups: [
            { range: "18-24", percentage: 32 },
            { range: "25-34", percentage: 28 },
            { range: "35-44", percentage: 24 },
            { range: "45-54", percentage: 12 },
            { range: "55+", percentage: 4 }
          ],
          genders: [
            { type: "Female", percentage: 68 },
            { type: "Male", percentage: 29 },
            { type: "Non-binary", percentage: 3 }
          ],
          locations: [
            { country: "Italy", percentage: 28 },
            { country: "United States", percentage: 24 },
            { country: "France", percentage: 18 },
            { country: "United Kingdom", percentage: 15 },
            { country: "Other", percentage: 15 }
          ]
        }
      },
      status: "live",
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: 180,
      estimatedEndTime: new Date(Date.now() + 1 * 60 * 60 * 1000),
      thumbnail: "https://example.com/milan-fw-thumb.jpg",
      quality: "4K",
      features: {
        chat: true,
        donations: true,
        shopping: true,
        polls: true,
        qa: true,
        multiCamera: true,
        screenShare: false,
        guestMode: true,
        recording: true,
        highlights: true
      },
      monetization: {
        subscriptions: true,
        donations: true,
        shopping: true,
        sponsorship: true,
        exclusiveContent: true,
        virtualGifts: true,
        tipGoals: [
          { goal: 50000, current: 34782, description: "VIP Backstage Access" },
          { goal: 25000, current: 25000, description: "Designer Interview Unlocked!" },
          { goal: 10000, current: 10000, description: "Exclusive Content Package!" }
        ]
      },
      engagement: {
        likes: 89473,
        comments: 234827,
        shares: 45829,
        saves: 78394,
        reactions: [
          { type: "love", count: 45829, emoji: "❤️" },
          { type: "fire", count: 38472, emoji: "🔥" },
          { type: "wow", count: 28947, emoji: "😮" },
          { type: "clap", count: 19473, emoji: "👏" },
          { type: "fashion", count: 67382, emoji: "👗" }
        ],
        polls: [
          { 
            question: "Which collection impressed you most?", 
            options: ["Versace", "Prada", "Armani", "Emerging Designers"], 
            votes: [45829, 38472, 28947, 34827] 
          }
        ],
        trending: true,
        featured: true
      },
      content: {
        products: [
          { id: "prod-1", name: "Versace Silk Dress", price: 2800, link: "/product/versace-silk-dress", featured: true },
          { id: "prod-2", name: "Prada Leather Bag", price: 3200, link: "/product/prada-leather-bag", featured: true },
          { id: "prod-3", name: "Armani Blazer", price: 1800, link: "/product/armani-blazer", featured: false }
        ],
        brands: ["Versace", "Prada", "Armani", "Dolce & Gabbana", "Moschino"],
        collections: ["Spring/Summer 2025", "Resort 2025", "Capsule Collections"],
        trends: ["Sustainable Luxury", "Digital Fashion", "Maximalist Prints", "Architectural Silhouettes"],
        hashtags: ["#MilanFashionWeek", "#Runway2025", "#LuxuryFashion", "#DesignerSpotlight"],
        mentions: ["@versace", "@prada", "@armani", "@dolcegabbana"]
      },
      technical: {
        streamUrl: "https://live.fashionstream.com/milan-fw-2025",
        chatUrl: "https://chat.fashionstream.com/milan-fw-2025",
        quality: ["4K", "1080p", "720p", "480p"],
        languages: ["English", "Italian", "French", "Spanish"],
        subtitles: true,
        accessibility: ["Audio Description", "Sign Language", "Closed Captions"],
        latency: "low",
        buffering: 0.02,
        connectionQuality: 98
      },
      moderation: {
        moderators: ["@moderator1", "@moderator2", "@moderator3"],
        rules: ["Be respectful", "No spam", "No self-promotion", "Stay on topic"],
        bannedWords: ["inappropriate", "spam", "promotion"],
        slowMode: false,
        subscribersOnly: false,
        verified: true,
        aiModeration: true
      },
      analytics: {
        impressions: 5847392,
        clickThrough: 12.4,
        conversionRate: 8.7,
        revenue: 284739,
        avgWatchTime: 142,
        retentionRate: 78.4,
        peakMoments: [
          { time: 3600, description: "Versace Collection Reveal", viewers: 234827 },
          { time: 5400, description: "Celebrity Guest Appearance", viewers: 198473 },
          { time: 7200, description: "Designer Interview", viewers: 189473 }
        ],
        socialMentions: 89473,
        viralityScore: 94
      },
      collaboration: {
        guests: ["Anna Wintour", "Donatella Versace", "Miuccia Prada"],
        brands: ["Versace", "Prada", "Armani"],
        sponsors: ["Fashion Institute", "Milan Fashion Council"],
        partnerships: ["Vogue Italia", "Harper's Bazaar", "Elle"],
        crossPromotion: ["Fashion Week Official", "Designer Collective"]
      },
      premium: {
        exclusive: false,
        membershipRequired: false,
        tierAccess: ["all"],
        specialPerks: ["Exclusive Chat", "Priority Support", "Bonus Content"],
        price: 0
      },
      recording: {
        available: true,
        highlights: ["Best Moments", "Designer Interviews", "Behind Scenes"],
        timestamps: [
          { time: 0, label: "Stream Start", thumbnail: "thumb1.jpg" },
          { time: 1800, label: "First Collection", thumbnail: "thumb2.jpg" },
          { time: 3600, label: "Versace Show", thumbnail: "thumb3.jpg" },
          { time: 5400, label: "Celebrity Moment", thumbnail: "thumb4.jpg" }
        ],
        downloadable: true,
        socialClips: ["clip1.mp4", "clip2.mp4", "clip3.mp4"]
      },
      interactivity: {
        shoppableProducts: true,
        livePolls: true,
        qaSessions: true,
        giveaways: true,
        challenges: false,
        virtualTryOn: true,
        ar3dModels: true
      }
    },
    {
      id: "stream-2",
      title: "Exclusive: Celebrity Style Breakdown with A-List Fashion Expert",
      description: "Get insider analysis of the latest celebrity red carpet looks and street style moments",
      extendedDescription: "Join celebrity stylist Marcus Chen for an exclusive deep-dive into the most talked-about celebrity fashion moments of the week. From red carpet glamour to casual street style, we'll break down every detail, reveal styling secrets, and show you how to recreate these iconic looks on any budget. Plus, live Q&A with fashion industry insiders.",
      category: "celebrity-talks",
      subcategory: "style-analysis",
      streamer: {
        id: "styleguru",
        name: "Marcus Chen",
        username: "@styleguru",
        avatar: "✨",
        verified: true,
        tier: "platinum",
        followers: 1847392,
        reputation: 94,
        badges: ["Celebrity Stylist", "Red Carpet Expert", "Trend Setter", "Fashion Insider"],
        socialMedia: {
          instagram: "@styleguru",
          tiktok: "@styleguru",
          youtube: "StyleGuruOfficial"
        },
        specializations: ["Celebrity Styling", "Red Carpet Analysis", "Street Style", "Budget Fashion"],
        location: "Los Angeles, USA",
        languages: ["English", "Mandarin", "Korean"]
      },
      viewers: {
        current: 89473,
        peak: 134827,
        total: 847392,
        engagement: 92.7,
        demographics: {
          ageGroups: [
            { range: "18-24", percentage: 38 },
            { range: "25-34", percentage: 31 },
            { range: "35-44", percentage: 19 },
            { range: "45-54", percentage: 9 },
            { range: "55+", percentage: 3 }
          ],
          genders: [
            { type: "Female", percentage: 74 },
            { type: "Male", percentage: 23 },
            { type: "Non-binary", percentage: 3 }
          ],
          locations: [
            { country: "United States", percentage: 42 },
            { country: "Canada", percentage: 18 },
            { country: "United Kingdom", percentage: 15 },
            { country: "Australia", percentage: 12 },
            { country: "Other", percentage: 13 }
          ]
        }
      },
      status: "live",
      startTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
      duration: 120,
      estimatedEndTime: new Date(Date.now() + 1 * 60 * 60 * 1000),
      thumbnail: "https://example.com/celebrity-style-thumb.jpg",
      quality: "1080p",
      features: {
        chat: true,
        donations: true,
        shopping: true,
        polls: true,
        qa: true,
        multiCamera: false,
        screenShare: true,
        guestMode: true,
        recording: true,
        highlights: true
      },
      monetization: {
        subscriptions: true,
        donations: true,
        shopping: true,
        sponsorship: true,
        exclusiveContent: false,
        virtualGifts: true,
        tipGoals: [
          { goal: 30000, current: 28947, description: "Celebrity Stylist Q&A" },
          { goal: 15000, current: 15000, description: "Budget Recreation Tutorial!" },
          { goal: 7500, current: 7500, description: "Styling Tips Unlocked!" }
        ]
      },
      engagement: {
        likes: 67382,
        comments: 189473,
        shares: 34827,
        saves: 56394,
        reactions: [
          { type: "love", count: 34827, emoji: "❤️" },
          { type: "star", count: 28947, emoji: "⭐" },
          { type: "fashion", count: 45829, emoji: "👗" },
          { type: "fire", count: 23847, emoji: "🔥" }
        ],
        polls: [
          { 
            question: "Which celebrity had the best look this week?", 
            options: ["Zendaya", "Timothée Chalamet", "Anya Taylor-Joy", "Michael B. Jordan"], 
            votes: [28947, 23847, 19473, 16829] 
          }
        ],
        trending: true,
        featured: true
      },
      content: {
        products: [
          { id: "prod-4", name: "Celebrity-Inspired Dress", price: 89, link: "/product/celebrity-dress", featured: true },
          { id: "prod-5", name: "Statement Accessories Set", price: 45, link: "/product/accessories-set", featured: true },
          { id: "prod-6", name: "Designer Dupe Bag", price: 129, link: "/product/designer-dupe", featured: false }
        ],
        brands: ["Zara", "H&M", "ASOS", "Shein", "Affordable Luxury"],
        collections: ["Celebrity Dupes", "Red Carpet Inspired", "Street Style Essentials"],
        trends: ["Celebrity Minimalism", "Statement Accessories", "Color Blocking", "Vintage Revival"],
        hashtags: ["#CelebrityStyle", "#RedCarpet", "#StyleBreakdown", "#FashionAnalysis"],
        mentions: ["@zendaya", "@tchalamet", "@anyataylorjoy", "@michaelbjordan"]
      },
      technical: {
        streamUrl: "https://live.fashionstream.com/celebrity-style",
        chatUrl: "https://chat.fashionstream.com/celebrity-style",
        quality: ["1080p", "720p", "480p"],
        languages: ["English", "Spanish"],
        subtitles: true,
        accessibility: ["Closed Captions", "Audio Description"],
        latency: "medium",
        buffering: 0.05,
        connectionQuality: 95
      },
      moderation: {
        moderators: ["@fashionmod", "@stylemod"],
        rules: ["Respectful discussion", "No personal attacks", "Stay fashion-focused"],
        bannedWords: ["inappropriate", "spam"],
        slowMode: true,
        subscribersOnly: false,
        verified: true,
        aiModeration: true
      },
      analytics: {
        impressions: 3847392,
        clickThrough: 15.7,
        conversionRate: 11.2,
        revenue: 189473,
        avgWatchTime: 98,
        retentionRate: 84.3,
        peakMoments: [
          { time: 1800, description: "Zendaya Look Analysis", viewers: 134827 },
          { time: 3600, description: "Budget Recreation Demo", viewers: 128947 },
          { time: 4500, description: "Live Q&A Session", viewers: 119473 }
        ],
        socialMentions: 67382,
        viralityScore: 88
      },
      collaboration: {
        guests: ["Fashion Editor", "Celebrity Stylist"],
        brands: ["Fashion Brands", "Makeup Brands"],
        sponsors: ["Style Platform", "Fashion App"],
        partnerships: ["Celebrity Magazine", "Fashion Blog"],
        crossPromotion: ["Style Influencers", "Fashion Reviewers"]
      },
      premium: {
        exclusive: false,
        membershipRequired: false,
        tierAccess: ["all"],
        specialPerks: ["Style Guide Download", "Exclusive Tips"],
        price: 0
      },
      recording: {
        available: true,
        highlights: ["Best Looks", "Styling Tips", "Q&A Highlights"],
        timestamps: [
          { time: 0, label: "Welcome", thumbnail: "thumb1.jpg" },
          { time: 900, label: "First Look", thumbnail: "thumb2.jpg" },
          { time: 1800, label: "Zendaya Analysis", thumbnail: "thumb3.jpg" },
          { time: 3600, label: "Budget Tips", thumbnail: "thumb4.jpg" }
        ],
        downloadable: true,
        socialClips: ["clip1.mp4", "clip2.mp4"]
      },
      interactivity: {
        shoppableProducts: true,
        livePolls: true,
        qaSessions: true,
        giveaways: true,
        challenges: true,
        virtualTryOn: false,
        ar3dModels: false
      }
    },
    {
      id: "stream-3",
      title: "BREAKING: Designer Brand Collaboration Reveal + Exclusive Shopping",
      description: "World premiere of the most anticipated fashion collaboration of the year with exclusive shopping access",
      extendedDescription: "Be among the first to witness the unveiling of the year's most secretive fashion collaboration between two iconic brands. This exclusive live event features the designers themselves presenting the collection, behind-the-scenes creation stories, and immediate shopping access for viewers. Limited quantities available during the stream only!",
      category: "brand-reveals",
      subcategory: "collaboration-launch",
      streamer: {
        id: "trendmaster",
        name: "Sofia Rodriguez",
        username: "@trendmaster",
        avatar: "🚀",
        verified: true,
        tier: "gold",
        followers: 1294738,
        reputation: 91,
        badges: ["Exclusive Access", "Brand Partner", "Shopping Expert", "First Look"],
        socialMedia: {
          instagram: "@trendmaster",
          tiktok: "@trendmaster",
          youtube: "TrendMasterTV"
        },
        specializations: ["Brand Collaborations", "Exclusive Reveals", "Shopping Guidance", "Fashion Business"],
        location: "New York, USA",
        languages: ["English", "Spanish", "Portuguese"]
      },
      viewers: {
        current: 156382,
        peak: 189473,
        total: 1294738,
        engagement: 94.8,
        demographics: {
          ageGroups: [
            { range: "18-24", percentage: 35 },
            { range: "25-34", percentage: 33 },
            { range: "35-44", percentage: 22 },
            { range: "45-54", percentage: 8 },
            { range: "55+", percentage: 2 }
          ],
          genders: [
            { type: "Female", percentage: 72 },
            { type: "Male", percentage: 25 },
            { type: "Non-binary", percentage: 3 }
          ],
          locations: [
            { country: "United States", percentage: 35 },
            { country: "Brazil", percentage: 20 },
            { country: "Mexico", percentage: 15 },
            { country: "Spain", percentage: 12 },
            { country: "Other", percentage: 18 }
          ]
        }
      },
      status: "live",
      startTime: new Date(Date.now() - 45 * 60 * 1000),
      duration: 90,
      estimatedEndTime: new Date(Date.now() + 45 * 60 * 1000),
      thumbnail: "https://example.com/brand-collab-thumb.jpg",
      quality: "1080p",
      features: {
        chat: true,
        donations: true,
        shopping: true,
        polls: true,
        qa: false,
        multiCamera: true,
        screenShare: false,
        guestMode: true,
        recording: false,
        highlights: true
      },
      monetization: {
        subscriptions: true,
        donations: true,
        shopping: true,
        sponsorship: true,
        exclusiveContent: true,
        virtualGifts: true,
        tipGoals: [
          { goal: 40000, current: 38472, description: "Designer Meet & Greet" },
          { goal: 20000, current: 20000, description: "Exclusive Discount Code!" },
          { goal: 10000, current: 10000, description: "Behind Scenes Access!" }
        ]
      },
      engagement: {
        likes: 78394,
        comments: 298473,
        shares: 56382,
        saves: 89473,
        reactions: [
          { type: "fire", count: 45829, emoji: "🔥" },
          { type: "love", count: 39847, emoji: "❤️" },
          { type: "wow", count: 34782, emoji: "😮" },
          { type: "money", count: 28947, emoji: "💸" },
          { type: "fashion", count: 67382, emoji: "👗" }
        ],
        polls: [
          { 
            question: "Which piece will you buy first?", 
            options: ["Limited Edition Bag", "Signature Dress", "Statement Jacket", "Complete Set"], 
            votes: [34827, 28947, 23847, 45829] 
          }
        ],
        trending: true,
        featured: true
      },
      content: {
        products: [
          { id: "collab-1", name: "Limited Edition Collaboration Bag", price: 450, link: "/product/collab-bag", featured: true },
          { id: "collab-2", name: "Signature Collaboration Dress", price: 280, link: "/product/collab-dress", featured: true },
          { id: "collab-3", name: "Statement Collaboration Jacket", price: 380, link: "/product/collab-jacket", featured: true }
        ],
        brands: ["Brand A", "Brand B", "Collaboration Partners"],
        collections: ["Exclusive Collaboration", "Limited Edition", "Designer Partnership"],
        trends: ["Brand Fusion", "Limited Releases", "Exclusive Access", "Collaboration Culture"],
        hashtags: ["#BrandCollab", "#ExclusiveReveal", "#LimitedEdition", "#DesignerPartnership"],
        mentions: ["@brandsecret", "@designerreveal", "@exclusiveaccess"]
      },
      technical: {
        streamUrl: "https://live.fashionstream.com/brand-reveal",
        chatUrl: "https://chat.fashionstream.com/brand-reveal",
        quality: ["1080p", "720p", "480p"],
        languages: ["English", "Spanish"],
        subtitles: true,
        accessibility: ["Closed Captions"],
        latency: "low",
        buffering: 0.03,
        connectionQuality: 97
      },
      moderation: {
        moderators: ["@brandmod", "@shoppingmod", "@exclusivemod"],
        rules: ["No spam", "Respectful shopping", "No price complaints", "Enjoy the reveal"],
        bannedWords: ["spam", "fake", "scam"],
        slowMode: true,
        subscribersOnly: true,
        verified: true,
        aiModeration: true
      },
      analytics: {
        impressions: 4582947,
        clickThrough: 18.9,
        conversionRate: 14.7,
        revenue: 384729,
        avgWatchTime: 67,
        retentionRate: 89.2,
        peakMoments: [
          { time: 900, description: "Collaboration Reveal", viewers: 189473 },
          { time: 2700, description: "Shopping Launch", viewers: 178394 },
          { time: 3600, description: "Designer Interview", viewers: 156382 }
        ],
        socialMentions: 89473,
        viralityScore: 96
      },
      collaboration: {
        guests: ["Brand Designers", "Creative Directors"],
        brands: ["Collaboration Brands", "Partner Retailers"],
        sponsors: ["Fashion Platform", "Shopping App"],
        partnerships: ["Fashion Media", "Influencer Network"],
        crossPromotion: ["Brand Accounts", "Designer Profiles"]
      },
      premium: {
        exclusive: true,
        membershipRequired: true,
        tierAccess: ["gold", "platinum", "diamond"],
        specialPerks: ["Early Access", "Exclusive Discounts", "VIP Shopping"],
        price: 25
      },
      recording: {
        available: false,
        highlights: ["Reveal Moment", "Shopping Launch", "Designer Interview"],
        timestamps: [
          { time: 0, label: "Stream Start", thumbnail: "thumb1.jpg" },
          { time: 900, label: "Big Reveal", thumbnail: "thumb2.jpg" },
          { time: 2700, label: "Shopping Opens", thumbnail: "thumb3.jpg" }
        ],
        downloadable: false,
        socialClips: ["reveal-clip.mp4", "shopping-clip.mp4"]
      },
      interactivity: {
        shoppableProducts: true,
        livePolls: true,
        qaSessions: false,
        giveaways: true,
        challenges: false,
        virtualTryOn: true,
        ar3dModels: true
      }
    }
  ]);

  // Enhanced categories
  const categories = [
    { id: "all", name: "All Streams", icon: Target, count: enhancedLiveStreams.length, color: "#6B7280" },
    { id: "fashion-shows", name: "Fashion Shows", icon: Star, count: 1, color: "#8B5CF6" },
    { id: "styling-sessions", name: "Styling Sessions", icon: Sparkles, count: 0, color: "#10B981" },
    { id: "brand-reveals", name: "Brand Reveals", icon: Crown, count: 1, color: "#F59E0B" },
    { id: "celebrity-talks", name: "Celebrity Talks", icon: Users, count: 1, color: "#EF4444" },
    { id: "tutorials", name: "Tutorials", icon: Brain, count: 0, color: "#06B6D4" },
    { id: "behind-scenes", name: "Behind Scenes", icon: Eye, count: 0, color: "#84CC16" },
    { id: "shopping-live", name: "Shopping Live", icon: DollarSign, count: 0, color: "#EC4899" },
    { id: "trend-discussions", name: "Trend Discussions", icon: TrendingUp, count: 0, color: "#F97316" },
    { id: "expert-panels", name: "Expert Panels", icon: Award, count: 0, color: "#059669" }
  ];

  // Quality options
  const qualityOptions = [
    { id: "all", name: "All Quality", color: "#6B7280" },
    { id: "4K", name: "4K Ultra HD", color: "#8B5CF6" },
    { id: "1080p", name: "1080p Full HD", color: "#10B981" },
    { id: "720p", name: "720p HD", color: "#F59E0B" },
    { id: "VR", name: "VR Experience", color: "#EF4444" }
  ];

  // Language options
  const languageOptions = [
    { id: "all", name: "All Languages" },
    { id: "English", name: "English" },
    { id: "French", name: "French" },
    { id: "Italian", name: "Italian" },
    { id: "Spanish", name: "Spanish" },
    { id: "German", name: "German" },
    { id: "Japanese", name: "Japanese" },
    { id: "Korean", name: "Korean" },
    { id: "Mandarin", name: "Mandarin" }
  ];

  // Enhanced functions

  const handleFollowStreamer = (streamerId: string) => {
    const updatedFollowing = userProfile.following.includes(streamerId)
      ? userProfile.following.filter(id => id !== streamerId)
      : [...userProfile.following, streamerId];
    
    setUserProfile(prev => ({
      ...prev,
      following: updatedFollowing
    }));

    toast({
      title: updatedFollowing.includes(streamerId) ? "Following!" : "Unfollowed",
      description: updatedFollowing.includes(streamerId) 
        ? "You'll get notifications for this streamer" 
        : "No longer following this streamer"
    });
  };

  const handleSubscribeStream = (streamId: string) => {
    const updatedSubscriptions = subscribedStreams.includes(streamId)
      ? subscribedStreams.filter(id => id !== streamId)
      : [...subscribedStreams, streamId];
    
    setSubscribedStreams(updatedSubscriptions);

    toast({
      title: updatedSubscriptions.includes(streamId) ? "Subscribed!" : "Unsubscribed",
      description: updatedSubscriptions.includes(streamId)
        ? "Premium features unlocked for this stream"
        : "Subscription cancelled"
    });
  };

  const handleStartLiveStream = () => {
    // Create comprehensive new live stream
    const newStreamId = `live-${Date.now()}`;
    const newStream = {
      id: newStreamId,
      title: "My Fashion Live Stream",
      description: "Join me for real-time fashion tips and styling advice!",
      extendedDescription: "Welcome to my live fashion stream where I'll be sharing the latest trends, styling tips, and answering your fashion questions in real-time.",
      category: "styling-sessions" as const,
      subcategory: "Personal Styling",
      streamer: {
        id: "user-1",
        name: userProfile.username,
        username: userProfile.username,
        avatar: userProfile.avatar,
        verified: false,
        tier: userProfile.tier as "bronze" | "silver" | "gold" | "platinum" | "diamond",
        followers: 1247,
        reputation: userProfile.reputation,
        badges: ["New Streamer", "Fashion Enthusiast"],
        socialMedia: {},
        specializations: ["Personal Styling", "Fashion Tips"],
        location: "Fashion City, USA",
        languages: ["English"]
      },
      viewers: {
        current: 5,
        peak: 5,
        total: 5,
        engagement: 100,
        demographics: {
          ageGroups: [{ range: "25-34", percentage: 100 }],
          genders: [{ type: "Female", percentage: 100 }],
          locations: [{ country: "United States", percentage: 100 }]
        }
      },
      status: "live" as const,
      startTime: new Date(),
      duration: 0,
      estimatedEndTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      thumbnail: "",
      quality: "1080p",
      features: {
        chat: true,
        donations: true,
        shopping: true,
        polls: true,
        qa: true,
        multiCamera: false,
        screenShare: false,
        guestMode: false,
        recording: true,
        highlights: true
      },
      monetization: {
        subscriptions: false,
        donations: true,
        shopping: false,
        sponsorship: false,
        exclusiveContent: false,
        virtualGifts: true,
        tipGoals: [
          { goal: 100, current: 0, description: "First Stream Goal!" }
        ]
      },
      engagement: {
        likes: 8,
        comments: 3,
        shares: 1,
        saves: 2,
        reactions: [
          { type: "love", count: 5, emoji: "❤️" },
          { type: "star", count: 3, emoji: "⭐" }
        ],
        polls: [],
        trending: false,
        featured: false
      },
      content: {
        products: [],
        brands: [],
        collections: [],
        trends: ["Personal Style", "Fashion Tips"],
        hashtags: ["#MyFirstStream", "#FashionTips"],
        mentions: []
      },
      technical: {
        streamUrl: `https://live.fashionstream.com/${newStreamId}`,
        chatUrl: `https://chat.fashionstream.com/${newStreamId}`,
        quality: ["1080p", "720p", "480p"],
        languages: ["English"],
        subtitles: false,
        accessibility: [],
        latency: "medium",
        buffering: 0.02,
        connectionQuality: 95
      },
      moderation: {
        moderators: [userProfile.username],
        rules: ["Be respectful", "Fashion-focused discussion"],
        bannedWords: [],
        slowMode: false,
        subscribersOnly: false,
        verified: false,
        aiModeration: true
      },
      analytics: {
        impressions: 47,
        clickThrough: 15.2,
        conversionRate: 0,
        revenue: 0,
        avgWatchTime: 45,
        retentionRate: 100,
        peakMoments: [],
        socialMentions: 1,
        viralityScore: 12
      },
      collaboration: {
        guests: [],
        brands: [],
        sponsors: [],
        partnerships: [],
        crossPromotion: []
      },
      premium: {
        exclusive: false,
        membershipRequired: false,
        tierAccess: [],
        specialPerks: [],
        price: 0
      },
      recording: {
        available: true,
        highlights: [],
        timestamps: [],
        downloadable: false,
        socialClips: []
      },
      interactivity: {
        shoppableProducts: false,
        livePolls: true,
        qaSessions: true,
        giveaways: false,
        challenges: false,
        virtualTryOn: false,
        ar3dModels: false
      }
    };

    // Add stream and update analytics
    setEnhancedLiveStreams(prev => [newStream, ...prev]);
    setRealTimeAnalytics(prev => ({
      ...prev,
      liveStreams: prev.liveStreams + 1,
      totalViewers: prev.totalViewers + 5,
      newStreamers: prev.newStreamers + 1
    }));

    toast({
      title: "Stream Started Successfully!",
      description: `Your fashion live stream "${newStream.title}" is now broadcasting. Stream ID: ${newStreamId}`
    });

    setShowCreateStreamModal(false);
    setActiveTab("live-now");

    // Simulate engagement growth
    setTimeout(() => {
      setEnhancedLiveStreams(prev => 
        prev.map(stream => 
          stream.id === newStreamId 
            ? {
                ...stream,
                viewers: {
                  ...stream.viewers,
                  current: Math.floor(Math.random() * 15) + 10,
                  total: Math.floor(Math.random() * 25) + 15
                },
                engagement: {
                  ...stream.engagement,
                  likes: Math.floor(Math.random() * 50) + 15,
                  comments: Math.floor(Math.random() * 30) + 8
                }
              }
            : stream
        )
      );
    }, 5000);
  };

  const handleJoinStream = (stream: EnhancedLiveStream) => {
    setSelectedStream(stream);
    setShowStreamModal(true);
    toast({
      title: "Joining Stream",
      description: `Connecting to ${stream.title} by ${stream.streamer.name}`
    });
  };

  const handleFavoriteStream = (streamId: string) => {
    const updatedFavorites = favoriteStreams.includes(streamId)
      ? favoriteStreams.filter(id => id !== streamId)
      : [...favoriteStreams, streamId];
    
    setFavoriteStreams(updatedFavorites);
    toast({
      title: updatedFavorites.includes(streamId) ? "Added to Favorites" : "Removed from Favorites",
      description: updatedFavorites.includes(streamId) 
        ? "Stream saved to your favorites list" 
        : "Stream removed from favorites"
    });
  };

  const shareStream = (stream: EnhancedLiveStream) => {
    const shareText = `Check out this amazing fashion live stream: "${stream.title}" by ${stream.streamer.name}!`;
    
    if (navigator.share) {
      navigator.share({
        title: stream.title,
        text: shareText,
        url: stream.technical.streamUrl,
      });
    } else {
      navigator.clipboard.writeText(`${shareText} ${stream.technical.streamUrl}`);
      toast({
        title: "Link Copied",
        description: "Stream link copied to clipboard for sharing"
      });
    }
  };

  const getViewerCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'live': return 'bg-red-600 text-white animate-pulse';
      case 'scheduled': return 'bg-blue-600 text-white';
      case 'ended': return 'bg-gray-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  // Enhanced modal states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [showNetworkModal, setShowNetworkModal] = useState(false);

  // Quick Actions handlers
  const handleProfileSettings = () => {
    setShowProfileModal(true);
    toast({
      title: "Profile Settings",
      description: "Opening your comprehensive profile settings dashboard"
    });
  };

  const handleNotifications = () => {
    setShowNotificationsModal(true);
    toast({
      title: "Notifications Center",
      description: "Managing your notification preferences and viewing recent alerts"
    });
  };

  const handleMyAnalytics = () => {
    setShowAnalyticsModal(true);
    toast({
      title: "My Analytics Dashboard",
      description: "Loading your comprehensive streaming analytics and performance metrics"
    });
  };

  const handleRewards = () => {
    setShowRewardsModal(true);
    toast({
      title: "Rewards Program",
      description: "Accessing your rewards, badges, and loyalty program benefits"
    });
  };

  const handleMyNetwork = () => {
    setShowNetworkModal(true);
    toast({
      title: "My Network",
      description: "Managing your connections, follows, and social network within the platform"
    });
  };





  // Enhanced Stream Card Component
  const EnhancedStreamCard = ({ stream, index }: { stream: EnhancedLiveStream; index: number }) => {
    const isFavorited = favoriteStreams.includes(stream.id);
    const isSubscribed = subscribedStreams.includes(stream.id);
    const isFollowing = userProfile.following.includes(stream.streamer.id);

    return (
      <Card 
        className="group overflow-hidden cursor-pointer bg-white border-2 border-gray-200"
        onClick={() => handleJoinStream(stream)}
      >
        {/* Thumbnail with overlay */}
        <div className="relative aspect-video bg-gray-200">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-500/50 via-transparent to-transparent" />
          
          {/* Status badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={getStatusColor(stream.status)}>
              <Radio className="w-2 h-2 mr-1" />
              {stream.status.toUpperCase()}
            </Badge>
            {stream.quality === '4K' && (
              <Badge className="bg-purple-600 text-white">4K</Badge>
            )}
            {stream.features.multiCamera && (
              <Badge className="bg-blue-600 text-white">Multi-Cam</Badge>
            )}
            {stream.premium.exclusive && (
              <Badge className="bg-yellow-600 text-black">
                <Crown className="w-2 h-2 mr-1" />
                PREMIUM
              </Badge>
            )}
          </div>

          {/* Viewer count */}
          <div className="absolute top-3 right-3 bg-black/70 rounded-full px-3 py-1">
            <div className="flex items-center text-white text-sm">
              <Eye className="w-3 h-3 mr-1" />
              {getViewerCount(stream.viewers.current)}
            </div>
          </div>

          {/* Duration */}
          <div className="absolute bottom-3 right-3 bg-black/70 rounded px-2 py-1">
            <div className="text-white text-xs">
              {Math.floor(stream.duration / 60)}:{(stream.duration % 60).toString().padStart(2, '0')}
            </div>
          </div>

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black rounded-full p-4">
              <Play className="w-8 h-8 text-white fill-current" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Streamer info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{stream.streamer.avatar}</div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-black">{stream.streamer.name}</span>
                  {stream.streamer.verified && (
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                  )}
                  <Badge 
                    className="text-xs"
                    style={{ 
                      backgroundColor: stream.streamer.tier === 'diamond' ? '#8B5CF6' :
                                     stream.streamer.tier === 'platinum' ? '#06B6D4' :
                                     stream.streamer.tier === 'gold' ? '#F59E0B' :
                                     stream.streamer.tier === 'silver' ? '#6B7280' : '#84CC16'
                    }}
                  >
                    {stream.streamer.tier.toUpperCase()}
                  </Badge>
                </div>
                <div className="text-sm text-gray-500">{stream.streamer.username}</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFavoriteStream(stream.id);
                }}
                className="text-gray-600 hover:text-red-500"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  shareStream(stream);
                }}
                className="text-gray-600 hover:text-blue-500"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Title and description */}
          <div className="mb-3">
            <h3 className="font-bold text-lg line-clamp-2 text-black mb-1">{stream.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{stream.description}</p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-4 text-center">
            <div>
              <div className="text-lg font-bold text-black">{getViewerCount(stream.viewers.current)}</div>
              <div className="text-xs text-gray-600">Watching</div>
            </div>
            <div>
              <div className="text-lg font-bold text-black">{stream.viewers.engagement.toFixed(1)}%</div>
              <div className="text-xs text-gray-600">Engagement</div>
            </div>
            <div>
              <div className="text-lg font-bold text-black">{getViewerCount(stream.streamer.followers)}</div>
              <div className="text-xs text-gray-600">Followers</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {stream.content.hashtags.slice(0, 3).map((tag, idx) => (
              <Badge key={idx} variant="outline" className="text-xs border-gray-300 text-gray-600">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Features */}
          <div className="grid grid-cols-4 gap-2 text-center text-xs mb-4">
            {stream.features.shopping && (
              <div className="flex flex-col items-center">
                <DollarSign className="w-3 h-3 text-green-500 mb-1" />
                <span className="text-gray-600">Shop</span>
              </div>
            )}
            {stream.features.chat && (
              <div className="flex flex-col items-center">
                <MessageCircle className="w-3 h-3 text-blue-500 mb-1" />
                <span className="text-gray-600">Chat</span>
              </div>
            )}
            {stream.features.polls && (
              <div className="flex flex-col items-center">
                <BarChart3 className="w-3 h-3 text-purple-500 mb-1" />
                <span className="text-gray-600">Polls</span>
              </div>
            )}
            {stream.interactivity.virtualTryOn && (
              <div className="flex flex-col items-center">
                <Zap className="w-3 h-3 text-yellow-500 mb-1" />
                <span className="text-gray-600">AR</span>
              </div>
            )}
          </div>

          {/* Engagement reactions */}
          <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
            <div className="flex space-x-3">
              {stream.engagement.reactions.slice(0, 3).map((reaction, idx) => (
                <div key={idx} className="flex items-center space-x-1">
                  <span>{reaction.emoji}</span>
                  <span>{(reaction.count / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-3 h-3" />
              <span>{(stream.engagement.comments / 1000).toFixed(0)}K</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-black text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleJoinStream(stream);
              }}
            >
              <Radio className="w-4 h-4 mr-2" />
              {stream.status === 'live' ? 'Join Live' : 'Watch'}
            </Button>
            <Button 
              variant={isFollowing ? "default" : "outline"}
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleFollowStreamer(stream.streamer.id);
              }}
              className={isFollowing ? "bg-blue-600 text-white" : "border-blue-600 text-blue-600"}
            >
              <Users className="w-4 h-4 mr-1" />
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
            {stream.premium.exclusive && (
              <Button 
                variant={isSubscribed ? "default" : "outline"}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSubscribeStream(stream.id);
                }}
                className={isSubscribed ? "bg-purple-600 text-white" : "border-purple-600 text-purple-600"}
              >
                <Crown className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Radio className="h-16 w-16 text-black animate-pulse" />
              <h1 className="text-6xl font-bold text-black">
                Live Fashion Streams
              </h1>
              <Camera className="h-16 w-16 text-black animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
              Experience fashion like never before with live streaming from top designers, celebrities, and style experts. 
              Join exclusive shows, shop in real-time, and connect with the global fashion community.
            </p>

            {/* Real-time analytics */}
            <Card className="bg-white border-2 border-gray-200 mb-8">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-black">{getViewerCount(realTimeAnalytics.totalViewers)}</div>
                    <div className="text-xs text-gray-600">Total Viewers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{realTimeAnalytics.liveStreams.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Live Now</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">${(realTimeAnalytics.totalRevenue / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-600">Revenue Today</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{realTimeAnalytics.avgEngagement.toFixed(1)}%</div>
                    <div className="text-xs text-gray-600">Avg Engagement</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{realTimeAnalytics.newStreamers}</div>
                    <div className="text-xs text-gray-600">New Streamers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{(realTimeAnalytics.premiumSubscribers / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-600">Premium Subs</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{realTimeAnalytics.dailyGrowth.toFixed(1)}%</div>
                    <div className="text-xs text-gray-600">Daily Growth</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">🔴 LIVE</div>
                    <div className="text-xs text-gray-600">Status</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Featured live event */}
            {liveEvents.length > 0 && (
              <Card className="bg-white border-2 border-gray-200 mb-8">
                <CardContent className="p-4">
                  <div className="flex items-center justify-center space-x-6">
                    <div className="flex items-center text-black">
                      <Crown className="w-5 h-5 mr-2 animate-pulse" />
                      <span className="font-bold">FEATURED EVENT</span>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-black">{liveEvents[0].title}</div>
                      <div className="text-sm text-gray-600">{liveEvents[0].participants.toLocaleString()} participants • Starting soon</div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        className="bg-black hover:bg-gray-800 text-white"
                        onClick={() => window.open(liveEvents[0].streamUrl, '_blank')}
                      >
                        <Star className="w-4 h-4 mr-2" />
                        Get VIP Access
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-black text-black hover:bg-gray-50"
                        onClick={() => toast({ title: "Notification set!", description: "You'll be notified when the event starts" })}
                      >
                        <Bell className="w-4 h-4 mr-2" />
                        Notify Me
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced User Profile */}
            <Card className="bg-white border-2 border-gray-200 mb-8">
              <CardContent className="p-6">
                {/* Profile Header */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="text-4xl">{userProfile.avatar}</div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="text-left">
                      <div className="flex items-center space-x-2">
                        <div className="font-bold text-xl text-black">{userProfile.username}</div>
                        <Badge className="bg-black text-white text-xs">
                          {userProfile.tier.charAt(0).toUpperCase() + userProfile.tier.slice(1)}
                        </Badge>
                        {userProfile.tier === 'premium' && (
                          <Crown className="w-4 h-4 text-yellow-500" />
                        )}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center space-x-4 mt-1">
                        <span>Member since Jan 2024</span>
                        <span>•</span>
                        <span>{userProfile.totalWatchTime}h watched</span>
                        <span>•</span>
                        <span className="text-green-600">Online</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    className="bg-black hover:bg-gray-800 text-white px-6 py-2"
                    onClick={() => setShowCreateStreamModal(true)}
                  >
                    <Radio className="w-4 h-4 mr-2" />
                    Go Live
                  </Button>
                </div>

                {/* Main Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-black transition-colors text-center">
                    <div className="text-2xl font-bold text-black">{userProfile.following.length.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Following</div>
                    <div className="text-xs text-green-600 mt-1">+12 this week</div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-black transition-colors text-center">
                    <div className="text-2xl font-bold text-black">{userProfile.subscriptions.length}</div>
                    <div className="text-xs text-gray-600">Subscriptions</div>
                    <div className="text-xs text-blue-600 mt-1">3 live now</div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-black transition-colors text-center">
                    <div className="text-2xl font-bold text-black">${userProfile.donationsGiven.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Total Donated</div>
                    <div className="text-xs text-purple-600 mt-1">47 streamers supported</div>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-black transition-colors text-center">
                    <div className="text-2xl font-bold text-black">{userProfile.reputation}</div>
                    <div className="text-xs text-gray-600">Reputation Score</div>
                    <div className="text-xs text-yellow-600 mt-1">Top 5% contributor</div>
                  </div>
                </div>

                {/* Activity Stats */}
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">2.4K</div>
                    <div className="text-xs text-gray-600">Watch Hours</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">89</div>
                    <div className="text-xs text-gray-600">Streams Joined</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">156</div>
                    <div className="text-xs text-gray-600">Comments</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">234</div>
                    <div className="text-xs text-gray-600">Likes Given</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">67</div>
                    <div className="text-xs text-gray-600">Shares</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-black">12</div>
                    <div className="text-xs text-gray-600">Reviews</div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-bold text-black">Recent Achievements</h4>
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-black">
                      View All
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: "Fashion Expert", icon: "👗", color: "bg-pink-100 text-pink-800 border-pink-200" },
                      { name: "Trend Spotter", icon: "👁️", color: "bg-blue-100 text-blue-800 border-blue-200" },
                      { name: "Community Star", icon: "⭐", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
                      { name: "Super Supporter", icon: "💎", color: "bg-purple-100 text-purple-800 border-purple-200" },
                      { name: "Style Guru", icon: "✨", color: "bg-green-100 text-green-800 border-green-200" }
                    ].map((achievement, index) => (
                      <div key={index} className={`${achievement.color} text-xs px-3 py-1 rounded-full border flex items-center`}>
                        <span className="mr-1">{achievement.icon}</span>
                        {achievement.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-200 text-black hover:bg-gray-50"
                    onClick={handleProfileSettings}
                  >
                    <Settings className="w-3 h-3 mr-2" />
                    Profile Settings
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-200 text-black hover:bg-gray-50"
                    onClick={handleNotifications}
                  >
                    <Bell className="w-3 h-3 mr-2" />
                    Notifications
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-200 text-black hover:bg-gray-50"
                    onClick={handleMyAnalytics}
                  >
                    <BarChart3 className="w-3 h-3 mr-2" />
                    My Analytics
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-200 text-black hover:bg-gray-50"
                    onClick={handleRewards}
                  >
                    <Gift className="w-3 h-3 mr-2" />
                    Rewards
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-gray-200 text-black hover:bg-gray-50"
                    onClick={handleMyNetwork}
                  >
                    <Users className="w-3 h-3 mr-2" />
                    My Network
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-white border-2 border-gray-200">
                <TabsTrigger value="live-now" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live Now
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="following" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <Users className="h-4 w-4 mr-2" />
                  Following
                </TabsTrigger>
                <TabsTrigger value="premium" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <Crown className="h-4 w-4 mr-2" />
                  Premium
                </TabsTrigger>
                <TabsTrigger value="categories" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <Grid className="h-4 w-4 mr-2" />
                  Categories
                </TabsTrigger>
                <TabsTrigger value="events" className="text-gray-600 data-[state=active]:bg-black data-[state=active]:text-white">
                  <Calendar className="h-4 w-4 mr-2" />
                  Events
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-gray-200 text-black bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-200">
                    <SelectItem value="grid">Grid View</SelectItem>
                    <SelectItem value="list">List View</SelectItem>
                    <SelectItem value="featured">Featured</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black hover:bg-gray-50"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4" />
                </Button>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-black text-black hover:bg-gray-50"
                  onClick={() => setShowAnalyticsModal(true)}
                >
                  <BarChart3 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Enhanced Filters */}
            {showFilters && (
              <Card className="border-2 border-gray-200 bg-white">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Search */}
                    <div className="lg:col-span-2">
                      <Label className="text-black mb-2 block">Search Streams</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search streamers, topics, brands..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 bg-white border-gray-200 text-black"
                        />
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <Label className="text-black mb-2 block">Category</Label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          {categories.map(category => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name} ({category.count})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Sort */}
                    <div>
                      <Label className="text-black mb-2 block">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          <SelectItem value="viewers">Most Viewers</SelectItem>
                          <SelectItem value="engagement">Highest Engagement</SelectItem>
                          <SelectItem value="newest">Recently Started</SelectItem>
                          <SelectItem value="trending">Trending Now</SelectItem>
                          <SelectItem value="revenue">Top Earning</SelectItem>
                          <SelectItem value="quality">Best Quality</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quality */}
                    <div>
                      <Label className="text-black mb-2 block">Quality</Label>
                      <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          {qualityOptions.map(option => (
                            <SelectItem key={option.id} value={option.id}>
                              <span style={{ color: option.color }}>{option.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Language */}
                    <div>
                      <Label className="text-black mb-2 block">Language</Label>
                      <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          {languageOptions.map(option => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick toggles */}
                    <div className="lg:col-span-4 space-y-3">
                      <Label className="text-black block">Filters</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={followingOnly} 
                            onCheckedChange={setFollowingOnly}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Following Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={premiumOnly} 
                            onCheckedChange={setPremiumOnly}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Premium Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={chatEnabled} 
                            onCheckedChange={setChatEnabled}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Chat Enabled</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={autoPlay} 
                            onCheckedChange={setAutoPlay}
                            className="data-[state=checked]:bg-black"
                          />
                          <Label className="text-sm text-black">Auto Play</Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Main Content */}
            <TabsContent value="live-now" className="space-y-6">
              {/* Live Now Analytics */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Radio className="h-5 w-5 text-red-500 mr-2 animate-pulse" />
                      <span className="text-2xl font-bold text-black">{enhancedLiveStreams.filter(s => s.status === 'live').length}</span>
                    </div>
                    <div className="text-sm text-gray-600">Live Streams</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Eye className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">
                        {enhancedLiveStreams.filter(s => s.status === 'live').reduce((total, stream) => total + stream.viewers.current, 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">Total Viewers</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <MessageCircle className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">847K</span>
                    </div>
                    <div className="text-sm text-gray-600">Live Chats</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <DollarSign className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">$156K</span>
                    </div>
                    <div className="text-sm text-gray-600">Live Revenue</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">+23%</span>
                    </div>
                    <div className="text-sm text-gray-600">Growth Rate</div>
                  </CardContent>
                </Card>
              </div>

              {/* Featured Live Stream */}
              <Card className="bg-white border-2 border-gray-200 mb-6">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Crown className="h-5 w-5 mr-2 text-yellow-500" />
                    Featured Live Stream
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {enhancedLiveStreams.filter(s => s.status === 'live' && s.engagement.featured).slice(0, 1).map((stream, index) => (
                    <div key={stream.id} className="flex flex-col lg:flex-row gap-6">
                      {/* Stream Preview */}
                      <div className="lg:w-2/3">
                        <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden cursor-pointer group"
                             onClick={() => handleJoinStream(stream)}>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          
                          {/* Live Badge */}
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-red-500 text-white animate-pulse">
                              <Radio className="w-2 h-2 mr-1" />
                              LIVE
                            </Badge>
                          </div>

                          {/* Viewer Count */}
                          <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {getViewerCount(stream.viewers)}
                          </div>

                          {/* Stream Info Overlay */}
                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-white font-bold text-lg mb-1">{stream.title}</h3>
                            <div className="flex items-center text-white/80 text-sm">
                              <div className="flex items-center mr-4">
                                <div className="w-6 h-6 rounded-full bg-gray-300 mr-2" />
                                {stream.streamer.name}
                              </div>
                              <Badge variant="secondary" className="mr-2">{stream.category}</Badge>
                              <div className="flex items-center">
                                <Star className="w-3 h-3 mr-1" />
                                {stream.engagement.rating}
                              </div>
                            </div>
                          </div>

                          {/* Play Button Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                              <Play className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Stream Details */}
                      <div className="lg:w-1/3 space-y-4">
                        <div>
                          <h4 className="font-bold text-black mb-2">Stream Details</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Category:</span>
                              <span className="text-black">{stream.category}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Duration:</span>
                              <span className="text-black">{stream.duration}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Quality:</span>
                              <span className="text-black">{stream.quality}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Language:</span>
                              <span className="text-black">{stream.language}</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold text-black mb-2">Engagement Metrics</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Likes</span>
                              <div className="flex items-center">
                                <Heart className="w-3 h-3 mr-1 text-red-500" />
                                <span className="text-black">{stream.engagement.likes.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Comments</span>
                              <div className="flex items-center">
                                <MessageCircle className="w-3 h-3 mr-1 text-blue-500" />
                                <span className="text-black">{stream.engagement.comments.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Shares</span>
                              <div className="flex items-center">
                                <Share2 className="w-3 h-3 mr-1 text-green-500" />
                                <span className="text-black">{stream.engagement.shares.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button 
                            className="bg-black hover:bg-gray-800 text-white"
                            onClick={() => handleJoinStream(stream)}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Watch Live
                          </Button>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="flex-1 border-black text-black hover:bg-gray-50"
                              onClick={() => handleFavoriteStream(stream.id)}
                            >
                              <Heart className={`w-3 h-3 mr-1 ${favoriteStreams.includes(stream.id) ? 'fill-red-500 text-red-500' : ''}`} />
                              {favoriteStreams.includes(stream.id) ? 'Saved' : 'Save'}
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="flex-1 border-black text-black hover:bg-gray-50"
                              onClick={() => shareStream(stream)}
                            >
                              <Share2 className="w-3 h-3 mr-1" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Live Stream Categories */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { name: 'All', count: enhancedLiveStreams.filter(s => s.status === 'live').length, active: true },
                  { name: 'Fashion Shows', count: 67, active: false },
                  { name: 'Shopping', count: 134, active: false },
                  { name: 'Styling', count: 89, active: false },
                  { name: 'Tutorials', count: 156, active: false },
                  { name: 'Reviews', count: 234, active: false }
                ].map((category, index) => (
                  <Button 
                    key={index}
                    variant={category.active ? "default" : "outline"}
                    size="sm"
                    className={category.active 
                      ? "bg-black text-white hover:bg-gray-800" 
                      : "border-black text-black hover:bg-gray-50"
                    }
                  >
                    {category.name} ({category.count})
                  </Button>
                ))}
              </div>

              {/* Live Streams Grid */}
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedLiveStreams.filter(stream => stream.status === 'live').map((stream, index) => (
                  <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                ))}
              </div>

              {/* Quick Stats Footer */}
              <Card className="bg-white border-gray-200 mt-8">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" />
                        <span className="text-gray-600">Live Now:</span>
                        <span className="text-black font-semibold ml-1">{enhancedLiveStreams.filter(s => s.status === 'live').length} streams</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-3 h-3 mr-1 text-gray-400" />
                        <span className="text-gray-600">Total Viewers:</span>
                        <span className="text-black font-semibold ml-1">
                          {enhancedLiveStreams.filter(s => s.status === 'live').reduce((total, stream) => total + stream.viewers.current, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-gray-500">Updated every 5 seconds</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Trending Content */}
            <TabsContent value="trending" className="space-y-6">
              {/* Trending Analytics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">847</span>
                    </div>
                    <div className="text-sm text-gray-600">Trending Streams</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Activity className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">94.2%</span>
                    </div>
                    <div className="text-sm text-gray-600">Avg Engagement</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Zap className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">2.8M</span>
                    </div>
                    <div className="text-sm text-gray-600">Viral Moments</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Sparkles className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">156</span>
                    </div>
                    <div className="text-sm text-gray-600">New Trends</div>
                  </CardContent>
                </Card>
              </div>

              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedLiveStreams.filter(stream => stream.engagement.trending).map((stream, index) => (
                  <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                ))}
              </div>
            </TabsContent>

            {/* Following Content */}
            <TabsContent value="following" className="space-y-6">
              {userProfile.following.length === 0 ? (
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-8 text-center">
                    <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-black mb-2">No Followed Streamers</h3>
                    <p className="text-gray-600 mb-4">Start following your favorite fashion streamers to see their content here</p>
                    <Button className="bg-black hover:bg-gray-800 text-white">
                      Discover Streamers
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {/* Following Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-black">{userProfile.following.length}</div>
                        <div className="text-sm text-gray-600">Following</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-black">18</div>
                        <div className="text-sm text-gray-600">Live Now</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-black">247</div>
                        <div className="text-sm text-gray-600">Notifications</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
                  }`}>
                    {enhancedLiveStreams.filter(stream => userProfile.following.includes(stream.streamer.id)).map((stream, index) => (
                      <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                    ))}
                  </div>
                </>
              )}
            </TabsContent>

            {/* Premium Content */}
            <TabsContent value="premium" className="space-y-6">
              {/* Premium Benefits */}
              <Card className="bg-white border-2 border-gray-200 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-black mb-2">Premium Fashion Streams</h3>
                      <p className="text-gray-600">Exclusive access to designer shows, VIP shopping events, and celebrity styling sessions</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Crown className="h-8 w-8 text-black" />
                      {userProfile.tier === 'premium' ? (
                        <Badge className="bg-black text-white">Premium Member</Badge>
                      ) : (
                        <Button className="bg-black hover:bg-gray-800 text-white">
                          <Crown className="w-4 h-4 mr-2" />
                          Upgrade to Premium
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Premium Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-black">284</div>
                    <div className="text-sm text-gray-600">Exclusive Streams</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-black">67</div>
                    <div className="text-sm text-gray-600">Designer Partners</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-black">156K</div>
                    <div className="text-sm text-gray-600">Premium Members</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-black">4.9</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </CardContent>
                </Card>
              </div>

              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedLiveStreams.filter(stream => stream.premium.exclusive).map((stream, index) => (
                  <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                ))}
              </div>
            </TabsContent>

            {/* Categories Content */}
            <TabsContent value="categories" className="space-y-6">
              {/* Category Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
                {categories.map((category) => (
                  <Card key={category.id} className="bg-white border-gray-200 cursor-pointer hover:border-black transition-colors">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl mb-2">{category.icon}</div>
                      <h3 className="font-bold text-black mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{category.count} streams</span>
                        <span>{category.viewers} watching</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Featured Category Content */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Most Popular: High Fashion & Luxury</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
                  }`}>
                    {enhancedLiveStreams.filter(stream => stream.category === 'high-fashion' || stream.category === 'luxury-showcase').slice(0, 6).map((stream, index) => (
                      <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Events Content */}
            <TabsContent value="events" className="space-y-6">
              {/* Upcoming Events */}
              <Card className="bg-white border-gray-200 mb-6">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Upcoming Fashion Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {liveEvents.map((event, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="text-2xl">{event.icon}</div>
                          <div>
                            <h4 className="font-bold text-black">{event.title}</h4>
                            <p className="text-sm text-gray-600">{event.description}</p>
                            <div className="flex items-center text-xs text-gray-500 mt-1">
                              <Clock className="h-3 w-3 mr-1" />
                              {event.startTime}
                              <Users className="h-3 w-3 ml-3 mr-1" />
                              {event.participants.toLocaleString()} interested
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            className="bg-black hover:bg-gray-800 text-white"
                            onClick={() => window.open(event.streamUrl, '_blank')}
                          >
                            <Star className="w-3 h-3 mr-1" />
                            Join Event
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="border-black text-black hover:bg-gray-50"
                            onClick={() => toast({ title: "Reminder set!", description: `You'll be notified about ${event.title}` })}
                          >
                            <Bell className="w-3 h-3 mr-1" />
                            Remind Me
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Event Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">247</span>
                    </div>
                    <div className="text-sm text-gray-600">Scheduled Events</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">892K</span>
                    </div>
                    <div className="text-sm text-gray-600">Total Attendees</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">4.8</span>
                    </div>
                    <div className="text-sm text-gray-600">Avg Rating</div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="h-5 w-5 text-black mr-2" />
                      <span className="text-2xl font-bold text-black">67%</span>
                    </div>
                    <div className="text-sm text-gray-600">Engagement Growth</div>
                  </CardContent>
                </Card>
              </div>

              {/* Featured Fashion Weeks */}
              <Card className="bg-white border-gray-200 mb-6">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Fashion Week Coverage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: "Paris Fashion Week", date: "Feb 26 - Mar 5", shows: "127 Shows", status: "Live", color: "bg-red-500" },
                      { name: "Milan Fashion Week", date: "Mar 19 - Mar 25", shows: "89 Shows", status: "Upcoming", color: "bg-blue-500" },
                      { name: "New York Fashion Week", date: "Apr 8 - Apr 15", shows: "156 Shows", status: "Upcoming", color: "bg-green-500" },
                      { name: "London Fashion Week", date: "May 12 - May 18", shows: "94 Shows", status: "Planned", color: "bg-purple-500" }
                    ].map((week, index) => (
                      <Card key={index} className="border-gray-200 hover:border-black transition-colors cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <Badge className={`${week.color} text-white`}>{week.status}</Badge>
                            <Heart className="h-4 w-4 text-gray-400 hover:text-red-500 cursor-pointer" />
                          </div>
                          <h4 className="font-bold text-black mb-2">{week.name}</h4>
                          <p className="text-sm text-gray-600 mb-1">{week.date}</p>
                          <p className="text-xs text-gray-500">{week.shows}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Event Categories */}
              <Card className="bg-white border-gray-200 mb-6">
                <CardHeader>
                  <CardTitle className="text-black">Event Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {[
                      { name: "Fashion Shows", count: 89, icon: "👗", color: "text-pink-600" },
                      { name: "Designer Talks", count: 156, icon: "🎤", color: "text-blue-600" },
                      { name: "Shopping Events", count: 234, icon: "🛍️", color: "text-green-600" },
                      { name: "Style Workshops", count: 67, icon: "✂️", color: "text-purple-600" },
                      { name: "Brand Launches", count: 123, icon: "🚀", color: "text-orange-600" },
                      { name: "Celebrity Events", count: 45, icon: "⭐", color: "text-yellow-600" }
                    ].map((category, index) => (
                      <div key={index} className="text-center p-3 border border-gray-200 rounded-lg hover:border-black transition-colors cursor-pointer">
                        <div className="text-2xl mb-2">{category.icon}</div>
                        <div className="font-semibold text-black text-sm">{category.name}</div>
                        <div className={`text-xs ${category.color}`}>{category.count} events</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Live Event Streams */}
              <Card className="bg-white border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black flex items-center">
                    <Radio className="h-5 w-5 mr-2 text-red-500 animate-pulse" />
                    Live Event Streams
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`${
                    viewMode === 'grid' 
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                      : viewMode === 'list'
                      ? 'space-y-4'
                      : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
                  }`}>
                    {enhancedLiveStreams.filter(stream => stream.category === 'fashion-week' || stream.category === 'designer-showcase').slice(0, 6).map((stream, index) => (
                      <EnhancedStreamCard key={stream.id} stream={stream} index={index} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Analytics Modal */}
          <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] bg-white text-black border-gray-200">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Live Streaming Analytics Dashboard
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 p-6">
                {/* Real-time Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-black">{realTimeAnalytics.totalViewers.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Total Viewers</div>
                      <div className="flex items-center justify-center mt-2">
                        <ArrowUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+{realTimeAnalytics.dailyGrowth}%</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-black">{realTimeAnalytics.liveStreams}</div>
                      <div className="text-sm text-gray-600">Live Streams</div>
                      <div className="flex items-center justify-center mt-2">
                        <Radio className="h-3 w-3 text-red-600 mr-1" />
                        <span className="text-xs text-red-600">Broadcasting</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-black">${realTimeAnalytics.totalRevenue.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Revenue Today</div>
                      <div className="flex items-center justify-center mt-2">
                        <DollarSign className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-xs text-green-600">+23.4%</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-black">{realTimeAnalytics.avgEngagement}%</div>
                      <div className="text-sm text-gray-600">Avg Engagement</div>
                      <div className="flex items-center justify-center mt-2">
                        <TrendingUp className="h-3 w-3 text-blue-600 mr-1" />
                        <span className="text-xs text-blue-600">Excellent</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Global Viewership */}
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black">Global Viewership Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {realTimeAnalytics.globalViewers.map((country, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-4 h-4 bg-black rounded-full" />
                            <span className="text-black">{country.country}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-black h-2 rounded-full" 
                                style={{ width: `${(country.count / realTimeAnalytics.globalViewers[0].count) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 w-16">{country.count.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Top Categories Performance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Top Performing Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {realTimeAnalytics.topCategories.map((category, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <div className="flex items-center space-x-3">
                              <Badge className="bg-gray-100 text-black">#{index + 1}</Badge>
                              <span className="text-black font-medium">{category.replace('-', ' ')}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <TrendingUp className="h-4 w-4 text-green-600" />
                              <span className="text-sm font-bold text-black">
                                {Math.floor(Math.random() * 500 + 100)}K views
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Trending Streams</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {realTimeAnalytics.trendingStreams.map((stream, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                <Crown className="h-4 w-4 text-black" />
                              </div>
                              <div>
                                <div className="text-black font-medium">{stream}</div>
                                <div className="text-xs text-gray-600">
                                  {Math.floor(Math.random() * 50 + 10)}K watching
                                </div>
                              </div>
                            </div>
                            <Badge className="bg-black text-white">LIVE</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Create Stream Modal */}
          <Dialog open={showCreateStreamModal} onOpenChange={setShowCreateStreamModal}>
            <DialogContent className="max-w-4xl bg-white text-black border-gray-200">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Radio className="h-5 w-5 mr-2" />
                  Start Your Fashion Live Stream
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Stream Setup */}
                  <div className="space-y-4">
                    <div>
                      <Label className="text-black">Stream Title</Label>
                      <Input 
                        placeholder="Fashion Week Behind the Scenes..."
                        className="bg-white border-gray-200 text-black"
                      />
                    </div>
                    <div>
                      <Label className="text-black">Description</Label>
                      <textarea 
                        className="w-full p-3 border border-gray-200 rounded-md bg-white text-black"
                        rows={3}
                        placeholder="Describe what you'll be streaming..."
                      />
                    </div>
                    <div>
                      <Label className="text-black">Category</Label>
                      <Select>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          <SelectItem value="fashion-shows">Fashion Shows</SelectItem>
                          <SelectItem value="styling-sessions">Styling Sessions</SelectItem>
                          <SelectItem value="brand-reveals">Brand Reveals</SelectItem>
                          <SelectItem value="tutorials">Tutorials</SelectItem>
                          <SelectItem value="shopping-live">Shopping Live</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-black">Stream Quality</Label>
                      <Select>
                        <SelectTrigger className="border-gray-200 text-black bg-white">
                          <SelectValue placeholder="Select quality" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200">
                          <SelectItem value="4k">4K Ultra HD</SelectItem>
                          <SelectItem value="1080p">1080p Full HD</SelectItem>
                          <SelectItem value="720p">720p HD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Stream Features */}
                  <div className="space-y-4">
                    <div>
                      <Label className="text-black mb-3 block">Stream Features</Label>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-black">Enable Chat</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-black">Shopping Integration</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-black">Live Polls</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-black">Donations</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-black">Recording</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-black">Multi-Camera</span>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-black">Monetization</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="p-3 border border-gray-200 rounded text-center">
                          <DollarSign className="h-6 w-6 mx-auto mb-1 text-black" />
                          <div className="text-xs text-black">Donations</div>
                        </div>
                        <div className="p-3 border border-gray-200 rounded text-center">
                          <Crown className="h-6 w-6 mx-auto mb-1 text-black" />
                          <div className="text-xs text-black">Premium</div>
                        </div>
                        <div className="p-3 border border-gray-200 rounded text-center">
                          <Gift className="h-6 w-6 mx-auto mb-1 text-black" />
                          <div className="text-xs text-black">Gifts</div>
                        </div>
                        <div className="p-3 border border-gray-200 rounded text-center">
                          <Target className="h-6 w-6 mx-auto mb-1 text-black" />
                          <div className="text-xs text-black">Goals</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stream Preview */}
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-black">Stream Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border-2 border-gray-300">
                      <div className="text-center">
                        <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <div className="text-lg font-bold text-gray-600">Camera Preview</div>
                        <div className="text-sm text-gray-500">Your live stream will appear here</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" className="border-gray-200 text-black">
                      <Settings className="w-4 h-4 mr-2" />
                      Advanced Settings
                    </Button>
                    <Button variant="outline" className="border-gray-200 text-black">
                      <Eye className="w-4 h-4 mr-2" />
                      Test Stream
                    </Button>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      className="border-black text-black"
                      onClick={() => setShowCreateStreamModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="bg-black hover:bg-gray-800 text-white"
                      onClick={() => handleStartLiveStream()}
                    >
                      <Radio className="w-4 h-4 mr-2" />
                      Go Live Now
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Enhanced Stream Modal */}
          <Dialog open={showStreamModal} onOpenChange={setShowStreamModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-white text-black border-gray-200">
              {selectedStream && (
                <div className="space-y-6 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">{selectedStream.streamer.avatar}</div>
                        <div>
                          <h2 className="text-2xl font-bold text-black">{selectedStream.title}</h2>
                          <p className="text-gray-600">{selectedStream.extendedDescription}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-black">{getViewerCount(selectedStream.viewers.current)}</div>
                      <div className="text-sm text-gray-600">Watching Now</div>
                    </div>
                  </div>

                  {/* Stream player placeholder */}
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center border-2 border-gray-200">
                    <div className="text-center">
                      <Play className="w-16 h-16 text-black mx-auto mb-4" />
                      <div className="text-xl font-bold text-black">Live Stream Player</div>
                      <div className="text-gray-600">Click to start watching</div>
                    </div>
                  </div>

                  {/* Stream info grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Streamer info */}
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4">
                        <h3 className="text-lg font-bold mb-3 text-black">Streamer</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">{selectedStream.streamer.avatar}</div>
                            <div>
                              <div className="font-medium text-black">{selectedStream.streamer.name}</div>
                              <div className="text-sm text-gray-600">{selectedStream.streamer.username}</div>
                            </div>
                          </div>
                          <div className="text-sm text-black">
                            <div><strong>Followers:</strong> {getViewerCount(selectedStream.streamer.followers)}</div>
                            <div><strong>Location:</strong> {selectedStream.streamer.location}</div>
                            <div><strong>Languages:</strong> {selectedStream.streamer.languages.join(', ')}</div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {selectedStream.streamer.badges.map((badge, idx) => (
                              <Badge key={idx} className="text-xs bg-gray-100 text-black border-gray-200">{badge}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Stream details */}
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4">
                        <h3 className="text-lg font-bold mb-3 text-black">Stream Details</h3>
                        <div className="space-y-2 text-sm text-black">
                          <div><strong>Quality:</strong> {selectedStream.quality}</div>
                          <div><strong>Duration:</strong> {Math.floor(selectedStream.duration / 60)}h {selectedStream.duration % 60}m</div>
                          <div><strong>Peak Viewers:</strong> {getViewerCount(selectedStream.viewers.peak)}</div>
                          <div><strong>Engagement:</strong> {selectedStream.viewers.engagement.toFixed(1)}%</div>
                          <div><strong>Revenue:</strong> ${selectedStream.analytics.revenue.toLocaleString()}</div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Features */}
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4">
                        <h3 className="text-lg font-bold mb-3 text-black">Features</h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {Object.entries(selectedStream.features).map(([feature, enabled]) => (
                            <div key={feature} className="flex items-center space-x-2">
                              {enabled ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <XCircle className="w-4 h-4 text-gray-400" />
                              )}
                              <span className={enabled ? 'text-black' : 'text-gray-400'}>
                                {feature.charAt(0).toUpperCase() + feature.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Profile Settings Modal */}
          <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Profile Settings
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Manage your streaming profile, preferences, and account settings
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="profile" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                  <TabsTrigger value="profile" className="text-black data-[state=active]:bg-white">Profile</TabsTrigger>
                  <TabsTrigger value="streaming" className="text-black data-[state=active]:bg-white">Streaming</TabsTrigger>
                  <TabsTrigger value="privacy" className="text-black data-[state=active]:bg-white">Privacy</TabsTrigger>
                  <TabsTrigger value="security" className="text-black data-[state=active]:bg-white">Security</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black">Display Name</Label>
                          <Input defaultValue="Fashion Explorer" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black">Username</Label>
                          <Input defaultValue="@fashionexplorer" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black">Bio</Label>
                          <textarea 
                            className="w-full p-2 border border-gray-200 rounded text-black" 
                            rows={3}
                            defaultValue="Fashion enthusiast and trend spotter. Always discovering the latest styles and sharing my finds!"
                          />
                        </div>
                        <div>
                          <Label className="text-black">Location</Label>
                          <Input defaultValue="New York, NY" className="bg-white border-gray-200 text-black" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Social Media Links</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black flex items-center">
                            <FaInstagram className="mr-2" /> Instagram
                          </Label>
                          <Input placeholder="@yourusername" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black flex items-center">
                            <FaTiktok className="mr-2" /> TikTok
                          </Label>
                          <Input placeholder="@yourusername" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black flex items-center">
                            <FaYoutube className="mr-2" /> YouTube
                          </Label>
                          <Input placeholder="Channel Name" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black flex items-center">
                            <FaTwitter className="mr-2" /> Twitter
                          </Label>
                          <Input placeholder="@yourusername" className="bg-white border-gray-200 text-black" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="streaming" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Streaming Preferences</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-black">Default Stream Quality</Label>
                          <Select defaultValue="1080p">
                            <SelectTrigger className="bg-white border-gray-200 text-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200">
                              <SelectItem value="4K">4K Ultra HD</SelectItem>
                              <SelectItem value="1080p">1080p Full HD</SelectItem>
                              <SelectItem value="720p">720p HD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Auto-start streams when available</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Enable notifications for followed streamers</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Show viewer count publicly</Label>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Interaction Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Enable chat participation</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Allow direct messages</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Appear in viewer lists</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                          <Label className="text-black">Enable reaction emojis</Label>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="privacy" className="space-y-4">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Privacy Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-medium text-black">Profile Visibility</h4>
                          <div className="flex items-center space-x-2">
                            <Switch defaultChecked className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Public profile</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Show viewing history</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch defaultChecked className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Allow profile discovery</Label>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <h4 className="font-medium text-black">Data Sharing</h4>
                          <div className="flex items-center space-x-2">
                            <Switch className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Analytics data sharing</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Personalized recommendations</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch className="data-[state=checked]:bg-black" />
                            <Label className="text-black">Third-party integrations</Label>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Account Security</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full border-black text-black">
                          Change Password
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          Enable Two-Factor Authentication
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          View Login History
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          Manage Connected Apps
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Data Management</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full border-black text-black">
                          Download Your Data
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          Delete Account
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          Privacy Policy
                        </Button>
                        <Button variant="outline" className="w-full border-black text-black">
                          Terms of Service
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Notifications Modal */}
          <Dialog open={showNotificationsModal} onOpenChange={setShowNotificationsModal}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notifications Center
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Manage your notification preferences and view recent alerts
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="recent" className="space-y-4">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                  <TabsTrigger value="recent" className="text-black data-[state=active]:bg-white">Recent</TabsTrigger>
                  <TabsTrigger value="settings" className="text-black data-[state=active]:bg-white">Settings</TabsTrigger>
                  <TabsTrigger value="schedule" className="text-black data-[state=active]:bg-white">Schedule</TabsTrigger>
                </TabsList>

                <TabsContent value="recent" className="space-y-4">
                  <div className="space-y-3">
                    {[
                      { icon: Radio, title: "@fashionista_pro started a new stream", time: "2 minutes ago", type: "live" },
                      { icon: Heart, title: "Your stream received 50 new likes", time: "15 minutes ago", type: "engagement" },
                      { icon: Users, title: "3 new followers joined your network", time: "1 hour ago", type: "social" },
                      { icon: DollarSign, title: "You earned $12.50 in affiliate commissions", time: "2 hours ago", type: "revenue" },
                      { icon: Star, title: "Your stream was featured in trending", time: "3 hours ago", type: "achievement" },
                      { icon: MessageCircle, title: "New comment on your saved stream", time: "5 hours ago", type: "comment" },
                    ].map((notification, index) => (
                      <Card key={index} className="bg-white border-gray-200">
                        <CardContent className="p-4 flex items-center space-x-3">
                          <notification.icon className="h-5 w-5 text-gray-600" />
                          <div className="flex-1">
                            <p className="text-black font-medium">{notification.title}</p>
                            <p className="text-sm text-gray-500">{notification.time}</p>
                          </div>
                          <Badge variant="outline" className="border-gray-300 text-gray-600">
                            {notification.type}
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Notification Types</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Stream Alerts</Label>
                            <p className="text-sm text-gray-500">When followed creators start streaming</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Engagement</Label>
                            <p className="text-sm text-gray-500">Likes, comments, and interactions</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Social Updates</Label>
                            <p className="text-sm text-gray-500">New followers and network activity</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Revenue Reports</Label>
                            <p className="text-sm text-gray-500">Earnings and commission updates</p>
                          </div>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Delivery Methods</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Email Notifications</Label>
                            <p className="text-sm text-gray-500">Send to your registered email</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">Push Notifications</Label>
                            <p className="text-sm text-gray-500">Browser and mobile alerts</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">SMS Alerts</Label>
                            <p className="text-sm text-gray-500">Text messages for urgent updates</p>
                          </div>
                          <Switch className="data-[state=checked]:bg-black" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="text-black">In-App Notifications</Label>
                            <p className="text-sm text-gray-500">Notifications within the platform</p>
                          </div>
                          <Switch defaultChecked className="data-[state=checked]:bg-black" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="schedule" className="space-y-4">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Notification Schedule</CardTitle>
                      <CardDescription className="text-gray-600">
                        Set quiet hours and frequency limits
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label className="text-black">Quiet Hours Start</Label>
                          <Input type="time" defaultValue="22:00" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black">Quiet Hours End</Label>
                          <Input type="time" defaultValue="08:00" className="bg-white border-gray-200 text-black" />
                        </div>
                        <div>
                          <Label className="text-black">Max Daily Notifications</Label>
                          <Select defaultValue="20">
                            <SelectTrigger className="bg-white border-gray-200 text-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200">
                              <SelectItem value="5">5 notifications</SelectItem>
                              <SelectItem value="10">10 notifications</SelectItem>
                              <SelectItem value="20">20 notifications</SelectItem>
                              <SelectItem value="unlimited">Unlimited</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-black">Timezone</Label>
                          <Select defaultValue="EST">
                            <SelectTrigger className="bg-white border-gray-200 text-black">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200">
                              <SelectItem value="EST">Eastern Time</SelectItem>
                              <SelectItem value="CST">Central Time</SelectItem>
                              <SelectItem value="MST">Mountain Time</SelectItem>
                              <SelectItem value="PST">Pacific Time</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Analytics Modal */}
          <Dialog open={showAnalyticsModal} onOpenChange={setShowAnalyticsModal}>
            <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  My Analytics Dashboard
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Comprehensive streaming analytics and performance metrics
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="grid w-full grid-cols-5 bg-gray-100">
                  <TabsTrigger value="overview" className="text-black data-[state=active]:bg-white">Overview</TabsTrigger>
                  <TabsTrigger value="engagement" className="text-black data-[state=active]:bg-white">Engagement</TabsTrigger>
                  <TabsTrigger value="audience" className="text-black data-[state=active]:bg-white">Audience</TabsTrigger>
                  <TabsTrigger value="revenue" className="text-black data-[state=active]:bg-white">Revenue</TabsTrigger>
                  <TabsTrigger value="trends" className="text-black data-[state=active]:bg-white">Trends</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Clock className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold text-black">2,847</div>
                        <div className="text-sm text-gray-600">Total Watch Hours</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Play className="h-8 w-8 mx-auto mb-2 text-green-600" />
                        <div className="text-2xl font-bold text-black">156</div>
                        <div className="text-sm text-gray-600">Streams Joined</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Timer className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                        <div className="text-2xl font-bold text-black">45</div>
                        <div className="text-sm text-gray-600">Avg Session (min)</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                        <div className="text-2xl font-bold text-black">89.4%</div>
                        <div className="text-sm text-gray-600">Engagement Rate</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Favorite Categories</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-black">Fashion Shows</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full" style={{width: '34%'}}></div>
                              </div>
                              <span className="text-sm text-gray-600">34%</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-black">Styling Sessions</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div className="bg-green-600 h-2 rounded-full" style={{width: '28%'}}></div>
                              </div>
                              <span className="text-sm text-gray-600">28%</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-black">Tutorials</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div className="bg-purple-600 h-2 rounded-full" style={{width: '22%'}}></div>
                              </div>
                              <span className="text-sm text-gray-600">22%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Peak Activity Hours</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Most Active:</span>
                            <span className="text-black font-medium">7-9 PM EST</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Least Active:</span>
                            <span className="text-black font-medium">3-6 AM EST</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Weekend Activity:</span>
                            <span className="text-black font-medium">+47% vs Weekday</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Best Day:</span>
                            <span className="text-black font-medium">Saturday</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="engagement" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <MessageCircle className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold text-black">1,247</div>
                        <div className="text-sm text-gray-600">Comments Posted</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                        <div className="text-2xl font-bold text-black">3,892</div>
                        <div className="text-sm text-gray-600">Likes Given</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Share2 className="h-8 w-8 mx-auto mb-2 text-green-600" />
                        <div className="text-2xl font-bold text-black">234</div>
                        <div className="text-sm text-gray-600">Shares Generated</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Top Engaged Streamers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "@fashionista_pro", interactions: 342, avatar: "👑" },
                          { name: "@style_guru_live", interactions: 289, avatar: "✨" },
                          { name: "@trendsetter_jane", interactions: 234, avatar: "💎" },
                          { name: "@luxury_lifestyle", interactions: 198, avatar: "🌟" },
                        ].map((streamer, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center space-x-3">
                              <span className="text-xl">{streamer.avatar}</span>
                              <span className="font-medium text-black">{streamer.name}</span>
                            </div>
                            <span className="text-sm text-gray-600">{streamer.interactions} interactions</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="revenue" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
                        <div className="text-2xl font-bold text-black">$156.50</div>
                        <div className="text-sm text-gray-600">Total Earnings</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Percent className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold text-black">4.2%</div>
                        <div className="text-sm text-gray-600">Avg Commission</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                        <div className="text-2xl font-bold text-black">+23%</div>
                        <div className="text-sm text-gray-600">Monthly Growth</div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          {/* Rewards Modal */}
          <Dialog open={showRewardsModal} onOpenChange={setShowRewardsModal}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Gift className="h-5 w-5 mr-2" />
                  Rewards Program
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Your rewards, badges, and loyalty program benefits
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Current Status */}
                <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-black">Gold Member</h3>
                        <p className="text-gray-600">2,847 points earned</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-black">2,153</div>
                        <div className="text-sm text-gray-600">points to Platinum</div>
                      </div>
                    </div>
                    <Progress value={57} className="h-2" />
                    <p className="text-sm text-gray-600 mt-2">57% to next tier</p>
                  </CardContent>
                </Card>

                <Tabs defaultValue="redeem" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                    <TabsTrigger value="redeem" className="text-black data-[state=active]:bg-white">Redeem</TabsTrigger>
                    <TabsTrigger value="badges" className="text-black data-[state=active]:bg-white">Badges</TabsTrigger>
                    <TabsTrigger value="earn" className="text-black data-[state=active]:bg-white">Earn Points</TabsTrigger>
                  </TabsList>

                  <TabsContent value="redeem" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { title: "15% Fashion Purchase Discount", points: 500, available: true, description: "Save on any fashion purchase" },
                        { title: "Exclusive Stream Access Pass", points: 750, available: true, description: "Access premium content for 30 days" },
                        { title: "Custom Avatar Frame", points: 300, available: true, description: "Personalize your profile" },
                        { title: "Priority Customer Support", points: 200, available: true, description: "Skip the queue for help" },
                        { title: "VIP Event Invitation", points: 1000, available: false, description: "Exclusive fashion events access" },
                        { title: "Personal Stylist Consultation", points: 1500, available: false, description: "30-minute session with expert" },
                      ].map((reward, index) => (
                        <Card key={index} className={`bg-white border-gray-200 ${!reward.available ? 'opacity-50' : ''}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-black">{reward.title}</h4>
                              <Badge variant={reward.available ? "default" : "secondary"} className="ml-2">
                                {reward.points} pts
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                            <Button 
                              size="sm" 
                              className="w-full"
                              disabled={!reward.available}
                              variant={reward.available ? "default" : "outline"}
                            >
                              {reward.available ? "Redeem" : "Need More Points"}
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="badges" className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { name: "Fashion Expert", earned: true, icon: "👗" },
                        { name: "Community Helper", earned: true, icon: "🤝" },
                        { name: "Trend Spotter", earned: true, icon: "👀" },
                        { name: "Stream Supporter", earned: true, icon: "📺" },
                        { name: "Social Butterfly", earned: true, icon: "🦋" },
                        { name: "Early Adopter", earned: false, icon: "🚀" },
                        { name: "Influencer", earned: false, icon: "⭐" },
                        { name: "VIP Member", earned: false, icon: "💎" },
                      ].map((badge, index) => (
                        <Card key={index} className={`bg-white border-gray-200 ${!badge.earned ? 'opacity-50' : ''}`}>
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl mb-2">{badge.icon}</div>
                            <h4 className="font-medium text-black text-sm">{badge.name}</h4>
                            {badge.earned && <CheckCircle className="w-4 h-4 text-green-600 mx-auto mt-2" />}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="earn" className="space-y-4">
                    <Card className="bg-white border-gray-200">
                      <CardHeader>
                        <CardTitle className="text-black">Ways to Earn Points</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {[
                            { activity: "Watch live streams", points: "+10 per hour", icon: Play },
                            { activity: "Engage with content", points: "+5 per comment/like", icon: Heart },
                            { activity: "Share streams", points: "+20 per share", icon: Share2 },
                            { activity: "Make purchases", points: "+1 per dollar spent", icon: DollarSign },
                            { activity: "Refer friends", points: "+100 per successful referral", icon: Users },
                            { activity: "Daily login", points: "+5 per day", icon: Calendar },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div className="flex items-center space-x-3">
                                <item.icon className="w-5 h-5 text-gray-600" />
                                <span className="text-black">{item.activity}</span>
                              </div>
                              <span className="text-sm font-medium text-green-600">{item.points}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </DialogContent>
          </Dialog>

          {/* Network Modal */}
          <Dialog open={showNetworkModal} onOpenChange={setShowNetworkModal}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-black flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  My Network
                </DialogTitle>
                <DialogDescription className="text-gray-600">
                  Manage your connections, follows, and social network
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4 bg-gray-100">
                  <TabsTrigger value="overview" className="text-black data-[state=active]:bg-white">Overview</TabsTrigger>
                  <TabsTrigger value="following" className="text-black data-[state=active]:bg-white">Following</TabsTrigger>
                  <TabsTrigger value="followers" className="text-black data-[state=active]:bg-white">Followers</TabsTrigger>
                  <TabsTrigger value="discover" className="text-black data-[state=active]:bg-white">Discover</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                        <div className="text-2xl font-bold text-black">47</div>
                        <div className="text-sm text-gray-600">Following</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                        <div className="text-2xl font-bold text-black">234</div>
                        <div className="text-sm text-gray-600">Followers</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white border-gray-200">
                      <CardContent className="p-4 text-center">
                        <Users className="h-8 w-8 mx-auto mb-2 text-green-600" />
                        <div className="text-2xl font-bold text-black">18</div>
                        <div className="text-sm text-gray-600">Mutual Connections</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Recent Network Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { user: "@fashionista_pro", action: "started a new stream", time: "2h ago", avatar: "👑" },
                          { user: "@style_guru_live", action: "shared a tutorial", time: "5h ago", avatar: "✨" },
                          { user: "@trendsetter_jane", action: "posted new content", time: "yesterday", avatar: "💎" },
                          { user: "@luxury_lifestyle", action: "went live", time: "2 days ago", avatar: "🌟" },
                        ].map((activity, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                            <span className="text-xl">{activity.avatar}</span>
                            <div className="flex-1">
                              <p className="text-black">
                                <span className="font-medium">{activity.user}</span> {activity.action}
                              </p>
                              <p className="text-sm text-gray-500">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="discover" className="space-y-4">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-black">Recommended Connections</CardTitle>
                      <CardDescription className="text-gray-600">
                        Based on your interests and activity
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "@luxury_lifestyle", match: "92%", followers: "15.2K", avatar: "🌟" },
                          { name: "@vintage_vibes", match: "88%", followers: "8.7K", avatar: "📸" },
                          { name: "@sustainable_style", match: "85%", followers: "12.1K", avatar: "🌱" },
                          { name: "@streetwear_king", match: "82%", followers: "22.3K", avatar: "👟" },
                        ].map((user, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center space-x-3">
                              <span className="text-xl">{user.avatar}</span>
                              <div>
                                <p className="font-medium text-black">{user.name}</p>
                                <p className="text-sm text-gray-500">{user.followers} followers • {user.match} match</p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline" className="border-black text-black">
                              Follow
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}