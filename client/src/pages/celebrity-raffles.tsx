import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Trophy, Ticket, Clock, Users, Star, CheckCircle, Shield, Lock, Eye, Heart,
  Share2, MessageCircle, Sparkles, Zap, Crown, Gift, Timer, Award, TrendingUp,
  Verified, Hash, Video, Globe, Search, Filter, Bell, Bookmark, Flame, Target,
  Calendar, MapPin, DollarSign, Percent, ArrowUp, ArrowDown, RefreshCw, Settings,
  BarChart3, Coins, Wallet, CreditCard, Gem, Mic, Camera, Play, Pause, Volume2,
  VolumeX, Maximize, Activity, Monitor, Smartphone, Tablet, Tv, Cast, Radio,
  LineChart, PieChart, Grid, List, Layers, Archive, History, Rss, Send, Copy,
  Link, AlertTriangle, Info, HelpCircle, ThumbsUp, ThumbsDown, UserPlus, UserMinus,
  Upload, Download, Save, Edit, Trash2, MoreHorizontal, ChevronDown, ChevronUp,
  ChevronLeft, ChevronRight, Plus, Minus, X, Check, Home, Compass, Library,
  Headphones, SkipBack, SkipForward, Shuffle, Repeat, Menu, Disc, TrendingUp as Trending,
  Lightbulb, Flag, PhoneCall, Mail, ExternalLink, Wifi, Bluetooth, Battery,
  Signal, VolumeOff, AlarmClock, CalendarDays, Clock3, Clock4
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat, FaInstagram, FaYoutube, FaTwitter, FaFacebook } from "react-icons/fa";

// Enhanced interfaces for sophisticated raffle platform
interface EnhancedRaffleItem {
  id: number;
  celebrityName: string;
  celebrityImage: string;
  celebrityBio: string;
  celebrityFollowers: string;
  isVerified: boolean;
  verificationLevel: 'basic' | 'premium' | 'celebrity' | 'legendary';
  itemName: string;
  itemDescription: string;
  itemImages: string[];
  itemStory: string;
  retailValue: string;
  marketValue: string;
  rarity: 'common' | 'rare' | 'ultra-rare' | 'legendary' | 'one-of-a-kind';
  totalEntries: number;
  maxEntries: number;
  currentParticipants: number;
  uniqueParticipants: number;
  endTime: Date;
  startTime: Date;
  timezone: string;
  category: string;
  subcategory: string;
  brand: string;
  size: string;
  condition: string;
  authentication: {
    provider: string;
    certificateNumber: string;
    verificationDate: Date;
    images: string[];
  };
  entryMethods: {
    follow: { platform: string; points: number; handle: string; required: boolean }[];
    share: { points: number; required: boolean; platforms: string[] }[];
    comment: { points: number; minWords: number; hashtags: string[] }[];
    purchase: { points: number; minAmount: string; stores: string[] }[];
    premium: { points: number; tier: string; benefits: string[] }[];
    referral: { points: number; maxReferrals: number }[];
    quiz: { points: number; questions: number; passingScore: number }[];
    creative: { points: number; type: string; deadline: Date }[];
  };
  winners: number;
  drawMethod: string;
  liveStreamUrl?: string;
  blockchain: {
    transactionHash: string;
    blockNumber: number;
    timestamp: Date;
    network: string;
    smartContract: string;
  };
  analytics: {
    viewCount: number;
    shareCount: number;
    favoriteCount: number;
    conversionRate: number;
    engagementScore: number;
    viralityIndex: number;
    demographicData: Record<string, number>;
    geographicData: Record<string, number>;
    timeSpentViewing: number;
    returnVisitors: number;
  };
  social: {
    mentions: number;
    hashtags: string[];
    influencerEndorsements: string[];
    mediaFeatures: string[];
    celebrityPosts: string[];
  };
  userEntries?: number;
  userFavorited?: boolean;
  userShared?: boolean;
  userFollowedCelebrity?: boolean;
  status: 'upcoming' | 'active' | 'ending-soon' | 'drawing' | 'ended' | 'cancelled';
  tags: string[];
  exclusiveFeatures: string[];
  bonusOpportunities: {
    type: string;
    multiplier: number;
    deadline: Date;
    description: string;
  }[];
  collaborations: {
    brands: string[];
    charities: string[];
    causes: string[];
    percentage: number;
  };
  insurance: {
    covered: boolean;
    provider: string;
    value: string;
  };
  shipping: {
    worldwide: boolean;
    restrictions: string[];
    estimatedDays: number;
    insured: boolean;
    tracking: boolean;
  };
  expertReviews: {
    reviewer: string;
    rating: number;
    review: string;
    expertise: string;
  }[];
  marketInsights: {
    priceHistory: { date: Date; price: number }[];
    similarItems: string[];
    marketTrend: 'rising' | 'stable' | 'declining';
    investmentPotential: number;
    liquidityScore: number;
  };
  communityBuzz: {
    discussionCount: number;
    sentimentScore: number;
    topComments: string[];
    influencerMentions: string[];
    mediaArticles: string[];
  };
}

interface LiveEvent {
  id: string;
  type: 'draw' | 'announcement' | 'celebrity-live' | 'exclusive-preview';
  title: string;
  description: string;
  startTime: Date;
  duration: number;
  streamUrl: string;
  celebrities: string[];
  viewerCount: number;
  status: 'upcoming' | 'live' | 'ended';
  recordingUrl?: string;
}

interface UserProfile {
  username: string;
  avatar: string;
  level: number;
  experience: number;
  totalEntries: number;
  totalWins: number;
  favoriteCategories: string[];
  badges: string[];
  achievements: string[];
  winningsValue: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  referralCode: string;
  successfulReferrals: number;
  trustScore: number;
  verificationStatus: 'pending' | 'verified' | 'premium';
}

