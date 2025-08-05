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
  WifiOff, BluetoothOff, PowerOff, Power, Cpu, HardDrive,
  Usb, Mouse, Keyboard, Printer, Webcam, Gamepad,
  Joystick, Headset, Speaker, Tv, Tablet, Watch,
  Camera, Video, Mic, MessageSquare, Heart, Send, 
  Waves, Fullscreen, PictureInPicture, Scissors, Palette, Brush, Shirt,
  Package, ShoppingBag, ShoppingCart, Truck, Building2,
  Briefcase, GraduationCap, Image, FileImage, Aperture, Focus, Contrast,
  Vote, TrendingDown as Trending, ChevronRight, ChevronLeft, RotateCcw
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat, FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaReddit, FaPinterest, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

// Enhanced interfaces for sophisticated fashion challenges platform
interface EnhancedChallenge {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'sustainability' | 'vintage' | 'styling' | 'budget' | 'luxury' | 'street-style' | 'formal' | 'casual' | 'seasonal' | 'color-play' | 'texture' | 'minimalist';
  subcategory: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  prize: {
    cash: number;
    products: string[];
    sponsorBenefits: string[];
    totalValue: number;
  };
  participants: number;
  submissions: number;
  views: number;
  engagement: number;
  timeLeft: string;
  startDate: Date;
  endDate: Date;
  tags: string[];
  sponsor: {
    name: string;
    logo: string;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
    partnership: string;
  };
  image: string;
  gallery: string[];
  trending: boolean;
  featured: boolean;
  exclusive: boolean;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    mood: string;
    inspiration: string[];
  };
  rules: {
    requirements: string[];
    restrictions: string[];
    judgingCriteria: string[];
    submissionGuidelines: string[];
  };
  judges: {
    name: string;
    title: string;
    expertise: string;
    avatar: string;
    verified: boolean;
  }[];
  rewards: {
    first: { prize: string; value: number; benefits: string[] };
    second: { prize: string; value: number; benefits: string[] };
    third: { prize: string; value: number; benefits: string[] };
    participation: { prize: string; value: number; benefits: string[] };
    special: { name: string; prize: string; criteria: string }[];
  };
  analytics: {
    demographics: { age: string; percentage: number }[];
    geographic: { region: string; participants: number }[];
    stylePreferences: { style: string; popularity: number }[];
    engagementTrends: { day: number; submissions: number; votes: number }[];
  };
  community: {
    discussions: number;
    collaborations: number;
    tutorials: number;
    mentorship: boolean;
  };
  leaderboard: {
    userId: string;
    username: string;
    avatar: string;
    score: number;
    rank: number;
    badges: string[];
  }[];
  milestones: {
    participants: { target: number; current: number; reward: string };
    submissions: { target: number; current: number; reward: string };
    engagement: { target: number; current: number; reward: string };
  };
}

interface ChallengeSubmission {
  id: string;
  challengeId: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
    verified: boolean;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
    followers: number;
    level: number;
    reputation: number;
    badges: string[];
    specializations: string[];
    location: string;
    joinDate: Date;
  };
  media: {
    images: string[];
    videos: string[];
    primaryImage: string;
  };
  content: {
    title: string;
    description: string;
    story: string;
    hashtags: string[];
    mentions: string[];
  };
  metrics: {
    votes: number;
    views: number;
    shares: number;
    comments: number;
    saves: number;
    engagement: number;
  };
  outfit: {
    items: { name: string; brand: string; price: number; category: string; link: string }[];
    totalCost: number;
    sustainabilityScore: number;
    styleRating: number;
  };
  technical: {
    photography: { quality: number; lighting: number; composition: number };
    styling: { creativity: number; execution: number; originality: number };
    adherence: { rules: number; theme: number; requirements: number };
  };
  timestamps: {
    submitted: Date;
    featured: Date | null;
    lastUpdate: Date;
  };
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'featured' | 'winner';
  rankings: {
    overall: number;
    category: number;
    trending: number;
    judge: number;
    public: number;
  };
  interactions: {
    likes: string[];
    dislikes: string[];
    bookmarks: string[];
    reports: string[];
  };
  collaboration: {
    isCollaboration: boolean;
    partners: string[];
    roles: { userId: string; role: string }[];
  };
}

interface ChallengeAnalytics {
  totalChallenges: number;
  activeChallenges: number;
  totalParticipants: number;
  totalSubmissions: number;
  totalPrizePool: number;
  totalViews: number;
  avgEngagement: number;
  completionRate: number;
  returnParticipants: number;
  newParticipants: number;
  globalReach: number;
  topCategories: string[];
  trendingHashtags: string[];
  peakActivity: { hour: number; submissions: number }[];
  weeklyGrowth: number;
  monthlyGrowth: number;
}

interface UserProfile {
  userId: string;
  challengeStats: {
    participated: number;
    won: number;
    ranking: number;
    totalVotes: number;
    totalViews: number;
    avgRating: number;
    streak: number;
    level: number;
    experience: number;
    nextLevelProgress: number;
  };
  preferences: {
    categories: string[];
    difficulty: string[];
    prizeRange: { min: number; max: number };
    notifications: boolean;
    privacy: string;
  };
  achievements: {
    name: string;
    description: string;
    icon: string;
    rarity: string;
    unlockedDate: Date;
  }[];
  following: string[];
  followers: string[];
  saved: string[];
  submissions: string[];
}

