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
  Joystick, Headset, Speaker, Tv, Monitor as MonitorIcon, Tablet, Watch,
  Camera, Video, Mic, MessageSquare, Heart, Send, Layers as StreamIcon, 
  Waves, Fullscreen, PictureInPicture, Scissors, Palette, Brush, Shirt,
  Package, ShoppingBag, ShoppingCart, Truck, Building2, MapPin as Location,
  Briefcase, GraduationCap, Image, FileImage, Aperture, Focus, Contrast
} from "lucide-react";
import { FaTiktok, FaDiscord, FaTwitch, FaSnapchat, FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaReddit, FaPinterest, FaTelegram, FaWhatsapp } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

// Enhanced interfaces for sophisticated designer showcase platform
interface EnhancedDesigner {
  id: string;
  name: string;
  brand: string;
  username: string;
  avatar: string;
  coverImage: string;
  verified: boolean;
  tier: 'emerging' | 'established' | 'luxury' | 'couture' | 'legendary';
  category: 'ready-to-wear' | 'haute-couture' | 'streetwear' | 'sustainable' | 'avant-garde' | 'luxury-accessories' | 'footwear' | 'jewelry' | 'menswear' | 'womenswear' | 'unisex';
  specializations: string[];
  location: {
    city: string;
    country: string;
    continent: string;
    timezone: string;
  };
  biography: {
    summary: string;
    story: string;
    philosophy: string;
    inspiration: string[];
    achievements: string[];
  };
  career: {
    founded: Date;
    yearsActive: number;
    education: { institution: string; degree: string; year: number }[];
    awards: { name: string; year: number; organization: string; significance: string }[];
    collaborations: { brand: string; year: number; collection: string; impact: string }[];
    milestones: { year: number; achievement: string; significance: string }[];
  };
  collections: {
    id: string;
    name: string;
    season: string;
    year: number;
    theme: string;
    description: string;
    pieces: number;
    priceRange: { min: number; max: number };
    availability: 'available' | 'sold-out' | 'pre-order' | 'limited' | 'archive';
    images: string[];
    lookbook: string[];
    runway: { images: string[]; videos: string[] };
    inspiration: string;
    materials: string[];
    sustainability: { rating: number; certifications: string[] };
    featured: boolean;
    bestSellers: string[];
  }[];
  metrics: {
    followers: number;
    engagement: number;
    reach: number;
    sales: number;
    revenue: number;
    growth: number;
    impressions: number;
    conversionRate: number;
    avgOrderValue: number;
    customerRating: number;
    influenceScore: number;
    trendingScore: number;
  };
  socialMedia: {
    instagram?: { handle: string; followers: number; engagement: number };
    tiktok?: { handle: string; followers: number; views: number };
    youtube?: { handle: string; subscribers: number; views: number };
    twitter?: { handle: string; followers: number; engagement: number };
    pinterest?: { handle: string; followers: number; pins: number };
    linkedin?: { handle: string; connections: number };
  };
  business: {
    businessModel: 'b2c' | 'b2b' | 'wholesale' | 'direct-to-consumer' | 'subscription' | 'marketplace';
    pricePoint: 'affordable' | 'mid-range' | 'luxury' | 'ultra-luxury';
    distribution: string[];
    partnerships: string[];
    retailers: string[];
    flagship: { city: string; address: string; opened: Date }[];
    manufacturing: { country: string; type: string; ethics: string }[];
    sustainability: {
      rating: number;
      initiatives: string[];
      certifications: string[];
      goals: string[];
      impact: { category: string; metric: string; value: number }[];
    };
  };
  content: {
    lookbooks: { season: string; year: number; images: string[]; views: number }[];
    campaigns: { name: string; concept: string; photographer: string; images: string[] }[];
    editorials: { magazine: string; issue: string; pages: number; images: string[] }[];
    interviews: { publication: string; date: Date; title: string; url: string }[];
    features: { publication: string; date: Date; title: string; type: string }[];
  };
  studio: {
    headquarters: { city: string; address: string; size: string };
    ateliers: { location: string; specialization: string; craftsmen: number }[];
    showrooms: { city: string; address: string; type: string }[];
    team: {
      size: number;
      departments: { name: string; head: string; size: number }[];
      keyPersonnel: { name: string; role: string; experience: number }[];
    };
  };
  events: {
    fashionWeeks: { location: string; season: string; year: number; highlights: string[] }[];
    exhibitions: { venue: string; title: string; dates: Date[]; description: string }[];
    popup: { location: string; duration: string; concept: string; sales: number }[];
    launches: { product: string; date: Date; venue: string; attendees: number }[];
  };
  innovation: {
    technology: { area: string; implementation: string; impact: string }[];
    materials: { name: string; innovation: string; sustainability: boolean }[];
    processes: { name: string; innovation: string; efficiency: number }[];
    future: { project: string; timeline: string; expected: string }[];
  };
  community: {
    fanbase: { demographics: any; engagement: string; loyalty: number };
    ambassadors: { name: string; role: string; influence: number }[];
    collaborators: { name: string; type: string; projects: string[] }[];
    mentorship: { program: string; mentees: number; success: string[] }[];
  };
  marketplace: {
    exclusives: { product: string; availability: string; price: number }[];
    preorders: { product: string; releaseDate: Date; deposits: number }[];
    customization: { available: boolean; options: string[]; pricing: string };
    authentication: { certified: boolean; blockchain: boolean; nft: boolean };
  };
}

interface ShowcaseAnalytics {
  totalDesigners: number;
  activeBrands: number;
  totalCollections: number;
  totalRevenue: number;
  avgEngagement: number;
  topCategories: string[];
  emergingTalent: number;
  luxuryBrands: number;
  sustainableBrands: number;
  globalReach: { country: string; designers: number }[];
  trendingNow: string[];
  featuredToday: string[];
}

interface UserProfile {
  userId: string;
  preferences: {
    categories: string[];
    priceRange: { min: number; max: number };
    designers: string[];
    brands: string[];
    sustainability: boolean;
    notifications: boolean;
  };
  following: string[];
  wishlist: string[];
  purchases: string[];
  reviews: string[];
  tier: 'fashion-enthusiast' | 'style-insider' | 'luxury-collector' | 'industry-professional' | 'press';
}