export default function CelebrityRaffles() {
  const { toast } = useToast();

  // Enhanced state management
  const [activeTab, setActiveTab] = useState("live");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("ending-soon");
  const [filterCategory, setFilterCategory] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "cards">("cards");
  const [showFilters, setShowFilters] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [notifications, setNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showLiveStream, setShowLiveStream] = useState(false);
  const [selectedRaffle, setSelectedRaffle] = useState<EnhancedRaffleItem | null>(null);
  const [showRaffleModal, setShowRaffleModal] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [entryHistory, setEntryHistory] = useState<any[]>([]);
  const [winProbability, setWinProbability] = useState<Record<number, number>>({});
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>([]);
  const [realTimeStats, setRealTimeStats] = useState({
    liveViewerCount: 45892,
    totalParticipants: 2847392,
    activeRaffles: 47,
    totalValueActive: 8473920,
    liveCelebrities: 12,
    upcomingDraws: 8,
    totalWinningsToday: 1847293,
    averageOdds: 0.00347
  });
  const [userProfile, setUserProfile] = useState<UserProfile>({
    username: "FashionLover2024",
    avatar: "👤",
    level: 15,
    experience: 2847,
    totalEntries: 1249,
    totalWins: 7,
    favoriteCategories: ["luxury-fashion", "streetwear", "accessories"],
    badges: ["Early Adopter", "Lucky Seven", "Trend Setter", "High Roller"],
    achievements: ["First Win", "100 Entries", "Celebrity Favorite", "Sharing Expert"],
    winningsValue: 47892,
    tier: "gold",
    referralCode: "FLASH2024",
    successfulReferrals: 23,
    trustScore: 95,
    verificationStatus: "verified"
  });
  const [selectedEnhancedFilters, setSelectedEnhancedFilters] = useState({
    priceRange: [0, 100000],
    rarityLevel: "all",
    endingSoon: false,
    newToday: false,
    mostPopular: false,
    bestOdds: false,
    liveCelebrity: false,
    charityCause: false,
    exclusiveAccess: false,
    verifiedAuthentic: true
  });

  // Real-time updates simulation
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setRealTimeStats(prev => ({
          liveViewerCount: prev.liveViewerCount + Math.floor(Math.random() * 100 - 50),
          totalParticipants: prev.totalParticipants + Math.floor(Math.random() * 50),
          activeRaffles: prev.activeRaffles + Math.floor(Math.random() * 3 - 1),
          totalValueActive: prev.totalValueActive + Math.floor(Math.random() * 10000 - 5000),
          liveCelebrities: prev.liveCelebrities + Math.floor(Math.random() * 3 - 1),
          upcomingDraws: prev.upcomingDraws,
          totalWinningsToday: prev.totalWinningsToday + Math.floor(Math.random() * 1000),
          averageOdds: Math.max(0.001, Math.min(1, prev.averageOdds + (Math.random() - 0.5) * 0.0001))
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Enhanced sample data
  const enhancedRaffles: EnhancedRaffleItem[] = [
    {
      id: 1,
      celebrityName: "Bella Hadid",
      celebrityImage: "👩‍🦰",
      celebrityBio: "Supermodel & Fashion Icon. Passionate about sustainable fashion and mental health awareness.",
      celebrityFollowers: "61.2M",
      isVerified: true,
      verificationLevel: "celebrity",
      itemName: "Vintage Versace Dress - Met Gala 2022",
      itemDescription: "The iconic black Versace dress worn at the 2022 Met Gala, featuring hand-sewn crystals and custom embroidery.",
      itemImages: ["👗", "✨", "🖤"],
      itemStory: "This dress was a collaboration between Bella and Donatella Versace, inspired by the theme 'In America: An Anthology of Fashion'. The design process took 6 months and required over 200 hours of hand-beading work.",
      retailValue: "$45,000",
      marketValue: "$65,000",
      rarity: "one-of-a-kind",
      totalEntries: 892341,
      maxEntries: 1000000,
      currentParticipants: 284739,
      uniqueParticipants: 284739,
      endTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
      startTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
      timezone: "EST",
      category: "luxury-fashion",
      subcategory: "evening-wear",
      brand: "Versace",
      size: "Custom Size 2",
      condition: "Worn Once - Excellent",
      authentication: {
        provider: "Entrupy",
        certificateNumber: "VRS-2022-MG-001",
        verificationDate: new Date("2024-01-15"),
        images: ["📄", "🔐", "✅"]
      },
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@bellahadid", required: true },
          { platform: "tiktok", points: 15, handle: "@babybella777", required: false }
        ],
        share: [{ points: 20, required: true, platforms: ["instagram", "tiktok", "twitter"] }],
        comment: [{ points: 25, minWords: 10, hashtags: ["#MetGala2022", "#VintageVersace"] }],
        purchase: [{ points: 100, minAmount: "$50", stores: ["Bella's Closet", "Versace"] }],
        premium: [{ points: 50, tier: "VIP", benefits: ["Early Access", "Celebrity Meet & Greet"] }],
        referral: [{ points: 30, maxReferrals: 10 }],
        quiz: [{ points: 15, questions: 5, passingScore: 80 }],
        creative: [{ points: 40, type: "style-video", deadline: new Date(Date.now() + 24 * 60 * 60 * 1000) }]
      },
      winners: 1,
      drawMethod: "Blockchain Verified Random",
      liveStreamUrl: "https://live.example.com/bella-raffle",
      blockchain: {
        transactionHash: "0x7d3f...8a9c",
        blockNumber: 18293847,
        timestamp: new Date(),
        network: "Ethereum",
        smartContract: "0x123...abc"
      },
      analytics: {
        viewCount: 1847293,
        shareCount: 47582,
        favoriteCount: 238471,
        conversionRate: 31.7,
        engagementScore: 9.2,
        viralityIndex: 8.7,
        demographicData: { "18-24": 35, "25-34": 42, "35-44": 18, "45+": 5 },
        geographicData: { "US": 45, "EU": 28, "Asia": 15, "Other": 12 },
        timeSpentViewing: 127,
        returnVisitors: 67
      },
      social: {
        mentions: 18473,
        hashtags: ["#BellaHadidRaffle", "#MetGalaVersace", "#FashionRaffle"],
        influencerEndorsements: ["@gigihadid", "@kendalljenner", "@haileybieber"],
        mediaFeatures: ["Vogue", "Harper's Bazaar", "Elle"],
        celebrityPosts: ["@bellahadid: 'So excited to share this with you all! 💕'"]
      },
      userEntries: 45,
      userFavorited: true,
      userShared: true,
      userFollowedCelebrity: true,
      status: "active",
      tags: ["Met Gala", "Versace", "Red Carpet", "Iconic", "Hand-Beaded"],
      exclusiveFeatures: ["Behind-the-scenes video", "Personal message from Bella", "Certificate of authenticity"],
      bonusOpportunities: [
        { type: "Early Bird", multiplier: 2, deadline: new Date(Date.now() + 12 * 60 * 60 * 1000), description: "Double entries for the next 12 hours!" },
        { type: "Celebrity Live", multiplier: 3, deadline: new Date(Date.now() + 24 * 60 * 60 * 1000), description: "Triple entries during Bella's live Q&A!" }
      ],
      collaborations: {
        brands: ["Versace"],
        charities: ["UNICEF", "Mental Health America"],
        causes: ["Mental Health Awareness"],
        percentage: 10
      },
      insurance: {
        covered: true,
        provider: "Lloyd's of London",
        value: "$75,000"
      },
      shipping: {
        worldwide: true,
        restrictions: ["Some countries excluded"],
        estimatedDays: 7,
        insured: true,
        tracking: true
      },
      expertReviews: [
        { reviewer: "Anna Wintour", rating: 9.8, review: "An absolutely stunning piece of fashion history.", expertise: "Vogue Editor-in-Chief" },
        { reviewer: "Tim Gunn", rating: 9.5, review: "The craftsmanship is extraordinary. A true collector's item.", expertise: "Fashion Consultant" }
      ],
      marketInsights: {
        priceHistory: [
          { date: new Date("2022-05-01"), price: 45000 },
          { date: new Date("2023-01-01"), price: 52000 },
          { date: new Date("2024-01-01"), price: 65000 }
        ],
        similarItems: ["Met Gala 2021 Dress", "Cannes 2022 Gown"],
        marketTrend: "rising",
        investmentPotential: 8.5,
        liquidityScore: 7.2
      },
      communityBuzz: {
        discussionCount: 8472,
        sentimentScore: 8.9,
        topComments: [
          "This dress is absolutely iconic! 😍",
          "The Met Gala moment that started it all!",
          "Bella looked like a goddess in this dress!"
        ],
        influencerMentions: ["@voguemagazine", "@metmuseum", "@versace"],
        mediaArticles: ["Vogue: The Making of Bella's Met Gala Look", "Harper's Bazaar: Fashion History in the Making"]
      }
    },
    {
      id: 2,
      celebrityName: "Zendaya",
      celebrityImage: "👸",
      celebrityBio: "Actress, Singer & Style Icon. Emmy winner and fashion revolution leader.",
      celebrityFollowers: "184M",
      isVerified: true,
      verificationLevel: "legendary",
      itemName: "Euphoria Season 2 Complete Wardrobe Collection",
      itemDescription: "5 iconic outfits from Euphoria Season 2, including Rue's signature hoodie and the carnival dress.",
      itemImages: ["✨", "👚", "👖", "🌈", "💫"],
      itemStory: "These pieces were carefully selected by Zendaya herself from the Euphoria wardrobe. Each item represents a different emotional journey of her character Rue, making this collection deeply meaningful to fans.",
      retailValue: "$25,000",
      marketValue: "$35,000",
      rarity: "ultra-rare",
      totalEntries: 1234567,
      maxEntries: 2000000,
      currentParticipants: 456789,
      uniqueParticipants: 456789,
      endTime: new Date(Date.now() + 96 * 60 * 60 * 1000),
      startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
      timezone: "PST",
      category: "tv-fashion",
      subcategory: "character-wardrobe",
      brand: "Various (HBO Costume Dept.)",
      size: "Multiple Sizes",
      condition: "Screen-Worn - Excellent",
      authentication: {
        provider: "HBO Authentication",
        certificateNumber: "HBO-EUPH-S2-001",
        verificationDate: new Date("2024-02-01"),
        images: ["📺", "🎬", "✅"]
      },
      entryMethods: {
        follow: [
          { platform: "instagram", points: 5, handle: "@zendaya", required: true },
          { platform: "tiktok", points: 10, handle: "@zendaya", required: false }
        ],
        share: [{ points: 15, required: true, platforms: ["instagram", "tiktok", "twitter"] }],
        comment: [{ points: 20, minWords: 15, hashtags: ["#Euphoria", "#ZendayaStyle"] }],
        purchase: [{ points: 150, minAmount: "$100", stores: ["HBO Shop", "Euphoria Merch"] }],
        premium: [{ points: 75, tier: "Elite", benefits: ["Behind-the-scenes content", "Cast autographs"] }],
        referral: [{ points: 25, maxReferrals: 15 }],
        quiz: [{ points: 20, questions: 10, passingScore: 85 }],
        creative: [{ points: 50, type: "euphoria-makeup", deadline: new Date(Date.now() + 48 * 60 * 60 * 1000) }]
      },
      winners: 5,
      drawMethod: "Verifiable Random Function",
      liveStreamUrl: "https://live.example.com/zendaya-euphoria",
      blockchain: {
        transactionHash: "0x4e8c...2d1f",
        blockNumber: 18294012,
        timestamp: new Date(),
        network: "Polygon",
        smartContract: "0x456...def"
      },
      analytics: {
        viewCount: 2847392,
        shareCount: 89472,
        favoriteCount: 847293,
        conversionRate: 43.2,
        engagementScore: 9.7,
        viralityIndex: 9.4,
        demographicData: { "16-24": 52, "25-34": 31, "35-44": 12, "45+": 5 },
        geographicData: { "US": 38, "EU": 25, "Asia": 22, "Other": 15 },
        timeSpentViewing: 156,
        returnVisitors: 78
      },
      social: {
        mentions: 47382,
        hashtags: ["#EuphoriaFashion", "#ZendayaWardrobe", "#RueStyle"],
        influencerEndorsements: ["@hunterschafer", "@sydney_sweeney", "@alexademie"],
        mediaFeatures: ["Teen Vogue", "Cosmopolitan", "Variety"],
        celebrityPosts: ["@zendaya: 'Rue's journey lives on through these pieces 💜'"]
      },
      userEntries: 85,
      userFavorited: true,
      userShared: false,
      userFollowedCelebrity: true,
      status: "active",
      tags: ["Euphoria", "HBO", "Character Costume", "Screen-Worn", "Zendaya"],
      exclusiveFeatures: ["HBO behind-the-scenes footage", "Cast signatures", "Costume designer notes"],
      bonusOpportunities: [
        { type: "Fan Art", multiplier: 2.5, deadline: new Date(Date.now() + 36 * 60 * 60 * 1000), description: "Submit Euphoria fan art for bonus entries!" }
      ],
      collaborations: {
        brands: ["HBO", "Euphoria"],
        charities: ["The Zendaya Foundation"],
        causes: ["Youth Education"],
        percentage: 15
      },
      insurance: {
        covered: true,
        provider: "Entertainment Insurance",
        value: "$40,000"
      },
      shipping: {
        worldwide: true,
        restrictions: [],
        estimatedDays: 10,
        insured: true,
        tracking: true
      },
      expertReviews: [
        { reviewer: "Heidi Bivens", rating: 9.9, review: "These pieces represent the evolution of television costume design.", expertise: "Euphoria Costume Designer" }
      ],
      marketInsights: {
        priceHistory: [
          { date: new Date("2022-02-01"), price: 25000 },
          { date: new Date("2023-06-01"), price: 30000 },
          { date: new Date("2024-01-01"), price: 35000 }
        ],
        similarItems: ["Euphoria Season 1 Collection", "Zendaya Red Carpet Archive"],
        marketTrend: "rising",
        investmentPotential: 9.2,
        liquidityScore: 8.8
      },
      communityBuzz: {
        discussionCount: 15847,
        sentimentScore: 9.4,
        topComments: [
          "Euphoria changed fashion forever! 🌈",
          "Rue's style is so iconic and relatable",
          "The makeup tutorials that will come from this! 💄"
        ],
        influencerMentions: ["@hbo", "@euphoria", "@hunterschafer"],
        mediaArticles: ["Vogue: How Euphoria Redefined Teen Fashion", "Elle: The Cultural Impact of Rue's Style"]
      }
    },
    {
      id: 3,
      celebrityName: "A$AP Rocky",
      celebrityImage: "🎤",
      celebrityBio: "Rapper, Fashion Icon & Creative Director. Pioneer of hip-hop fashion culture.",
      celebrityFollowers: "18.7M",
      isVerified: true,
      verificationLevel: "premium",
      itemName: "Custom AWGE x Needles Collaborative Track Suit",
      itemDescription: "One-of-a-kind collaboration piece from Rocky's personal collection, never released to public.",
      itemImages: ["🧥", "👟", "🎨", "⚡"],
      itemStory: "This tracksuit was created during Rocky's Tokyo residency, combining Japanese street fashion with New York hip-hop culture. Only 3 pieces were ever made - this is piece #1.",
      retailValue: "$12,000",
      marketValue: "$18,000",
      rarity: "legendary",
      totalEntries: 456782,
      maxEntries: 500000,
      currentParticipants: 189234,
      uniqueParticipants: 189234,
      endTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
      startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      timezone: "EST",
      category: "streetwear",
      subcategory: "collaborative",
      brand: "AWGE x Needles",
      size: "Large",
      condition: "New with Tags",
      authentication: {
        provider: "StockX Authentication",
        certificateNumber: "AWGE-NE-001",
        verificationDate: new Date("2024-01-20"),
        images: ["🏷️", "🔐", "✅"]
      },
      entryMethods: {
        follow: [
          { platform: "instagram", points: 10, handle: "@asaprocky", required: true },
          { platform: "youtube", points: 20, handle: "@ASAPROCKY", required: false }
        ],
        share: [{ points: 15, required: false, platforms: ["instagram", "tiktok", "twitter"] }],
        comment: [{ points: 20, minWords: 5, hashtags: ["#AWGE", "#Needles"] }],
        purchase: [{ points: 75, minAmount: "$25", stores: ["AWGE Store", "Needles"] }],
        premium: [{ points: 40, tier: "Pro", benefits: ["Studio access", "Merchandise"] }],
        referral: [{ points: 35, maxReferrals: 8 }],
        quiz: [{ points: 25, questions: 7, passingScore: 75 }],
        creative: [{ points: 45, type: "streetwear-photo", deadline: new Date(Date.now() + 60 * 60 * 60 * 1000) }]
      },
      winners: 2,
      drawMethod: "Smart Contract Lottery",
      liveStreamUrl: "https://live.example.com/asap-rocky",
      blockchain: {
        transactionHash: "0x9f2a...3b7e",
        blockNumber: 18293901,
        timestamp: new Date(),
        network: "Solana",
        smartContract: "0x789...ghi"
      },
      analytics: {
        viewCount: 892473,
        shareCount: 34782,
        favoriteCount: 298471,
        conversionRate: 21.3,
        engagementScore: 8.4,
        viralityIndex: 7.9,
        demographicData: { "18-24": 48, "25-34": 38, "35-44": 10, "45+": 4 },
        geographicData: { "US": 42, "EU": 18, "Asia": 25, "Other": 15 },
        timeSpentViewing: 98,
        returnVisitors: 52
      },
      social: {
        mentions: 23847,
        hashtags: ["#ASAPRockyRaffle", "#AWGENeedles", "#StreetFashion"],
        influencerEndorsements: ["@travisscott", "@kidcudi", "@rihanna"],
        mediaFeatures: ["Complex", "Hypebeast", "GQ"],
        celebrityPosts: ["@asaprocky: 'Tokyo vibes forever 🇯🇵'"]
      },
      userEntries: 20,
      userFavorited: false,
      userShared: true,
      userFollowedCelebrity: false,
      status: "active",
      tags: ["AWGE", "Needles", "Tokyo", "Collaboration", "Streetwear"],
      exclusiveFeatures: ["Tokyo studio photos", "Creative process video", "Artist statement"],
      bonusOpportunities: [
        { type: "Music Drop", multiplier: 2, deadline: new Date(Date.now() + 48 * 60 * 60 * 1000), description: "Double entries during new music release!" }
      ],
      collaborations: {
        brands: ["AWGE", "Needles"],
        charities: ["Harlem Children's Zone"],
        causes: ["Youth Arts Education"],
        percentage: 5
      },
      insurance: {
        covered: true,
        provider: "Fashion Insurance Group",
        value: "$20,000"
      },
      shipping: {
        worldwide: true,
        restrictions: ["Limited countries"],
        estimatedDays: 14,
        insured: true,
        tracking: true
      },
      expertReviews: [
        { reviewer: "Hiroshi Fujiwara", rating: 9.1, review: "Perfect fusion of cultures and aesthetics.", expertise: "Fragment Design Founder" }
      ],
      marketInsights: {
        priceHistory: [
          { date: new Date("2023-01-01"), price: 12000 },
          { date: new Date("2023-08-01"), price: 15000 },
          { date: new Date("2024-01-01"), price: 18000 }
        ],
        similarItems: ["AWGE Archive Pieces", "Rocky Tour Merchandise"],
        marketTrend: "rising",
        investmentPotential: 7.8,
        liquidityScore: 6.9
      },
      communityBuzz: {
        discussionCount: 4729,
        sentimentScore: 8.2,
        topComments: [
          "Rocky's fashion sense is unmatched! 🔥",
          "The Tokyo influence is so cool",
          "AWGE always delivers something special"
        ],
        influencerMentions: ["@awge", "@needlesjp", "@hypebeast"],
        mediaArticles: ["Complex: A$AP Rocky's Fashion Evolution", "GQ: The AWGE Aesthetic"]
      }
    }
  ];

  // Quick filter categories
  const filterCategories = [
    { id: 'all', label: 'All Categories', icon: Globe, count: enhancedRaffles.length },
    { id: 'luxury-fashion', label: 'Luxury Fashion', icon: Crown, count: 1 },
    { id: 'tv-fashion', label: 'TV & Film', icon: Video, count: 1 },
    { id: 'streetwear', label: 'Streetwear', icon: Zap, count: 1 },
    { id: 'accessories', label: 'Accessories', icon: Gem, count: 0 },
    { id: 'vintage', label: 'Vintage', icon: History, count: 0 },
    { id: 'limited-edition', label: 'Limited Edition', icon: Star, count: enhancedRaffles.length }
  ];

  // Rarity levels
  const rarityLevels = [
    { id: 'all', label: 'All Rarities', color: '#6B7280', count: enhancedRaffles.length },
    { id: 'common', label: 'Common', color: '#10B981', count: 0 },
    { id: 'rare', label: 'Rare', color: '#3B82F6', count: 0 },
    { id: 'ultra-rare', label: 'Ultra Rare', color: '#8B5CF6', count: 1 },
    { id: 'legendary', label: 'Legendary', color: '#F59E0B', count: 1 },
    { id: 'one-of-a-kind', label: 'One of a Kind', color: '#EF4444', count: 1 }
  ];

  // Live events
  const currentLiveEvents: LiveEvent[] = [
    {
      id: 'live-1',
      type: 'celebrity-live',
      title: 'Bella Hadid Live Q&A',
      description: 'Join Bella for an exclusive Q&A about her Met Gala dress and fashion journey',
      startTime: new Date(Date.now() + 30 * 60 * 1000),
      duration: 45,
      streamUrl: 'https://live.example.com/bella-qa',
      celebrities: ['Bella Hadid'],
      viewerCount: 12847,
      status: 'upcoming'
    },
    {
      id: 'live-2',
      type: 'draw',
      title: 'Vintage Designer Handbag Draw',
      description: 'Live draw for rare Chanel and Hermès pieces',
      startTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      duration: 30,
      streamUrl: 'https://live.example.com/handbag-draw',
      celebrities: [],
      viewerCount: 8934,
      status: 'upcoming'
    }
  ];

  // Enhanced functions
  const handleEnterRaffle = (raffle: EnhancedRaffleItem) => {
    setSelectedRaffle(raffle);
    setShowRaffleModal(true);
  };

  const handleQuickEntry = (raffle: EnhancedRaffleItem) => {
    toast({
      title: "Quick Entry Successful!",
      description: `You've been entered into ${raffle.itemName} with ${raffle.entryMethods.follow[0]?.points || 10} entries`,
    });
  };

  const toggleFavorite = (raffleId: number) => {
    setFavorites(prev => 
      prev.includes(raffleId) 
        ? prev.filter(id => id !== raffleId)
        : [...prev, raffleId]
    );
    toast({
      title: favorites.includes(raffleId) ? "Removed from favorites" : "Added to favorites",
      description: "Your favorites list has been updated."
    });
  };

  const shareRaffle = (raffle: EnhancedRaffleItem) => {
    navigator.clipboard.writeText(`${window.location.origin}/raffle/${raffle.id}`);
    toast({
      title: "Link copied!",
      description: "Raffle link copied to clipboard"
    });
  };

  const getTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getRarityColor = (rarity: string) => {
    const rarityData = rarityLevels.find(r => r.id === rarity);
    return rarityData?.color || '#6B7280';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#10B981';
      case 'ending-soon': return '#F59E0B';
      case 'drawing': return '#8B5CF6';
      case 'ended': return '#6B7280';
      case 'upcoming': return '#3B82F6';
      default: return '#6B7280';
    }
  };

  // Enhanced Raffle Card Component
  const EnhancedRaffleCard = ({ raffle, index }: { raffle: EnhancedRaffleItem; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const timeRemaining = getTimeRemaining(raffle.endTime);
    const progressPercentage = (raffle.totalEntries / raffle.maxEntries) * 100;
    const isFavorited = favorites.includes(raffle.id);

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-500 transform ${
          isHovered ? 'scale-105 shadow-2xl border-purple-500' : 'hover:shadow-lg border-gray-200'
        } bg-gradient-to-br from-white to-gray-50 border-2`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => handleEnterRaffle(raffle)}
      >
        {/* Header with Celebrity */}
        <div className="relative bg-gradient-to-r from-black via-purple-900 to-pink-900 text-white p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="text-3xl">{raffle.celebrityImage}</div>
                {raffle.isVerified && (
                  <div className="absolute -top-1 -right-1">
                    <Badge className="bg-blue-500 text-white text-xs px-1 py-0">
                      <Check className="w-2 h-2" />
                    </Badge>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg">{raffle.celebrityName}</h3>
                <p className="text-xs text-gray-300">{raffle.celebrityFollowers} followers</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge 
                className="text-white text-xs"
                style={{ backgroundColor: getRarityColor(raffle.rarity) }}
              >
                {raffle.rarity.replace('-', ' ').toUpperCase()}
              </Badge>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(raffle.id);
                }}
                className="text-white hover:text-red-400"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-400' : ''}`} />
              </Button>
            </div>
          </div>

          {/* Status indicator */}
          <div className="flex items-center justify-between">
            <Badge 
              className="text-white text-xs"
              style={{ backgroundColor: getStatusColor(raffle.status) }}
            >
              <div className="w-2 h-2 rounded-full bg-white mr-1 animate-pulse"></div>
              {raffle.status.replace('-', ' ').toUpperCase()}
            </Badge>
            <div className="flex items-center text-xs text-gray-300">
              <Clock className="w-3 h-3 mr-1" />
              <span>{timeRemaining} left</span>
            </div>
          </div>
        </div>

        {/* Item showcase */}
        <div className="p-4">
          {/* Item images */}
          <div className="flex items-center justify-center space-x-2 mb-4 bg-gray-100 rounded-lg p-4">
            {raffle.itemImages.map((image, idx) => (
              <div key={idx} className="text-4xl">{image}</div>
            ))}
          </div>

          {/* Item details */}
          <div className="space-y-3">
            <div>
              <h4 className="font-bold text-lg text-black line-clamp-2">{raffle.itemName}</h4>
              <p className="text-sm text-gray-600 line-clamp-2">{raffle.itemDescription}</p>
            </div>

            {/* Value and authentication */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">{raffle.retailValue}</div>
                <div className="text-xs text-gray-500">Retail Value</div>
              </div>
              <div className="text-right">
                <div className="flex items-center text-blue-600">
                  <Shield className="w-4 h-4 mr-1" />
                  <span className="text-xs font-medium">Authenticated</span>
                </div>
                <div className="text-xs text-gray-500">{raffle.authentication.provider}</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-600">
                <span>{raffle.totalEntries.toLocaleString()} entries</span>
                <span>{progressPercentage.toFixed(1)}% filled</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            {/* Entry methods preview */}
            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center text-blue-600">
                <FaInstagram className="w-3 h-3 mr-1" />
                <span>+{raffle.entryMethods.follow[0]?.points || 0}</span>
              </div>
              <div className="flex items-center text-green-600">
                <Share2 className="w-3 h-3 mr-1" />
                <span>+{raffle.entryMethods.share[0]?.points || 0}</span>
              </div>
              <div className="flex items-center text-purple-600">
                <MessageCircle className="w-3 h-3 mr-1" />
                <span>+{raffle.entryMethods.comment[0]?.points || 0}</span>
              </div>
              <div className="flex items-center text-yellow-600">
                <Crown className="w-3 h-3 mr-1" />
                <span>+{raffle.entryMethods.premium[0]?.points || 0}</span>
              </div>
            </div>

            {/* Analytics summary */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs bg-gray-50 rounded-lg p-2">
              <div>
                <div className="font-bold text-black">{raffle.analytics.viewCount.toLocaleString()}</div>
                <div className="text-gray-500">Views</div>
              </div>
              <div>
                <div className="font-bold text-black">{raffle.analytics.engagementScore.toFixed(1)}</div>
                <div className="text-gray-500">Engagement</div>
              </div>
              <div>
                <div className="font-bold text-black">{raffle.winners}</div>
                <div className="text-gray-500">Winners</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleEnterRaffle(raffle);
              }}
            >
              <Ticket className="w-4 h-4 mr-2" />
              Enter Raffle
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleQuickEntry(raffle);
              }}
            >
              <Zap className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                shareRaffle(raffle);
              }}
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>

          {/* User entry status */}
          {raffle.userEntries && raffle.userEntries > 0 && (
            <div className="mt-2 text-center">
              <Badge variant="outline" className="text-green-600 border-green-600">
                <Ticket className="w-3 h-3 mr-1" />
                {raffle.userEntries} entries
              </Badge>
            </div>
          )}
        </div>

        {/* Hover overlay with bonus info */}
        {isHovered && raffle.bonusOpportunities.length > 0 && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 transition-opacity duration-300">
            <div className="w-full">
              <Badge className="bg-yellow-500 text-black font-bold mb-2">
                <Zap className="w-3 h-3 mr-1" />
                BONUS ACTIVE
              </Badge>
              <p className="text-white text-sm">{raffle.bonusOpportunities[0].description}</p>
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Enhanced Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Crown className="h-16 w-16 text-yellow-500 animate-pulse" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                Celebrity Fashion Raffles
              </h1>
              <Sparkles className="h-16 w-16 text-pink-500 animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Win authentic fashion pieces from your favorite celebrities through our transparent, 
              blockchain-verified raffle system. Every draw is live-streamed for complete fairness.
            </p>

            {/* Real-time stats bar */}
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400 mb-8">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-400">{realTimeStats.liveViewerCount.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Live Viewers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">{realTimeStats.totalParticipants.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Total Participants</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400">{realTimeStats.activeRaffles}</div>
                    <div className="text-xs text-gray-300">Active Raffles</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-400">${(realTimeStats.totalValueActive / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Total Value</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-400">{realTimeStats.liveCelebrities}</div>
                    <div className="text-xs text-gray-300">Live Celebrities</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-400">{realTimeStats.upcomingDraws}</div>
                    <div className="text-xs text-gray-300">Upcoming Draws</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-400">${(realTimeStats.totalWinningsToday / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Won Today</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cyan-400">{(realTimeStats.averageOdds * 100).toFixed(3)}%</div>
                    <div className="text-xs text-gray-300">Avg Odds</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Live events ticker */}
            {currentLiveEvents.length > 0 && (
              <Card className="bg-gradient-to-r from-red-900/50 to-orange-900/50 border-2 border-red-400 mb-8">
                <CardContent className="p-4">
                  <div className="flex items-center justify-center space-x-6">
                    <div className="flex items-center text-red-400">
                      <Radio className="w-5 h-5 mr-2 animate-pulse" />
                      <span className="font-bold">LIVE NOW</span>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-white">{currentLiveEvents[0].title}</div>
                      <div className="text-sm text-gray-300">{currentLiveEvents[0].viewerCount.toLocaleString()} watching</div>
                    </div>
                    <Button 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => setShowLiveStream(true)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Watch Live
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* User profile summary */}
            <Card className="bg-gray-800/50 border-2 border-green-400 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{userProfile.avatar}</div>
                    <div className="text-left">
                      <div className="font-bold text-white">{userProfile.username}</div>
                      <div className="text-sm text-gray-300">Level {userProfile.level} • {userProfile.tier.charAt(0).toUpperCase() + userProfile.tier.slice(1)} Tier</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-green-400">{userProfile.totalWins}</div>
                      <div className="text-xs text-gray-300">Wins</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-400">{userProfile.totalEntries.toLocaleString()}</div>
                      <div className="text-xs text-gray-300">Entries</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-yellow-400">${(userProfile.winningsValue / 1000).toFixed(0)}K</div>
                      <div className="text-xs text-gray-300">Won Value</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-purple-400">{userProfile.trustScore}%</div>
                      <div className="text-xs text-gray-300">Trust Score</div>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-green-400 text-green-400"
                    onClick={() => setShowProfileModal(true)}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-gray-800 border-2 border-purple-400">
                <TabsTrigger value="live" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Live
                </TabsTrigger>
                <TabsTrigger value="ending-soon" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Clock className="h-4 w-4 mr-2" />
                  Ending Soon
                </TabsTrigger>
                <TabsTrigger value="trending" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="high-value" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Crown className="h-4 w-4 mr-2" />
                  High Value
                </TabsTrigger>
                <TabsTrigger value="favorites" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Heart className="h-4 w-4 mr-2" />
                  Favorites
                </TabsTrigger>
                <TabsTrigger value="my-entries" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Ticket className="h-4 w-4 mr-2" />
                  My Entries
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-purple-400 text-white bg-gray-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-purple-400">
                    <SelectItem value="cards">Cards</SelectItem>
                    <SelectItem value="grid">Grid</SelectItem>
                    <SelectItem value="list">List</SelectItem>
                  </SelectContent>
                </Select>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-purple-400 text-purple-400"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4" />
                </Button>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-green-400 text-green-400"
                  onClick={() => setShowHowItWorks(true)}
                >
                  <HelpCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Enhanced Filters */}
            {showFilters && (
              <Card className="border-2 border-purple-400 bg-gray-800/50">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Search */}
                    <div className="lg:col-span-2">
                      <Label className="text-white mb-2 block">Search</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Celebrity, item, or brand..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                    </div>

                    {/* Category Filter */}
                    <div>
                      <Label className="text-white mb-2 block">Category</Label>
                      <Select value={filterCategory} onValueChange={setFilterCategory}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {filterCategories.map(category => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.label} ({category.count})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Sort */}
                    <div>
                      <Label className="text-white mb-2 block">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="ending-soon">Ending Soon</SelectItem>
                          <SelectItem value="highest-value">Highest Value</SelectItem>
                          <SelectItem value="most-entries">Most Popular</SelectItem>
                          <SelectItem value="least-entries">Best Odds</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Price Range */}
                    <div>
                      <Label className="text-white mb-2 block">Price Range</Label>
                      <Select value={priceFilter} onValueChange={setPriceFilter}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="all">All Prices</SelectItem>
                          <SelectItem value="under-1k">Under $1K</SelectItem>
                          <SelectItem value="1k-10k">$1K - $10K</SelectItem>
                          <SelectItem value="10k-50k">$10K - $50K</SelectItem>
                          <SelectItem value="over-50k">Over $50K</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Rarity Filter */}
                    <div>
                      <Label className="text-white mb-2 block">Rarity</Label>
                      <Select value={rarityFilter} onValueChange={setRarityFilter}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {rarityLevels.map(rarity => (
                            <SelectItem key={rarity.id} value={rarity.id}>
                              <span style={{ color: rarity.color }}>
                                {rarity.label} ({rarity.count})
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Platform Filter */}
                    <div>
                      <Label className="text-white mb-2 block">Platform</Label>
                      <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="all">All Platforms</SelectItem>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="tiktok">TikTok</SelectItem>
                          <SelectItem value="youtube">YouTube</SelectItem>
                          <SelectItem value="twitter">Twitter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick toggles */}
                    <div className="lg:col-span-2 space-y-3">
                      <Label className="text-white block">Quick Filters</Label>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={selectedEnhancedFilters.endingSoon} 
                            onCheckedChange={(checked) => setSelectedEnhancedFilters(prev => ({ ...prev, endingSoon: checked }))}
                            className="data-[state=checked]:bg-red-600"
                          />
                          <Label className="text-sm text-white">Ending Soon</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={selectedEnhancedFilters.liveCelebrity} 
                            onCheckedChange={(checked) => setSelectedEnhancedFilters(prev => ({ ...prev, liveCelebrity: checked }))}
                            className="data-[state=checked]:bg-purple-600"
                          />
                          <Label className="text-sm text-white">Live Celebrity</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={selectedEnhancedFilters.bestOdds} 
                            onCheckedChange={(checked) => setSelectedEnhancedFilters(prev => ({ ...prev, bestOdds: checked }))}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label className="text-sm text-white">Best Odds</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={selectedEnhancedFilters.charityCause} 
                            onCheckedChange={(checked) => setSelectedEnhancedFilters(prev => ({ ...prev, charityCause: checked }))}
                            className="data-[state=checked]:bg-blue-600"
                          />
                          <Label className="text-sm text-white">Charity Cause</Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Main Content */}
            <TabsContent value="live" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8'
              }`}>
                {enhancedRaffles.map((raffle, index) => (
                  <EnhancedRaffleCard key={raffle.id} raffle={raffle} index={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Raffle Detail Modal */}
          <Dialog open={showRaffleModal} onOpenChange={setShowRaffleModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-gray-900 text-white border-purple-400">
              {selectedRaffle && (
                <div className="space-y-6 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">{selectedRaffle.celebrityImage}</div>
                        <div>
                          <h2 className="text-2xl font-bold">{selectedRaffle.celebrityName}</h2>
                          <p className="text-gray-300">{selectedRaffle.celebrityBio}</p>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold mb-2">{selectedRaffle.itemName}</h3>
                      <p className="text-gray-300 text-lg">{selectedRaffle.itemDescription}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-400">{selectedRaffle.retailValue}</div>
                      <div className="text-sm text-gray-400">Retail Value</div>
                    </div>
                  </div>

                  {/* Item showcase */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Images */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-4 bg-gray-800 rounded-lg p-8">
                        {selectedRaffle.itemImages.map((image, idx) => (
                          <div key={idx} className="text-6xl">{image}</div>
                        ))}
                      </div>
                      <div className="text-center">
                        <Badge className="bg-blue-600 text-white">
                          <Shield className="w-4 h-4 mr-2" />
                          Authenticated by {selectedRaffle.authentication.provider}
                        </Badge>
                      </div>
                    </div>

                    {/* Entry methods */}
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold">How to Enter</h4>
                      <div className="space-y-3">
                        {selectedRaffle.entryMethods.follow.map((method, idx) => (
                          <Card key={idx} className="bg-gray-800 border-gray-700">
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <FaInstagram className="w-5 h-5 text-blue-500" />
                                  <div>
                                    <div className="font-medium">Follow {method.handle}</div>
                                    <div className="text-sm text-gray-400">Get {method.points} entries</div>
                                  </div>
                                </div>
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                  Follow
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                        
                        {selectedRaffle.entryMethods.share[0] && (
                          <Card className="bg-gray-800 border-gray-700">
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Share2 className="w-5 h-5 text-green-500" />
                                  <div>
                                    <div className="font-medium">Share this raffle</div>
                                    <div className="text-sm text-gray-400">Get {selectedRaffle.entryMethods.share[0].points} entries</div>
                                  </div>
                                </div>
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  Share
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        )}

                        {selectedRaffle.entryMethods.premium[0] && (
                          <Card className="bg-gray-800 border-gray-700">
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Crown className="w-5 h-5 text-yellow-500" />
                                  <div>
                                    <div className="font-medium">{selectedRaffle.entryMethods.premium[0].tier} Membership</div>
                                    <div className="text-sm text-gray-400">Get {selectedRaffle.entryMethods.premium[0].points} entries</div>
                                  </div>
                                </div>
                                <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                                  Upgrade
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Analytics and insights */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-purple-400">{selectedRaffle.analytics.engagementScore.toFixed(1)}</div>
                        <div className="text-sm text-gray-400">Engagement Score</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-blue-400">{selectedRaffle.analytics.viralityIndex.toFixed(1)}</div>
                        <div className="text-sm text-gray-400">Virality Index</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4 text-center">
                        <div className="text-2xl font-bold text-green-400">{((selectedRaffle.userEntries || 0) / selectedRaffle.totalEntries * 100).toFixed(4)}%</div>
                        <div className="text-sm text-gray-400">Your Win Chance</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Enter raffle */}
                  <div className="text-center">
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8"
                    >
                      <Ticket className="w-5 h-5 mr-2" />
                      Enter Raffle Now
                    </Button>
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