export default function SocialFashionChallenges() {
  const { toast } = useToast();

  // Enhanced state management
  const [activeTab, setActiveTab] = useState("trending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedPrize, setSelectedPrize] = useState<string>("all");
  const [sortBy, setSortBy] = useState("trending");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "featured">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<EnhancedChallenge | null>(null);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<ChallengeSubmission | null>(null);
  const [joinedChallenges, setJoinedChallenges] = useState<string[]>([]);
  const [savedChallenges, setSavedChallenges] = useState<string[]>([]);
  const [onlyActive, setOnlyActive] = useState(true);
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [showOnlyFollowing, setShowOnlyFollowing] = useState(false);
  const [realTimeAnalytics, setRealTimeAnalytics] = useState<ChallengeAnalytics>({
    totalChallenges: 247,
    activeChallenges: 34,
    totalParticipants: 127456,
    totalSubmissions: 89347,
    totalPrizePool: 485920,
    totalViews: 2847392,
    avgEngagement: 87.3,
    completionRate: 73.5,
    returnParticipants: 78234,
    newParticipants: 49222,
    globalReach: 89,
    topCategories: ["sustainability", "styling", "budget"],
    trendingHashtags: ["#SustainableStyle", "#VintageVibes", "#BudgetFashion"],
    peakActivity: [
      { hour: 18, submissions: 234 },
      { hour: 20, submissions: 289 },
      { hour: 22, submissions: 267 }
    ],
    weeklyGrowth: 23.4,
    monthlyGrowth: 89.7
  });
  const [userProfile, setUserProfile] = useState<UserProfile>({
    userId: "user123",
    challengeStats: {
      participated: 15,
      won: 3,
      ranking: 234,
      totalVotes: 2847,
      totalViews: 15892,
      avgRating: 4.6,
      streak: 7,
      level: 12,
      experience: 2450,
      nextLevelProgress: 75
    },
    preferences: {
      categories: ["sustainability", "styling"],
      difficulty: ["intermediate", "advanced"],
      prizeRange: { min: 100, max: 5000 },
      notifications: true,
      privacy: "public"
    },
    achievements: [
      { name: "First Win", description: "Won your first challenge", icon: "🏆", rarity: "common", unlockedDate: new Date("2024-01-15") },
      { name: "Trendsetter", description: "Created a viral submission", icon: "🔥", rarity: "rare", unlockedDate: new Date("2024-02-20") },
      { name: "Eco Warrior", description: "Won 3 sustainability challenges", icon: "🌱", rarity: "epic", unlockedDate: new Date("2024-03-10") }
    ],
    following: ["user456", "user789"],
    followers: ["user111", "user222", "user333"],
    saved: ["challenge1", "challenge3"],
    submissions: ["sub1", "sub2", "sub3"]
  });

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeAnalytics(prev => ({
        totalChallenges: prev.totalChallenges + Math.floor(Math.random() * 2),
        activeChallenges: prev.activeChallenges + Math.floor(Math.random() * 1),
        totalParticipants: prev.totalParticipants + Math.floor(Math.random() * 50),
        totalSubmissions: prev.totalSubmissions + Math.floor(Math.random() * 25),
        totalPrizePool: prev.totalPrizePool + Math.floor(Math.random() * 1000),
        totalViews: prev.totalViews + Math.floor(Math.random() * 500),
        avgEngagement: Math.max(70, Math.min(95, prev.avgEngagement + (Math.random() - 0.5) * 2)),
        completionRate: Math.max(60, Math.min(90, prev.completionRate + (Math.random() - 0.5) * 1)),
        returnParticipants: prev.returnParticipants + Math.floor(Math.random() * 20),
        newParticipants: prev.newParticipants + Math.floor(Math.random() * 30),
        globalReach: Math.min(100, prev.globalReach + Math.floor(Math.random() * 1)),
        topCategories: prev.topCategories,
        trendingHashtags: prev.trendingHashtags,
        peakActivity: prev.peakActivity.map(activity => ({
          ...activity,
          submissions: activity.submissions + Math.floor(Math.random() * 10)
        })),
        weeklyGrowth: Math.max(0, Math.min(50, prev.weeklyGrowth + (Math.random() - 0.5) * 5)),
        monthlyGrowth: Math.max(0, Math.min(150, prev.monthlyGrowth + (Math.random() - 0.5) * 10))
      }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedChallenges: EnhancedChallenge[] = [
    {
      id: "challenge-1",
      title: "Sustainable Summer Vibes",
      description: "Create the perfect summer look using only sustainable fashion brands",
      longDescription: "Join the movement towards conscious fashion by creating stunning summer outfits that prove sustainability and style go hand in hand. This challenge celebrates eco-friendly brands, ethical manufacturing, and creative styling that makes a positive impact on our planet.",
      category: "sustainability",
      subcategory: "Eco-Summer",
      difficulty: "intermediate",
      prize: {
        cash: 2500,
        products: ["Sustainable Fashion Bundle", "Eco-Friendly Accessories Set"],
        sponsorBenefits: ["Brand Partnership Opportunity", "Feature in Sustainability Magazine"],
        totalValue: 5000
      },
      participants: 1247,
      submissions: 892,
      views: 48920,
      engagement: 89.4,
      timeLeft: "5 days",
      startDate: new Date("2024-07-01"),
      endDate: new Date("2024-08-15"),
      tags: ["sustainable", "summer", "eco-friendly", "conscious-fashion", "green-style"],
      sponsor: {
        name: "EcoStyle Collective",
        logo: "🌱",
        tier: "platinum",
        partnership: "Official Sustainability Partner"
      },
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=600&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop"
      ],
      trending: true,
      featured: true,
      exclusive: false,
      theme: {
        primaryColor: "#10B981",
        secondaryColor: "#6EE7B7",
        mood: "Fresh & Natural",
        inspiration: ["Summer breeze", "Ocean waves", "Forest greens", "Sustainable living"]
      },
      rules: {
        requirements: [
          "Use only certified sustainable brands",
          "Include at least 3 eco-friendly pieces",
          "Show sustainable styling techniques",
          "Add sustainability story to description"
        ],
        restrictions: [
          "No fast fashion brands",
          "No synthetic materials without eco-certification",
          "Maximum budget: $500"
        ],
        judgingCriteria: [
          "Sustainability authenticity (30%)",
          "Style creativity (25%)",
          "Visual impact (25%)",
          "Brand story integration (20%)"
        ],
        submissionGuidelines: [
          "High-quality photos (minimum 1080p)",
          "Include outfit breakdown with brands",
          "Share sustainability story (100-300 words)",
          "Use trending hashtags #SustainableStyle #EcoFashion"
        ]
      },
      judges: [
        {
          name: "Emma Rodriguez",
          title: "Sustainable Fashion Expert",
          expertise: "15 years in eco-fashion consulting",
          avatar: "👩‍💼",
          verified: true
        },
        {
          name: "Marcus Chen",
          title: "Fashion Photographer",
          expertise: "Visual storytelling & sustainability",
          avatar: "📸",
          verified: true
        }
      ],
      rewards: {
        first: {
          prize: "$2,500 + Eco Fashion Bundle",
          value: 5000,
          benefits: ["Brand Partnership", "Magazine Feature", "Mentorship Program"]
        },
        second: {
          prize: "$1,000 + Sustainable Accessories",
          value: 2000,
          benefits: ["Brand Collaboration", "Social Media Feature"]
        },
        third: {
          prize: "$500 + Eco Gift Set",
          value: 1000,
          benefits: ["Brand Recognition", "Community Spotlight"]
        },
        participation: {
          prize: "Eco-Friendly Tote Bag",
          value: 25,
          benefits: ["Community Badge", "Discount Codes"]
        },
        special: [
          { name: "Most Creative Styling", prize: "$300 Bonus", criteria: "Innovative sustainable styling techniques" },
          { name: "Best Sustainability Story", prize: "$200 Bonus", criteria: "Most compelling eco-fashion narrative" }
        ]
      },
      analytics: {
        demographics: [
          { age: "18-24", percentage: 35 },
          { age: "25-34", percentage: 40 },
          { age: "35-44", percentage: 20 },
          { age: "45+", percentage: 5 }
        ],
        geographic: [
          { region: "North America", participants: 456 },
          { region: "Europe", participants: 389 },
          { region: "Asia", participants: 234 },
          { region: "Others", participants: 168 }
        ],
        stylePreferences: [
          { style: "Minimalist", popularity: 45 },
          { style: "Bohemian", popularity: 30 },
          { style: "Contemporary", popularity: 25 }
        ],
        engagementTrends: [
          { day: 1, submissions: 45, votes: 234 },
          { day: 2, submissions: 78, votes: 456 },
          { day: 3, submissions: 123, votes: 789 },
          { day: 4, submissions: 156, votes: 934 },
          { day: 5, submissions: 189, votes: 1123 }
        ]
      },
      community: {
        discussions: 234,
        collaborations: 45,
        tutorials: 12,
        mentorship: true
      },
      leaderboard: [
        { userId: "user1", username: "EcoStyleQueen", avatar: "👑", score: 2847, rank: 1, badges: ["Eco Warrior", "Style Maven"] },
        { userId: "user2", username: "SustainableSiren", avatar: "🌊", score: 2634, rank: 2, badges: ["Green Goddess", "Trendsetter"] },
        { userId: "user3", username: "ConscientChic", avatar: "✨", score: 2456, rank: 3, badges: ["Mindful Maven", "Style Guru"] }
      ],
      milestones: {
        participants: { target: 1500, current: 1247, reward: "Bonus Prize Pool +$1000" },
        submissions: { target: 1000, current: 892, reward: "Exclusive Eco Brand Partnership" },
        engagement: { target: 90, current: 89.4, reward: "Featured in Fashion Week" }
      }
    },
    {
      id: "challenge-2",
      title: "Vintage Remix Revolution",
      description: "Style a modern look incorporating at least 3 vintage pieces",
      longDescription: "Celebrate fashion history by creating contemporary looks that honor vintage aesthetics. This challenge encourages creativity in mixing decades, upcycling treasures, and proving that great style is timeless.",
      category: "vintage",
      subcategory: "Time-Travel Style",
      difficulty: "advanced",
      prize: {
        cash: 1800,
        products: ["Vintage Jewelry Collection", "Designer Vintage Pieces"],
        sponsorBenefits: ["Vintage Store Partnership", "Retro Fashion Feature"],
        totalValue: 3500
      },
      participants: 2156,
      submissions: 1423,
      views: 67890,
      engagement: 92.1,
      timeLeft: "12 days",
      startDate: new Date("2024-06-15"),
      endDate: new Date("2024-08-30"),
      tags: ["vintage", "retro", "upcycling", "timeless", "fashion-history"],
      sponsor: {
        name: "Vintage Vault",
        logo: "⏰",
        tier: "gold",
        partnership: "Heritage Fashion Partner"
      },
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=300&fit=crop"
      ],
      trending: true,
      featured: false,
      exclusive: true,
      theme: {
        primaryColor: "#F59E0B",
        secondaryColor: "#FCD34D",
        mood: "Nostalgic & Bold",
        inspiration: ["Golden age Hollywood", "60s mod culture", "80s power dressing", "90s grunge"]
      },
      rules: {
        requirements: [
          "Include minimum 3 vintage pieces (20+ years old)",
          "Mix at least 2 different decades",
          "Show styling innovation",
          "Include vintage piece authentication"
        ],
        restrictions: [
          "No replica or reproduction items",
          "Vintage pieces must be prominently featured",
          "Maximum modern accessories: 2 pieces"
        ],
        judgingCriteria: [
          "Vintage authenticity (35%)",
          "Creative styling (30%)",
          "Modern relevance (20%)",
          "Historical knowledge (15%)"
        ],
        submissionGuidelines: [
          "Professional quality photos required",
          "Include vintage piece provenance",
          "Share styling story and inspiration",
          "Use hashtags #VintageRemix #TimelessStyle"
        ]
      },
      judges: [
        {
          name: "Victoria Sterling",
          title: "Vintage Fashion Historian",
          expertise: "20 years in fashion archival",
          avatar: "📚",
          verified: true
        },
        {
          name: "James Morrison",
          title: "Retro Style Consultant",
          expertise: "Celebrity vintage styling",
          avatar: "🎭",
          verified: true
        }
      ],
      rewards: {
        first: {
          prize: "$1,800 + Vintage Collection",
          value: 3500,
          benefits: ["Vintage Store Partnership", "Fashion History Feature", "Expert Consultation"]
        },
        second: {
          prize: "$800 + Retro Accessories",
          value: 1500,
          benefits: ["Vintage Styling Session", "Magazine Feature"]
        },
        third: {
          prize: "$400 + Vintage Jewelry",
          value: 800,
          benefits: ["Historical Fashion Library Access"]
        },
        participation: {
          prize: "Vintage Style Guide",
          value: 50,
          benefits: ["Vintage Community Access", "Historical Fashion Resources"]
        },
        special: [
          { name: "Best Decade Mix", prize: "$250 Bonus", criteria: "Most creative era combination" },
          { name: "Historical Accuracy", prize: "$150 Bonus", criteria: "Best vintage knowledge demonstration" }
        ]
      },
      analytics: {
        demographics: [
          { age: "18-24", percentage: 25 },
          { age: "25-34", percentage: 45 },
          { age: "35-44", percentage: 25 },
          { age: "45+", percentage: 5 }
        ],
        geographic: [
          { region: "Europe", participants: 678 },
          { region: "North America", participants: 589 },
          { region: "Asia", participants: 445 },
          { region: "Others", participants: 444 }
        ],
        stylePreferences: [
          { style: "70s Bohemian", popularity: 35 },
          { style: "80s Power", popularity: 30 },
          { style: "90s Grunge", popularity: 20 },
          { style: "60s Mod", popularity: 15 }
        ],
        engagementTrends: [
          { day: 1, submissions: 67, votes: 345 },
          { day: 2, submissions: 89, votes: 567 },
          { day: 3, submissions: 134, votes: 789 },
          { day: 4, submissions: 178, votes: 1023 },
          { day: 5, submissions: 234, votes: 1345 }
        ]
      },
      community: {
        discussions: 456,
        collaborations: 78,
        tutorials: 23,
        mentorship: true
      },
      leaderboard: [
        { userId: "user4", username: "VintageVixen", avatar: "💎", score: 3456, rank: 1, badges: ["Time Traveler", "Style Historian"] },
        { userId: "user5", username: "RetroRoyalty", avatar: "👸", score: 3234, rank: 2, badges: ["Era Expert", "Styling Sage"] },
        { userId: "user6", username: "ClassicCouture", avatar: "🎩", score: 3012, rank: 3, badges: ["Vintage Virtuoso", "Fashion Scholar"] }
      ],
      milestones: {
        participants: { target: 2500, current: 2156, reward: "Vintage Fashion Week Feature" },
        submissions: { target: 1500, current: 1423, reward: "Designer Vintage Showcase" },
        engagement: { target: 95, current: 92.1, reward: "Fashion Museum Exhibition" }
      }
    }
  ];

  // Enhanced categories
  const categories = [
    { id: "all", name: "All Categories", icon: Target, count: enhancedChallenges.length, color: "#6B7280" },
    { id: "sustainability", name: "Sustainability", icon: Sparkles, count: 1, color: "#10B981" },
    { id: "vintage", name: "Vintage", icon: Clock, count: 1, color: "#F59E0B" },
    { id: "styling", name: "Styling", icon: Palette, count: 0, color: "#8B5CF6" },
    { id: "budget", name: "Budget", icon: DollarSign, count: 0, color: "#EF4444" },
    { id: "luxury", name: "Luxury", icon: Crown, count: 0, color: "#EC4899" },
    { id: "street-style", name: "Street Style", icon: Users, count: 0, color: "#F97316" },
    { id: "seasonal", name: "Seasonal", icon: Sun, count: 0, color: "#84CC16" }
  ];

  // Difficulty levels
  const difficultyLevels = [
    { id: "all", name: "All Levels", color: "#6B7280" },
    { id: "beginner", name: "Beginner", color: "#10B981" },
    { id: "intermediate", name: "Intermediate", color: "#F59E0B" },
    { id: "advanced", name: "Advanced", color: "#EF4444" },
    { id: "expert", name: "Expert", color: "#8B5CF6" }
  ];

  // Prize ranges
  const prizeRanges = [
    { id: "all", name: "All Prizes" },
    { id: "under-500", name: "Under $500" },
    { id: "500-1000", name: "$500 - $1,000" },
    { id: "1000-2500", name: "$1,000 - $2,500" },
    { id: "above-2500", name: "Above $2,500" }
  ];

  // Enhanced functions
  const handleJoinChallenge = (challengeId: string) => {
    const updatedJoined = joinedChallenges.includes(challengeId)
      ? joinedChallenges.filter(id => id !== challengeId)
      : [...joinedChallenges, challengeId];
    
    setJoinedChallenges(updatedJoined);

    toast({
      title: updatedJoined.includes(challengeId) ? "Challenge Joined!" : "Left Challenge",
      description: updatedJoined.includes(challengeId)
        ? "You're now participating in this challenge"
        : "You've left this challenge"
    });
  };

  const handleSaveChallenge = (challengeId: string) => {
    const updatedSaved = savedChallenges.includes(challengeId)
      ? savedChallenges.filter(id => id !== challengeId)
      : [...savedChallenges, challengeId];
    
    setSavedChallenges(updatedSaved);
  };

  const shareChallenge = (challenge: EnhancedChallenge) => {
    navigator.clipboard.writeText(`${window.location.origin}/challenge/${challenge.id}`);
    toast({
      title: "Link copied!",
      description: "Challenge link copied to clipboard"
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500 text-white';
      case 'intermediate': return 'bg-yellow-500 text-black';
      case 'advanced': return 'bg-red-500 text-white';
      case 'expert': return 'bg-purple-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sustainability': return <Sparkles className="w-4 h-4" />;
      case 'vintage': return <Clock className="w-4 h-4" />;
      case 'styling': return <Palette className="w-4 h-4" />;
      case 'budget': return <DollarSign className="w-4 h-4" />;
      case 'luxury': return <Crown className="w-4 h-4" />;
      case 'street-style': return <Users className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  const getTimeUrgency = (timeLeft: string) => {
    const days = parseInt(timeLeft.split(' ')[0]);
    if (days <= 2) return 'text-red-500 animate-pulse';
    if (days <= 5) return 'text-yellow-500';
    return 'text-green-500';
  };

  // Enhanced Challenge Card Component
  const EnhancedChallengeCard = ({ challenge, index }: { challenge: EnhancedChallenge; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const isJoined = joinedChallenges.includes(challenge.id);
    const isSaved = savedChallenges.includes(challenge.id);

    return (
      <Card 
        className={`group overflow-hidden cursor-pointer transition-all duration-500 transform ${
          isHovered ? 'scale-105 shadow-2xl border-purple-500' : 'hover:shadow-lg border-gray-200'
        } bg-gradient-to-br from-white to-gray-50 border-2`}
        onMouseEnter={() => {
          setIsHovered(true);
          setTimeout(() => setShowPreview(true), 500);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowPreview(false);
        }}
        onClick={() => {
          setSelectedChallenge(challenge);
          setShowChallengeModal(true);
        }}
      >
        {/* Cover image with overlay */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          {/* Status badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={getDifficultyColor(challenge.difficulty)}>
              <Award className="w-2 h-2 mr-1" />
              {challenge.difficulty.toUpperCase()}
            </Badge>
            {challenge.featured && (
              <Badge className="bg-yellow-600 text-white">
                <Star className="w-2 h-2 mr-1" />
                FEATURED
              </Badge>
            )}
            {challenge.trending && (
              <Badge className="bg-red-600 text-white">
                <Flame className="w-2 h-2 mr-1" />
                TRENDING
              </Badge>
            )}
            {challenge.exclusive && (
              <Badge className="bg-purple-600 text-white">
                <Crown className="w-2 h-2 mr-1" />
                EXCLUSIVE
              </Badge>
            )}
          </div>

          {/* Time urgency indicator */}
          <div className="absolute top-3 right-3 text-right">
            <div className={`bg-black/70 rounded px-2 py-1 mb-1 ${getTimeUrgency(challenge.timeLeft)}`}>
              <div className="text-white text-xs font-bold">{challenge.timeLeft} left</div>
            </div>
            <div className="bg-black/70 rounded px-2 py-1">
              <div className="text-white text-xs">{challenge.participants.toLocaleString()} joined</div>
            </div>
          </div>

          {/* Challenge info */}
          <div className="absolute bottom-4 left-4 flex items-center space-x-3">
            <div className="text-4xl bg-white/20 rounded-full p-3 backdrop-blur-sm">
              {challenge.sponsor.logo}
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">{challenge.title}</div>
              <div className="text-sm opacity-90">{challenge.category.toUpperCase()}</div>
              <div className="text-xs opacity-75">by {challenge.sponsor.name}</div>
            </div>
          </div>

          {/* Prize display */}
          <div className="absolute bottom-4 right-4 text-right">
            <div className="bg-green-600/90 rounded px-3 py-2 backdrop-blur-sm">
              <div className="text-white font-bold">${challenge.prize.cash.toLocaleString()}</div>
              <div className="text-white text-xs opacity-90">+ Prizes</div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                handleSaveChallenge(challenge.id);
              }}
              className="text-white hover:text-yellow-500 bg-black/50 hover:bg-black/70"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-yellow-500' : ''}`} />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                shareChallenge(challenge);
              }}
              className="text-white hover:text-blue-500 bg-black/50 hover:bg-black/70"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Preview overlay */}
          {showPreview && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center backdrop-blur-sm">
              <div className="text-white text-center p-6">
                <div className="text-xl font-bold mb-2">Challenge Preview</div>
                <div className="text-sm mb-4 max-w-xs">{challenge.description}</div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-bold">Submissions</div>
                    <div>{challenge.submissions.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="font-bold">Engagement</div>
                    <div>{challenge.engagement.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Challenge tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {challenge.tags.slice(0, 3).map((tag, idx) => (
              <Badge key={idx} variant="outline" className="text-xs border-purple-300 text-purple-600">
                #{tag}
              </Badge>
            ))}
            {challenge.tags.length > 3 && (
              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                +{challenge.tags.length - 3}
              </Badge>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">{challenge.description}</p>

          {/* Key metrics */}
          <div className="grid grid-cols-3 gap-3 mb-4 text-center">
            <div>
              <div className="text-lg font-bold text-purple-500">{challenge.participants.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Participants</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-500">{challenge.submissions.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Submissions</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-500">{challenge.engagement.toFixed(1)}%</div>
              <div className="text-xs text-gray-500">Engagement</div>
            </div>
          </div>

          {/* Progress indicators */}
          <div className="mb-4">
            <div className="text-xs font-medium text-gray-700 mb-2">Challenge Progress</div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span>Participants Goal</span>
                <span>{challenge.milestones.participants.current}/{challenge.milestones.participants.target}</span>
              </div>
              <Progress 
                value={(challenge.milestones.participants.current / challenge.milestones.participants.target) * 100} 
                className="h-2"
              />
            </div>
          </div>

          {/* Judges preview */}
          <div className="mb-4">
            <div className="text-xs font-medium text-gray-700 mb-2">Expert Judges</div>
            <div className="flex space-x-2">
              {challenge.judges.slice(0, 3).map((judge, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-lg">{judge.avatar}</div>
                  <div className="text-xs text-gray-600">{judge.name.split(' ')[0]}</div>
                </div>
              ))}
              {challenge.judges.length > 3 && (
                <div className="text-center">
                  <div className="text-lg text-gray-400">+{challenge.judges.length - 3}</div>
                  <div className="text-xs text-gray-600">more</div>
                </div>
              )}
            </div>
          </div>

          {/* Sponsor info */}
          <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
            <div className="flex items-center space-x-2">
              <div>{challenge.sponsor.logo}</div>
              <div>
                <div className="font-medium">{challenge.sponsor.name}</div>
                <div>{challenge.sponsor.tier.toUpperCase()} Partner</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium">${challenge.prize.totalValue.toLocaleString()}</div>
              <div>Total Value</div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex space-x-2">
            <Button 
              className={`flex-1 ${
                isJoined 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleJoinChallenge(challenge.id);
              }}
            >
              {isJoined ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Joined
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Join Challenge
                </>
              )}
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedChallenge(challenge);
                setShowChallengeModal(true);
              }}
              className="border-purple-600 text-purple-600"
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                window.open(`/challenge/${challenge.id}/submit`, '_blank');
              }}
              className="border-green-600 text-green-600"
            >
              <Upload className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Hover overlay with additional info */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent flex items-end p-4 transition-opacity duration-300 pointer-events-none">
            <div className="w-full text-white">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-purple-600 text-white font-bold">
                  <Trophy className="w-3 h-3 mr-1" />
                  ${challenge.prize.cash.toLocaleString()}
                </Badge>
                <div className="text-sm">{challenge.views.toLocaleString()} views</div>
              </div>
              <p className="text-sm line-clamp-2">{challenge.longDescription}</p>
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
              <Trophy className="h-16 w-16 text-purple-500 animate-pulse" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Fashion Challenges
              </h1>
              <Award className="h-16 w-16 text-pink-500 animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Join weekly challenges, showcase your creativity, compete with fashion enthusiasts worldwide, 
              and win amazing prizes. Transform your style journey into an adventure.
            </p>

            {/* Real-time analytics */}
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400 mb-8">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-400">{realTimeAnalytics.activeChallenges}</div>
                    <div className="text-xs text-gray-300">Active Challenges</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-400">{(realTimeAnalytics.totalParticipants / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Participants</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">{(realTimeAnalytics.totalSubmissions / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Submissions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400">${(realTimeAnalytics.totalPrizePool / 1000).toFixed(0)}K</div>
                    <div className="text-xs text-gray-300">Prize Pool</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-400">{realTimeAnalytics.avgEngagement.toFixed(1)}%</div>
                    <div className="text-xs text-gray-300">Engagement</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-400">{realTimeAnalytics.globalReach}</div>
                    <div className="text-xs text-gray-300">Countries</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User progress card */}
            <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-2 border-blue-400 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">🎯</div>
                    <div className="text-left">
                      <div className="text-lg font-bold text-white">Level {userProfile.challengeStats.level} Style Challenger</div>
                      <div className="text-sm text-gray-300">
                        {userProfile.challengeStats.participated} challenges joined • {userProfile.challengeStats.won} wins • {userProfile.challengeStats.streak} day streak
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-400">{userProfile.challengeStats.experience}</div>
                    <div className="text-xs text-gray-300">Experience Points</div>
                    <Progress value={userProfile.challengeStats.nextLevelProgress} className="w-24 h-2 mt-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-gray-800 border-2 border-purple-400">
                <TabsTrigger value="trending" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Flame className="h-4 w-4 mr-2" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="new" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Sparkles className="h-4 w-4 mr-2" />
                  New
                </TabsTrigger>
                <TabsTrigger value="ending" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Timer className="h-4 w-4 mr-2" />
                  Ending Soon
                </TabsTrigger>
                <TabsTrigger value="winners" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Trophy className="h-4 w-4 mr-2" />
                  Winners
                </TabsTrigger>
                <TabsTrigger value="joined" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Users className="h-4 w-4 mr-2" />
                  My Challenges
                </TabsTrigger>
                <TabsTrigger value="leaderboard" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Crown className="h-4 w-4 mr-2" />
                  Leaderboard
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-3">
                <Select value={viewMode} onValueChange={(value: any) => setViewMode(value)}>
                  <SelectTrigger className="w-32 border-purple-400 text-white bg-gray-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-purple-400">
                    <SelectItem value="grid">Grid View</SelectItem>
                    <SelectItem value="list">List View</SelectItem>
                    <SelectItem value="featured">Featured</SelectItem>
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
                  className="border-pink-400 text-pink-400"
                  onClick={() => setShowAnalyticsModal(true)}
                >
                  <BarChart3 className="h-4 w-4" />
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
                      <Label className="text-white mb-2 block">Search Challenges</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search by name, category, or sponsor..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 bg-gray-700 border-gray-600 text-white"
                        />
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <Label className="text-white mb-2 block">Category</Label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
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
                      <Label className="text-white mb-2 block">Sort By</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          <SelectItem value="trending">Trending</SelectItem>
                          <SelectItem value="prize">Highest Prize</SelectItem>
                          <SelectItem value="participants">Most Participants</SelectItem>
                          <SelectItem value="ending">Ending Soon</SelectItem>
                          <SelectItem value="newest">Recently Added</SelectItem>
                          <SelectItem value="engagement">Most Engaging</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Difficulty */}
                    <div>
                      <Label className="text-white mb-2 block">Difficulty</Label>
                      <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {difficultyLevels.map(level => (
                            <SelectItem key={level.id} value={level.id}>
                              <span style={{ color: level.color }}>{level.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Prize Range */}
                    <div>
                      <Label className="text-white mb-2 block">Prize Range</Label>
                      <Select value={selectedPrize} onValueChange={setSelectedPrize}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {prizeRanges.map(range => (
                            <SelectItem key={range.id} value={range.id}>
                              {range.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Quick toggles */}
                    <div className="lg:col-span-4 space-y-3">
                      <Label className="text-white block">Quick Filters</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={onlyActive} 
                            onCheckedChange={setOnlyActive}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label className="text-sm text-white">Active Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={onlyEligible} 
                            onCheckedChange={setOnlyEligible}
                            className="data-[state=checked]:bg-blue-600"
                          />
                          <Label className="text-sm text-white">Eligible for Me</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={showOnlyFollowing} 
                            onCheckedChange={setShowOnlyFollowing}
                            className="data-[state=checked]:bg-purple-600"
                          />
                          <Label className="text-sm text-white">Following Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={userProfile.preferences.notifications} 
                            onCheckedChange={(checked) => setUserProfile(prev => ({
                              ...prev,
                              preferences: { ...prev.preferences, notifications: checked }
                            }))}
                            className="data-[state=checked]:bg-pink-600"
                          />
                          <Label className="text-sm text-white">Get Notifications</Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Main Content */}
            <TabsContent value="trending" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'space-y-8'
              }`}>
                {enhancedChallenges.map((challenge, index) => (
                  <EnhancedChallengeCard key={challenge.id} challenge={challenge} index={index} />
                ))}
              </div>
            </TabsContent>

            {/* Other tab contents would be similar */}
            <TabsContent value="new" className="space-y-6">
              <div className="text-center py-12">
                <Sparkles className="h-16 w-16 mx-auto mb-4 text-purple-400 animate-spin" />
                <h3 className="text-2xl font-bold mb-4 text-white">Fresh Challenges Coming Soon</h3>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  New exciting challenges are added every Monday. Get ready for innovative themes, bigger prizes, 
                  and celebrity collaborations. Set your notifications to never miss out!
                </p>
              </div>
            </TabsContent>

            <TabsContent value="ending" className="space-y-6">
              <div className="text-center py-12">
                <Timer className="h-16 w-16 mx-auto mb-4 text-red-400 animate-pulse" />
                <h3 className="text-2xl font-bold mb-4 text-white">Hurry! Last Chance to Win</h3>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  These challenges are ending soon! Don't miss your final opportunity to showcase your style 
                  and compete for amazing prizes. Join now before it's too late!
                </p>
              </div>
            </TabsContent>

            <TabsContent value="winners" className="space-y-6">
              <div className="text-center py-12">
                <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-400 animate-bounce" />
                <h3 className="text-2xl font-bold mb-4 text-white">Hall of Fame</h3>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  Celebrating our most creative and inspiring challenge winners! Learn from the best, 
                  get inspired by their stories, and see what it takes to become a fashion challenge champion.
                </p>
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Challenge Modal */}
          <Dialog open={showChallengeModal} onOpenChange={setShowChallengeModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-gray-900 text-white border-purple-400">
              {selectedChallenge && (
                <ScrollArea className="h-[90vh]">
                  <div className="space-y-6 p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="text-6xl">{selectedChallenge.sponsor.logo}</div>
                          <div>
                            <h2 className="text-3xl font-bold">{selectedChallenge.title}</h2>
                            <p className="text-xl text-purple-400">{selectedChallenge.category.toUpperCase()}</p>
                            <p className="text-gray-300">by {selectedChallenge.sponsor.name}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-green-400">${selectedChallenge.prize.cash.toLocaleString()}</div>
                        <div className="text-sm text-gray-400">Cash Prize</div>
                        <div className="text-lg text-purple-400">${selectedChallenge.prize.totalValue.toLocaleString()} Total Value</div>
                      </div>
                    </div>

                    {/* Description */}
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-4">Challenge Description</h3>
                        <p className="text-gray-300 mb-4">{selectedChallenge.longDescription}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold mb-2">Requirements</h4>
                            <ul className="text-sm text-gray-400 space-y-1">
                              {selectedChallenge.rules.requirements.map((req, idx) => (
                                <li key={idx} className="flex items-start">
                                  <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold mb-2">Judging Criteria</h4>
                            <ul className="text-sm text-gray-400 space-y-1">
                              {selectedChallenge.rules.judgingCriteria.map((criteria, idx) => (
                                <li key={idx} className="flex items-start">
                                  <Award className="w-4 h-4 mr-2 text-yellow-500 mt-0.5 flex-shrink-0" />
                                  {criteria}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Analytics dashboard */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Participation</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Participants</span>
                              <span className="text-blue-400">{selectedChallenge.participants.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Submissions</span>
                              <span className="text-green-400">{selectedChallenge.submissions.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Engagement</span>
                              <span className="text-purple-400">{selectedChallenge.engagement.toFixed(1)}%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Timeline</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Started</span>
                              <span className="text-blue-400">{selectedChallenge.startDate.toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Ends</span>
                              <span className="text-red-400">{selectedChallenge.endDate.toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Time Left</span>
                              <span className="text-yellow-400">{selectedChallenge.timeLeft}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Rewards</h3>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-400">1st Place</span>
                              <span className="text-yellow-400">${selectedChallenge.rewards.first.value.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">2nd Place</span>
                              <span className="text-gray-400">${selectedChallenge.rewards.second.value.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">3rd Place</span>
                              <span className="text-orange-400">${selectedChallenge.rewards.third.value.toLocaleString()}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </ScrollArea>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}