export default function DesignerShowcase() {
  const { toast } = useToast();

  // Enhanced state management
  const [activeTab, setActiveTab] = useState("featured");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTier, setSelectedTier] = useState<string>("all");
  const [selectedLocation, setSelectedLocation] = useState<string>("all");
  const [sortBy, setSortBy] = useState("trending");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "masonry">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDesigner, setSelectedDesigner] = useState<EnhancedDesigner | null>(null);
  const [showDesignerModal, setShowDesignerModal] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [favoriteDesigners, setFavoriteDesigners] = useState<string[]>([]);
  const [followingDesigners, setFollowingDesigners] = useState<string[]>([]);
  const [sustainableOnly, setSustainableOnly] = useState(false);
  const [emergingOnly, setEmergingOnly] = useState(false);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [realTimeAnalytics, setRealTimeAnalytics] = useState<ShowcaseAnalytics>({
    totalDesigners: 1247,
    activeBrands: 892,
    totalCollections: 3847,
    totalRevenue: 12847392,
    avgEngagement: 84.7,
    topCategories: ["ready-to-wear", "luxury-accessories", "sustainable"],
    emergingTalent: 234,
    luxuryBrands: 156,
    sustainableBrands: 389,
    globalReach: [
      { country: "France", designers: 234 },
      { country: "Italy", designers: 198 },
      { country: "United States", designers: 156 },
      { country: "United Kingdom", designers: 134 },
      { country: "Japan", designers: 89 }
    ],
    trendingNow: ["Sustainable Fashion", "AI-Driven Design", "Gender-Neutral Collections"],
    featuredToday: ["Emerging Talent Spotlight", "Luxury Heritage", "Innovation Lab"]
  });
  const [userProfile, setUserProfile] = useState<UserProfile>({
    userId: "user123",
    preferences: {
      categories: ["ready-to-wear", "luxury-accessories"],
      priceRange: { min: 100, max: 5000 },
      designers: ["designer1", "designer2"],
      brands: ["brand1", "brand2"],
      sustainability: true,
      notifications: true
    },
    following: ["designer1", "designer2", "designer3"],
    wishlist: ["item1", "item2", "item3"],
    purchases: ["purchase1", "purchase2"],
    reviews: ["review1", "review2"],
    tier: "style-insider"
  });

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeAnalytics(prev => ({
        totalDesigners: prev.totalDesigners + Math.floor(Math.random() * 5),
        activeBrands: prev.activeBrands + Math.floor(Math.random() * 3),
        totalCollections: prev.totalCollections + Math.floor(Math.random() * 10),
        totalRevenue: prev.totalRevenue + Math.floor(Math.random() * 100000),
        avgEngagement: Math.max(70, Math.min(95, prev.avgEngagement + (Math.random() - 0.5) * 2)),
        topCategories: prev.topCategories,
        emergingTalent: prev.emergingTalent + Math.floor(Math.random() * 2),
        luxuryBrands: prev.luxuryBrands + Math.floor(Math.random() * 1),
        sustainableBrands: prev.sustainableBrands + Math.floor(Math.random() * 3),
        globalReach: prev.globalReach.map(country => ({
          ...country,
          designers: country.designers + Math.floor(Math.random() * 2)
        })),
        trendingNow: prev.trendingNow,
        featuredToday: prev.featuredToday
      }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Enhanced sample data
  const enhancedDesigners: EnhancedDesigner[] = [
    {
      id: "designer-1",
      name: "Isabella Marchetti",
      brand: "Marchetti Milano",
      username: "@marchettimilano",
      avatar: "👑",
      coverImage: "https://example.com/isabella-cover.jpg",
      verified: true,
      tier: "luxury",
      category: "ready-to-wear",
      specializations: ["Italian Craftsmanship", "Modern Minimalism", "Sustainable Luxury", "Capsule Collections"],
      location: {
        city: "Milan",
        country: "Italy",
        continent: "Europe",
        timezone: "CET"
      },
      biography: {
        summary: "Revolutionary designer merging Italian heritage with contemporary minimalism",
        story: "Born into a family of textile artisans in Milan, Isabella Marchetti founded her eponymous brand with a vision to revolutionize luxury fashion through sustainable practices and timeless design. Her journey from a small atelier to international recognition represents the new generation of conscious luxury.",
        philosophy: "Less is more, but better. Every piece should tell a story of craftsmanship, sustainability, and timeless elegance.",
        inspiration: ["Italian Renaissance Architecture", "Japanese Minimalism", "Scandinavian Functionality", "Mediterranean Landscapes"],
        achievements: ["LVMH Prize Finalist 2023", "Vogue Italia Designer of the Year", "Sustainable Fashion Award Winner", "Milan Fashion Week Breakthrough Designer"]
      },
      career: {
        founded: new Date("2019-03-15"),
        yearsActive: 5,
        education: [
          { institution: "Istituto Marangoni", degree: "Fashion Design Master", year: 2018 },
          { institution: "Bocconi University", degree: "Business Administration", year: 2016 }
        ],
        awards: [
          { name: "LVMH Prize", year: 2023, organization: "LVMH", significance: "Finalist recognition for emerging talent" },
          { name: "Green Carpet Fashion Award", year: 2022, organization: "Camera Nazionale della Moda", significance: "Sustainability innovation" }
        ],
        collaborations: [
          { brand: "Swarovski", year: 2023, collection: "Crystal Minimalism", impact: "Luxury accessories redefinition" },
          { brand: "Zegna", year: 2022, collection: "Sustainable Capsule", impact: "Cross-gender luxury exploration" }
        ],
        milestones: [
          { year: 2024, achievement: "International expansion to 15 countries", significance: "Global brand recognition" },
          { year: 2023, achievement: "First standalone boutique in Milan", significance: "Brand independence milestone" },
          { year: 2022, achievement: "Carbon-neutral production achievement", significance: "Industry sustainability leadership" }
        ]
      },
      collections: [
        {
          id: "collection-1",
          name: "Essentials Reimagined",
          season: "Spring/Summer",
          year: 2024,
          theme: "Modern Minimalism",
          description: "A capsule collection redefining wardrobe essentials through architectural silhouettes and sustainable innovation",
          pieces: 24,
          priceRange: { min: 280, max: 1800 },
          availability: "available",
          images: ["collection1-1.jpg", "collection1-2.jpg", "collection1-3.jpg"],
          lookbook: ["lookbook1-1.jpg", "lookbook1-2.jpg"],
          runway: { 
            images: ["runway1-1.jpg", "runway1-2.jpg"], 
            videos: ["runway1-video.mp4"] 
          },
          inspiration: "Brutalist architecture meets Mediterranean simplicity",
          materials: ["Organic Cotton", "Recycled Wool", "Tencel", "Peace Silk"],
          sustainability: { 
            rating: 95, 
            certifications: ["GOTS", "OEKO-TEX", "Cradle to Cradle"] 
          },
          featured: true,
          bestSellers: ["Signature Blazer", "Essential Trench", "Minimalist Dress"]
        },
        {
          id: "collection-2",
          name: "Urban Poetry",
          season: "Fall/Winter",
          year: 2023,
          theme: "Contemporary Elegance",
          description: "Poetry in motion through structured yet fluid silhouettes inspired by urban landscapes",
          pieces: 32,
          priceRange: { min: 350, max: 2200 },
          availability: "limited",
          images: ["collection2-1.jpg", "collection2-2.jpg"],
          lookbook: ["lookbook2-1.jpg"],
          runway: { 
            images: ["runway2-1.jpg"], 
            videos: ["runway2-video.mp4"] 
          },
          inspiration: "Milan's architectural evolution through decades",
          materials: ["Merino Wool", "Cashmere", "Recycled Polyester", "Organic Linen"],
          sustainability: { 
            rating: 88, 
            certifications: ["GOTS", "RWS"] 
          },
          featured: false,
          bestSellers: ["Statement Coat", "Urban Jumpsuit", "Architectural Sweater"]
        }
      ],
      metrics: {
        followers: 847392,
        engagement: 12.4,
        reach: 2847392,
        sales: 184739,
        revenue: 8473920,
        growth: 34.7,
        impressions: 5847392,
        conversionRate: 8.9,
        avgOrderValue: 680,
        customerRating: 4.8,
        influenceScore: 94,
        trendingScore: 89
      },
      socialMedia: {
        instagram: { handle: "@marchettimilano", followers: 847392, engagement: 12.4 },
        tiktok: { handle: "@marchettimilano", followers: 234892, views: 5847392 },
        youtube: { handle: "MarchettiMilano", subscribers: 89473, views: 1847392 },
        pinterest: { handle: "marchettimilano", followers: 156382, pins: 2847 }
      },
      business: {
        businessModel: "direct-to-consumer",
        pricePoint: "luxury",
        distribution: ["Online Direct", "Select Boutiques", "Department Stores"],
        partnerships: ["Net-a-Porter", "Matches Fashion", "Bergdorf Goodman"],
        retailers: ["Selfridges", "Harrods", "Galeries Lafayette"],
        flagship: [
          { city: "Milan", address: "Via Brera 15", opened: new Date("2023-09-15") }
        ],
        manufacturing: [
          { country: "Italy", type: "Artisanal Workshop", ethics: "Fair Trade Certified" }
        ],
        sustainability: {
          rating: 92,
          initiatives: ["Carbon Neutral Production", "Circular Design", "Zero Waste Atelier"],
          certifications: ["B-Corp", "GOTS", "Cradle to Cradle"],
          goals: ["Net Positive Impact by 2025", "100% Renewable Energy", "Supply Chain Transparency"],
          impact: [
            { category: "Carbon Footprint", metric: "Reduction", value: 78 },
            { category: "Water Usage", metric: "Conservation", value: 65 },
            { category: "Waste", metric: "Diversion", value: 94 }
          ]
        }
      },
      content: {
        lookbooks: [
          { season: "SS24", year: 2024, images: ["lb1.jpg", "lb2.jpg"], views: 234892 },
          { season: "FW23", year: 2023, images: ["lb3.jpg", "lb4.jpg"], views: 189473 }
        ],
        campaigns: [
          { name: "Essentials", concept: "Modern Minimalism", photographer: "Mario Testino", images: ["camp1.jpg"] }
        ],
        editorials: [
          { magazine: "Vogue Italia", issue: "March 2024", pages: 8, images: ["edit1.jpg"] }
        ],
        interviews: [
          { publication: "Harper's Bazaar", date: new Date("2024-02-15"), title: "The Future of Sustainable Luxury", url: "https://example.com" }
        ],
        features: [
          { publication: "WWD", date: new Date("2024-01-20"), title: "Designer Spotlight", type: "Profile" }
        ]
      },
      studio: {
        headquarters: { city: "Milan", address: "Via Brera 20", size: "500 sqm" },
        ateliers: [
          { location: "Milan", specialization: "Tailoring", craftsmen: 12 },
          { location: "Florence", specialization: "Accessories", craftsmen: 8 }
        ],
        showrooms: [
          { city: "Paris", address: "Rue Saint-Honoré 234", type: "Seasonal" },
          { city: "New York", address: "SoHo Showroom", type: "Permanent" }
        ],
        team: {
          size: 45,
          departments: [
            { name: "Design", head: "Isabella Marchetti", size: 8 },
            { name: "Production", head: "Marco Rossi", size: 15 },
            { name: "Marketing", head: "Sarah Johnson", size: 12 },
            { name: "Sales", head: "Elena Bianchi", size: 10 }
          ],
          keyPersonnel: [
            { name: "Isabella Marchetti", role: "Creative Director", experience: 15 },
            { name: "Marco Rossi", role: "Production Director", experience: 20 },
            { name: "Sarah Johnson", role: "Brand Director", experience: 12 }
          ]
        }
      },
      events: {
        fashionWeeks: [
          { location: "Milan", season: "SS24", year: 2024, highlights: ["Sustainability Innovation", "Digital Integration"] }
        ],
        exhibitions: [
          { venue: "Palazzo Reale", title: "Sustainable Luxury", dates: [new Date("2024-03-01")], description: "Sustainability in fashion exhibition" }
        ],
        popup: [
          { location: "London", duration: "2 weeks", concept: "Minimalist Showcase", sales: 234000 }
        ],
        launches: [
          { product: "Essential Capsule", date: new Date("2024-02-14"), venue: "Milan Flagship", attendees: 150 }
        ]
      },
      innovation: {
        technology: [
          { area: "3D Design", implementation: "Virtual Prototyping", impact: "50% reduction in sample production" }
        ],
        materials: [
          { name: "Bio-Silk", innovation: "Lab-grown silk alternative", sustainability: true }
        ],
        processes: [
          { name: "Zero-Waste Pattern Making", innovation: "AI-optimized cutting", efficiency: 85 }
        ],
        future: [
          { project: "Digital Fashion NFTs", timeline: "2024 Q3", expected: "Virtual wardrobe expansion" }
        ]
      },
      community: {
        fanbase: { demographics: {}, engagement: "High", loyalty: 87 },
        ambassadors: [
          { name: "Chiara Ferragni", role: "Brand Ambassador", influence: 95 }
        ],
        collaborators: [
          { name: "Swarovski", type: "Luxury Partner", projects: ["Crystal Collection"] }
        ],
        mentorship: [
          { program: "Young Designers Initiative", mentees: 5, success: ["Award Winner", "Brand Launch"] }
        ]
      },
      marketplace: {
        exclusives: [
          { product: "Limited Edition Blazer", availability: "48 hours", price: 1200 }
        ],
        preorders: [
          { product: "Summer Capsule", releaseDate: new Date("2024-06-01"), deposits: 234 }
        ],
        customization: { available: true, options: ["Size", "Color", "Fabric"], pricing: "20% premium" },
        authentication: { certified: true, blockchain: true, nft: false }
      }
    },
    {
      id: "designer-2",
      name: "Kai Chen",
      brand: "FUTURA by Kai",
      username: "@futurabikai",
      avatar: "🚀",
      coverImage: "https://example.com/kai-cover.jpg",
      verified: true,
      tier: "emerging",
      category: "avant-garde",
      specializations: ["Digital Fashion", "3D Printing", "Sustainable Tech", "Gender-Neutral Design"],
      location: {
        city: "Tokyo",
        country: "Japan",
        continent: "Asia",
        timezone: "JST"
      },
      biography: {
        summary: "Pioneering the intersection of technology and fashion through digital innovation",
        story: "Kai Chen represents the future of fashion design, where technology meets creativity. Starting as a digital artist, Kai transitioned into fashion with a vision to create clothes that exist both in physical and digital realms. FUTURA challenges traditional fashion boundaries through innovative materials and production methods.",
        philosophy: "Fashion is evolving beyond physical constraints. The future is about creating experiences, not just garments.",
        inspiration: ["Cyberpunk Aesthetics", "Biomimicry", "Virtual Reality", "Urban Technology"],
        achievements: ["Digital Fashion Week Winner 2023", "Innovation Lab Graduate", "TechCrunch Fashion Disruptor", "Virtual Fashion Pioneer Award"]
      },
      career: {
        founded: new Date("2021-08-20"),
        yearsActive: 3,
        education: [
          { institution: "Bunka Fashion College", degree: "Fashion Design", year: 2020 },
          { institution: "MIT Media Lab", degree: "Digital Arts Fellowship", year: 2021 }
        ],
        awards: [
          { name: "Digital Fashion Week", year: 2023, organization: "The Fabricant", significance: "Best Digital Collection" },
          { name: "Innovation Award", year: 2022, organization: "Tokyo Fashion Week", significance: "Technology Integration" }
        ],
        collaborations: [
          { brand: "Nike", year: 2023, collection: "Digital Air", impact: "Virtual sneaker revolution" },
          { brand: "Adobe", year: 2022, collection: "Creative Tools", impact: "Designer workflow transformation" }
        ],
        milestones: [
          { year: 2023, achievement: "First physical-digital hybrid collection", significance: "Industry paradigm shift" },
          { year: 2022, achievement: "1M virtual garment downloads", significance: "Digital fashion adoption" },
          { year: 2021, achievement: "Brand launch with viral AR campaign", significance: "Social media breakthrough" }
        ]
      },
      collections: [
        {
          id: "collection-3",
          name: "Digital Futures",
          season: "Perpetual",
          year: 2024,
          theme: "Techno-Optimism",
          description: "A groundbreaking collection existing simultaneously in physical and virtual realms",
          pieces: 16,
          priceRange: { min: 180, max: 800 },
          availability: "pre-order",
          images: ["df1.jpg", "df2.jpg", "df3.jpg"],
          lookbook: ["df-look1.jpg", "df-look2.jpg"],
          runway: { 
            images: ["df-runway1.jpg"], 
            videos: ["df-show.mp4"] 
          },
          inspiration: "The convergence of human creativity and artificial intelligence",
          materials: ["Recycled Polyester", "Bio-based TPU", "Organic Cotton", "Smart Textiles"],
          sustainability: { 
            rating: 78, 
            certifications: ["GRS", "OEKO-TEX"] 
          },
          featured: true,
          bestSellers: ["AR Jacket", "Holographic Dress", "Smart Accessories"]
        }
      ],
      metrics: {
        followers: 234892,
        engagement: 18.7,
        reach: 1847392,
        sales: 89473,
        revenue: 2847392,
        growth: 89.4,
        impressions: 3847392,
        conversionRate: 12.3,
        avgOrderValue: 320,
        customerRating: 4.6,
        influenceScore: 76,
        trendingScore: 94
      },
      socialMedia: {
        instagram: { handle: "@futurabikai", followers: 234892, engagement: 18.7 },
        tiktok: { handle: "@futurabikai", followers: 567392, views: 8947392 },
        youtube: { handle: "FuturaByKai", subscribers: 156392, views: 2847392 },
        twitter: { handle: "@futurabikai", followers: 89473, engagement: 8.9 }
      },
      business: {
        businessModel: "direct-to-consumer",
        pricePoint: "mid-range",
        distribution: ["Online Direct", "Digital Platforms", "Pop-up Experiences"],
        partnerships: ["The Fabricant", "DressX", "Meta"],
        retailers: ["SSENSE", "Farfetch", "Digital Fashion Stores"],
        flagship: [],
        manufacturing: [
          { country: "Japan", type: "Tech-Enabled Production", ethics: "Fair Labor Certified" }
        ],
        sustainability: {
          rating: 84,
          initiatives: ["Digital-First Design", "On-Demand Production", "Circular Materials"],
          certifications: ["B-Corp Pending", "GRS"],
          goals: ["Zero Overproduction", "100% Digital Samples", "Carbon Negative by 2025"],
          impact: [
            { category: "Sample Waste", metric: "Elimination", value: 100 },
            { category: "Energy Usage", metric: "Renewable", value: 75 },
            { category: "Material Innovation", metric: "Bio-based", value: 60 }
          ]
        }
      },
      content: {
        lookbooks: [
          { season: "Digital Futures", year: 2024, images: ["df-lb1.jpg"], views: 567392 }
        ],
        campaigns: [
          { name: "Virtual Revolution", concept: "Digital Fashion Adoption", photographer: "AI Generated", images: ["vr1.jpg"] }
        ],
        editorials: [
          { magazine: "Vogue Japan", issue: "Tech Issue 2024", pages: 6, images: ["tech1.jpg"] }
        ],
        interviews: [
          { publication: "Wired", date: new Date("2024-01-10"), title: "The Digital Fashion Revolution", url: "https://example.com" }
        ],
        features: [
          { publication: "TechCrunch", date: new Date("2023-12-15"), title: "Fashion Tech Disruptor", type: "Innovation Feature" }
        ]
      },
      studio: {
        headquarters: { city: "Tokyo", address: "Shibuya Tech Hub", size: "200 sqm" },
        ateliers: [
          { location: "Tokyo", specialization: "Digital Design", craftsmen: 5 },
          { location: "Virtual Studio", specialization: "3D Modeling", craftsmen: 8 }
        ],
        showrooms: [
          { city: "Virtual Space", address: "Metaverse Showroom", type: "Digital" }
        ],
        team: {
          size: 18,
          departments: [
            { name: "Digital Design", head: "Kai Chen", size: 6 },
            { name: "3D Technology", head: "Yuki Tanaka", size: 4 },
            { name: "Marketing", head: "Alex Kim", size: 5 },
            { name: "Production", head: "Maria Santos", size: 3 }
          ],
          keyPersonnel: [
            { name: "Kai Chen", role: "Founder & Creative Director", experience: 8 },
            { name: "Yuki Tanaka", role: "Technology Director", experience: 10 },
            { name: "Alex Kim", role: "Digital Marketing Lead", experience: 6 }
          ]
        }
      },
      events: {
        fashionWeeks: [
          { location: "Digital Fashion Week", season: "Continuous", year: 2024, highlights: ["Virtual Reality Show", "AR Integration"] }
        ],
        exhibitions: [
          { venue: "Tokyo Design Week", title: "Future Fashion", dates: [new Date("2024-04-01")], description: "Technology in fashion showcase" }
        ],
        popup: [
          { location: "Shibuya", duration: "1 week", concept: "AR Experience Store", sales: 156000 }
        ],
        launches: [
          { product: "Digital Futures Collection", date: new Date("2024-03-01"), venue: "Virtual Launch", attendees: 5000 }
        ]
      },
      innovation: {
        technology: [
          { area: "AR/VR Integration", implementation: "Virtual Try-On", impact: "40% increase in online conversion" },
          { area: "3D Printing", implementation: "On-Demand Accessories", impact: "Zero inventory waste" }
        ],
        materials: [
          { name: "Smart Textiles", innovation: "Color-changing fibers", sustainability: true },
          { name: "Bio-plastic", innovation: "Compostable accessories", sustainability: true }
        ],
        processes: [
          { name: "Digital-First Design", innovation: "Virtual prototyping", efficiency: 90 },
          { name: "AI Pattern Generation", innovation: "Automated design variations", efficiency: 75 }
        ],
        future: [
          { project: "Holographic Fashion", timeline: "2025 Q2", expected: "Wearable light projections" },
          { project: "Biodegradable Electronics", timeline: "2025 Q4", expected: "Sustainable smart clothing" }
        ]
      },
      community: {
        fanbase: { demographics: {}, engagement: "Very High", loyalty: 91 },
        ambassadors: [
          { name: "Tech Influencer Collective", role: "Digital Ambassadors", influence: 78 }
        ],
        collaborators: [
          { name: "MIT Media Lab", type: "Research Partner", projects: ["Future Materials"] },
          { name: "Adobe", type: "Technology Partner", projects: ["Design Tools"] }
        ],
        mentorship: [
          { program: "Digital Fashion Academy", mentees: 12, success: ["Startup Launches", "Industry Adoption"] }
        ]
      },
      marketplace: {
        exclusives: [
          { product: "AR Prototype Collection", availability: "Limited Beta", price: 450 }
        ],
        preorders: [
          { product: "Holographic Accessories", releaseDate: new Date("2024-08-01"), deposits: 156 }
        ],
        customization: { available: true, options: ["Digital Patterns", "AR Effects", "Color Schemes"], pricing: "Digital premium" },
        authentication: { certified: true, blockchain: true, nft: true }
      }
    }
  ];

  // Enhanced categories
  const categories = [
    { id: "all", name: "All Categories", icon: Target, count: enhancedDesigners.length, color: "#6B7280" },
    { id: "ready-to-wear", name: "Ready-to-Wear", icon: Shirt, count: 1, color: "#8B5CF6" },
    { id: "haute-couture", name: "Haute Couture", icon: Crown, count: 0, color: "#10B981" },
    { id: "streetwear", name: "Streetwear", icon: Users, count: 0, color: "#F59E0B" },
    { id: "sustainable", name: "Sustainable", icon: Sparkles, count: 2, color: "#059669" },
    { id: "avant-garde", name: "Avant-Garde", icon: Zap, count: 1, color: "#EF4444" },
    { id: "luxury-accessories", name: "Luxury Accessories", icon: Gem, count: 0, color: "#EC4899" },
    { id: "footwear", name: "Footwear", icon: Award, count: 0, color: "#F97316" },
    { id: "jewelry", name: "Jewelry", icon: Star, count: 0, color: "#84CC16" }
  ];

  // Designer tiers
  const designerTiers = [
    { id: "all", name: "All Tiers", color: "#6B7280" },
    { id: "emerging", name: "Emerging Talent", color: "#10B981" },
    { id: "established", name: "Established", color: "#8B5CF6" },
    { id: "luxury", name: "Luxury", color: "#F59E0B" },
    { id: "couture", name: "Haute Couture", color: "#EF4444" },
    { id: "legendary", name: "Legendary", color: "#6366F1" }
  ];

  // Location options
  const locations = [
    { id: "all", name: "Global" },
    { id: "europe", name: "Europe" },
    { id: "north-america", name: "North America" },
    { id: "asia", name: "Asia" },
    { id: "africa", name: "Africa" },
    { id: "south-america", name: "South America" },
    { id: "oceania", name: "Oceania" }
  ];

  // Enhanced functions
  const handleViewDesigner = (designer: EnhancedDesigner) => {
    setSelectedDesigner(designer);
    setShowDesignerModal(true);
    toast({
      title: "Designer Profile",
      description: `Viewing ${designer.name} - ${designer.brand}`,
    });
  };

  const handleFollowDesigner = (designerId: string) => {
    const updatedFollowing = followingDesigners.includes(designerId)
      ? followingDesigners.filter(id => id !== designerId)
      : [...followingDesigners, designerId];
    
    setFollowingDesigners(updatedFollowing);

    toast({
      title: updatedFollowing.includes(designerId) ? "Following!" : "Unfollowed",
      description: updatedFollowing.includes(designerId)
        ? "You'll get updates from this designer"
        : "No longer following this designer"
    });
  };

  const handleFavoriteDesigner = (designerId: string) => {
    const updatedFavorites = favoriteDesigners.includes(designerId)
      ? favoriteDesigners.filter(id => id !== designerId)
      : [...favoriteDesigners, designerId];
    
    setFavoriteDesigners(updatedFavorites);
  };

  const shareDesigner = (designer: EnhancedDesigner) => {
    navigator.clipboard.writeText(`${window.location.origin}/designer/${designer.id}`);
    toast({
      title: "Link copied!",
      description: "Designer profile link copied to clipboard"
    });
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'emerging': return 'bg-green-500 text-white';
      case 'established': return 'bg-blue-500 text-white';
      case 'luxury': return 'bg-purple-500 text-white';
      case 'couture': return 'bg-red-500 text-white';
      case 'legendary': return 'bg-yellow-500 text-black';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getMetricDisplay = (value: number, type: 'followers' | 'revenue' | 'engagement') => {
    switch (type) {
      case 'followers':
        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
        if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
        return value.toString();
      case 'revenue':
        if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
        if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
        return `$${value}`;
      case 'engagement':
        return `${value.toFixed(1)}%`;
      default:
        return value.toString();
    }
  };

  // Enhanced Designer Card Component
  const EnhancedDesignerCard = ({ designer, index }: { designer: EnhancedDesigner; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const isFavorited = favoriteDesigners.includes(designer.id);
    const isFollowing = followingDesigners.includes(designer.id);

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
        onClick={() => handleViewDesigner(designer)}
      >
        {/* Cover image with overlay */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          {/* Status badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className={getTierColor(designer.tier)}>
              <Crown className="w-2 h-2 mr-1" />
              {designer.tier.toUpperCase()}
            </Badge>
            {designer.verified && (
              <Badge className="bg-blue-600 text-white">
                <CheckCircle className="w-2 h-2 mr-1" />
                VERIFIED
              </Badge>
            )}
            {designer.business.sustainability.rating > 80 && (
              <Badge className="bg-green-600 text-white">
                <Sparkles className="w-2 h-2 mr-1" />
                SUSTAINABLE
              </Badge>
            )}
          </div>

          {/* Metrics overlay */}
          <div className="absolute top-3 right-3 text-right">
            <div className="bg-black/70 rounded px-2 py-1 mb-1">
              <div className="text-white text-xs">{getMetricDisplay(designer.metrics.followers, 'followers')} followers</div>
            </div>
            <div className="bg-black/70 rounded px-2 py-1">
              <div className="text-white text-xs">{designer.metrics.engagement.toFixed(1)}% engagement</div>
            </div>
          </div>

          {/* Designer avatar */}
          <div className="absolute bottom-4 left-4 flex items-center space-x-3">
            <div className="text-4xl bg-white/20 rounded-full p-3 backdrop-blur-sm">
              {designer.avatar}
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">{designer.name}</div>
              <div className="text-sm opacity-90">{designer.brand}</div>
              <div className="text-xs opacity-75">{designer.location.city}, {designer.location.country}</div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="absolute bottom-4 right-4 flex items-center space-x-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                handleFavoriteDesigner(designer.id);
              }}
              className="text-white hover:text-red-500 bg-black/30 hover:bg-black/50"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                shareDesigner(designer);
              }}
              className="text-white hover:text-blue-500 bg-black/30 hover:bg-black/50"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Preview overlay */}
          {showPreview && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
              <div className="text-white text-center p-6">
                <div className="text-xl font-bold mb-2">Designer Profile</div>
                <div className="text-sm mb-4 max-w-xs">{designer.biography.summary}</div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-bold">Collections</div>
                    <div>{designer.collections.length}</div>
                  </div>
                  <div>
                    <div className="font-bold">Revenue</div>
                    <div>{getMetricDisplay(designer.metrics.revenue, 'revenue')}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Specializations */}
          <div className="flex flex-wrap gap-1 mb-3">
            {designer.specializations.slice(0, 3).map((spec, idx) => (
              <Badge key={idx} variant="outline" className="text-xs border-purple-300 text-purple-600">
                {spec}
              </Badge>
            ))}
            {designer.specializations.length > 3 && (
              <Badge variant="outline" className="text-xs border-gray-300 text-gray-600">
                +{designer.specializations.length - 3}
              </Badge>
            )}
          </div>

          {/* Philosophy/Bio */}
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">{designer.biography.philosophy}</p>

          {/* Key metrics */}
          <div className="grid grid-cols-3 gap-3 mb-4 text-center">
            <div>
              <div className="text-lg font-bold text-purple-500">{designer.collections.length}</div>
              <div className="text-xs text-gray-500">Collections</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-500">{designer.business.sustainability.rating}</div>
              <div className="text-xs text-gray-500">Eco Score</div>
            </div>
            <div>
              <div className="text-lg font-bold text-blue-500">{designer.metrics.influenceScore}</div>
              <div className="text-xs text-gray-500">Influence</div>
            </div>
          </div>

          {/* Recent achievements */}
          <div className="mb-4">
            <div className="text-xs font-medium text-gray-700 mb-2">Recent Achievements</div>
            <div className="space-y-1">
              {designer.biography.achievements.slice(0, 2).map((achievement, idx) => (
                <div key={idx} className="flex items-center text-xs text-gray-600">
                  <Award className="w-3 h-3 mr-1 text-yellow-500" />
                  {achievement}
                </div>
              ))}
            </div>
          </div>

          {/* Social media preview */}
          <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
            <div className="flex space-x-3">
              {designer.socialMedia.instagram && (
                <div className="flex items-center space-x-1">
                  <FaInstagram className="w-3 h-3 text-pink-500" />
                  <span>{getMetricDisplay(designer.socialMedia.instagram.followers, 'followers')}</span>
                </div>
              )}
              {designer.socialMedia.tiktok && (
                <div className="flex items-center space-x-1">
                  <FaTiktok className="w-3 h-3 text-black" />
                  <span>{getMetricDisplay(designer.socialMedia.tiktok.followers, 'followers')}</span>
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="font-medium">{designer.career.yearsActive} years</div>
              <div>Experience</div>
            </div>
          </div>

          {/* Featured collection preview */}
          {designer.collections.find(c => c.featured) && (
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="text-xs font-medium text-gray-700 mb-1">Featured Collection</div>
              <div className="text-sm font-bold text-black">{designer.collections.find(c => c.featured)?.name}</div>
              <div className="text-xs text-gray-600">{designer.collections.find(c => c.featured)?.theme}</div>
              <div className="flex justify-between items-center mt-2">
                <div className="text-xs text-gray-500">{designer.collections.find(c => c.featured)?.pieces} pieces</div>
                <div className="text-sm font-bold text-purple-600">
                  ${designer.collections.find(c => c.featured)?.priceRange.min} - ${designer.collections.find(c => c.featured)?.priceRange.max}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="border-t bg-gray-50 p-4">
          <div className="flex space-x-2">
            <Button 
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={(e) => {
                e.stopPropagation();
                handleViewDesigner(designer);
              }}
            >
              <Eye className="w-4 h-4 mr-2" />
              View Profile
            </Button>
            <Button 
              variant={isFollowing ? "default" : "outline"}
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleFollowDesigner(designer.id);
              }}
              className={isFollowing ? "bg-blue-600 text-white" : "border-blue-600 text-blue-600"}
            >
              <Users className="w-4 h-4 mr-1" />
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
            <Button 
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                window.open(designer.business.partnerships[0] || '#', '_blank');
              }}
              className="border-green-600 text-green-600"
            >
              <ShoppingBag className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Hover overlay with additional info */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent flex items-end p-4 transition-opacity duration-300 pointer-events-none">
            <div className="w-full text-white">
              <div className="flex items-center justify-between mb-2">
                <Badge className="bg-purple-600 text-white font-bold">
                  <Sparkles className="w-3 h-3 mr-1" />
                  TRENDING
                </Badge>
                <div className="text-sm">{designer.metrics.trendingScore}/100</div>
              </div>
              <p className="text-sm line-clamp-2">{designer.biography.story}</p>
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
              <Palette className="h-16 w-16 text-purple-500 animate-pulse" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Designer Showcase
              </h1>
              <Brush className="h-16 w-16 text-pink-500 animate-bounce" />
            </div>
            
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Discover the world's most innovative fashion designers and emerging talents. 
              Explore exclusive collections, connect with creative visionaries, and shop directly from designer studios.
            </p>

            {/* Real-time analytics */}
            <Card className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-400 mb-8">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-400">{realTimeAnalytics.totalDesigners.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Total Designers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-400">{realTimeAnalytics.activeBrands.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Active Brands</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400">{realTimeAnalytics.totalCollections.toLocaleString()}</div>
                    <div className="text-xs text-gray-300">Collections</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400">${(realTimeAnalytics.totalRevenue / 1000000).toFixed(1)}M</div>
                    <div className="text-xs text-gray-300">Total Revenue</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-400">{realTimeAnalytics.emergingTalent}</div>
                    <div className="text-xs text-gray-300">Emerging Talent</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-400">{realTimeAnalytics.sustainableBrands}</div>
                    <div className="text-xs text-gray-300">Sustainable</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trending highlights */}
            <Card className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-2 border-blue-400 mb-8">
              <CardContent className="p-4">
                <div className="flex items-center justify-center space-x-8">
                  <div className="flex items-center text-blue-400">
                    <TrendingUp className="w-5 h-5 mr-2 animate-pulse" />
                    <span className="font-bold">TRENDING NOW</span>
                  </div>
                  <div className="flex space-x-6 text-sm text-gray-300">
                    {realTimeAnalytics.trendingNow.map((trend, idx) => (
                      <div key={idx} className="flex items-center">
                        <Flame className="w-3 h-3 mr-1 text-orange-400" />
                        {trend}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-400">
                    {realTimeAnalytics.avgEngagement.toFixed(1)}% avg engagement
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="grid w-full max-w-4xl grid-cols-6 bg-gray-800 border-2 border-purple-400">
                <TabsTrigger value="featured" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Star className="h-4 w-4 mr-2" />
                  Featured
                </TabsTrigger>
                <TabsTrigger value="emerging" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Zap className="h-4 w-4 mr-2" />
                  Emerging
                </TabsTrigger>
                <TabsTrigger value="luxury" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Crown className="h-4 w-4 mr-2" />
                  Luxury
                </TabsTrigger>
                <TabsTrigger value="sustainable" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Sustainable
                </TabsTrigger>
                <TabsTrigger value="collections" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Package className="h-4 w-4 mr-2" />
                  Collections
                </TabsTrigger>
                <TabsTrigger value="global" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  <Globe className="h-4 w-4 mr-2" />
                  Global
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
                    <SelectItem value="masonry">Masonry</SelectItem>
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
                      <Label className="text-white mb-2 block">Search Designers</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search by name, brand, or style..."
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
                          <SelectItem value="followers">Most Followers</SelectItem>
                          <SelectItem value="engagement">Highest Engagement</SelectItem>
                          <SelectItem value="revenue">Top Revenue</SelectItem>
                          <SelectItem value="newest">Recently Joined</SelectItem>
                          <SelectItem value="established">Most Established</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Tier */}
                    <div>
                      <Label className="text-white mb-2 block">Designer Tier</Label>
                      <Select value={selectedTier} onValueChange={setSelectedTier}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {designerTiers.map(tier => (
                            <SelectItem key={tier.id} value={tier.id}>
                              <span style={{ color: tier.color }}>{tier.name}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Location */}
                    <div>
                      <Label className="text-white mb-2 block">Location</Label>
                      <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                        <SelectTrigger className="border-gray-600 text-white bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-700 border-gray-600">
                          {locations.map(location => (
                            <SelectItem key={location.id} value={location.id}>
                              {location.name}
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
                            checked={sustainableOnly} 
                            onCheckedChange={setSustainableOnly}
                            className="data-[state=checked]:bg-green-600"
                          />
                          <Label className="text-sm text-white">Sustainable Only</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={emergingOnly} 
                            onCheckedChange={setEmergingOnly}
                            className="data-[state=checked]:bg-blue-600"
                          />
                          <Label className="text-sm text-white">Emerging Talent</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch 
                            checked={availableOnly} 
                            onCheckedChange={setAvailableOnly}
                            className="data-[state=checked]:bg-purple-600"
                          />
                          <Label className="text-sm text-white">Available Now</Label>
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
            <TabsContent value="featured" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'columns-1 md:columns-2 lg:columns-3 gap-6'
              }`}>
                {enhancedDesigners.map((designer, index) => (
                  <EnhancedDesignerCard key={designer.id} designer={designer} index={index} />
                ))}
              </div>
            </TabsContent>

            {/* Other tab contents would be similar */}
            <TabsContent value="emerging" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'columns-1 md:columns-2 lg:columns-3 gap-6'
              }`}>
                {enhancedDesigners.filter(designer => designer.tier === 'emerging').map((designer, index) => (
                  <EnhancedDesignerCard key={designer.id} designer={designer} index={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="luxury" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'columns-1 md:columns-2 lg:columns-3 gap-6'
              }`}>
                {enhancedDesigners.filter(designer => designer.tier === 'luxury').map((designer, index) => (
                  <EnhancedDesignerCard key={designer.id} designer={designer} index={index} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sustainable" className="space-y-6">
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : viewMode === 'list'
                  ? 'space-y-4'
                  : 'columns-1 md:columns-2 lg:columns-3 gap-6'
              }`}>
                {enhancedDesigners.filter(designer => designer.business.sustainability.rating > 80).map((designer, index) => (
                  <EnhancedDesignerCard key={designer.id} designer={designer} index={index} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Enhanced Designer Modal */}
          <Dialog open={showDesignerModal} onOpenChange={setShowDesignerModal}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-gray-900 text-white border-purple-400">
              {selectedDesigner && (
                <ScrollArea className="h-[90vh]">
                  <div className="space-y-6 p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="text-6xl">{selectedDesigner.avatar}</div>
                          <div>
                            <h2 className="text-3xl font-bold">{selectedDesigner.name}</h2>
                            <p className="text-xl text-purple-400">{selectedDesigner.brand}</p>
                            <p className="text-gray-300">{selectedDesigner.location.city}, {selectedDesigner.location.country}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-400">{getMetricDisplay(selectedDesigner.metrics.followers, 'followers')}</div>
                        <div className="text-sm text-gray-400">Followers</div>
                      </div>
                    </div>

                    {/* Biography */}
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-4">About</h3>
                        <p className="text-gray-300 mb-4">{selectedDesigner.biography.story}</p>
                        <p className="text-sm text-purple-300 italic">"{selectedDesigner.biography.philosophy}"</p>
                      </CardContent>
                    </Card>

                    {/* Collections grid */}
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-4">Collections</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedDesigner.collections.map((collection) => (
                            <Card key={collection.id} className="bg-gray-700 border-gray-600">
                              <CardContent className="p-4">
                                <h4 className="font-bold mb-2">{collection.name}</h4>
                                <p className="text-sm text-gray-400 mb-3">{collection.description}</p>
                                <div className="flex justify-between items-center">
                                  <Badge className={collection.featured ? "bg-yellow-600" : "bg-gray-600"}>
                                    {collection.season} {collection.year}
                                  </Badge>
                                  <div className="text-sm text-purple-400">
                                    ${collection.priceRange.min} - ${collection.priceRange.max}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Metrics dashboard */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Performance</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Engagement</span>
                              <span className="text-green-400">{selectedDesigner.metrics.engagement.toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Growth</span>
                              <span className="text-blue-400">{selectedDesigner.metrics.growth.toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Revenue</span>
                              <span className="text-purple-400">{getMetricDisplay(selectedDesigner.metrics.revenue, 'revenue')}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Sustainability</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Eco Rating</span>
                              <span className="text-green-400">{selectedDesigner.business.sustainability.rating}/100</span>
                            </div>
                            <div className="space-y-1">
                              {selectedDesigner.business.sustainability.certifications.map((cert, idx) => (
                                <Badge key={idx} className="text-xs bg-green-600 mr-1">{cert}</Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gray-800 border-gray-700">
                        <CardContent className="p-4">
                          <h3 className="text-lg font-bold mb-3">Social Reach</h3>
                          <div className="space-y-2">
                            {selectedDesigner.socialMedia.instagram && (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                  <FaInstagram className="w-4 h-4 mr-2 text-pink-500" />
                                  <span className="text-sm">Instagram</span>
                                </div>
                                <span className="text-sm text-purple-400">
                                  {getMetricDisplay(selectedDesigner.socialMedia.instagram.followers, 'followers')}
                                </span>
                              </div>
                            )}
                            {selectedDesigner.socialMedia.tiktok && (
                              <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                  <FaTiktok className="w-4 h-4 mr-2 text-black" />
                                  <span className="text-sm">TikTok</span>
                                </div>
                                <span className="text-sm text-purple-400">
                                  {getMetricDisplay(selectedDesigner.socialMedia.tiktok.followers, 'followers')}
                                </span>
                              </div>
                            )}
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